const STORAGE_KEY="ccc-golfer-profile-v1";
const DEFAULT_PROFILE={schemaVersion:1,displayName:"Club Guest",handicapIndex:null,handedness:"right"};
function normalizeProfile(value){
 const source=value&&typeof value==="object"?value:{};
 const displayName=String(source.displayName??DEFAULT_PROFILE.displayName).trim().slice(0,24)||DEFAULT_PROFILE.displayName;
 const rawHandicap=source.handicapIndex;
 const handicap=rawHandicap===""||rawHandicap===null||rawHandicap===undefined?null:Number(rawHandicap);
 return {
  schemaVersion:1,
  displayName,
  handicapIndex:Number.isFinite(handicap)&&handicap>=0&&handicap<=54?Math.round(handicap*10)/10:null,
  handedness:source.handedness==="left"?"left":"right"
 };
}
export function loadGolferProfile(){
 try{return normalizeProfile(JSON.parse(localStorage.getItem(STORAGE_KEY)||"null"));}
 catch{return {...DEFAULT_PROFILE};}
}
export function saveGolferProfile(value){
 const profile=normalizeProfile(value);
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify(profile));}
 catch{return {ok:false,profile};}
 return {ok:true,profile};
}
