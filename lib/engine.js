// Rule-based adult training. The questionnaire is a safety screen, not a medical prescription.
// Clinical restrictions narrow the exercise catalog; cautionary previews remain visible.
import {C,QUESTIONNAIRE_VERSION,conditionOptions,regionOptions,restrictionOptions,symptomOptions,clearanceOptions,cardioOptions,clinicalContext,individualPlanRequired,permittedCatalog,adaptedCatalog,restrictionProfile,precautionLabels,exerciseHoldReason} from "../public/training-rules.js";
export const SOURCES=[
 {name:"ACSM 2026 — treinamento resistido para adultos saudáveis",url:"https://pubmed.ncbi.nlm.nih.gov/41843416/"},
 {name:"OMS — diretrizes de atividade física",url:"https://www.who.int/initiatives/behealthy/physical-activity/"},
 {name:"Split vs Full Body — revisão sistemática 2024",url:"https://pubmed.ncbi.nlm.nih.gov/38595233/"},
 {name:"Consenso brasileiro sobre lipedema",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11815829/"},
 {name:"NHS — dor no joelho",url:"https://www.nhs.uk/symptoms/knee-pain/"},
 {name:"NHS — dor no ombro",url:"https://www.nhs.uk/symptoms/shoulder-pain/"},
 {name:"NHS — dor lombar",url:"https://www.nhs.uk/conditions/back-pain/"}
];
const allowed={goal:["health","weight","muscle","strength"],level:["beginner","intermediate","advanced"],equipment:["gym","home","bodyweight"],focus:["balanced","legs","upper","core"],preference:["balanced","ppl","full","upperlower"],symptoms:symptomOptions.map(x=>x[0]),clearance:clearanceOptions.map(x=>x[0]),cardioChoice:cardioOptions.map(x=>x[0])};
function choices(a,key,options){
 const list=a[key];if(!Array.isArray(list)||!list.length||list.length>options.length||new Set(list).size!==list.length||list.some(x=>!options.some(o=>o[0]===x))||(list.includes("none")&&list.length!==1))throw Error("Confirme todas as condições, regiões e restrições (ou marque nenhuma).");
 return [...list];
}
export function validateAnswers(a){
 if(!a||typeof a!=="object"||Array.isArray(a)||a.version!==QUESTIONNAIRE_VERSION)throw Error("Atualize o aplicativo e responda à nova triagem de saúde.");
 const n=Number(a.age), days=Number(a.days), minutes=Number(a.minutes);
 if(!Number.isInteger(n)||n<18||n>100)throw Error("Este gerador é para adultos de 18 a 100 anos.");
 if(!Number.isInteger(days)||days<1||days>6||![20,30,45,60,75,90].includes(minutes))throw Error("Selecione frequência e duração válidas.");
 const b={version:QUESTIONNAIRE_VERSION,age:n,days,minutes};
 for(const [k,v] of Object.entries(allowed)){if(!v.includes(a[k]))throw Error("Responda todas as perguntas.");b[k]=a[k]}
 b.conditions=choices(a,"conditions",conditionOptions);b.regions=choices(a,"regions",regionOptions);b.restrictions=choices(a,"restrictions",restrictionOptions);
 if(typeof a.safetyNotes!=="string"||a.safetyNotes.length>1000)throw Error("Confira as orientações adicionais (até 1.000 caracteres).");
 b.safetyNotes=a.safetyNotes.trim();b.notesCovered=a.notesCovered===true;
 if(a.height!==undefined&&a.height!==""&&Number(a.height)>=100&&Number(a.height)<=230)b.height=Number(a.height);
 if(a.weight!==undefined&&a.weight!==""&&Number(a.weight)>=30&&Number(a.weight)<=350)b.weight=Number(a.weight);
 return b;
}

function clinicianPlan(a,raw){
 if(raw.guidedConfirmed!==true||!Array.isArray(raw.guided)||!raw.guided.length)throw Error("Confirme os exercícios que foram liberados individualmente.");
 if(raw.guided.length>36)throw Error("Registre até 36 exercícios no programa orientado.");
 const permissible=new Map(permittedCatalog(a).map(e=>[e.name,e]));
 const workouts=[],sessions=new Map(),seen=new Set(),guided=[];
 for(const row of raw.guided){
  if(!row||typeof row!=="object")throw Error("Exercício orientado inválido.");
  const e=permissible.get(row.name),session=Number(row.session),sets=Number(row.sets),rest=Number(row.rest);
  const reps=String(row.reps??"").trim(),note=typeof row.note==="string"?row.note.trim():"";
  if(!e)throw Error("Um exercício não está disponível ou contraria uma restrição declarada. Remova-o e confira com o profissional.");
  if(!Number.isInteger(session)||session<1||session>a.days||!Number.isInteger(sets)||sets<1||sets>5||!Number.isInteger(rest)||rest<10||rest>600||!/^([1-9]|[1-5][0-9]|60)(?:\s*[-–]\s*([1-9]|[1-5][0-9]|60))?$/.test(reps)||!note||note.length>400)throw Error("Informe sessão, séries (1–5), repetições, descanso (10–600s) e instruções de cada exercício conforme a liberação.");
  const nums=reps.split(/[-–]/).map(Number);if(nums.length===2&&nums[0]>nums[1])throw Error("A faixa de repetições deve estar em ordem crescente.");
  const k=session+"|"+e.name;if(seen.has(k))throw Error("O mesmo exercício está duplicado em uma sessão.");seen.add(k);
  if(!sessions.has(session))sessions.set(session,[]);
  const items=sessions.get(session);items.push({id:"e"+items.length,name:e.name,muscle:e.muscle,sets,reps,rest,observation:note,...(e.name.endsWith(", sem carga")?{noExternalLoad:true,mobility:true}:{})});
  guided.push({session,name:e.name,sets,reps,rest,note});
 }
 for(const [session,exercises] of [...sessions].sort((x,y)=>x[0]-y[0]))workouts.push({id:"guided-"+session,title:"Sessão "+session,focus:"Programa liberado individualmente",exercises});
 const answers={...a,guidedConfirmed:true,guided};
 return {blocked:false,split:"Programa orientado",days:workouts.length,availableDays:a.days,minutes:a.minutes,warmup:0,cardio:0,cardioMode:"Somente o que foi orientado presencialmente; nenhum cardio automático.",cardioDisabled:true,workouts,notes:["Ficha registrada exatamente a partir dos exercícios que você declarou terem sido liberados individualmente. O aplicativo não verificou essa liberação e não recomenda progressão automática.","Respeite as instruções de carga e amplitude registradas em cada exercício. Em caso de dúvida, dor nova, piora ou inchaço, suspenda a sessão e consulte o profissional.","Nenhum exercício, aquecimento ou cardio foi acrescentado automaticamente."],answers,source:"clinician-v2",createdAt:new Date().toISOString()};
}
const definitions={
 fullA:["squat","push","row","ham","shoulder","core","calf"],
 fullB:["glute","pulldown","push","squat","rear","core","biceps"],
 fullC:["squat","row","push","ham","lateral","core","triceps"],
 upperA:["push","row","pulldown","shoulder","triceps","biceps","core"],
 upperB:["row","push","rear","pulldown","lateral","biceps","triceps"],
 lowerA:["squat","ham","glute","calf","side","core"],
 lowerB:["glute","squat","ham","side","calf","core"],
 push:["push","shoulder","lateral","triceps","core"],
 pull:["row","pulldown","rear","biceps","core"],
 lower:["squat","ham","glute","side","calf","core"]
};
const label={fullA:["Full Body A","Corpo inteiro"],fullB:["Full Body B","Corpo inteiro"],fullC:["Full Body C","Corpo inteiro"],upperA:["Upper I","Peito, costas, ombros e braços"],upperB:["Upper II","Membros superiores"],lowerA:["Lower I","Quadríceps, glúteos e posteriores"],lowerB:["Lower II","Posteriores e glúteos"],push:["PUSH","Peito, ombros e tríceps"],pull:["PULL","Costas e bíceps"],lower:["LOWER","Pernas e glúteos"]};
const focusKeys={legs:["glute","side","calf"],upper:["row","push","biceps"],core:["core","coreSafe"],balanced:[]};

// A five-session cycle can rotate across weeks; frequency is independent of template count.
const HYBRID="Push / Pull / Lower I / Upper / Lower II";
function cycle(a,days){
 if(a.preference==="ppl"){
  if(days<3)throw Error("O ciclo Push / Pull / Lower I / Upper / Lower II precisa de pelo menos 3 dias por semana. Altere a frequência ou escolha outra divisão.");
  return [HYBRID,["push","pull","lowerA","upperA","lowerB"]];
 }
 if(a.preference==="upperlower"){
  if(days<2)throw Error("Upper / Lower precisa de pelo menos 2 dias por semana.");
  return ["Upper / Lower",days<=3?["upperA","lowerA"]:["upperA","lowerA","upperB","lowerB"]];
 }
 if(a.preference==="full"||days<=3)return ["Full Body",["fullA","fullB","fullC"].slice(0,Math.min(3,days))];
 if(days===4)return ["Upper / Lower",["upperA","lowerA","upperB","lowerB"]];
 return [HYBRID,["push","pull","lowerA","upperA","lowerB"]];
}
const alternativeKeys={
 squat:["kneeSafe","glute","side"],ham:["hinge","glute"],glute:["side"],calf:["ankleMobility"],
 biceps:["elbowSeated","elbowMobility"],triceps:["elbowMobility"],core:["coreSafe"]
};
// The shared catalog and the same exclusions apply to substitutions from all equipment tiers.
function candidateVariants(key,equipment){
 const variants=C[key],order=equipment==="gym"?["gym","home","bodyweight"]:equipment==="home"?["home","bodyweight"]:["bodyweight"];
 return order.map(k=>variants[k]).filter(Boolean);
}
const mobilityNotes={
 "Flexão e extensão de cotovelos sentada, sem carga":"Mobilidade leve. Apoie o tronco e os braços junto ao corpo, mova apenas os cotovelos em amplitude confortável. Sem halteres ou resistência. Não force se houver dor.",
 "Elevação de calcanhares sentada, sem carga":"Mobilidade leve. Sente-se com apoio e pés no chão; mova apenas os tornozelos, sem pressão adicional sobre o joelho. Sem pesos. Pare se houver dor."
};
export function generatePlan(raw){
 const a=validateAnswers(raw);
 const clinical=clinicalContext(a),complex=individualPlanRequired(a);
 const hold=exerciseHoldReason(a);
 // A professional's individually prescribed program remains optional when already documented.
 if(raw.guidedConfirmed===true&&Array.isArray(raw.guided)&&raw.guided.length&&["cleared","restricted"].includes(a.clearance)&&["none","stable"].includes(a.symptoms))return clinicianPlan(a,raw);
 const conservative=a.level==="beginner"||clinical||!!hold||a.age>=65;
 const trainingDays=conservative?Math.min(a.days,3):a.days;
 const [split,sequence]=cycle(a,trainingDays);
 const effectiveDays=split==="Full Body"?Math.min(trainingDays,3):trainingDays;
 const profile=restrictionProfile(a),permissible=new Map(adaptedCatalog(a).map(e=>[e.name,e]));
 // With recent symptoms, reserve the cycle outline for future review rather than presenting sets.
 const acute=["urgent","active"].includes(a.symptoms);
 const cardioAllowed=!acute&&!hold&&!complex&&a.cardioChoice!=="none"&&!profile.all.includes("weight_bearing")&&!profile.all.includes("knee_load")&&!profile.all.includes("ankle_load")&&!profile.all.includes("lumbar_load")&&!profile.all.includes("hip_load")&&!profile.all.includes("shoulder_load")&&!profile.all.includes("arm_raise");
 const cardio=cardioAllowed?(clinical?5:a.goal==="weight"||a.goal==="health"?Math.min(20,Math.max(5,Math.round(a.minutes*.20/5)*5)):Math.min(10,Math.max(5,Math.round(a.minutes*.10/5)*5))):0;
 const cardioMode=cardio===0?(complex||hold?"Nenhum cardio automático. Siga apenas a modalidade e a duração já orientadas.":"Cardio não incluído."):(cardioOptions.find(x=>x[0]===a.cardioChoice)?.[1]||"Atividade escolhida")+" — ritmo confortável, apenas conforme tolerância e orientação";
 const warmup=complex||hold?0:a.minutes<=30?5:8;
 const rest=complex?120:conservative?90:a.goal==="strength"?150:90;
 const rir=complex?"4–5":conservative?"3–4":"2–3";
 const sets=complex?1:conservative||a.minutes<=30?2:(a.goal==="muscle"||a.goal==="strength")?3:2;
 const reps=conservative?"10–15":a.goal==="strength"?"6–10":a.goal==="muscle"?"8–12":"10–15";
 const budget=Math.max(2,Math.min(complex?4:8,Math.floor((a.minutes-warmup-cardio)/(sets*(.65+rest/60)+.7))));
 const workouts=sequence.map((key,i)=>{
  let keys=definitions[key].slice();
  const focus=key==="push"?["push","shoulder","lateral","triceps","core","coreSafe"]:key==="pull"?["row","pulldown","rear","biceps","core","coreSafe"]:key.startsWith("lower")||key==="lower"?["glute","side","calf","core","coreSafe"]:key.startsWith("upper")?["row","push","biceps","core","coreSafe"]:null;
  const additions=focusKeys[a.focus].filter(k=>!keys.includes(k)&&(!focus||focus.includes(k)));
  if(additions.length)keys=[...keys.slice(0,3),...additions,...keys.slice(3)];
  const ex=[],names=new Set(),omitted=[];
  function select(k,allowAlt=false){
   const variants=clinical?candidateVariants(k,a.equipment):[C[k][a.equipment]];
   for(const [name,muscle] of variants){
    if(!permissible.has(name)||names.has(name))continue;
    const mobility=Object.hasOwn(mobilityNotes,name);
    // Mobility is shown honestly and used only as a fallback for a specifically restricted profile.
    if(mobility&&!clinical)continue;
    names.add(name);
    const observation=mobility?mobilityNotes[name]:clinical?"Carga mínima e movimento controlado, sem forçar amplitude ou prender a respiração. Respeite os limites já orientados; suspenda se houver dor, piora ou inchaço.":"";
    ex.push({id:"e"+ex.length,name,muscle,sets:mobility?1:sets,reps:mobility?"8–10":reps,rest:mobility?90:rest,rir:mobility?null:rir,...(observation?{observation}:{}),...(mobility?{noExternalLoad:true,mobility:true}:{})});
    return true;
   }
   if(allowAlt)for(const alt of alternativeKeys[k]||[])if(select(alt,false))return true;
   return false;
  }
  if(!acute){
   for(const k of keys){
    if(ex.length>=budget)break;
    const preferred=C[k][a.equipment][0];
    if(!select(k,clinical)&&!names.has(preferred))omitted.push(preferred);
   }
   // When every intended movement is excluded, keep that cycle slot visible.
   // Only a gentle movement from the same region may be offered; never invent a loaded substitute.
   if(!ex.length&&clinical){
    if(key==="push"||key==="pull"||key.startsWith("upper"))select("elbowMobility");
    else if(key.startsWith("lower")||key==="lower")select("ankleMobility");
    else {select("elbowMobility");select("ankleMobility");}
   }
  }
  const onlyMobility=ex.length>0&&ex.every(e=>e.mobility);
  const title=split===HYBRID&&key==="upperA"?"UPPER":label[key][0];
  return {id:"w"+i,title,focus:onlyMobility?"Mobilidade leve · musculação limitada":clinical&&ex.length?"Adaptado · "+[...new Set(ex.map(e=>e.muscle))].join(", "):label[key][1],exercises:ex,omitted:[...new Set(omitted)],disabled:ex.length===0,restrictionNote:acute?"Sessão em espera por sintomas atuais.":!ex.length?"Os movimentos deste grupo foram excluídos pelas restrições. Não há substituto adequado no catálogo.":onlyMobility?"Nesta sessão, as restrições permitem apenas uma proposta de mobilidade leve, sem carga externa.":"",};
 });
 const reviewOnly=!!hold||workouts.every(w=>w.disabled);
 const holdReason=hold||(reviewOnly?"Nenhum exercício do catálogo passou pelos filtros. A divisão e as restrições permanecem visíveis para que você possa revisar a ficha com o profissional.":"");
 const declared=profile.declared.map(k=>precautionLabels[k]||k),automatic=profile.automatic.map(k=>precautionLabels[k]||k);
 const notes=[
  "Divisão: "+split+". "+effectiveDays+" sessões por semana em rotação"+(sequence.length>effectiveDays?". Continue o ciclo na semana seguinte, sem dobrar treinos para compensar.":"."),
  conservative?"Comece com cargas confortáveis, técnica controlada e sem falha muscular.":"Aumente gradualmente a carga apenas com técnica estável e reserva.",
  "Alterne as sessões na ordem da ficha. Mantenha tempo de recuperação.",
  ...(clinical?["Movimentos incompatíveis foram excluídos. A seleção é uma proposta baseada nas respostas, não uma liberação clínica individual. Respeite orientações profissionais e não insista em exercícios que provoquem ou agravem sintomas. Nenhuma progressão de carga é automática."]:[]),
  ...(holdReason?[holdReason]:[]),
  ...(a.goal==="weight"?["A musculação favorece saúde, condicionamento e preservação muscular. Não há promessa de emagrecimento."]:[])
 ];
 return {blocked:false,split,days:effectiveDays,availableDays:a.days,minutes:a.minutes,warmup,cardio,cardioMode,cardioDisabled:cardio===0,workouts,notes,answers:a,source:"rules-v3",reviewOnly,holdReason,safety:{adapted:clinical,declared,automatic,extraNotes:a.safetyNotes||"",prescription:"Seleção conservadora baseada no questionário. Use somente movimentos já permitidos e tolerados."},createdAt:new Date().toISOString()};
}
export function isValidPlan(p){
 return !!p&&Array.isArray(p.workouts)&&p.workouts.length>0&&p.workouts.every(w=>typeof w.id==="string"&&typeof w.title==="string"&&Array.isArray(w.exercises)&&(w.exercises.length>0||p.source==="rules-v3"&&w.disabled===true)&&w.exercises.every(e=>typeof e.name==="string"&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=5));
}
export function workoutStartReason(plan,workout){
 if(plan?.reviewOnly)return plan.holdReason||"Revise a triagem antes de iniciar.";
 if(!workout||workout.disabled||!workout.exercises?.length)return "Esta sessão não possui exercícios compatíveis com as restrições informadas.";
 return "";
}
