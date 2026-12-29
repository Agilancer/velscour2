// One desktop runs the game and this LAN-only switch. No account, database or Internet rendezvous.
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, extname } from 'node:path';
import { stat, realpath } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { WebSocketServer } from 'ws';
import multicast from 'multicast-dns';
import { PORT, VERSION, ALIAS, LIMIT, loopback, localIP, input } from '../../src/lan/protocol.js';
import { ORDER } from '../../src/data/classes.js';
import { clean } from '../../src/data/names.js';

const root = fileURLToPath(new URL('../../',import.meta.url));
const interfaces = () => Object.values(networkInterfaces()).flat().filter(n => n.family === 'IPv4' && !n.internal && localIP(n.address));
const mime = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.woff2':'font/woff2', '.webp':'image/webp', '.mp3':'audio/mpeg', '.png':'image/png', '.webmanifest':'application/manifest+json', '.wasm':'application/wasm' };
function allowed(origin, host, port) {
  return origin === 'http://' + host || origin === 'https://agilancer.github.io' ||
    origin === 'http://localhost:' + port || origin === 'http://127.0.0.1:' + port;
}
async function serve(req,res) {
  const path = new URL(req.url,'http://localhost').pathname;
  let file = path === '/' ? 'index.html' : path.slice(1);
  if (/^noble\/(hashes|ciphers)\/[\w.-]+\.js$/.test(file)) file = 'tools/lan/node_modules/@' + file;
  else if (!/^(index\.html|manifest\.webmanifest|sw\.js|(assets|css|src|vendor)\/[\w./-]+)$/.test(file)) throw Error();
  if (file.split('/').some(part => part.startsWith('.'))) throw Error();
  const name = resolve(root,file);
  if (await realpath(name) !== name) throw Error();
  const s = await stat(name);
  if (!s.isFile()) throw Error();
  const headers = { 'Content-Type':mime[extname(name)] || 'application/octet-stream', 'Last-Modified':s.mtime.toUTCString(), 'X-Content-Type-Options':'nosniff',
    'Cache-Control': file.startsWith('assets/') && /(?:^|; )v2keep=yes(?:;|$)/.test(req.headers.cookie || '') ? 'private, max-age=86400' : 'no-cache', 'Content-Length':s.size };
  if (req.headers['if-modified-since'] === headers['Last-Modified']) return res.writeHead(304).end();
  res.writeHead(200,headers);
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(name);
  res.on('close',()=>stream.destroy());
  stream.on('error',()=>res.destroy()).pipe(res);
}
// Announce one stable A record, replying with the address on the querier's subnet.
function advertise(nics) {
  if (!nics.length) return;
  const dns = multicast({ ttl:255, loopback:true });
  const answer = n => ({ name:ALIAS, type:'A', ttl:10, data:n.address, flush:true });
  const announce = () => dns.respond({ answers:nics.map(answer) });
  dns.on('error',e => console.warn('Discovery unavailable. Join by IP.', e.message));
  dns.on('ready',announce);
  dns.on('query',({ questions }, peer) => {
    if (!questions.some(q=>q.name.toLowerCase() === ALIAS && ['A','ANY'].includes(q.type))) return;
    const nic = nics.find(n => n.address.split('.').every((p,i) => ((p ^ peer.address.split('.')[i]) & n.netmask.split('.')[i]) === 0));
    if (nic) dns.respond({answers:[answer(nic)]});
  });
  const timer = setInterval(announce,8000);
  return () => { clearInterval(timer); dns.destroy(); };
}

export async function launch({ port=PORT, discover=true, bind='0.0.0.0' }={}) {
  let nics = [];
  try { nics = interfaces(); } catch { console.warn("Cannot list network interfaces. Only loopback is available."); }
  const ips = nics.map(n=>n.address);
  const safe = req => {
    const ip = req.socket.remoteAddress;
    return (loopback(ip) || localIP(ip)) && ['localhost','127.0.0.1',ALIAS,...ips].some(h=>req.headers.host === h + ':' + port);
  };
  const server = createServer((req,res) => {
    if (!safe(req) || !['GET','HEAD'].includes(req.method)) return res.writeHead(403).end();
    serve(req,res).catch(()=>res.writeHead(404).end());
  });
  const sockets = new WebSocketServer({noServer:true,maxPayload:128*1024,perMessageDeflate:false});
  server.on('upgrade',(req,stream,head)=>{
    if (!safe(req) || !(allowed(req.headers.origin,req.headers.host,port) || [ALIAS,...ips].some(h=>req.headers.origin==='http://'+h+':'+port)) || req.url !== '/party' || sockets.clients.size >= 24) return stream.destroy();
    sockets.handleUpgrade(req,stream,head,ws=>sockets.emit('connection',ws,req));
  });
  const seats = new Map();
  let world, stopDNS;
  const send = (ws,m,encoded) => {
    if (ws?.readyState !== 1) return;
    if (ws.bufferedAmount > 512*1024) return ws.terminate();
    if (ws.bufferedAmount > 64*1024 && m.type === 'frame') return;
    ws.send(encoded || JSON.stringify(m));
  };
  const cast = (msg,except) => {
    const encoded=JSON.stringify(msg);
    for (const p of seats.values()) if (p.id !== except) send(p.ws,msg,encoded);
  };
  const roster = () => cast({type:'list',players:[...seats.values()].map(({id,hero,ws})=>({id,hero,online:!!ws}))});
  function remove(p) {
    clearTimeout(p.timeout);
    seats.delete(p.id);
    if (!p.id) {
      stopDNS?.(); stopDNS = world = null;
      for (const guest of seats.values()) { clearTimeout(guest.timeout); guest.ws?.close(4001,'The host left the party.'); }
      seats.clear();
    } else roster();
  }
  sockets.on('connection',(ws,req)=>{
    ws._socket.setNoDelay(true);
    let player, budget=80, last=Date.now(), expired=false;
    const handshake = setTimeout(()=>ws.close(4003,'No greeting.'),5000);
    ws.alive = true;
    ws.on('pong',()=>{ ws.alive = true; });
    ws.on('error',()=>ws.terminate());
    ws.on('message',(data,binary)=>{
      if (expired || ws.readyState !== 1) return;
      const now=Date.now();
      budget=Math.min(80,budget+(now-last)*.055)-1; last=now;
      if (binary || budget < 0 || (player?.id !== 0 && data.length > 768)) return ws.close(4003,'Invalid traffic.');
      let m;
      try { m=JSON.parse(data); } catch { return ws.close(4003,'Bad message.'); }
      if (typeof m?.type !== 'string') return ws.close(4003,'Bad message.');
      if (!player) {
        if (m.type !== 'hello' || m.version !== VERSION) return ws.close(4003,'Update the game on both devices.');
        const desktop = loopback(req.socket.remoteAddress);
        let p;
        if (m.resume) {
          p = [...seats.values()].find(q=>q.token === m.resume);
          if (!p || (!p.id && !desktop)) return ws.close(4001,'Your seat has expired.');
          clearTimeout(p.timeout); p.ws?.terminate();
        } else {
          if (m.host && (!desktop || seats.has(0))) return ws.close(4002,'Host from the desktop running the LAN helper.');
          if (!m.host && !seats.get(0)?.ws) return ws.close(4002,'Waiting for the desktop to host.');
          if (seats.size >= LIMIT) return ws.close(4002,'The party is full.');
          let id = 0;
          while (seats.has(id)) id++;
          p = { id, token:randomBytes(24).toString('hex'), hero:null, seq:0 };
          seats.set(id,p);
          if (!id && discover) stopDNS=advertise(nics);
        }
        player=p; p.ws=ws; clearTimeout(handshake);
        send(ws,{type:'seat',id:p.id,token:p.token,ips});
        roster(); if (world && p.id) send(ws,world);
        return;
      }
      const p=player;
      if (p.ws !== ws) return;
      if (m.type === 'leave') { expired=true; remove(p); return ws.close(); }
      if (m.type === 'ping') return send(ws,{type:'pong',at:Number(m.at)});
      if (m.type === 'hero' && !p.hero && ORDER.includes(m.cls)) {
        p.hero={ cls:m.cls,name:(typeof m.name==='string' && clean(m.name))||m.cls,build:typeof m.build === 'string' && m.build.startsWith(m.cls+'.b') && /^\w+\.b\d{1,2}$/.test(m.build) ? m.build : null };
        return roster();
      }
      if (p.id) {
        const cmd = m.type === 'input' && p.hero && input(m);
        if (cmd && cmd.seq > p.seq && cmd.epoch === world?.epoch) {
          p.seq=cmd.seq; send(seats.get(0)?.ws,{...cmd,id:p.id});
        }
        return;
      }
      if (m.type === 'world') world=m;
      if (['frame','world','event','pause'].includes(m.type)) cast(m,0);
    });
    ws.on('close',()=>{
      clearTimeout(handshake);
      if (expired || !player || player.ws !== ws || seats.get(player.id)!==player) return;
      player.ws=null;
      player.timeout=setTimeout(()=>remove(player),20000);
      roster();
    });
  });
  await new Promise((ok,no)=>server.once('error',no).listen(port,bind,ok));
  port=server.address().port;
  const heartbeat=setInterval(()=>{
    for (const ws of sockets.clients) { if (!ws.alive) ws.terminate(); else { ws.alive=false; ws.ping(); } }
  },5000);
  return {port,ips,close(){
    clearInterval(heartbeat); stopDNS?.();
    for (const p of seats.values()) clearTimeout(p.timeout);
    seats.clear();
    for (const ws of sockets.clients) ws.terminate();
    sockets.close(); server.close();
  }};
}

if (resolve(process.argv[1]||'') === fileURLToPath(import.meta.url)) {
  const {ips}=await launch();
  console.log('Velscour 2  •  Open http://127.0.0.1:'+PORT+' on this desktop and choose Host.\nGuests on trusted Wi-Fi can open',ips.map(ip=>'http://'+ip+':'+PORT).join(' or ') || '(no private IPv4 address found)', '\nPress Ctrl+C to stop.');
}
