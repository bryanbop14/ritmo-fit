import {createAccountStorage,retryConflict} from "../lib/account-storage.js";
import {randomBytes,scrypt as scryptCb,timingSafeEqual,createHash,createHmac,randomUUID} from "node:crypto";
import {promisify} from "node:util";
import {generatePlan,isValidPlan,workoutStartReason} from "../lib/engine.js";
import {readImports,applyProfileImport} from "../lib/imports.js";
import {needsSafetyReview,reviewView,archiveReviewDraft,upgradeAdaptivePlan} from "../lib/review.js";
const scrypt=promisify(scryptCb);
const COOKIE="__Host-ritmo";
const LIMIT=5, LOCK_MS=15*60*1000;
const sha=x=>createHash("sha256").update(String(x)).digest("hex");
const constant=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)};
const err=(status,message)=>Object.assign(new Error(message),{status});
function config(){const secret=process.env.RITMO_SESSION_SECRET;if(!secret||secret.length<32)throw err(503,"Configuração de acesso indisponível.");let profiles;try{profiles=JSON.parse(process.env.RITMO_PROFILES||"{}")}catch{throw err(503,"Configuração de acesso indisponível.")}return {secret,profiles}}
function pathFor(name){return "ritmo-v1/accounts/"+sha(name)+".json"}
const storage=createAccountStorage();
const readAccount=name=>storage.read(pathFor(name));
const writeAccount=(name,data,etag)=>storage.write(pathFor(name),data,etag);
function passwordValid(p){return typeof p==="string"&&p.length>=10&&p.length<=128}
async function passwordHash(password,salt=randomBytes(16).toString("hex")){const b=await scrypt(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024});return {salt,hash:b.toString("hex")}}
function tokenFor(username,secret,v){const payload=Buffer.from(JSON.stringify({u:username,v,exp:Date.now()+30*864e5})).toString("base64url");return payload+"."+createHmac("sha256",secret).update(payload).digest("base64url")}
function getToken(req,secret){try{
 const value=(req.headers.cookie||"").split(";").map(s=>s.trim()).find(s=>s.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
 if(!value)return null;const [payload,sig,...more]=value.split(".");if(more.length||!payload||!sig||!constant(createHmac("sha256",secret).update(payload).digest("base64url"),sig))return null;
 const o=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));return typeof o.u==="string"&&typeof o.v==="string"&&o.exp>Date.now()?o:null;
 }catch{return null}}
function setCookie(res,value,maxAge=30*86400){res.setHeader("Set-Cookie",COOKIE+"="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+maxAge)}
function viewData(account,user){const review=needsSafetyReview(account);return {username:user,displayName:account.displayName,plan:review?null:account.plan||null,questionnaire:account.questionnaire||null,blockedReason:review?null:account.blockedReason||null,history:account.history||[],draft:review?null:account.draft||null,next:account.next||0,revision:account.revision||0,protectPlan:!!account.protectPlan,...reviewView(account)}}
function normalizeName(x){return typeof x==="string"?x.trim().toLowerCase():""}
function bodyOf(req){const b=typeof req.body==="string"?JSON.parse(req.body):req.body;if(!b||typeof b!=="object"||Array.isArray(b))throw err(400,"Solicitação inválida.");if(JSON.stringify(b).length>150000)throw err(413,"Solicitação muito grande.");return b}
function validOrigin(req){if(req.headers["sec-fetch-site"]==="cross-site")return false;const origin=req.headers.origin;if(!origin)return true;try{const u=new URL(origin);return u.host===req.headers.host||(req.headers["x-forwarded-host"]&&u.host===req.headers["x-forwarded-host"].split(",")[0].trim())}catch{return false}}
const now=()=>new Date().toISOString();
function newDraft(workout){return {id:randomUUID(),workoutId:workout.id,startedAt:now(),sets:workout.exercises.map(e=>Array.from({length:e.sets},()=>({weight:e.noExternalLoad?"0":"",reps:"",done:false}))),cardio:0}}
function validateDraft(input,workout,current){
 if(!input||input.id!==current.id||input.workoutId!==current.workoutId||!Array.isArray(input.sets)||input.sets.length!==workout.exercises.length)throw err(400,"Treino inválido.");
 const sets=input.sets.map((rows,i)=>{if(!Array.isArray(rows)||rows.length!==workout.exercises[i].sets)throw err(400,"Séries inválidas.");
 return rows.map((s,j)=>{if(!s||typeof s.weight!=="string"||typeof s.reps!=="string"||typeof s.done!=="boolean"||s.weight.length>12||s.reps.length>5)throw err(400,"Série inválida.");
 const w=Number(s.weight.replace(",",".")),r=Number(s.reps);
 if(s.done&&(!s.weight.trim()||!s.reps.trim()||!Number.isFinite(w)||w<0||w>1500||!Number.isInteger(r)||r<1||r>300))throw err(400,"Preencha carga e repetições válidas. Use 0 kg para peso corporal.");
 if(workout.exercises[i].noExternalLoad&&s.weight!=="0")throw err(400,"Este movimento é sem carga externa. Use 0 kg.");
 const blocks=typeof s.blocks==="string"?s.blocks:"";
 if(blocks.length>80||blocks&&!/^\d{1,3}(?:\+\d{1,3})*$/.test(blocks))throw err(400,"Use repetições separadas por + nos blocos.");
 if(blocks&&workout.exercises[i].series?.[j]?.kind!=="m")throw err(400,"Blocos inválidos.");
 if(s.done&&blocks&&blocks.split("+").reduce((n,x)=>n+Number(x),0)!==r)throw err(400,"A soma dos blocos precisa corresponder às repetições.");
 return {weight:s.done?String(w):s.weight,reps:s.done?String(r):s.reps,done:s.done,...(blocks?{blocks}:{})};});});
 const cardio=Number(input.cardio||0);if(!Number.isInteger(cardio)||cardio<0||cardio>300)throw err(400,"Cardio inválido.");
 return {...current,sets,cardio};
}
export default async function handler(req,res){
 res.setHeader("Cache-Control","no-store, private");res.setHeader("Content-Type","application/json; charset=utf-8");
 const send=(n,value)=>res.status(n).json(value);
 try{
  if(!["GET","POST"].includes(req.method)){res.setHeader("Allow","GET, POST");return send(405,{error:"Método inválido."})}
  const {secret,profiles}=config(),imports=readImports();
  const imported=(a,u)=>upgradeAdaptivePlan(applyProfileImport(a,Object.hasOwn(imports,u)?imports[u]:null));
  const importCurrent=async(u,version)=>retryConflict(async()=>{
   const current=await readAccount(u);
   if(!current||current.data.sessionVersion!==version)throw err(401,"Sessão expirada.");
   const a=imported(current.data,u);if(a===current.data)return a;
   a.revision=(a.revision||0)+1;await writeAccount(u,a,current.etag);return a
  });
  if(req.method==="GET"){
   const t=getToken(req,secret);if(!t||!Object.hasOwn(profiles,t.u))return send(401,{error:"Entre para continuar."});
   return send(200,viewData(await importCurrent(t.u,t.v),t.u));
  }
  if(!validOrigin(req)||!String(req.headers["content-type"]||"").startsWith("application/json"))return send(403,{error:"Solicitação não autorizada."});
  const b=bodyOf(req);
  if(b.action==="activate"||b.action==="login"){
   const u=normalizeName(b.username);
   const profile=Object.hasOwn(profiles,u)?profiles[u]:null;
   if(!profile||!passwordValid(b.password))return send(401,{error:"Usuário, senha ou código inválido. A senha precisa ter 10 caracteres ou mais."});
   if(b.action==="activate"){
    const current=await readAccount(u);
    if(current)return send(409,{error:"Este usuário já foi ativado. Entre com a senha cadastrada."});
    if(typeof b.code!=="string"||b.code.length>100||!constant(sha(b.code.trim().toUpperCase()),profile.activationHash))return send(401,{error:"Usuário, senha ou código inválido."});
    const pwd=await passwordHash(b.password);
    if(profile.plan&&!isValidPlan(profile.plan))throw err(503,"Ficha inicial inválida.");
    let account={displayName:profile.name,credentials:pwd,sessionVersion:randomBytes(18).toString("hex"),protectPlan:!!profile.plan,plan:profile.plan||null,history:[],questionnaire:null,draft:null,next:0,revision:1,failed:0,lockUntil:0};
    account=imported(account,u);
    await writeAccount(u,account,null);
    setCookie(res,tokenFor(u,secret,account.sessionVersion));
    return send(201,viewData(account,u));
   }
   const result=await retryConflict(async()=>{
    const current=await readAccount(u);
    if(!current)throw err(401,"Primeiro acesso: ative seu usuário com o código individual.");
    let a=current.data;
    if((a.lockUntil||0)>Date.now())throw err(429,"Muitas tentativas. Aguarde 15 minutos.");
    const pwd=await passwordHash(b.password,a.credentials.salt);
    if(!constant(pwd.hash,a.credentials.hash)){
     const failed=(a.lockUntil&&a.lockUntil<=Date.now()?0:(a.failed||0))+1;
     await writeAccount(u,{...a,failed,lockUntil:failed>=LIMIT?Date.now()+LOCK_MS:0},current.etag);
     throw err(401,"Usuário ou senha inválidos.");
    }
    const upgraded=imported(a,u);
    if(upgraded!==a||a.failed||a.lockUntil){
     a={...upgraded,failed:0,lockUntil:0,revision:(upgraded.revision||0)+(upgraded!==a?1:0)};
     await writeAccount(u,a,current.etag);
    }
    return a;
   });
   setCookie(res,tokenFor(u,secret,result.sessionVersion));return send(200,viewData(result,u));
  }
  const t=getToken(req,secret);
  if(b.action==="logout"){setCookie(res,"",0);return send(200,{ok:true})}
  if(!t||!Object.hasOwn(profiles,t.u))return send(401,{error:"Entre para continuar."});
  const current=await readAccount(t.u);if(!current||current.data.sessionVersion!==t.v)return send(401,{error:"Sessão expirada."});
  let a=current.data;
  if(b.action==="changePassword"){
   if(!passwordValid(b.password)||!passwordValid(b.newPassword))throw err(400,"A senha precisa ter 10 caracteres ou mais.");
   if((a.lockUntil||0)>Date.now())throw err(429,"Muitas tentativas. Aguarde 15 minutos.");
   const old=await passwordHash(b.password,a.credentials.salt);
   if(!constant(old.hash,a.credentials.hash)){
    const failed=(a.lockUntil&&a.lockUntil<=Date.now()?0:(a.failed||0))+1;
    await writeAccount(t.u,{...a,failed,lockUntil:failed>=LIMIT?Date.now()+LOCK_MS:0},current.etag);throw err(401,"Senha atual incorreta.");
   }
   a={...a,credentials:await passwordHash(b.newPassword),sessionVersion:randomBytes(18).toString("hex"),failed:0,lockUntil:0,revision:a.revision+1};
   await writeAccount(t.u,a,current.etag);setCookie(res,tokenFor(t.u,secret,a.sessionVersion));return send(200,viewData(a,t.u));
  }
  if(b.action==="start"&&upgradeAdaptivePlan(a)!==a){await importCurrent(t.u,t.v);throw err(409,"Sua ficha foi atualizada. Confira a nova divisão e as restrições antes de iniciar.");}
  if(b.revision!==a.revision)throw err(409,"Os registros mudaram em outro aparelho. Atualize a tela.");
  if(needsSafetyReview(a)&&["start","save","finish","discard"].includes(b.action))throw err(409,"Atualize primeiro a triagem de saúde. Seu histórico foi preservado.");
  if(b.action==="questionnaire"){
   if(a.protectPlan)throw err(403,"Sua ficha já está configurada.");
   if(a.draft&&!needsSafetyReview(a))throw err(409,"Conclua ou descarte o treino antes de trocar a ficha.");
   let p;try{p=generatePlan(b.answers)}catch(e){throw err(400,e.message)}
   if(a.draft)a=archiveReviewDraft(a,b.confirmArchive);
   a={...a,questionnaire:p.answers,blockedReason:p.blocked?p.reason:null,plan:p.blocked?null:p,next:0};
  }else if(b.action==="start"){
   if(!isValidPlan(a.plan))throw err(409,"Preencha o questionário primeiro.");
   const workout=a.plan.workouts.find(w=>w.id===b.workoutId);if(!workout)throw err(400,"Ficha desconhecida.");
   const reason=workoutStartReason(a.plan,workout);if(reason)throw err(409,reason);
   if(a.draft)return send(200,viewData(a,t.u));
   a={...a,draft:newDraft(workout)};
  }else if(b.action==="save"||b.action==="finish"){
   if(!a.draft||!a.plan)throw err(409,"Nenhum treino em andamento.");
   const workout=a.plan.workouts.find(w=>w.id===a.draft.workoutId);if(!workout)throw err(409,"Ficha indisponível.");
   const draft=validateDraft(b.draft,workout,a.draft);
   if(a.plan.cardioDisabled&&draft.cardio!==0)throw err(400,"Esta ficha não inclui cardio.");
   if(b.action==="save")a={...a,draft};
   else {
    if(!draft.sets.flat().some(s=>s.done))throw err(400,"Registre pelo menos uma série.");
    if(a.history?.some(h=>h.id===draft.id))return send(200,viewData(a,t.u));
    const record={...draft,endedAt:now(),title:workout.title,focus:workout.focus,exercises:workout.exercises.map(e=>e.name),seriesKinds:workout.exercises.map(e=>e.series?.map(s=>s.kind)||Array(e.sets).fill("w"))};
    a={...a,history:[record,...(a.history||[])],draft:null,next:(a.plan.workouts.findIndex(w=>w.id===workout.id)+1)%a.plan.workouts.length};
   }
  }else if(b.action==="discard")a={...a,draft:null};
  else throw err(400,"Ação inválida.");
  a=imported(a,t.u);a.revision=(a.revision||0)+1;
  await writeAccount(t.u,a,current.etag);return send(200,viewData(a,t.u));
 }catch(e){
  // No passwords, questionnaire answers, tokens or blob contents are logged.
  if(!e.status)console.error("Ritmo request failure:",e?.name||"Error");
  return send(e.status||503,{error:e.status?e.message:"Serviço temporariamente indisponível. Tente novamente."});
 }
}
