import assert from 'node:assert/strict';import {defaultVehicle,defaultSettings,amortize,simulate} from './dist/engine.mjs';
const near=(a,b,t=.01)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
let v=defaultVehicle(),s=defaultSettings();Object.assign(v,{price:1000000,purchaseFees:0,annualKm:0,insurance:0,insuranceAfter:0,registration:0,monthlyOther:0,repairInitial:0,resaleMethod:'fixed',resaleFixed:400000,maintenance:[]});
near(simulate(v,s).netEconomic,600000);near(amortize(1000000,5,60,'addon').interest,250000);near(amortize(1000000,5,60,'addon').payment,20833.333333);near(amortize(1000000,0,60).interest,0);
near(simulate({...v,kind:'keep'},s).netEconomic,600000);near(simulate({...v,kind:'keep'},s).total,-400000);
let financed={...v,payment:'loan',down:0,rate:0,loanTerm:60};near(simulate(financed,s).total,600000);near(simulate(financed,{...s,years:1}).settlement,800000);near(simulate(financed,{...s,years:1}).total,600000);
let no={...v,kind:'no-car',monthlyOther:1000,otherInflation:0};near(simulate(no,{...s,years:1,discount:0}).total,12000);near(simulate(v,{...s,discount:0}).pv,600000);assert.equal(simulate(v,s).costPerKm,null);
let fuel={...v,annualKm:12000,cityEfficiency:10,highwayEfficiency:20,cityShare:50,fuelPrice:50};near(simulate(fuel,{...s,years:1}).breakdown.Energy,45000);
let ev={...fuel,powertrain:'Electric',kwhPer100:20,chargingEfficiency:80,homeShare:100,homePrice:10};near(simulate(ev,{...s,years:1}).breakdown.Energy,30000);
let service={...v,annualKm:12000,maintenance:[{name:'Oil',cost:1000,km:6000,months:12,lastKm:0,lastMonths:0}]};near(simulate(service,{...s,years:1}).breakdown.Maintenance,2000);
assert.throws(()=>simulate({...v,cityEfficiency:0},s));assert.ok(simulate(v,s,'high').pv>simulate(v,s,'low').pv);near(amortize(1000000,5,60,'addon').rows.at(-1).balance,0);
console.log('18 financial assertions passed');
let service2={...v,annualKm:72000,maintenance:[{name:'Oil',cost:1000,km:10000,months:0,lastKm:0,lastMonths:0}]};near(simulate(service2,{...s,years:1}).breakdown.Maintenance,7000);
let trade={...v,tradeProceeds:100000};near(simulate(trade,s).total,500000);near(simulate(trade,s).netEconomic,600000);
let old={...v,kind:'keep',existingBalance:200000,existingPayment:4000,existingMonths:60};near(simulate(old,s).netEconomic,640000);
let phev={...fuel,powertrain:'Plug-in hybrid',electricShare:50,kwhPer100:20,chargingEfficiency:80,homeShare:100,homePrice:10};near(simulate(phev,{...s,years:1}).breakdown.Energy,37500);
let d=amortize(1000000,5,60,'addon');assert.ok(d.effective>9&&d.effective<10);
console.log('Additional maintenance, trade-in, existing debt, PHEV and APR assertions passed');
const {toyotaProfiles,installToyotaProfiles}=await import('./dist/toyota-profiles.mjs');
const catalog=toyotaProfiles();assert.equal(catalog.length,5);
assert.deepEqual(catalog.map(x=>x.price),[2273000,2611000,1213000,1489000,2657000]);
for(const v of catalog)for(const years of [5,10,15,20,30])for(const scenario of ['low','expected','high'])assert.ok(Number.isFinite(simulate(v,{...s,years},scenario).pv));
const migration={vehicles:[{id:'custom',price:123}],settings:defaultSettings()};assert.ok(installToyotaProfiles(migration));assert.equal(migration.vehicles.length,6);migration.vehicles[1].price=999;migration.vehicles.pop();assert.equal(installToyotaProfiles(migration),false);assert.equal(migration.vehicles.length,5);assert.equal(migration.vehicles[1].price,999);assert.equal(installToyotaProfiles({vehicles:[],settings:{currency:'USD'}}),false);
console.log('Five Toyota presets, 75 scenario projections and non-destructive migration verified');
const {isuzuProfiles,installIsuzuProfiles,ISUZU_PROFILE_VERSION}=await import('./dist/isuzu-profiles.mjs');
const isuzus=isuzuProfiles();
assert.deepEqual(isuzus.map(v=>v.price),[1880000,2094000,2394000]);
for(const dmax of isuzus){
 assert.equal(dmax.make,'Isuzu');
 assert.equal(dmax.powertrain,'Diesel');
 assert.ok(dmax.researchSources.length>=10);
 for(const years of [5,10,15,20,30]){
  const setting={...defaultSettings(),years};
  for(const payment of ['cash','loan']){
   const profile={...dmax,payment};
   const sims=['low','expected','high'].map(scenario=>simulate(profile,setting,scenario));
   assert.ok(sims.every(r=>Number.isFinite(r.pv)&&Number.isFinite(r.monthlyAverage)));
   assert.ok(sims[0].pv<sims[1].pv&&sims[1].pv<sims[2].pv);
  }
 }
}
const prior={vehicles:toyotaProfiles(),settings:defaultSettings(),selected:['existingA','existingB']};
prior.vehicles[0].price=123456;
assert.ok(installIsuzuProfiles(prior));assert.equal(prior.vehicles.length,8);
assert.equal(prior.vehicles[0].price,123456);
assert.deepEqual(prior.selected,['existingA','existingB']);
assert.equal(prior.isuzuProfileVersion,ISUZU_PROFILE_VERSION);
prior.vehicles[5].price=1799999;prior.vehicles.pop();
assert.equal(installIsuzuProfiles(prior),false);assert.equal(prior.vehicles.length,7);
assert.equal(prior.vehicles[5].price,1799999);
const partial={vehicles:[isuzus[0]],settings:defaultSettings()};assert.ok(installIsuzuProfiles(partial));assert.equal(partial.vehicles.length,3);
assert.equal(installIsuzuProfiles({vehicles:[],settings:{currency:'USD'}}),false);
console.log('Three Isuzu presets, 90 cash/loan scenario projections and non-destructive migration verified');
