import test from 'node:test';
import assert from 'node:assert/strict';
import {mount} from '../apps/system/help/index.mjs';

class Element extends EventTarget {
  constructor(tag, className = '', text = '') {
    super();
    Object.assign(this, {tag, className, value:'', textContent: text, children: [], attrs: {}, style: {}});
  }
  setAttribute(key, value) { this.attrs[key] = value; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  focus() { this.focused = true; }
  nodes() {
    return [this, ...this.children.flatMap(c => c instanceof Element ? c.nodes() : [])];
  }
}

function fixture({desktop, storage, commands} = {}) {
  const opened = [];
  const app = mount({
    ui: {make: (...args) => new Element(...args)},
    storage, commands, desktop: {launchEntry: entry => opened.push(entry.name), ...desktop}
  });
  const nodes = app.element.nodes();
  const input = nodes.find(node => node.type === 'search');
  const rows = nodes.filter(node => node.tag === 'details');
  const visible = () => rows.filter(row => !row.hidden);
  const button = label => nodes.find(n => n.tag === 'button' && n.textContent === label);
  const filter = term => {
    input.value = term;
    input.dispatchEvent(new Event('input'));
  };
  return {app, nodes, input, rows, visible, button, filter, opened};
}

test('a guest can search by task, recover from no results and clear a search', t => {
  const f = fixture();
  t.after(() => f.app.dispose());
  f.filter('  downLOAD    Files ');
  assert.equal(f.visible().length, 1);
  assert.match(f.visible()[0].children[0].textContent, /^Files/);
  f.filter('no-such-guide');
  assert.equal(f.visible().length, 0);
  assert.match(f.nodes.find(n => n.attrs.role === 'status').textContent, /No guide/);
  f.button('Clear search').dispatchEvent(new Event('click'));
  assert.equal(f.input.value, '');
  assert.equal(f.input.focused, true);
  assert.equal(f.visible().length, f.rows.length);
  f.filter('forecast');
  assert.equal(f.visible().length, 1);
  f.input.dispatchEvent(Object.assign(new Event('keydown'), {key:'Escape'}));
  assert.equal(f.input.value, '');
  assert.equal(f.visible().length, f.rows.length);
  assert.deepEqual(f.opened, []);
});

test('guide actions use Desktop launch entries and stop working after close', () => {
  const f = fixture();
  const apps = ['Files', 'Text Editor', 'Calculator', 'Weather Maps', 'Stitch Converter'];
  for (const app of apps) f.button('Open ' + app).dispatchEvent(new Event('click'));
  assert.deepEqual(f.opened, apps);
  f.app.dispose();
  f.button('Open Files').dispatchEvent(new Event('click'));
  assert.deepEqual(f.opened, apps);
});

test('Help windows are independent and preserve the contact, credits and terminal note', t => {
  const a = fixture(), b = fixture();
  t.after(() => { a.app.dispose(); b.app.dispose(); });
  a.filter('embroidery');
  assert.equal(a.visible().length, 1);
  assert.equal(b.visible().length, b.rows.length);
  assert.ok(a.nodes.some(n => n.tag === 'a' && n.href.startsWith('mailto:')));
  assert.ok(a.nodes.some(n => n.textContent.includes('temporary guest filesystem')));
  assert.ok(a.nodes.some(n => n.tag === 'h2' && n.textContent === 'Open-source credits'));
});

test('a focused search opens a single guide on Enter without launching an app', t => {
  const f = fixture();
  t.after(() => f.app.dispose());
  const enter = () => f.input.dispatchEvent(Object.assign(new Event('keydown'), {key:'Enter'}));
  f.filter('weather');
  enter();
  assert.equal(f.visible().length, 2);
  assert.ok(f.visible().every(row => !row.open));
  f.filter('default-weather');
  enter();
  const [row] = f.visible();
  assert.equal(row.open, true);
  assert.equal(row.children[0].focused, true);
  assert.ok(row.children.some(node => node.textContent.includes('Save to account')));
  assert.deepEqual(f.opened, []);
  f.filter('report an issue');
  assert.ok(f.visible()[0].children.some(node => node.textContent.includes('Minimize')));
});

test('guest searches locate visible menu labels and exclude actions, disabled apps and retired Linux', t => {
  const menu = [
    {name:'Office', children:[{name:'Spreadsheet'}, {name:'Text Editor'}]},
    {name:'End session'}, {separator:true}, {name:'Disabled', disabled:true},
    {name:'Workpad', action:() => assert.fail('must not invoke a menu action')},
    {name:'Linux X11'}, {name:'Programming', children:[{name:'Linux X11 (ARM64)'}]},
    {name:'Microduck'}
  ];
  const f = fixture({desktop:{applicationItems:() => menu}, commands:{register:() => assert.fail()}});
  t.after(() => f.app.dispose());
  const status = f.nodes.find(n => n.attrs.role === 'status');
  const path = () => f.app.element.nodes().find(n => n.tag === 'li' && n.textContent.startsWith('Apps →'));
  f.filter('SheetJS');
  assert.equal(path().textContent, 'Apps → Office → Spreadsheet (Jspreadsheet CE + SheetJS CE)');
  f.filter('CodeMirror');
  assert.equal(f.visible().length, 1);
  assert.equal(f.button('Open Text Editor').hidden, false);
  f.filter('Linux X11');
  assert.match(status.textContent, /^1 guide$/);
  assert.equal(f.button('Open Linux X11 (ARM64)').hidden, false);
  for (const query of ['End session', 'Workpad', 'Disabled', 'Microduck']) {
    f.filter(query);
    assert.match(status.textContent, /No guide/);
  }
  f.filter('help desk');
  assert.match(status.textContent, /1 with limited access/);
  f.filter('WebOS Chat');
  assert.match(f.visible()[0].children[0].textContent, /Sign in/);
  assert.equal(f.button('Open WebOS Chat').hidden, true);
  f.button('Open WebOS Chat').dispatchEvent(new Event('click'));
  assert.deepEqual(f.opened, []);
});

test('account menu changes are rechecked at launch and read-only commands share the same matches', () => {
  let owner = 'test-account', find, released = false;
  const menu = [{name:'WebOS Chat'}, {name:'Weather'}, {name:'PDF Viewer'}];
  const f = fixture({
    storage:{signedInSubject:() => owner},
    desktop:{applicationItems:() => menu},
    commands:{register(spec, handler) {
      assert.equal(spec.id, 'find-help');
      find = handler;
      return () => { released = true; };
    }}
  });
  const query = 'weather default';
  const {tasks} = find({query});
  f.filter(query);
  assert.equal(tasks.length, 1);
  assert.equal(f.visible()[0].children[0].textContent, tasks[0].app + ' — ' + tasks[0].task);
  assert.equal(tasks[0].available, true);
  assert.deepEqual(find({query:'PDF.js'}).apps, ['Apps → PDF Viewer (PDF.js)']);
  assert.deepEqual(find({query:'Help Desk'}).account, ['Help Desk']);
  const [inventory] = find({query:'Inventory branch transfer'}).tasks;
  assert.equal(inventory.available, false);
  assert.match(inventory.access, /Unavailable/);
  for (const args of [null, {}, [], {query:0}, {query:' '}, {query:'x'.repeat(101)}, {query, launch:true}]) {
    assert.throws(() => find(args), TypeError);
  }
  assert.deepEqual(f.opened, []);
  f.filter('WebOS Chat');
  const open = () => f.button('Open WebOS Chat').dispatchEvent(new Event('click'));
  open();
  assert.deepEqual(f.opened, ['WebOS Chat']);
  const removed = menu.shift();
  open();
  assert.equal(f.button('Open WebOS Chat').hidden, true);
  menu.push(removed);
  f.filter('WebOS Chat');
  owner = 'another-account';
  open();
  assert.throws(() => find({query}), /changed/);
  owner = 'test-account';
  f.app.dispose();
  assert.equal(released, true);
  assert.throws(() => find({query}), /changed/);
  open();
  assert.deepEqual(f.opened, ['WebOS Chat']);
});

test('account settings queries share matches across search, keyboard and find-help', t => {
  let find;
  const menu = [{name:'System Tools',children:[{name:'Account Management'}]}];
  const f = fixture({
    storage:{signedInSubject:() => 'fixture'},
    desktop:{applicationItems:() => menu},
    commands:{register(spec, handler) {
      assert.equal(spec.id, 'find-help');
      find = handler;
      return () => {};
    }}
  });
  t.after(() => f.app.dispose());
  for (const query of ['Business reference','Manage users','Sponsorships','API keys','renewal','My businesses']) {
    f.filter(query);
    const {tasks} = find({query});
    // Fleet also explains how to search by business and reference. Keep that match.
    const expected = query === 'Business reference' ? ['Account Management','Fleet'] : ['Account Management'];
    assert.deepEqual(tasks.map(t => t.app), expected, query);
    assert.deepEqual(f.visible().map(row => row.children[0].textContent), tasks.map(t => t.app + ' — ' + t.task +
      (t.access ? ' · ' + t.access : '')));
    const [guide] = f.visible();
    assert.equal(tasks[0].path, 'Apps → System Tools → Account Management');
    assert.equal(tasks[0].available, true);
    assert.match(tasks[0].instructions, /makes it active.*My account to return without switching/);
    assert.ok(guide.children.some(node => node.textContent === tasks[0].instructions));
    f.input.dispatchEvent(Object.assign(new Event('keydown'), {key:'Enter'}));
    if (expected.length === 1) {
      assert.equal(guide.open, true);
      assert.equal(guide.children[0].focused, true);
    } else assert.ok(f.visible().every(row => !row.open));
  }
  assert.deepEqual(f.opened, []);
  menu.length = 0;
  assert.equal(find({query:'Manage users'}).tasks[0].available, false);
  f.button('Open Account Management').dispatchEvent(new Event('click'));
  assert.deepEqual(f.opened, []);
});

test('public guidance about account controls does not unlock the app for guests', t => {
  const f = fixture({desktop:{applicationItems:() => []}, commands:{register:() => assert.fail()}});
  t.after(() => f.app.dispose());
  f.filter('Manage users');
  assert.equal(f.visible().length, 1);
  assert.match(f.visible()[0].children[0].textContent, /Sign in/);
  const launch = f.button('Open Account Management');
  assert.equal(launch.hidden, true);
  launch.dispatchEvent(new Event('click'));
  assert.deepEqual(f.opened, []);
});
