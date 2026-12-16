// Daten bleiben in IndexedDB auf diesem Gerät. Keine externe Datenübertragung.
const DATABASE='mein-fortschritt-daten';const STORE='records';const KEY='state';
export function initial(){return {schema:2,created:new Date().toISOString(),settings:{screenGoal:150,screenBaseline:180},checks:{},dreams:[],back:[],self:[],screen:[]}}
function connect(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DATABASE,1);request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE)};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})}
async function transact(mode,action){const db=await connect();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,mode),store=tx.objectStore(STORE),req=action(store);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();tx.onerror=()=>reject(tx.error)})}
export async function load(){return (await transact('readonly',s=>s.get(KEY)))||initial()}
export async function save(data){await transact('readwrite',s=>s.put(data,KEY))}
export function valid(data){return !!data&&data.schema===2&&Array.isArray(data.dreams)&&Array.isArray(data.back)&&Array.isArray(data.self)&&Array.isArray(data.screen)&&data.checks&&typeof data.checks==='object'&&data.settings&&typeof data.settings==='object'}
export function download(name,text,mime){const blob=new Blob([text],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
export function csv(rows){return '\ufeff'+rows.map(row=>row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(';')).join('\r\n')}
