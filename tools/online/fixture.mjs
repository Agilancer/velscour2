// Temporary PHP site with isolated SQLite storage and a local test mailbox.
// Run with the PHP CLI (8.1+, PDO SQLite). No mail or API traffic leaves the machine.
import { spawn } from 'node:child_process';
import { mkdtempSync,mkdirSync,copyFileSync,writeFileSync,readFileSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export async function fixture() {
  const tmp=mkdtempSync(join(tmpdir(),'v2test-')),root=join(tmp,'public'),mail=join(tmp,'outbox');
  mkdirSync(root);
  copyFileSync(new URL('index.php',import.meta.url),join(root,'index.php'));
  writeFileSync(join(tmp,'sendmail'),'#!/bin/sh\ncat >> "'+mail+'"\n',{mode:0o700});
  const child=spawn(process.env.PHP||'php',['-d','sendmail_path='+join(tmp,'sendmail'),'-S','127.0.0.1:0','-t',root]);
  const close=()=>{child.kill();rmSync(tmp,{recursive:true,force:true});};
  const url=await new Promise((ok,bad)=>{
    child.on('error',bad); child.on('exit',()=>bad(Error('PHP server stopped.')));
    child.stderr.on('data',chunk=>{
      const host=String(chunk).match(/http:\/\/127\.0\.0\.1:\d+/);
      if (host) ok(host[0]+'/index.php');
    });
  }).catch(e=>{close();throw e;});
  const request=body=>fetch(url,{method:'POST',body,headers:{Origin:'https://agilancer.github.io'}});
  const pin=email=>readFileSync(mail,'utf8').split('To: '+email).at(-1).match(/code is (\d{8})/)[1];
  return {close,request,pin,url};
}
