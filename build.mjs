// Offline rebuild from World Bank WDI API snapshots retrieved 2026-12-10.
// Licence/source terms are documented in README.md; raw bytes in archive/.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
for(const e of JSON.parse(fs.readFileSync('archive/manifest.json'))){const b=fs.readFileSync(e.file);assert.equal(b.length,e.bytes);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),e.sha256);}
function read(name){const d=JSON.parse(fs.readFileSync(`archive/${name}.json`));assert.equal(Number(d[0].pages),1);assert.equal(d[1].length,Number(d[0].total));return d;}
const countries=read('countries')[1].filter(r=>r.region.id!=='NA');
const countryBy2=new Map(countries.map(r=>[r.iso2Code,r]));assert.equal(countryBy2.size,countries.length);
const columns={'spending-ppp':['SH.XPD.CHEX.PP.CD','health_spending_per_person_ppp'],'spending-gdp':['SH.XPD.CHEX.GD.ZS','health_spending_pct_gdp'],'life-expectancy':['SP.DYN.LE00.IN','life_expectancy_years']};
const table=new Map(),versions=new Set();
for(const [file,[id,col]] of Object.entries(columns)){
 const [meta,values]=read(file);versions.add(meta.lastupdated);const seen=new Set();
 for(const r of values){
  assert.equal(r.indicator.id,id);assert.equal(r.unit,'');assert.equal(r.obs_status,'');
  const country=countryBy2.get(r.country.id);if(!country)continue;
  assert.equal(r.countryiso3code,country.id);const year=Number(r.date);assert(year>=2000&&year<=2025);
  const key=`${country.id}/${year}`;assert(!seen.has(key),`Duplicate ${key}`);seen.add(key);
  if(r.value===null)continue;assert(Number.isFinite(r.value));assert(r.value>=0);
  if(col==='life_expectancy_years')assert(r.value<=120);
  if(col==='health_spending_pct_gdp')assert(r.value<=100);
  if(!table.has(key))table.set(key,{country_code:country.id,country:country.name,year,health_spending_per_person_ppp:'',health_spending_pct_gdp:'',life_expectancy_years:''});
  table.get(key)[col]=r.value;
 }
}
assert.equal(versions.size,1,'WDI versions differ');
const rows=[...table.values()].sort((a,b)=>a.country_code.localeCompare(b.country_code)||a.year-b.year);
assert(rows.length>4000);
const fields=['country_code','country','year',...Object.values(columns).map(x=>x[1])];
function csv(rows,fields){const cell=v=>{const s=String(v??'');return /[",\n\r]/.test(s)?`"${s.replaceAll('"','""')}"`:s;};return [fields,...rows.map(r=>fields.map(k=>r[k]))].map(r=>r.map(cell).join(',')).join('\n')+'\n';}
fs.mkdirSync('data',{recursive:true});fs.writeFileSync('data/country-year.csv',csv(rows,fields));
const paired=rows.filter(r=>r.health_spending_per_person_ppp!==''&&r.life_expectancy_years!=='');
const counts=new Map();for(const r of paired)counts.set(r.year,(counts.get(r.year)||0)+1);
const latest=Math.max(...[...counts].filter(([year,n])=>n>=100).map(([year])=>year));fs.writeFileSync('data/comparison.csv',csv(paired.filter(r=>r.year===latest),fields));
const selected=['USA','CAN','GBR','DEU','FRA','JPN'];
fs.writeFileSync('data/selected-countries.csv',csv(rows.filter(r=>selected.includes(r.country_code)),fields));
console.log(JSON.stringify({rows:rows.length,countries:new Set(rows.map(r=>r.country_code)).size,years:[Math.min(...rows.map(r=>r.year)),Math.max(...rows.map(r=>r.year))],latestPairedYear:latest,latestPairedCountries:paired.filter(r=>r.year===latest).length,comparison:paired.filter(r=>r.year===latest&&selected.includes(r.country_code))},null,2));
