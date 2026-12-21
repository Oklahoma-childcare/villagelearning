import {mkdirSync,writeFileSync,cpSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {pages,render} from '../src/site.mjs';
const out=resolve('dist');rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
cpSync('public',out,{recursive:true});
for(const [path] of pages){const dir=resolve(out,'.'+path);mkdirSync(dir,{recursive:true});writeFileSync(resolve(dir,'index.html'),render(path));}
writeFileSync(resolve(out,'404.html'),render('/404/'));
writeFileSync(resolve(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log('Generated '+pages.length+' static pages in dist.');
