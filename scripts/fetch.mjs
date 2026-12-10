// Network-only snapshot step. No personal identifying request headers.
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
const indicators = {'spending-ppp':'SH.XPD.CHEX.PP.CD','spending-gdp':'SH.XPD.CHEX.GD.ZS','life-expectancy':'SP.DYN.LE00.IN'};
await fs.mkdir('archive',{recursive:true});
const entries=[];
async function snapshot(name,url){
 const file=`archive/${name}.json`;
 let bytes;
 if(!process.argv.includes('--refresh')) bytes=await fs.readFile(file).catch(()=>null);
 if(!bytes){
  for(let n=0;n<3;n++){
   try{const r=await fetch(url,{headers:{'User-Agent':'DataHub-dataset-builder'},signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error(`HTTP ${r.status}`);bytes=Buffer.from(await r.arrayBuffer());JSON.parse(bytes);break;}
   catch(e){if(n===2)throw e;await new Promise(r=>setTimeout(r,2000));}
  }
  await fs.writeFile(file,bytes);
 }
 const d=JSON.parse(bytes);if(!Array.isArray(d)||!Array.isArray(d[1])||Number(d[0].pages)!==1||d[1].length!==Number(d[0].total))throw Error(`Incomplete ${file}`);
 entries.push({file,url,retrieved:new Date().toISOString(),bytes:bytes.length,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),lastupdated:d[0].lastupdated??null});
 console.log(`${file}: ${d[1].length} rows`);
}
await snapshot('countries','https://api.worldbank.org/v2/country?format=json&per_page=1000');
for(const [name,id] of Object.entries(indicators)){
 await snapshot(name,`https://api.worldbank.org/v2/country/all/indicator/${id}?format=json&date=2000:2025&per_page=20000&source=2`);
 await snapshot(name+'-metadata',`https://api.worldbank.org/v2/indicator/${id}?format=json&source=2`);
}
await fs.writeFile('archive/manifest.json',JSON.stringify(entries,null,2)+'\n');
