const guides = [
 ['Files', 'Keep a copy of a guest file',
  'Guest files are temporary. In Files, select a file and choose Download to keep a copy on your device. Use Upload to bring it back.'],
 ['Text Editor', 'Write and reopen a note',
  'Type your note, choose Save As and enter a name such as Notes.txt. Choose Save. In Files, select the saved note, then choose Open.'],
 ['Calculator', 'Check an expression',
  'Choose DEG for degrees. Enter sin(30)+sqrt(81) and press Enter. The result should be 9.5. Check the angle setting if your result differs.'],
 ['Weather Maps', 'Find a local forecast',
  'Search for a place or enter coordinates such as 33.749, -84.388. Choose a result to see the forecast. Use the zoom buttons or pinch on a phone. If a layer is unavailable, the point forecast can still work.'],
 ['Stitch Converter', 'Preview embroidery',
  'Choose Heart example, set the design size in millimeters and choose Create stitch preview. Save artwork to keep the editable SVG. Use Save machine file to export stitches separately. Check the hoop and thread order before sewing.'],
];

function guideSearch(host, signal) {
 const {make} = host.ui;
 const section = make('section', '');
 section.setAttribute('aria-label', 'Quick guides');
 const label = make('label', '', 'Search quick guides');
 label.style.cssText = 'display:block;font-weight:bold';
 const search = make('input', '');
 search.type = 'search';
 search.setAttribute('aria-label', 'Search quick guides');
 search.placeholder = 'Try Files or forecast';
 search.style.cssText = 'display:block;margin-top:4px;width:100%;max-width:34em;min-height:44px;padding:8px;box-sizing:border-box;font-size:16px';
 const status = make('p', '');
 status.setAttribute('role', 'status');
 const clear = make('button', '', 'Clear search');
 clear.type = 'button';
 const buttonStyle = 'min-height:44px;color:ButtonText;background:ButtonFace;cursor:pointer;margin-block:4px';
 clear.style.cssText = buttonStyle;
 label.append(search);
 section.append(label, clear, status);
 const rows = guides.map(([app, task, instructions]) => {
  const row = make('details', '');
  const summary = make('summary', '', app + ' — ' + task);
  summary.style.cssText = 'cursor:pointer;min-height:44px;box-sizing:border-box;padding:10px 0;font-weight:bold';
  row.append(summary, make('p', '', instructions));
  if (typeof host.desktop?.launchEntry === 'function') {
   const open = make('button', '', 'Open ' + app);
   open.type = 'button';
   open.style.cssText = buttonStyle;
   open.addEventListener('click', () => host.desktop.launchEntry({name:app}), {signal});
   row.append(open);
  }
  section.append(row);
  return {row, text:[app, task, instructions].join(' ').toLowerCase()};
 });
 function filter() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  for (const {row, text} of rows) {
   row.hidden = !terms.every(term => text.includes(term));
   if (!row.hidden) count++;
  }
  clear.hidden = !search.value;
  status.textContent = count ? count + (count === 1 ? ' guide' : ' guides') : 'No guide found. Try “Files” or “forecast”, or clear the search.';
 }
 function reset() {
  search.value = '';
  filter();
  search.focus();
 }
 clear.addEventListener('click', reset, {signal});
 search.addEventListener('input', filter, {signal});
 search.addEventListener('keydown', event => {
  if (event.key === 'Escape' && search.value) {
   event.preventDefault();
   reset();
  }
 }, {signal});
 filter();
 return section;
}

export function mount(host){
 const events = new AbortController();
 const body=host.ui.make('div','window-content help-content');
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
  guideSearch(host, events.signal),
  contact,
  host.ui.make('p','','The Linux terminal has a separate temporary guest filesystem. Changes made there are not synchronized with your account files.'),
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
