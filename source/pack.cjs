// Build the offline edition from this directory's local files.
const fs=require('fs'),path=require('path');
const folder=process.argv[2]?path.resolve(process.argv[2]):__dirname;
const out=process.argv[3]?path.resolve(process.argv[3]):path.resolve(folder,'../index.html');
const read=p=>fs.readFileSync(path.join(folder,p),'utf8');
const uri=(p,mime)=>'data:'+mime+';base64,'+fs.readFileSync(path.join(folder,p)).toString('base64');
let html=read('index.html');
const assets={};
for(const [dir,mime] of [['images','image/webp'],['audio','audio/wav'],['mouth','image/svg+xml']]){
  const dict=assets[dir]={};
  for(const name of fs.readdirSync(path.join(folder,'assets',dir)))dict[name.split('.')[0]]=uri('assets/'+dir+'/'+name,name.endsWith('.mp3')?'audio/mpeg':mime)
}
html=html.replace('assets/images/face.webp',assets.images.face).replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,p)=>'<style>'+read(p).replace(/lib\/(?:nunito|noto-sc)\.woff2/g,f=>uri(f,'font/woff2'))+'</style>');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,p)=>{
  let code=read(p);
  if(p==='scripts/app.js'){
    code=code.replace('assets/images/${key}.webp','${embedded.images[key]}')
  }
  return '<script>\n'+code.replace(/<\/script/gi,'<\\/script')+'\n</script>'
});
html=html.replace('<body>',()=>'<body>\n<script>const embedded='+JSON.stringify(assets)+';</script>');
const provenance=JSON.parse(read('resources.json'));
const credits=['Three.js',read('lib/three-LICENSE.txt'),'Nunito',read('lib/nunito-LICENSE.txt'),'Noto Sans SC (character subset)',read('lib/noto-sc-LICENSE.txt'),
  'Naive Icons',read('lib/naive-icons-LICENSE.txt'),'Animal Island UI',read('lib/animal-island-ui-LICENSE.txt'),
  'ZuodaoTech / everyone-can-use-english · 一千小时 · https://github.com/'+provenance.repo+'/tree/'+provenance.commit+'/1000-hours',
  'See the source notes and resources.json for the original audio & SVG filenames, hashes and third-party attributions.',
  read('lib/everyone-can-use-english-LICENSE.txt')].join('\n');
html=html.replace('</head>',()=>'<script type="text/plain" id="credits">\n'+credits+'\n</script>\n</head>');
if(/(href|src)="(assets|scripts|lib)\//.test(html))throw Error('external dependencies');
fs.writeFileSync(out,html,'utf8');
console.log('Portable HTML',out,fs.statSync(out).size)

