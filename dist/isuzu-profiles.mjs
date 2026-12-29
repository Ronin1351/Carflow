import {defaultVehicle} from './engine.mjs';

export const ISUZU_PROFILE_VERSION='2026-12-29';
const sources=[
 ['Isuzu Philippines — official national price list, accessed Dec 29, 2026','https://www.isuzuphil.com/price-list'],
 ['Isuzu Philippines — D-MAX models and specifications','https://www.isuzuphil.com/vehicles/d-max'],
 ['Isuzu Philippines — official PMS guidance (contact dealer for latest pricing)','https://www.isuzuphil.com/owners/'],
 ['Philkotse — historical D-MAX PMS cost guide (2022; not a current quote)','https://philkotse.com/car-maintenance/isuzu-d-max-maintenance-guide-pricing-10259'],
 ['Isuzu Philippines — October 2026 D-MAX 20,000 km PMS parts example (excludes labor/shop materials; expired promo)','https://www.isuzuphil.com/index.php/promo/philippine-international-truck-show-pits-exclusive-offer'],
 ['Isuzu Philippines — authorized dealers, including Iloilo sales/service/parts','https://www.isuzuphil.com/dealers'],
 ['Isuzu Philippines — November 2026 aftersales support advisory','https://www.isuzuphil.com/service-campaign/customer-advisory-aftersales-support-and-customer-service-assurance'],
 ['Philkotse — 2021 D-MAX used asking price (not transaction price)','https://philkotse.com/isuzu-d-max-year-2021-for-sale'],
 ['Carmudi — historical 2021 LS-A asking-price examples','https://www.carmudi.com.ph/used-cars/isuzu-d-max%2B2021/?amp=1'],
 ['MetroFuel Tracker — Iloilo City pump-price range, Dec 28, 2026','https://metrofueltracker.com/prices/iloilo-city'],
 ['eCompareMo — general PH insurance pricing examples','https://www.ecomparemo.com/car-insurance'],
 ['LTO Citizen Charter — MVUC classifications','https://lto.gov.ph/wp-content/uploads/2024/05/LTO_CC_05-30-2024.pdf#page=168']
];
const road2=[
 ['Top Gear Philippines — 2025 D-MAX LS-A 4x2 AT Plus review','https://www.topgear.com.ph/drives/car-reviews/isuzu-dmax-4x2-lsa-plus-ph-review-a2584-20250523-lfrm'],
 ['Isuzu Philippines — 2025 DOE fuel eco-run (20.63 km/L gasoline equivalent; not daily-use diesel km/L)','https://www.isuzuphil.com/news/news/isuzu-d-max-and-mu-x-deliver-outstanding-results-at-2025-doe-fuel-eco-run']
];
const road4=[['TheAutoPH — earlier-generation D-MAX 3.0 LS-E 4x4 AT fuel-consumption test','https://theautoph.com/isuzu-dmax-fuel-economy/']];
const item=(name,cost,km,months)=>({name,cost,km,months,lastKm:0,lastMonths:0,once:false});
function make({id,trim,price,awd,notes}){
 const name='Isuzu D-MAX 3.0 '+trim,ins=Math.round(price*.02/100)*100;
 return {...defaultVehicle(name),id,make:'Isuzu',model:'D-MAX 3.0 '+trim,modelYear:'2026',condition:'New',price,discount:0,purchaseFees:0,powertrain:'Diesel',fuelGrade:'Regular diesel',fuelPrice:76,cityEfficiency:awd?10:11,highwayEfficiency:awd?15:17,insurance:ins,insuranceAfter:Math.round(ins*.6/100)*100,registration:4500,repairInitial:awd?6000:5000,repairGrowth:12,depreciation:12,resaleFloor:5,resaleFixed:Math.round(price*.88**10),
 dataSource:'Isuzu PH research, Dec 29, 2026 (MSRP verified; running costs estimated)',researchDate:ISUZU_PROFILE_VERSION,researchKey:id,
 maintenance:[item('Average periodic maintenance (routine + major service allowance)',awd?7500:6500,5000,6),item('Set of 4 tires (wear allowance)',44000,50000,60),item('Brake wear (pads and related parts allowance)',awd?12000:11000,50000,0),item('12V battery',9500,0,48)],extras:[],
 researchNotes:[
 ...notes,
 'All three variants share the 4JJ3-TCX 3.0L turbo diesel (190 PS, 450 Nm), six-speed automatic. LS-E trims are the higher-equipment alternatives; check the current brochure for trim-specific ADAS, airbags and other equipment. No long-term comparative failure-rate dataset found.',
 'National MSRP verified from Isuzu Philippines on Dec 29, 2026. Provincial shipping/handling and dealer discounts are not included. Initial fees set to zero pending actual quotation. 15,000 km/year, 60% city, 40% highway; diesel ₱76/L is the same rounded Iloilo planning assumption as the Hilux profiles.',
 awd?'City/highway planning efficiency 10/15 km/L, conservatively rounded from an older 4x4 road test reporting 11.4/15.7 km/L. Actual traffic, payload and terrain vary.':'City/highway planning efficiency 11/17 km/L. A 2025 LS-A Plus review observed 18–19 km/L on highways; the DOE eco-run 20.63 km/Lge is not a daily-use km/L figure. City efficiency is an assumption, not a matched city test; LS-E uses the same powertrain as a proxy.',
 'PMS interval 5,000 km/6 months is a conservative modeling assumption pending the current warranty/service booklet. Average allowance per visit is not a dealer quotation. Historical AT 10,000/20,000 km services were reported at ₱8,678/₱12,259; official October 2026 parts example listed ₱9,919.72 before labor/materials at 20,000 km. Tires, brakes and 12V battery separately modeled. 4WD service allowance is included in PMS.',
 'First five years comprehensive insurance budget 2% of MSRP, then 60% of that initial allowance; registration/CTPL, tire/brake/battery prices, and miscellaneous costs are estimates aligned with Hilux profiles. Repair reserve starts at ₱'+(awd?'6,000':'5,000')+'/year and grows 12% annually; not a failure prediction. Maintenance inflation 4%, energy/other/insurance 3%.',
 'Depreciation 12% annually (5% residual floor) is a conservative assumption, not a verified resale curve. A small number of 2021 LS-A listings illustrate asking prices only; these are not matched sale transactions or a 20-year dataset.',
 'Isuzu Iloilo is listed by the manufacturer with service and parts contacts. Verify current maintenance quotations, warranty coverage and part availability with your local dealer. Cash default; financing assumptions are illustrative: 20% down, 60 months, 5% add-on.'
 ],researchSources:[...sources,...(awd?road4:road2)]};
}
export function isuzuProfiles(){return [
 make({id:'isuzu-ph-dmax-lsa-plus-4x2-2026',trim:'4x2 LS-A AT Plus',price:1880000,awd:false,notes:['Value-focused 4x2 automatic alternative to Hilux Conquest. ₱393,000 below the verified Hilux 4x2 MSRP.']}),
 make({id:'isuzu-ph-dmax-lse-4x2-2026',trim:'4x2 LS-E AT',price:2094000,awd:false,notes:['Higher equipment 4x2 automatic alternative to Hilux Conquest. ₱179,000 below the verified Hilux 4x2 MSRP.']}),
 make({id:'isuzu-ph-dmax-lse-4x4-2026',trim:'4x4 LS-E AT',price:2394000,awd:true,notes:['4WD automatic alternative to Hilux Conquest 4x4. ₱217,000 below the verified Hilux 4x4 MSRP. Heavy off-road use could increase wear and service costs.']})
];}
export function installIsuzuProfiles(state){
 if(state.isuzuProfileVersion===ISUZU_PROFILE_VERSION||state.settings?.currency!=='PHP')return false;
 const ids=new Set(state.vehicles.map(v=>v.id));
 state.vehicles.push(...isuzuProfiles().filter(v=>!ids.has(v.id)));
 state.isuzuProfileVersion=ISUZU_PROFILE_VERSION;
 return true;
}
