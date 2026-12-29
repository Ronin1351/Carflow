// Monetary amounts are in the selected currency. All rates are percentages.
export const categories=['Acquisition','Financing fees','Loan principal','Loan interest','Energy','Maintenance','Repairs','Insurance','Registration & taxes','Other','Resale','Loan settlement','Existing vehicle value'];
export const defaultVehicle=(name='New vehicle')=>({id:crypto.randomUUID(),name,kind:'vehicle',price:1500000,discount:0,tradeProceeds:0,purchaseFees:20000,age:0,odometer:0,annualKm:15000,kmGrowth:0,powertrain:'Diesel',fuelPrice:60,cityEfficiency:10,highwayEfficiency:15,cityShare:60,electricShare:50,kwhPer100:18,chargingEfficiency:90,homeShare:80,homePrice:12,publicPrice:25,fuelInflation:3,maintenanceInflation:4,otherInflation:3,insuranceInflation:3,insurance:22000,insuranceAfter:12000,insuranceChangeYear:6,registration:5000,monthlyOther:1500,repairInitial:5000,repairGrowth:12,resaleMethod:'declining',depreciation:12,resaleFixed:450000,resaleFloor:5,payment:'cash',down:20,loanTerm:60,rate:5,loanType:'addon',loanFees:0,feeFinanced:false,balloon:0,settlementOverride:null,existingBalance:0,existingPayment:0,existingMonths:0,existingPayoff:null,maintenance:[{name:'Oil and filter',cost:5000,km:10000,months:12,lastKm:0,lastMonths:0},{name:'Tires',cost:30000,km:50000,months:60,lastKm:0,lastMonths:0},{name:'12V battery',cost:6500,km:0,months:48,lastKm:0,lastMonths:0}],extras:[]});
export const defaultSettings=()=>({years:10,discount:6,currency:'PHP',scenario:'expected',low:{energy:.85,maintenance:.85,repair:.7,resale:1.15,other:.9},high:{energy:1.2,maintenance:1.2,repair:1.5,resale:.8,other:1.1}});
const finite=(v,name)=>{if(typeof v!=='number'||!Number.isFinite(v))throw Error(name+' must be a number');return v};
export function validate(v,s){
 for(const [k,x] of Object.entries(v))if(typeof x==='number')finite(x,k);
 for(const k of ['price','discount','tradeProceeds','purchaseFees','age','odometer','annualKm','fuelPrice','insurance','insuranceAfter','registration','monthlyOther','repairInitial','resaleFixed','loanFees','balloon','existingBalance','existingPayment','existingMonths','homePrice','publicPrice','kwhPer100'])if(v[k]<0)throw Error(k+' cannot be negative');
 for(const k of ['cityShare','electricShare','homeShare','down','depreciation','resaleFloor'])if(v[k]<0||v[k]>100)throw Error(k+' must be 0–100');
 if(v.kind==='keep'&&v.existingBalance>0&&v.existingMonths===0)throw Error('Enter remaining months for existing debt');
 if(v.discount>v.price)throw Error('Discount exceeds price');
 if(v.rate<0||v.loanTerm<1||!Number.isInteger(v.loanTerm)||v.loanTerm>120||v.existingMonths>120||!Number.isInteger(v.existingMonths))throw Error('Invalid loan term or rate');
 if(!Number.isInteger(s.years)||s.years<1||s.years>30||!Number.isFinite(s.discount)||s.discount<=-100)throw Error('Invalid ownership period or discount rate');
 if(v.kind!=='no-car'&&(v.cityEfficiency<=0||v.highwayEfficiency<=0||v.chargingEfficiency<=0||v.chargingEfficiency>100))throw Error('Efficiency must be positive; charging efficiency cannot exceed 100%');
 for(const k of ['fuelInflation','maintenanceInflation','insuranceInflation','otherInflation','repairGrowth','kmGrowth'])if(v[k]<=-100)throw Error(k+' must exceed -100%');
 for(const row of [...v.maintenance,...v.extras]){if(!row.name||!Number.isFinite(row.cost)||row.cost<0||!Number.isFinite(row.km)||!Number.isFinite(row.months)||row.km<0||row.months<0||(!row.km&&!row.months&&!row.once)||!Number.isInteger(row.months))throw Error('Check custom expense: '+row.name);}
}
export function amortize(P,rate,n,type='reducing',balloon=0){
 if(P<0||balloon<0||balloon>P||n<1)throw Error('Invalid loan principal or balloon');
 const r=rate/1200;let payment=type==='addon'?(P-balloon+P*rate/100*n/12)/n:r===0?(P-balloon)/n:(P-balloon/(1+r)**n)*r/(1-(1+r)**-n);
 let bal=P;const rows=[];
 for(let i=1;i<=n;i++){const interest=type==='addon'?P*rate/1200:bal*r;let principal=payment-interest+(i===n?balloon:0);if(i===n)principal=bal;bal=Math.max(0,bal-principal);rows.push({month:i,interest,principal,payment:principal+interest,balance:bal});}
 return {payment,rows,interest:rows.reduce((a,b)=>a+b.interest,0),effective:irr(P,rows.map(x=>x.payment))};
}
function irr(P,payments){if(!P)return 0;let lo=0,hi=1;for(let i=0;i<100;i++){let m=(lo+hi)/2;let npv=payments.reduce((s,p,i)=>s+p/(1+m)**(i+1),0);if(npv>P)lo=m;else hi=m;}return ((1+(lo+hi)/2)**12-1)*100;}
const growth=(rate,y)=>(1+rate/100)**y;
export function simulate(v,s,scenario=s.scenario){
 validate(v,s);let N=s.years*12;const events=[];let distance=0;const scale=scenario==='low'?s.low:scenario==='high'?s.high:{energy:1,maintenance:1,repair:1,resale:1,other:1};for(const x of Object.values(scale))if(!Number.isFinite(x)||x<0)throw Error('Scenario multipliers must be non-negative');
 const add=(m,category,amount,economicOnly=false,cashOnly=false)=>{if(!Number.isFinite(amount))throw Error('Calculation overflow');if(amount)events.push({m,category,amount,economicOnly,cashOnly});};
 const isKeep=v.kind==='keep',noCar=v.kind==='no-car';const base=v.price-v.discount;let loan=null,settlement=0;
 if(!isKeep&&v.tradeProceeds)add(0,'Trade-in proceeds',-v.tradeProceeds,false,true);
 if(!noCar){
 if(isKeep){add(0,'Existing vehicle value',base,true);add(0,'Existing vehicle value',-v.existingBalance,true);}
 else{const financed=v.payment==='loan';let P=financed?base*(1-v.down/100)+(v.feeFinanced?v.loanFees:0):0;add(0,'Acquisition',base-(financed?base*(1-v.down/100):0)+v.purchaseFees);if(financed){if(!v.feeFinanced)add(0,'Financing fees',v.loanFees);loan=amortize(P,v.rate,v.loanTerm,v.loanType,v.balloon);for(const row of loan.rows){if(row.month<=N){add(row.month,'Loan principal',row.principal);add(row.month,'Loan interest',row.interest);}}if(N<v.loanTerm){settlement=v.settlementOverride??(v.loanType==='addon'?loan.rows.slice(N).reduce((a,b)=>a+b.payment,0):loan.rows[N-1].balance);}}}
 if(isKeep&&v.existingMonths>0){for(let m=1;m<=Math.min(N,v.existingMonths);m++)add(m,'Loan principal',v.existingPayment);if(N<v.existingMonths)settlement=v.existingPayoff??v.existingPayment*(v.existingMonths-N);}
 }
 const schedules=[...(!noCar?v.maintenance.map(x=>({...x,category:'Maintenance'})):[]),...v.extras.map(x=>({...x,category:'Other'}))].map(x=>({...x,elapsed:x.lastMonths||0,driven:x.lastKm||0,done:false}));
 for(let m=1;m<=N;m++){let y=Math.floor((m-1)/12),km=v.annualKm*growth(v.kmGrowth,y)/12;distance+=km;
 if(noCar){add(m,'Other',v.monthlyOther*growth(v.otherInflation,y)*scale.other);}
 else{
 let electric=v.powertrain==='Electric'?1:v.powertrain==='Plug-in hybrid'?v.electricShare/100:0;
 let liters=km*(1-electric)*(v.cityShare/100/v.cityEfficiency+(1-v.cityShare/100)/v.highwayEfficiency);
 let kwh=km*electric*v.kwhPer100/100/(v.chargingEfficiency/100);
 add(m,'Energy',(liters*v.fuelPrice+kwh*(v.homeShare/100*v.homePrice+(1-v.homeShare/100)*v.publicPrice))*growth(v.fuelInflation,y)*scale.energy);
 add(m,'Repairs',v.repairInitial*growth(v.repairGrowth,v.age+y)/12*scale.repair);
 add(m,'Other',v.monthlyOther*growth(v.otherInflation,y)*scale.other);
 if((m-1)%12===0){add(m,'Insurance',(y+1>=v.insuranceChangeYear?v.insuranceAfter:v.insurance)*growth(v.insuranceInflation,y)*scale.other);add(m,'Registration & taxes',v.registration*growth(v.otherInflation,y)*scale.other);}
 }
 for(const row of schedules){if(row.done)continue;const cost=row.cost*growth(row.category==='Maintenance'?v.maintenanceInflation:v.otherInflation,y)*(row.category==='Maintenance'?scale.maintenance:scale.other);if(row.once){if(m===Math.max(1,row.months)){add(m,row.category,cost);row.done=true;}continue;}let remaining=1,count=0;while(remaining>1e-9){let until=Math.min(row.months?Math.max(0,row.months-row.elapsed):Infinity,row.km&&km>0?Math.max(0,row.km-row.driven)/km:Infinity);if(until>remaining+1e-9){row.elapsed+=remaining;row.driven+=km*remaining;break;}remaining=Math.max(0,remaining-until);row.elapsed=0;row.driven=0;if(++count>1000)throw Error('Expense interval is too small: '+row.name);}if(count)add(m,row.category,cost*count);}
 }
 let resale=0;if(!noCar){resale=Math.max(0,(v.resaleMethod==='fixed'?v.resaleFixed:Math.max(base*v.resaleFloor/100,base*(1-v.depreciation/100)**s.years))*scale.resale);add(N,'Resale',-resale);add(N,'Loan settlement',settlement);}
 let monthly=Array(N+1).fill(0),economic=Array(N+1).fill(0),breakdown={};let gross=0,pv=0;for(const e of events){if(!e.economicOnly){monthly[e.m]+=e.amount;if(e.amount>0)gross+=e.amount;}if(!e.cashOnly){economic[e.m]+=e.amount;breakdown[e.category]=(breakdown[e.category]||0)+e.amount;pv+=e.amount/(1+s.discount/100)**(e.m/12);}}
 let total=monthly.reduce((a,b)=>a+b,0),netEconomic=economic.reduce((a,b)=>a+b,0);let running=0,cumulative=economic.map((x,i)=>running+=x/(1+s.discount/100)**(i/12));return {events,monthly,economic,cumulative,breakdown,gross,total,netEconomic,pv,resale,settlement,distance,loan,monthlyAverage:events.filter(e=>!e.economicOnly&&!e.cashOnly&&e.m>0&&e.category!=='Loan settlement'&&e.amount>0).reduce((a,e)=>a+e.amount,0)/N,allInMonthly:gross/N,costPerKm:distance?netEconomic/distance:null};
}
export function breakEven(a,b){let initial=a.cumulative[0]-b.cumulative[0];if(initial===0){let first=a.cumulative.findIndex((x,i)=>i>0&&Math.abs(x-b.cumulative[i])>1e-6);if(first<0)return null;initial=a.cumulative[first]-b.cumulative[first];}for(let m=1;m<a.cumulative.length;m++){let diff=a.cumulative[m]-b.cumulative[m];if(initial*diff<0||Math.abs(diff)<1e-6)return m;}return null;}
