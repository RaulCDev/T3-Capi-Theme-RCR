import {readFileSync,writeFileSync} from 'node:fs';

const here=name=>new URL(name,import.meta.url);
let source=readFileSync(here('rcr-t3-capi.mjs'),'utf8').replaceAll('\r\n','\n');
source=source.slice(0,source.indexOf('const local=name'));
source=source.replace(' return png(width,height,pixels)\n}',' return {width,height,pixels}\n}');
source+='\nexport {makeAtlas,png};';
const {makeAtlas,png}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));

const atlas=makeAtlas(),W=116*60,H=76,pixels=new Uint32Array(W*H);
for(let f=0;f<60;f++)for(let y=0;y<76;y++)for(let x=0;x<116;x++)
 pixels[y*W+f*116+x]=atlas.pixels[(480+y)*atlas.width+f*192+36+x];
const image=png(W,H,pixels);

const theme=JSON.parse(readFileSync(here('rcr-t3-capi.json'),'utf8'));
const replaceOnce=(from,to)=>{
 const count=theme.css.split(from).length-1;
 if(count!==1)throw Error(`${count} x ${from}`);
 theme.css=theme.css.replace(from,()=>to);
};
replaceOnce('var(--theme-background-image, none)','url("data:image/png;base64,'+image.toString('base64')+'")');
replaceOnce('-18px; }','0; }');
replaceOnce('-5778px','-3480px');
replaceOnce('7296px 360px','3480px 38px');
replaceOnce('-18px -240px','0 0');
writeFileSync(here('rcr-t3-capi-importar.json'),JSON.stringify(theme,null,2)+'\n');
