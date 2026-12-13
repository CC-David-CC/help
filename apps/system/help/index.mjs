const guides = [
 ['Files', 'Keep a copy or recover a guest file',
  'Guest files are temporary. In Files, select a file and choose Download to keep a copy on your device. Use Upload to bring it back. Save a copy before leaving the guest session.'],
 ['Text Editor', 'Write and reopen a note',
  'Type your note, choose Save As and enter a name such as Notes.txt. Choose Save. In Files, select the saved note, then choose Open. Cancel Save As to keep editing without replacing the original.'],
 ['Calculator', 'Check an expression',
  'Choose DEG for degrees. Enter sin(30)+sqrt(81) and press Enter. The result should be 9.5. Check the angle setting if your result differs.'],
 ['Weather', 'Choose a default city',
  'Open Manage places and search for a city or town. Choose Default, use the arrows to move it, or hide a place without removing it. Save to account shares your locations with Weather Maps. Guest changes last until you close Weather.'],
 ['Weather Maps', 'Find a local forecast',
  'Search for a place or enter coordinates such as 33.749, -84.388. Choose a result to see the forecast. Use the zoom buttons or pinch on a phone. If a layer is unavailable, the point forecast can still work. After signing in, use Saved places and Set as Home to open both weather apps there.'],
 ['GPU Monitor', 'Check browser graphics',
  'Look at This browser to see the WebGL drawing test and renderer. Software rendering can be slower for complex scenes. Try Check again. Sign in for server readings, which are separate from this device.'],
 ['Stitch Converter', 'Preview embroidery',
  'Choose Heart example, set the design size in millimeters and choose Create stitch preview. Save artwork to keep the editable SVG. Use Save machine file to export stitches separately. Check the hoop and thread order before sewing.'],
 ['Ledger', 'Review a transfer',
  'Sign in to use your wallet. Open Organization wallets. To fund an organization, choose Pay an organization from my wallet and search by name. Review payment shows the recipient, fees and debit. Stop before Confirm payment to avoid spending CC.'],
 ['Account Management', 'Find profile and business settings',
  'Open My account to edit your display name, avatar or password. Keep API keys private. In My businesses, opening a business by name or business reference makes it active. Choose My account to return without switching. Check your renewal payer in Sponsorships. Permissions determine which settings appear, including Manage users. If loading fails, choose Try again.', true],
 ['WebOS Chat', 'Find a friend',
  'Search by username or display name. Check the username before sending a friend request. After they accept, choose Message. To change your display name, open your name at the top.', true],
 ['Inventory', 'Find a branch transfer',
  'Open a saved stockroom, choose Branch transfers and use Find a transfer. Search by branch, reference or status. Your role determines what you can view or confirm.', true],
 ['Fleet', 'Find an Inventory dispatch',
  'In the active depot, choose Vehicles and Delivery stops. On a phone, start with More. Choose Plan Inventory stop and search by business, branch or reference. Check the operator and destination before adding a stop.', true],
 ['Terminal', 'Understand temporary storage',
  'When Terminal mounts My files as your Linux home, changes there also affect Files. Verify the file in Files before you leave. A temporary guest filesystem only lasts for the session.'],
 ['Linux X11 (ARM64)', 'Find the active Linux desktop',
  'Use Linux X11 (ARM64) under Programming. The older Linux X11 launcher is retired. Terminal (ARM64) is a separate command-line app.'],
 ['Help', 'Find Help when stuck',
  'On a phone, use Minimize (−) in the window title bar to reveal the desktop. Choose Help near the bottom of the Apps menu. Search with an app name or a task. Press Escape to clear a search. To report an issue, contact support by email below. Include the app, what you tried and what happened. Leave out private information.'],
 ['Sign in', 'Find apps that need an account',
  'Open the account menu on the desktop panel and choose Sign in or Register. Open Apps again to see additional entries. If a tool is missing, check whether your account has access.'],
];

// Only these reviewed names can launch. Menu matches for other apps are directions,
// never arbitrary menu actions (for example, End session or Keyboard lock).
const key = value => value.toLowerCase().replace(/[-–—/]+/g, ' ').replace(/\s+/g, ' ').trim();
function matches(value, terms) {
 const text = key(value);
 return terms.every(term => text.includes(term));
}

// Display names add technologies or clarify a tool. Dispatch still uses the menu key.
const menuLabels = new Map([
 ['Data Explorer (Perspective)', 'Data Explorer (Perspective + DuckDB)'],
 ['Document Editor', 'Document Editor (Tiptap)'],
 ['PDF Viewer', 'PDF Viewer (PDF.js)'],
 ['Spreadsheet', 'Spreadsheet (Jspreadsheet CE + SheetJS CE)'],
 ['Text Editor', 'Text Editor (CodeMirror 6)'],
 ['Python Notebook — Browser', 'Python Notebook (JupyterLite + Pyodide)'],
 ['Arduino Simulator', 'Arduino Simulator (AVR8js)'],
 ['Pico Simulator', 'Pico Simulator (RP2040js)'],
 ['Circuit Simulator', 'Circuit Simulator (CircuitJS)'],
 ['Electronics Design', 'Electronics Design (designElectronics)'],
 ['Digital Logic', 'Digital Logic Simulator (DigitalJS)'],
 ['Embroidery Studio', 'Embroidery Studio (StitchFoundry)'],
 ['Stitch Converter', 'Stitch Converter (tsembroidery)'],
 ['Image Editor', 'Image Editor (Filerobot)'],
 ['diagrams.net', 'Diagram Editor (diagrams.net)'],
 ['Excalidraw', 'Sketch Board (Excalidraw)'],
 ['SVG-edit', 'Vector Editor (SVG-Edit)'],
 ['Kiri:Moto', 'Fabrication Studio (Kiri:Moto)'],
 ['Mesh:Tool', 'Mesh Editor (Mesh:Tool)'],
 ['G-code Preview', 'G-code Viewer (G-code Preview)'],
 ['Replicad', 'Primitive 3D Modeler (Replicad)'],
 ['jSketcher', 'CAD Modeler (JSketcher inspired)'],
 ['Audio Editor', 'Audio Editor (AudioMass)'],
]);

// Guests do not receive these menu entries. Explain the sign-in requirement
// without adding launch targets or assuming account permissions.
const accountApps = [
 'Classes', 'Asset Register', 'Childcare', 'Contracts',
 'CRM', 'Help Desk', 'Legal Case Management', 'Field Service',
 'Accounting', 'Cap Table', 'Expenses', 'Invoicing',
 'Point of Sale', 'Hiring', 'Shifts', 'Time Tracking',
 'Property Management', 'Records', 'Surveys', 'Workspace Wiki',
 'Turnover', 'AI Chat', 'MailCraft', 'Remote Desktop',
];

function menuPaths(host) {
 if (typeof host.desktop?.applicationItems !== 'function') return null;
 const paths = new Map();
 function collect(entries, path) {
  for (const entry of entries) {
   if (!entry.name || entry.action || entry.separator || entry.disabled || entry.name === 'End session' || entry.name === 'Linux X11') continue;
   if (entry.children) {
    collect(entry.children, [...path, entry.name]);
    continue;
   }
   if (entry.name === 'Microduck' && !host.desktop.appAvailable?.('microduck')) continue;
   const label = menuLabels.get(entry.name) || entry.name;
   paths.set(entry.name, [...path, label].join(' → '));
  }
 }
 collect(host.desktop.applicationItems(), ['Apps']);
 return paths;
}

function content(host, value) {
 const menu = menuPaths(host);
 const signed = !!host.storage?.signedInSubject?.();
 const terms = key(value).split(' ');
 const tasks = guides.map(([app, task, instructions, account]) => {
  const locked = !!account && !signed;
  const path = locked ? '' : menu?.get(app) || '';
  const access = locked ? 'Sign in to find this app.' :
    app !== 'Sign in' && menu && !path ? 'Unavailable in this desktop.' : '';
  const available = !access && app !== 'Help' && app !== 'Sign in' && typeof host.desktop?.launchEntry === 'function';
  return {app, task, instructions, path, access, available};
 }).filter(item => matches([item.app, item.task, item.instructions, item.path].join(' '), terms));
 const apps = [];
 const account = key(value) ? accountApps.filter(app => matches(app, terms) && (!signed || !menu?.has(app))) : [];
 if (menu && key(value)) {
  for (const [app, path] of menu) {
   if (guides.some(([name]) => name === app)) continue;
   if (matches(app + ' ' + path, terms)) apps.push(path);
  }
 }
 return {tasks, apps, account};
}

function guideSearch(host, signal) {
 const {make} = host.ui;
 const owner = host.storage?.signedInSubject?.();
 const section = make('section', '');
 section.setAttribute('aria-label', 'Quick guides');
 const label = make('label', '', 'Search quick guides');
 label.style.cssText = 'display:block;font-weight:bold';
 const search = make('input', '');
 search.type = 'search';
 search.maxLength = 100;
 search.setAttribute('aria-label', 'Search quick guides');
 search.style.cssText = 'display:block;margin-top:4px;width:100%;max-width:34em;min-height:44px;padding:8px;box-sizing:border-box;font-size:16px;color:FieldText;background:Field';
 const status = make('p', '');
 status.setAttribute('role', 'status');
 const clear = make('button', '', 'Clear search');
 clear.type = 'button';
 const buttonStyle = 'min-height:44px;color:ButtonText;background:ButtonFace;cursor:pointer;margin-block:4px';
 clear.style.cssText = buttonStyle;
 const locations = make('section', '');
 locations.hidden = true;
 label.append(search);
 section.append(label, clear, status, locations);
 const rows = guides.map(([app, task, instructions]) => {
  const row = make('details', '');
  const summary = make('summary', '', app + ' — ' + task);
  const title = summary.textContent;
  summary.style.cssText = 'cursor:pointer;min-height:44px;box-sizing:border-box;padding:10px 0;font-weight:bold';
  const access = make('p', '');
  row.append(summary, access, make('p', '', instructions));
  const open = make('button', '', 'Open ' + app);
  open.type = 'button';
  open.style.cssText = buttonStyle;
  open.addEventListener('click', () => {
   if (open.hidden || row.hidden) return;
   if (host.storage?.signedInSubject?.() !== owner) {
    filter();
    status.textContent = 'The account changed. Reopen Help from the Apps menu.';
    return;
   }
   const current = content(host, '').tasks.find(item => item.app === app);
   if (!current.available) {
    filter();
    status.textContent = current.access || 'Use the Apps menu to choose an available app.';
    return;
   }
   host.desktop.launchEntry({name:app});
  }, {signal});
  row.append(open);
  section.append(row);
  return {app, row, access, open, summary, title};
 });
 function filter() {
  const {tasks, apps, account} = content(host, search.value);
  for (const {app, row, access, open, summary, title} of rows) {
   const item = tasks.find(result => result.app === app);
   row.hidden = !item;
   if (!item) continue;
   summary.textContent = title + (item.access ? ' · ' + item.access : '');
   access.textContent = item.path;
   if (item.access) access.textContent = host.storage?.signedInSubject?.() ?
    'Check your account access before looking for this app.' :
    'Choose Sign in from the account menu. Some apps also require account access.';
   access.hidden = !access.textContent;
   open.hidden = !item.available;
  }
  locations.hidden = !apps.length && !account.length;
  if (!locations.hidden) {
   const nodes = [];
   if (account.length) {
    const names = account.join(', ');
    nodes.push(make('p', '', host.storage?.signedInSubject?.() ?
     'Unavailable in this account menu. Check your access to ' + names + '.' :
     'Sign in to find ' + names + ' in the Apps menu. Some apps also require account access.'));
   }
   if (apps.length) {
    const list = make('ul', '');
    for (const path of apps) list.append(make('li', '', path));
    nodes.push(make('h3', '', 'Where to find these apps'), list);
   }
   locations.replaceChildren(...nodes);
  }
  clear.hidden = !search.value;
  const counts = [];
  if (tasks.length) counts.push(tasks.length + (tasks.length === 1 ? ' guide' : ' guides'));
  if (account.length) counts.push(account.length + ' with limited access');
  if (apps.length) counts.push(apps.length + (apps.length === 1 ? ' menu path' : ' menu paths'));
  status.textContent = counts.join(' · ') || 'No guide found. Try “Files” or “forecast”, or clear the search.';
 }
 function reset() {
  search.value = '';
  filter();
  search.focus();
 }
 clear.addEventListener('click', reset, {signal});
 search.addEventListener('input', filter, {signal});
 search.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Escape' && search.value) {
   event.preventDefault();
   event.stopPropagation();
   reset();
  } else if (event.key === 'Enter' && key(search.value)) {
   const visible = rows.filter(item => !item.row.hidden);
   if (visible.length !== 1 || !locations.hidden) return;
   event.preventDefault();
   visible[0].row.open = true;
   visible[0].summary.focus();
  }
 }, {signal});
 filter();
 if (owner && host.commands?.register) {
  const unregister = host.commands.register({
   id:'find-help',
   description:'Find quick guides and visible menu paths by app or task. This does not open any app.',
   parameters:{query:'1 to 100 characters'},
  }, args => {
   if (signal.aborted || host.storage.signedInSubject() !== owner) throw Error('The account or Help window changed.');
   if (!args || Array.isArray(args) || Object.keys(args).length !== 1 || typeof args.query !== 'string' ||
       !key(args.query) || args.query.length > 100) throw TypeError('Enter an app or task in up to 100 characters.');
   return content(host, args.query);
  });
  signal.addEventListener('abort', () => unregister?.(), {once:true});
 }
 return section;
}

export function mount(host){
 const events = new AbortController();
 const body=host.ui.make('div','window-content help-content');
 body.style.overflowWrap='anywhere';
 const contact=host.ui.make('p','','This is a beta service. For help or feedback, email ');
 const email=host.ui.make('a','','dflanag3@students.kennesaw.edu');
 email.href='mailto:dflanag3@students.kennesaw.edu';contact.append(email,'.');
 const cad=host.ui.make('p','','Special thanks to the creators of JSketcher for building a browser-based CAD tool before large language models became widely available and showing me what browsers can do well.');
 const internet=host.ui.make('p','','I also thank the researchers and engineers at ARPA and DARPA, in universities, and in industry who built ARPANET and the early Internet. From 1997 through 2011, I learned from the online tools and communities that grew from that work.');
 const kernels=host.ui.make('p','','Open CAD kernels such as USD BRep give us more ways to build on that work. Special thanks to Jensen Huang for championing CUDA and making GPU computing more accessible.');
 const projectCredits=host.ui.make('ul','');
 for(const credit of [
  'SolidCraft by bherbruck',
  'LightCraft Classic by emmertex',
  'MailCraft by UCS Care Group',
  'Honeydew and Paint.RS by daijro',
  'SubCraft by Aalzard',
  'PaintCraft by replicraft',
  'Picasso Suite by fabox-os',
  'Retake (based on Altered Audio Editor) by The GeekCast Radio Network',
  'Align by FedyaLight',
  'FireCraft by aliasfoxkde',
  'MatCraft by NibrasAz7',
  'Transit by transit-audio',
  'OxiGuitar by Mateus Rocha de Paula',
  'MixStudio by soulspin',
  'ProCraft by artcraft-android',
  'TraceDraw by tracedraw',
  'EarthCraft by therichronicles and PixelSoftwareStudios',
  'ClothCraft by erythrofr',
  'TextCraft by cmspeedau',
  'PixelCraft by asad-albadi',
  'HumanMotionCraft by YalKouassi',
  'OxyBrush by crisprintsstuff',
 ]) projectCredits.append(host.ui.make('li','',credit));
 body.append(
  host.ui.make('h2','','Desktop help'),
  host.ui.make('p','','Try Files, forecast or GPU. To return, minimize the current window and choose Apps → Help.'),
  guideSearch(host, events.signal),
  contact,
  host.ui.make('p','','Terminal can mount My files as your Linux home. Your guest workspace is temporary. Keep a copy of important work before leaving.'),
  host.ui.make('h2','','Open-source credits'),
  host.ui.make('p','','Open-source apps by ArtCraft, along with these independent projects'),
  projectCredits,
  host.ui.make('p','','Codex and I pulled WebOS together quickly, building on the quality open-source work of thousands of contributors. The Git histories of its 131 projects and components record 4,951 contributor credits, counted once per contributor per project.'),
  host.ui.make('p','','Thank you to everyone who created, maintained, tested, documented, and shared the tools WebOS builds on.'),
  cad,
  kernels,
  internet,
  host.ui.make('p','','Thank you to Brian Benton and Richard Gesick for teaching me about rapid design, solid logic, and logging.'),
  host.ui.make('p','','I’m excited to build a future where people everywhere can create with these tools and improve them. WebOS is a first step. Open-source developers can put excellent tools in more people’s hands.'),
  host.ui.make('h2','','Report an issue'),
  host.ui.make('p','','Email the WebOS support address above with the app name, the steps that reproduce the issue, and what you expected to happen.')
 );
 return {element:body,dispose(){events.abort();}};
}
