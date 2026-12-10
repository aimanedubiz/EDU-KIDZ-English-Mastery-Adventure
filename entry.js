'use strict';

const statusLine=document.getElementById('entry-status');
const checkout=document.getElementById('checkout');
const storageKey='edu-kidz-buyer-key:'+location.pathname;
const fragment=new URLSearchParams(location.hash.slice(1)).get('access');
if(fragment)history.replaceState(null,'',location.pathname+location.search);
const savedKey=()=>{
 try{return localStorage.getItem(storageKey)}catch{return null}
};
const accessCode=fragment||savedKey();
const decodeBase64=value=>Uint8Array.from(atob(value),character=>character.charCodeAt(0));
const load=async(path,mode)=>{
 const response=await fetch(path,{referrerPolicy:'no-referrer'});
 if(!response.ok)throw new Error('Download failed');
 return response[mode]();
};
async function openGame(){
 if(!/^[A-Za-z0-9_-]{43}$/.test(accessCode||''))return;
 checkout.hidden=true;
 statusLine.textContent='Memuatkan misi dan audio game…';
 try{
  const meta=await load('release.json','json');
  const blocks=await Promise.all(meta.blocks.map(name=>load(name,'arrayBuffer')));
  const ciphertext=new Uint8Array(blocks.reduce((size,block)=>size+block.byteLength,0));
  let position=0;
  for(const block of blocks){
   ciphertext.set(new Uint8Array(block),position);
   position+=block.byteLength;
  }
  const keyBytes=decodeBase64(accessCode.replaceAll('-','+').replaceAll('_','/')+'=');
  const key=await crypto.subtle.importKey('raw',keyBytes,'AES-GCM',false,['decrypt']);
  const unlocked=await crypto.subtle.decrypt({name:'AES-GCM',iv:decodeBase64(meta.nonce)},key,ciphertext);
  const metadataLength=new DataView(unlocked).getUint32(0,true);
  const begin=4+metadataLength;
  const metadata=JSON.parse(new TextDecoder().decode(new Uint8Array(unlocked,4,metadataLength)));
  const resources=new Map();
  for(const {name,type,offset,length} of metadata){
   const file=new Blob([new Uint8Array(unlocked,begin+offset,length)],{type});
   resources.set(name,URL.createObjectURL(file));
  }
  const assetUrl=path=>resources.get(path.split('?')[0])||path;
  // Resolve local game assets to decrypted resources on this browser.
  window.ekAssetUrl=assetUrl;
  const html=await (await fetch(assetUrl('index.html'))).text();
  const page=new DOMParser().parseFromString(html,'text/html');
  const scripts=Array.from(page.scripts).map(script=>{
   const path=script.getAttribute('src');
   script.remove();
   return path;
  });
  for(const item of page.querySelectorAll('[src],[href]')){
   for(const attribute of ['src','href']){
    const value=item.getAttribute(attribute);
    if(resources.has(value))item.setAttribute(attribute,assetUrl(value));
   }
  }
  try{localStorage.setItem(storageKey,accessCode)}catch{}
  document.documentElement.lang=page.documentElement.lang;
  document.head.replaceChildren(...page.head.childNodes);
  document.body.replaceChildren(...page.body.childNodes);
  for(const path of scripts){
   const script=document.createElement('script');
   script.src=assetUrl(path);
   await new Promise((resolve,reject)=>{
    script.onload=resolve;
    script.onerror=reject;
    document.body.append(script);
   });
  }
 }catch{
  if(statusLine.isConnected){
   statusLine.textContent='Game belum dapat dibuka. Semak sambungan internet dan buka semula pautan dalam e-mel pembelian.';
   checkout.hidden=false;
  }else{
   const message=document.createElement('p');
   message.textContent='Game belum dapat dibuka. Muat semula halaman untuk cuba lagi.';
   const retry=document.createElement('button');
   retry.textContent='Muat semula';
   retry.onclick=()=>location.reload();
   document.body.replaceChildren(message,retry);
  }
 }
}
openGame();
