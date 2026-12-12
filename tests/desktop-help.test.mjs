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
  focus() { this.focused = true; }
  nodes() {
    return [this, ...this.children.flatMap(c => c instanceof Element ? c.nodes() : [])];
  }
}

function fixture() {
  const opened = [];
  const app = mount({
    ui: {make: (...args) => new Element(...args)},
    desktop: {launchEntry: entry => opened.push(entry.name)}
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
