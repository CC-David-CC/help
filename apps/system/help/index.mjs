export function mount(host){
 const body=host.ui.make('div','window-content help-content');
 const contact=host.ui.make('p','','This is a beta service. For help or feedback, email ');
 const email=host.ui.make('a','','dflanag3@students.kennesaw.edu');
 email.href='mailto:dflanag3@students.kennesaw.edu';contact.append(email,'.');
 const externalLink=(label,href)=>{
  const link=host.ui.make('a','',label);
  link.href=href;
  link.target='_blank';
  link.rel='noopener noreferrer';
  return link;
 };
 const sourceLink=host.ui.make('p','','Browse the ');
 sourceLink.append(externalLink('WebOS source on GitHub','https://github.com/CC-David-CC/WebOS'),'.');
 const issues=host.ui.make('p','','If you can reproduce a bug in an upstream project, file it there and cross-post the issue link to ');
 issues.append(externalLink('WebOS Issues','https://github.com/CC-David-CC/WebOS/issues'),
  '. For WebOS integration issues, start there. I use that tracker to patch WebOS quickly and send fixes back to the appropriate upstream project as pull requests.');
 const cad=host.ui.make('p','','Special thanks to the creators of ');
 cad.append(externalLink('JSketcher','https://github.com/xibyte/jsketcher'),
  ' for building a browser-based CAD tool before large language models became widely available and showing me what browsers can do well.');
 const internet=host.ui.make('p','','I also thank the researchers and engineers at ARPA and DARPA, in universities, and in industry who built ');
 internet.append(externalLink('ARPANET and the early Internet','https://www.darpa.mil/news/features/arpanet'),
  '. From 1997 through 2011, I learned from the online tools and communities that grew from that work.');
 const kernels=host.ui.make('p','','Open CAD kernels such as ');
 kernels.append(externalLink('USD BRep','https://github.com/NVIDIA-Omniverse/usd-brep'),
  ' give us more ways to build on that work. Special thanks to Jensen Huang for championing CUDA and making GPU computing more accessible.');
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
  sourceLink,
  host.ui.make('h2','','Report an issue'),
  issues
 );
 return {element:body,dispose(){}};
}
