const STORAGE_KEY="ccc-golf-progress-v1";
const MAX_SHOTS=300;
const MAX_ROUNDS=50;
function cleanNumber(value,min=0,max=1000){
 const n=Number(value);
 return Number.isFinite(n)?Math.min(max,Math.max(min,n)):0;
}
function normalizeShot(shot){
 if(!shot||typeof shot!=="object")return null;
 const clubs=["driver","wood","wood5","iron4","iron5","iron6","iron7","iron8","iron9","wedge","gapWedge","sandWedge","lobWedge","putter"];
 if(!clubs.includes(shot.club))return null;
 const modes=["full","punch","pitch","chip","bunker"];
 return {
  date:typeof shot.date==="string"?shot.date:new Date().toISOString(),
  club:shot.club,
  mode:modes.includes(shot.mode)?shot.mode:"full",
  lie:["tee","fairway","rough","sand","green"].includes(shot.lie)?shot.lie:"fairway",
  carry:cleanNumber(shot.carry,0,400),
  roll:cleanNumber(shot.roll,0,400),
  total:cleanNumber(shot.total,0,500),
  remaining:cleanNumber(shot.remaining,0,800),
  holed:shot.holed===true,
  practice:shot.practice===true,
  station:["range","putting","chipping","bunker"].includes(shot.station)?shot.station:null,
  hole:Number.isInteger(shot.hole)?Math.min(9,Math.max(1,shot.hole)):null
 };
}
function normalizeRound(round){
 if(!round||typeof round!=="object")return null;
 return {date:typeof round.date==="string"?round.date:new Date().toISOString(),strokes:cleanNumber(round.strokes,1,200),par:cleanNumber(round.par,1,100)};
}
export function loadGolfProgress(){
 try{
  const raw=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");
  if(!raw||typeof raw!=="object")return {schemaVersion:1,shots:[],rounds:[]};
  return {schemaVersion:1,shots:Array.isArray(raw.shots)?raw.shots.map(normalizeShot).filter(Boolean).slice(-MAX_SHOTS):[],rounds:Array.isArray(raw.rounds)?raw.rounds.map(normalizeRound).filter(Boolean).slice(-MAX_ROUNDS):[]};
 }catch{return {schemaVersion:1,shots:[],rounds:[]};}
}
function persist(progress){
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));return true;}catch{return false;}
}
export function saveGolfShot(shot){
 const progress=loadGolfProgress(),normalized=normalizeShot(shot);
 if(!normalized)return {ok:false,progress};
 progress.shots.push(normalized);
 progress.shots=progress.shots.slice(-MAX_SHOTS);
 return {ok:persist(progress),progress};
}
export function saveCompletedRound(strokes,par){
 const progress=loadGolfProgress();
 progress.rounds.push(normalizeRound({strokes,par}));
 progress.rounds=progress.rounds.slice(-MAX_ROUNDS);
 return {ok:persist(progress),progress};
}
export function summarizeGolfProgress(progress=loadGolfProgress()){
 const shots=progress.shots||[],rounds=progress.rounds||[];
 const course=shots.filter(s=>!s.practice),practice=shots.filter(s=>s.practice),putts=course.filter(s=>s.club==="putter");
 const measured=course.filter(s=>s.club!=="putter"&&s.carry>0);
 const avg=(arr,key)=>arr.length?arr.reduce((sum,s)=>sum+s[key],0)/arr.length:null;
 const close=course.filter(s=>s.remaining<=10).length;
 const recent=shots.slice(-6).reverse();
 return {
  totalShots:shots.length,practiceShots:practice.length,rounds:rounds.length,
  averageLeave:avg(course,"remaining"),averageCarry:avg(measured,"carry"),
  putts:putts.length,withinTen:course.length?Math.round(close/course.length*100):null,
  averageRound:rounds.length?rounds.reduce((sum,r)=>sum+r.strokes,0)/rounds.length:null,
  recent
 };
}
