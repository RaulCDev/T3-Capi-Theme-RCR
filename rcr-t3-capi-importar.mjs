import {readFileSync,writeFileSync} from 'node:fs';

const here=name=>new URL(name,import.meta.url);
let source=readFileSync(here('rcr-t3-capi.mjs'),'utf8');
source=source.slice(0,source.indexOf('const local=name'));
source=source.replace(' return png(width,height,pixels)\n}',' return {width,height,pixels}\n}');
source+='\nexport {makeAtlas,png};';
const {makeAtlas,png}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));

const atlas=makeAtlas(),W=124*60,H=152,pixels=new Uint32Array(W*H);
for(const [row,x0,y0,w] of [[0,33,0,124],[76,36,480,116]])
 for(let f=0;f<60;f++)for(let y=0;y<76;y++)for(let x=0;x<w;x++)
  pixels[(row+y)*W+f*124+x]=atlas.pixels[(y0+y)*atlas.width+f*192+x0+x];
const image=png(W,H,pixels);

const theme=JSON.parse(readFileSync(here('rcr-t3-capi.json'),'utf8'));
const replaceOnce=(from,to)=>{
 const count=theme.css.split(from).length-1;
 if(count!==1)throw Error(`${count} x ${from}`);
 theme.css=theme.css.replace(from,()=>to);
};
replaceOnce('var(--theme-background-image, none)','url("data:image/png;base64,'+image.toString('base64')+'")');
replaceOnce('-33px; }','0; }');
replaceOnce('-11553px','-7440px');
replaceOnce('-18px; }','0; }');
replaceOnce('-5778px','-3720px');
replaceOnce('14592px 720px','7440px 152px');
replaceOnce('-33px 0','0 0');
replaceOnce('7296px 360px','3720px 76px');
replaceOnce('-18px -240px','0 -38px');
writeFileSync(here('rcr-t3-capi-importar.json'),JSON.stringify(theme,null,2)+'\n');
