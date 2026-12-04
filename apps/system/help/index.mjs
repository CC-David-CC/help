export function mount(host){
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
 return {element:body,dispose(){}};
}
