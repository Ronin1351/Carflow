import {defaultVehicle} from './engine.mjs';

export const TOYOTA_PROFILE_VERSION = '2026-12-29';
const links = {
  prices: ['Toyota Philippines — official prices, Dec 17, 2026','https://toyota.com.ph/index.php/price-list'],
  hilux: ['Toyota Philippines — December 2026 Hilux specifications','https://www.toyota.com.ph/hilux/conquest-2-8-4x4-at'],
  corolla: ['Toyota Philippines — Corolla Altis variants','https://www.toyota.com.ph/corolla-altis'],
  camry: ['Toyota Philippines — Camry','https://toyota.com.ph/camry'],
  fuel: ['MetroFuel Tracker — Iloilo City pump-price range, Dec 28, 2026','https://metrofueltracker.com/prices/iloilo-city'],
  pms: ['Toyota Philippines — current periodic maintenance intervals','https://toyota.com.ph/service-packages/periodic-maintenance'],
  parts: ['Toyota Philippines — general component maintenance guidance','https://www.toyota.com.ph/stories/when-to-replace-parts-and-components'],
  hiluxRoad4: ['ZigWheels — 2022 Conquest 4x4 road test','https://www.zigwheels.ph/car-expert-reviews/keeping-it-real-2022-toyota-hilux-conquest-4x4'],
  hiluxRoad2: ['Philkotse — older-generation Hilux G 4x2 road test (proxy)','https://philkotse.com/car-review/toyota-hilux-2022-philippines-rv348'],
  hiluxRoadGuide: ['CarGuide — 2022 Conquest 4x4 road test','https://www.carguide.ph/2022/04/review-2022-toyota-hilux-conquest-4x4.html'],
  hiluxPms: ['CarCarePH — historical Hilux dealer PMS ranges, 2026 review','https://carcareph.com/guides/car-maintenance/toyota-hilux-maintenance-cost-philippines/'],
  corollaRoad: ['CarGuide — 2022 Corolla gasoline 1.6 / 1.8 HEV comparison','https://www.carguide.ph/2022/07/ownership-costs-compared-2022-toyota.html?m=0'],
  corollaHybridRoad: ['VISOR — Corolla Altis hybrid city/highway road test','https://visor.ph/cars/toyota-corolla-altis-1-8v-hybrid-drive-it-like-you-would-a-regular-car/'],
  camryRoad: ['CarGuide — 2025 Camry HEV road test','https://www.carguide.ph/2025/11/review-2025-toyota-camry-25-v-hev.html?m=0'],
  camryMixed: ['YugaAuto — 2025 Camry HEV mixed-driving road test','https://auto.yugatech.com/car-reviews/review-2025-toyota-camry-2-5-v-hev-staying-true-to-its-roots/'],
  hybrid: ['Toyota Philippines — HEV efficiency and 8-year battery warranty','https://toyota.com.ph/electrified/HEV'],
  battery: ['CarCarePH — hybrid PMS and replacement price limitations','https://carcareph.com/guides/car-maintenance/hybrid-car-maintenance-cost-philippines/'],
  insurance: ['eCompareMo — 2026 insurance pricing examples','https://www.ecomparemo.com/car-insurance'],
  hiluxInsurance: ['eCompareMo — Hilux insurance rate range','https://www.ecomparemo.com/car-insurance/toyota-hilux'],
  registration: ['LTO Citizen Charter — MVUC classifications','https://lto.gov.ph/wp-content/uploads/2024/05/LTO_CC_05-30-2024.pdf#page=168'],
  ctpl: ['CTPL provider — private vehicle premium','https://www.ctpl.ph/ctpl-policy'],
  hiluxResale: ['Philkotse — used Hilux asking price examples (not sale prices)','https://philkotse.com/toyota-truck-for-sale-in-bulacan'],
  corollaResale: ['Philkotse — used Corolla Altis asking price examples','https://philkotse.com/used-toyota-altis-year-2021-for-sale'],
  corollaHybridResale: ['ZigWheels — used Corolla Altis hybrid asking-price examples','https://www.zigwheels.ph/used-cars/toyota-corolla-altis%2Bunder-p2000000'],
  camryResale: ['Philkotse — used Camry HEV asking-price examples','https://philkotse.com/used-toyota-camry-hybrid-sedan-for-sale']
};
const item=(name,cost,km,months,once=false)=>({name,cost,km,months,lastKm:0,lastMonths:0,once});
const commonSources=['prices','fuel','pms','parts','insurance','registration','ctpl'];
const commonNotes=[
 'Purchase price: base-color national MSRP from Toyota Philippines, Dec 17, 2026; not a dealer quote or negotiated transaction price. MSRP already includes applicable vehicle taxes. Initial acquisition charges set to zero pending dealer quote; annual registration/CTPL is a budgeting allowance.',
 'Iloilo City fuel tracker Dec 28, 2026: regular diesel ₱72.50–79.40/L; unleaded 91 ₱67.30–70.30/L. Rounded range midpoints are used, not observed volume-weighted averages. Pump prices change.',
 '15,000 km/year, 60% city and 40% highway. Cash by default; financing terms (20% down, 60 months, 5% add-on) are illustrative, not an offer. 3% energy/other inflation, 4% maintenance inflation, 3% insurance inflation, 6% global discount default.',
 'PMS allowances average routine and larger service visits; tires, brake wear and 12V batteries are listed separately. These are cost planning estimates, not a service instruction or current Toyota dealer quote. Use the model-specific warranty booklet and local dealer service menu.',
 'Insurance is estimated at approximately 2% of base MSRP for the first five years and a lower editable premium thereafter. This is a proxy based on comparable quote ranges, not an insurance quote. Annual registration includes a budget for CTPL, inspection and fees; actual classification and any prepaid registration differ.',
 'Unknown parking, tolls, cleaning and accessories are represented by ₱1,500/month miscellaneous spending. Repair reserve is a planning assumption for unplanned wear/repairs, excluding scheduled items. Resale is a declining-balance projection, not a market valuation.'
];
function make({id,name,model,price,powertrain,city,highway,pmsCost,tires,brakes,battery,repair,dep,registration,hybridBattery,sources,notes}){
 let isHybrid=powertrain==='Hybrid',isDiesel=powertrain==='Diesel',ins=Math.round(price*.02/100)*100;
 return {...defaultVehicle(name),id,make:'Toyota',model,modelYear:'2026',condition:'New',price,discount:0,purchaseFees:0,powertrain,fuelGrade:isDiesel?'Regular diesel':'91 RON unleaded',fuelPrice:isDiesel?76:69,cityEfficiency:city,highwayEfficiency:highway,insurance:ins,insuranceAfter:Math.round(ins*.6/100)*100,registration,repairInitial:repair,repairGrowth:12,depreciation:dep,resaleFloor:5,resaleFixed:Math.round(price*(1-dep/100)**10),dataSource:'Toyota PH research, Dec 29, 2026 (MSRP verified; operating costs estimated)',researchDate:TOYOTA_PROFILE_VERSION,researchKey:id,
 maintenance:[item('Average periodic maintenance (routine + major service allowance)',pmsCost,isHybrid?10000:5000,6),item('Set of 4 tires (wear allowance)',tires,50000,60),item('Brake wear (pads and related parts allowance)',brakes,isHybrid?75000:50000,0),item('12V battery',battery,0,48)],
 extras:hybridBattery?[item('Optional hybrid traction battery replacement allowance (not a dealer quote)',hybridBattery,0,144,true)]:[],researchNotes:[...notes,...commonNotes],researchSources:[...new Set([...commonSources,...sources])].map(k=>links[k])};
}
export function toyotaProfiles(){return [
 make({id:'toyota-ph-hilux-conquest-4x2-2026',name:'Toyota Hilux Conquest 2.8 4x2 A/T',model:'Hilux Conquest 2.8 4x2 A/T',price:2273000,powertrain:'Diesel',city:10,highway:15,pmsCost:7000,tires:44000,brakes:11000,battery:9500,repair:5000,dep:10,registration:4500,sources:['hilux','hiluxRoad2','hiluxRoad4','hiluxPms','hiluxInsurance','hiluxResale'],notes:['The all-new 2026 Conquest has a 2.8L turbo diesel, 6-speed automatic; 4x2. No matched 2026 road test found. City/highway efficiency 10/15 km/L is a cautious estimate informed by the older-generation 4x2 and 4x4 tests.','PMS ₱7,000/visit is an estimate informed by older Hilux dealer ranges; 4x2 tire and wear costs estimated. Depreciation 10%/year assumes strong pickup resale, not a guaranteed retained value.']}),
 make({id:'toyota-ph-hilux-conquest-4x4-2026',name:'Toyota Hilux Conquest 2.8 4x4 A/T',model:'Hilux Conquest 2.8 4x4 A/T',price:2611000,powertrain:'Diesel',city:9,highway:14,pmsCost:8000,tires:44000,brakes:12000,battery:9500,repair:6000,dep:10,registration:4500,sources:['hilux','hiluxRoad4','hiluxRoadGuide','hiluxPms','hiluxInsurance','hiluxResale'],notes:['All-new 2026 2.8L 4x4 automatic. Efficiency 9/14 km/L uses older-generation road-test results as a proxy (7.5 city/14 highway in one review; 10.75 at 23 km/h in another). No matched 2026 test found.','PMS ₱8,000/visit includes extra 4WD driveline service allowance. Repair and tire amounts are planning estimates; heavy off-road use may cost more. Depreciation 10%/year is an assumption.']}),
 make({id:'toyota-ph-corolla-altis-e-gas-2026',name:'Toyota Corolla Altis 1.8 E CVT',model:'Corolla Altis 1.8 E CVT (gasoline)',price:1213000,powertrain:'Gasoline',city:10,highway:16,pmsCost:4500,tires:26000,brakes:7500,battery:6500,repair:3500,dep:12,registration:5000,sources:['corolla','corollaRoad','corollaResale'],notes:['This is the conventional 1.8L gasoline E CVT, not the Corolla Cross. No exact 2026 1.8 E test found; 10 city/16 highway km/L is an estimate informed by a 2022 1.6 gasoline review (9.7 km/L observed mixed).','PMS ₱4,500 per scheduled visit and component prices are estimated. Resale projection uses 12% annual depreciation; historical listings are imperfect older-trim comparisons.']}),
 make({id:'toyota-ph-corolla-altis-e-hev-2026',name:'Toyota Corolla Altis 1.8 E HEV CVT',model:'Corolla Altis 1.8 E HEV CVT',price:1489000,powertrain:'Hybrid',city:19,highway:20,pmsCost:6500,tires:26000,brakes:7500,battery:7500,repair:3500,dep:13,registration:5000,hybridBattery:150000,sources:['corolla','corollaRoad','corollaHybridRoad','hybrid','battery','corollaHybridResale'],notes:['Added the E hybrid alongside the gasoline Corolla. Self-charging HEV; no household/public charging bill. Toyota controlled combined figure is 24.1 km/Lge; older real-world tests suggest roughly 17–22 km/L. Plan with 19 city/20 highway.','Optional ₱150,000 traction battery allowance in year 12 is a modeling placeholder, NOT a published dealer replacement price or expected failure date. Toyota states eight-year battery warranty. Change or remove it based on inspection and quote. Depreciation 13%/year is an assumption.']}),
 make({id:'toyota-ph-camry-v-hev-2026',name:'Toyota Camry 2.5 V HEV CVT',model:'Camry 2.5 V HEV CVT',price:2657000,powertrain:'Hybrid',city:17,highway:19,pmsCost:8500,tires:42000,brakes:11000,battery:9000,repair:6000,dep:14,registration:5000,hybridBattery:200000,sources:['camry','camryRoad','camryMixed','hybrid','battery','camryResale'],notes:['Current Philippines Camry is the 2.5 V HEV CVT. Toyota controlled combined figure 23 km/Lge; 2025 road tests observed about 13.3–20.8 km/L depending on traffic and roughly 19 mixed. Plan with 17 city/19 highway.','PMS and premium tire costs are budgeting estimates. Optional ₱200,000 traction battery allowance in year 12 is an unverified placeholder, not a price or predicted failure; Toyota states eight-year battery warranty. Depreciation 14%/year is a conservative projection informed by limited used asking prices.']})
];}
export function installToyotaProfiles(state){
 // Never overwrite a profile or reinsert a deleted one on subsequent load.
 // Catalog numbers are PHP; do not insert them into an existing non-PHP workspace.
 if(state.toyotaProfileVersion===TOYOTA_PROFILE_VERSION||state.settings?.currency!=='PHP')return false;
 const ids=new Set(state.vehicles.map(v=>v.id));
 const missing=toyotaProfiles().filter(v=>!ids.has(v.id));
 state.vehicles.push(...missing);
 state.toyotaProfileVersion=TOYOTA_PROFILE_VERSION;
 return true;
}
