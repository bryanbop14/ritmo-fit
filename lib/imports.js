// Admin-only, server-configured, versioned migration. Never commit personal fixtures.
import {isValidPlan} from "./engine.js";
export function readImports(raw=process.env.RITMO_PROFILE_IMPORTS){
 if(!raw)return {};
 try{const x=JSON.parse(raw);return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}catch{throw Object.assign(new Error("Configuração de importação inválida."),{status:503})}
}
export function applyProfileImport(account,entry){
 if(!entry||!account.protectPlan||account.draft||!Number.isInteger(entry.version)||entry.version<1||(account.importVersion||0)>=entry.version)return account;
 const plan=entry.plan,seed=entry.history;
 if(!isValidPlan(plan)||!Array.isArray(seed)||!seed.every(h=>typeof h.id==="string"&&typeof h.endedAt==="string"&&Array.isArray(h.exercises)&&Array.isArray(h.sets)))throw Object.assign(new Error("Ficha importada inválida."),{status:503});
 const existing=account.history||[],ids=new Set(existing.map(h=>h.id));
 const history=[...existing,...seed.filter(h=>!ids.has(h.id))].sort((a,b)=>String(b.endedAt).localeCompare(String(a.endedAt)));
 // Follow the most recent logged session, including any workout already logged in the app.
 const latest=history.find(h=>plan.workouts.some(w=>w.id===h.workoutId));
 const index=latest?plan.workouts.findIndex(w=>w.id===latest.workoutId):-1;
 return {...account,plan,history,importVersion:entry.version,next:index<0?0:(index+1)%plan.workouts.length};
}
