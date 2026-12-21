import './build.mjs';
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { networkInterfaces } from 'node:os';

const root = resolve('dist');
const port = Number(process.env.PORT || 5173);
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png', '.txt':'text/plain; charset=utf-8' };
const server = createServer((req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    let file = resolve(root,'.'+decodeURIComponent(url.pathname));
    if (file !== root && !file.startsWith(root+sep)) throw Error('Invalid path');
    if (statSync(file).isDirectory()) file = resolve(file,'index.html');
    const data = readFileSync(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)] || 'application/octet-stream','Cache-Control':'no-cache'});
    res.end(req.method==='HEAD' ? undefined : data);
  } catch {
    res.writeHead(404,{'Content-Type':mime['.html']});
    res.end(readFileSync(resolve(root,'404.html')));
  }
});
server.on('error', err => {
  console.error(err.code === 'EADDRINUSE' ? 'Port already in use. Stop the other server or set PORT to a different number.' : err.message);
  process.exitCode = 1;
});
server.listen(port,'0.0.0.0',() => {
  const actual = server.address().port;
  let ips = [];
  try { ips = [...new Set(Object.values(networkInterfaces()).flat().filter(n=>n && !n.internal && (n.family==='IPv4'||n.family===4)).map(n=>n.address))]; } catch { /* network enumeration can be restricted */ }
  console.log('\n  Village Learning Center preview is running\n');
  console.log('  Local:   http://localhost:'+actual+'/');
  for (const ip of ips) console.log('  Network: http://'+ip+':'+actual+'/');
  if (!ips.length) console.log('  Network: IP not detected. Use your computer’s LAN IPv4 address with port '+actual+'.');
  console.log('\n  Use a trusted local network; press Ctrl+C to stop.\n');
});
