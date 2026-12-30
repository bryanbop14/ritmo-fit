// Rule-based adult training. The questionnaire is a safety screen, not a medical prescription.
// Clinical programs are recorded only from individual professional instructions.
import {C,QUESTIONNAIRE_VERSION,conditionOptions,regionOptions,restrictionOptions,symptomOptions,clearanceOptions,cardioOptions,clinicalContext,individualPlanRequired,permittedCatalog} from "../public/training-rules.js";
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
 b.safetyNotes=a.safetyNotes.trim();
 if(a.height!==undefined&&a.height!==""&&Number(a.height)>=100&&Number(a.height)<=230)b.height=Number(a.height);
 if(a.weight!==undefined&&a.weight!==""&&Number(a.weight)>=30&&Number(a.weight)<=350)b.weight=Number(a.weight);
 return b;
}
const blocked=(a,reason)=>({blocked:true,reason,answers:a});
function clinicianPlan(a,raw){
 if(raw.guidedConfirmed!==true||!Array.isArray(raw.guided)||!raw.guided.length)return blocked(a,"Sua ficha precisa ser individualizada. Peça ao profissional que acompanha você a lista dos exercícios liberados, séries, repetições, descanso e limites de carga/amplitude. Depois volte ao questionário e registre exatamente o programa liberado. Nenhum exercício será sugerido automaticamente.");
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
  const items=sessions.get(session);items.push({id:"e"+items.length,name:e.name,muscle:e.muscle,sets,reps,rest,observation:note});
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

export function generatePlan(raw){
 const a=validateAnswers(raw);
 if(a.symptoms==="urgent")return blocked(a,"Você marcou sinais que podem exigir atendimento urgente. Não treine. Se esses sintomas estiverem acontecendo agora, procure pronto atendimento; em caso de emergência, ligue 192 (SAMU).");
 if(a.symptoms==="active")return blocked(a,"Há dor nova, piora de sintomas, inchaço ou instabilidade. Suspenda a geração da ficha e procure o profissional que acompanha você antes de voltar a treinar.");
 if(a.clearance==="restricted"&&a.restrictions.includes("none")&&!a.safetyNotes)return blocked(a,"Informe quais são as restrições ou orientações da sua liberação profissional antes de montar a ficha.");
 if(a.clearance==="pending"||(clinicalContext(a)&&a.clearance==="none"))return blocked(a,"Antes de iniciar uma ficha, confirme com o profissional que acompanha você quais atividades de musculação estão liberadas e quais restrições se aplicam.");
 if(individualPlanRequired(a))return clinicianPlan(a,raw);
 const conservative=a.level==="beginner"||clinicalContext(a)||a.age>=65;
 const trainingDays=conservative?Math.min(a.days,3):a.days;
 let split,sequence;
 if(a.preference==="ppl"){
  if(trainingDays<3)throw Error("Push / Pull / Lower precisa de pelo menos 3 dias por semana. Altere a frequência ou a divisão.");
  split="Push / Pull / Lower";sequence=["push","pull","lower"];
 }else if(a.preference==="upperlower"){
  if(trainingDays<2)throw Error("Upper / Lower precisa de pelo menos 2 dias por semana.");
  split="Upper / Lower";sequence=trainingDays<=3?["upperA","lowerA"]:["upperA","lowerA","upperB","lowerB"];
 }else if(a.preference==="full"||trainingDays<=3){split="Full Body";sequence=["fullA","fullB","fullC"].slice(0,Math.min(3,trainingDays));}
 else if(trainingDays===4||trainingDays===5){split="Upper / Lower";sequence=["upperA","lowerA","upperB","lowerB"];if(trainingDays===5)sequence.push("fullC");}
 else {split="Push / Pull / Lower";sequence=["push","pull","lower"];}
 const effectiveDays=split==="Full Body"?Math.min(trainingDays,3):trainingDays;
 const clinical=clinicalContext(a);
 const cardio=a.cardioChoice==="none"?0:a.goal==="weight"||a.goal==="health"?Math.min(20,Math.max(5,Math.round(a.minutes*.20/5)*5)):Math.min(10,Math.max(5,Math.round(a.minutes*.10/5)*5));
 const cardioMode=cardio===0?"Cardio não incluído.":(cardioOptions.find(x=>x[0]===a.cardioChoice)?.[1]||"Atividade escolhida")+" — ritmo confortável, apenas se liberado e tolerado";
 const warmup=a.minutes<=30?5:8,rest=conservative?90:a.goal==="strength"?150:90;
 const rir=conservative?"3–4":"2–3",sets=conservative||a.minutes<=30?2:(a.goal==="muscle"||a.goal==="strength")?3:2;
 const reps=conservative?"10–15":a.goal==="strength"?"6–10":a.goal==="muscle"?"8–12":"10–15";
 const budget=Math.max(3,Math.min(8,Math.floor((a.minutes-warmup-cardio)/(sets*(.65+rest/60)+.7))));
 const permissible=new Set(permittedCatalog(a).map(e=>e.name));
 const workouts=sequence.map((key,i)=>{
  let keys=definitions[key].slice();
  const additions=focusKeys[a.focus].filter(k=>!keys.includes(k)&&((key.startsWith("lower")||key==="lower")?["glute","side","calf","core","coreSafe"].includes(k):(key.startsWith("upper")||key==="push"||key==="pull")?!["glute","side","calf"].includes(k):true));
  if(additions.length)keys=[...keys.slice(0,3),...additions,...keys.slice(3)];
  const ex=[],names=new Set();
  for(const k of keys){const [name,muscle]=C[k][a.equipment];if(permissible.has(name)&&!names.has(name)){names.add(name);ex.push({id:"e"+ex.length,name,muscle,sets,reps,rest,rir});}if(ex.length>=budget)break;}
  return {id:"w"+i,title:label[key][0],focus:label[key][1],exercises:ex};
 });
 if(workouts.some(w=>!w.exercises.length))return blocked(a,"Não há exercícios compatíveis suficientes para esta divisão. Solicite um programa individualizado.");
 const notes=[
  "Divisão: "+split+". Faça "+effectiveDays+" sessões de musculação por semana"+(effectiveDays<a.days?"; os outros dias ficam para recuperação, conforme orientação.":"."),
  conservative?"Comece com cargas confortáveis, técnica controlada e sem falha muscular.":"Aumente gradualmente a carga apenas com técnica estável e reserva.",
  "Alterne as sessões na ordem da ficha. Mantenha tempo de recuperação.",
  "Ajuste os equipamentos ao seu corpo com orientação presencial.",
  ...(clinical?["Siga a liberação profissional e as restrições declaradas. Sem impacto; pare se houver sintomas novos, piora ou inchaço. O app não substitui atendimento."]:[]),
  ...(a.goal==="weight"?["A musculação favorece saúde, condicionamento e preservação muscular. Não há promessa de emagrecimento."]:[])
 ];
 return {blocked:false,split,days:effectiveDays,availableDays:a.days,minutes:a.minutes,warmup,cardio,cardioMode,cardioDisabled:cardio===0,workouts,notes,answers:a,source:"rules-v2",createdAt:new Date().toISOString()};
}
export function isValidPlan(p){
 return !!p&&Array.isArray(p.workouts)&&p.workouts.length>0&&p.workouts.every(w=>typeof w.id==="string"&&typeof w.title==="string"&&Array.isArray(w.exercises)&&w.exercises.length>0&&w.exercises.every(e=>typeof e.name==="string"&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=5));
}
