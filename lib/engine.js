// Rule-based training prescription for adults. No medical diagnosis and no diet targets.
// References: ACSM 2026 position stand PMID 41843416; WHO 2020 guidelines;
// ACSM preparticipation screening; lipedema standard of care (2021).
export const SOURCES=[
 {name:"ACSM 2026 — treinamento resistido para adultos saudáveis",url:"https://pubmed.ncbi.nlm.nih.gov/41843416/"},
 {name:"OMS — diretrizes de atividade física",url:"https://www.who.int/initiatives/behealthy/physical-activity/"},
 {name:"ACSM — triagem pré-participação",url:"https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines"},
 {name:"Lipedema — padrão de cuidados",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8652358/"}
];
const allowed={goal:["health","weight","muscle","strength"],level:["beginner","intermediate","advanced"],equipment:["gym","home","bodyweight"],focus:["balanced","legs","upper","core"],screen:["none","cleared","uncleared","redflag"],limitation:["none","lowimpact","knee","back","shoulder"],preference:["balanced","ppl","full"]};
export function validateAnswers(a){
 if(!a||typeof a!=="object"||Array.isArray(a))throw Error("Questionário inválido.");
 const n=Number(a.age), days=Number(a.days), minutes=Number(a.minutes);
 if(!Number.isInteger(n)||n<18||n>100)throw Error("Este gerador é para adultos de 18 a 100 anos.");
 if(!Number.isInteger(days)||days<1||days>6||![20,30,45,60,75,90].includes(minutes))throw Error("Selecione frequência e duração válidas.");
 const b={age:n,days,minutes};
 for(const [k,v] of Object.entries(allowed)){if(!v.includes(a[k]))throw Error("Responda todas as perguntas.");b[k]=a[k]}
 if((b.screen==="none"&&b.limitation!=="none")|| (b.screen==="cleared"&&b.limitation==="none"&&a.hasRestrictions===true)) throw Error("Informe sua condição e se recebeu orientação profissional.");
 if(a.height!==undefined&&a.height!==""&&Number(a.height)>=100&&Number(a.height)<=230)b.height=Number(a.height);
 if(a.weight!==undefined&&a.weight!==""&&Number(a.weight)>=30&&Number(a.weight)<=350)b.weight=Number(a.weight);
 return b;
}
const C={
 squat:{gym:["Leg press horizontal","quadríceps"],home:["Agachamento assistido à cadeira","quadríceps"],bodyweight:["Sentar e levantar de cadeira","quadríceps"]},
 kneeSafe:{gym:["Elevação pélvica na máquina","glúteos"],home:["Ponte de glúteos","glúteos"],bodyweight:["Ponte de glúteos","glúteos"]},
 ham:{gym:["Cadeira flexora","posteriores"],home:["Ponte de glúteos","posteriores"],bodyweight:["Ponte de glúteos","posteriores"]},
 hinge:{gym:["Flexora sentada","posteriores"],home:["Levantamento terra romeno com halteres leves","posteriores"],bodyweight:["Ponte de glúteos com pausa","posteriores"]},
 glute:{gym:["Elevação pélvica na máquina","glúteos"],home:["Ponte de glúteos com halter","glúteos"],bodyweight:["Ponte de glúteos","glúteos"]},
 side:{gym:["Cadeira abdutora","glúteos"],home:["Abdução de quadril com faixa","glúteos"],bodyweight:["Abdução de quadril em pé com apoio","glúteos"]},
 calf:{gym:["Panturrilha sentada","panturrilhas"],home:["Panturrilha em pé com apoio","panturrilhas"],bodyweight:["Panturrilha em pé com apoio","panturrilhas"]},
 push:{gym:["Supino na máquina","peito"],home:["Supino com halteres no chão","peito"],bodyweight:["Flexão inclinada na parede","peito"]},
 row:{gym:["Remada na máquina com apoio","costas"],home:["Remada unilateral com halter e apoio","costas"],bodyweight:["Retração escapular em pé","costas"]},
 pulldown:{gym:["Puxada alta na polia","costas"],home:["Puxada com faixa elástica (fixação segura)","costas"],bodyweight:["Remada isométrica com auto-resistência","costas"]},
 shoulder:{gym:["Desenvolvimento na máquina","ombros"],home:["Desenvolvimento sentado com halteres leves","ombros"],bodyweight:["Elevação lateral sem carga","ombros"]},
 lateral:{gym:["Elevação lateral na máquina","ombros"],home:["Elevação lateral com halteres","ombros"],bodyweight:["Elevação lateral sem carga","ombros"]},
 triceps:{gym:["Tríceps na corda","tríceps"],home:["Extensão de tríceps com faixa","tríceps"],bodyweight:["Flexão de braços na parede, pegada confortável","tríceps"]},
 biceps:{gym:["Rosca Scott na máquina","bíceps"],home:["Rosca com halteres","bíceps"],bodyweight:["Rosca com auto-resistência","bíceps"]},
 rear:{gym:["Crucifixo invertido na máquina","ombros"],home:["Remada alta com faixa leve","ombros"],bodyweight:["Retração escapular em pé","ombros"]},
 core:{gym:["Pallof press na polia","abdômen"],home:["Dead bug","abdômen"],bodyweight:["Dead bug","abdômen"]},
 coreSafe:{gym:["Contração abdominal em pé","abdômen"],home:["Contração abdominal em pé","abdômen"],bodyweight:["Contração abdominal em pé","abdômen"]}
};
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
 if(a.screen==="redflag")return {blocked:true,reason:"Você relatou sintomas de alerta. Não inicie uma nova rotina até avaliação profissional. Se sentir dor no peito, desmaio ou falta de ar intensa agora, busque atendimento urgente.",answers:a};
 if(a.screen==="uncleared")return {blocked:true,reason:"Antes de personalizar o treino, obtenha orientação profissional para a condição ou limitação informada. Depois, refaça o questionário.",answers:a};
 const novice=a.level==="beginner",conservative=novice||a.screen==="cleared"||a.age>=65;
 const trainingDays=conservative?Math.min(a.days,3):a.days;
 let split,sequence;
 if(trainingDays<=3||a.preference==="full"||conservative){split="Full Body";sequence=["fullA","fullB","fullC"].slice(0,Math.min(3,trainingDays));}
 else if(trainingDays===4||trainingDays===5&&a.preference!=="ppl"){split="Upper / Lower";sequence=["upperA","lowerA","upperB","lowerB"];if(trainingDays===5)sequence.push("fullC");}
 else {split="Push / Pull / Lower";sequence=["push","pull","lower"]; }
 // Repeated full-body is not programmed >3 days in a week: use remaining days for activity/recovery.
 const effectiveDays=split==="Full Body"?Math.min(trainingDays,3):trainingDays;
 const cardio=a.goal==="weight"||a.goal==="health"?Math.min(20,Math.max(5,Math.round(a.minutes*.20/5)*5)):Math.min(10,Math.max(5,Math.round(a.minutes*.10/5)*5));
 const warmup=a.minutes<=30?5:8, rest=conservative?90:a.goal==="strength"?150:90;
 const rir=conservative?"3–4":a.goal==="strength"?"2–3":"2–3";
 let sets=conservative?2:(a.goal==="muscle"||a.goal==="strength")?3:2;
 if(a.minutes<=30)sets=2;
 const reps=conservative?"10–15":a.goal==="strength"?"6–10":a.goal==="muscle"?"8–12":"10–15";
 const perExercise=sets*(.65+rest/60)+.7;
 const budget=Math.max(3,Math.min(8,Math.floor((a.minutes-warmup-cardio)/perExercise)));
 const mapping=(key)=>{
  if(a.limitation==="knee"&&key==="squat")key="kneeSafe";
  if(a.limitation==="back"&&["hinge","core"].includes(key))key=key==="core"?"coreSafe":"ham";
  if(a.limitation==="shoulder"&&["shoulder","lateral","rear","pulldown"].includes(key))return null;
  // For shoulder limitations avoid pushing unless specifically cleared for these movements: omit and advise professional substitution.
  if(a.limitation==="shoulder"&&key==="push")return null;
  const [name,muscle]=C[key][a.equipment];
  return {name,muscle,sets,reps,rest,rir};
 };
 const workouts=sequence.map((key,i)=>{
  let keys=definitions[key].slice();
  // Retain essential compound patterns; put targeted accessories after the first 3 movements.
  const additions=focusKeys[a.focus].filter(k=>!keys.includes(k)&&((key.startsWith("lower")||key==="lower")?["glute","side","calf","core","coreSafe"].includes(k):(key.startsWith("upper")||key==="push"||key==="pull")?!["glute","side","calf"].includes(k):true));
  if(additions.length)keys=[...keys.slice(0,3),...additions,...keys.slice(3)];
  const ex=[],names=new Set();
  for(const k of keys){const e=mapping(k);if(e&&!names.has(e.name)){names.add(e.name);ex.push({...e,id:"e"+ex.length});}if(ex.length>=budget)break;}
  return {id:"w"+i,title:label[key][0],focus:label[key][1],exercises:ex};
 });
 const notes=[
  "Faça "+effectiveDays+" sessões de musculação por semana"+(effectiveDays<a.days?"; os outros dias podem ser de recuperação ou atividade leve, conforme tolerância.":"."),
  conservative?"Comece conservadoramente: cargas confortáveis, técnica controlada, sem falha muscular.":"Aumente gradualmente a carga apenas quando a técnica estiver estável e atingir o topo da faixa de repetições com reserva.",
  "Quando possível, mantenha intervalo entre sessões que exigem os mesmos músculos. Os treinos seguem em rotação.",
  a.equipment==="bodyweight"?"Treinos sem equipamento usam peso corporal ou auto-resistência; para progressão posterior, acessórios podem ampliar opções.":"Use os equipamentos ajustados ao seu corpo; peça orientação presencial na execução.",
  ...(a.screen==="cleared"?["Siga as restrições do profissional que autorizou o exercício. Pare se houver dor nova, piora de sintomas ou inchaço. A ficha não substitui acompanhamento clínico."]:[]),
  ...(a.limitation==="shoulder"?["Exercícios de empurrar e elevar o braço foram omitidos por precaução; peça alternativas individualizadas ao profissional."]:[]),
  ...(a.age>=65?["Se liberada e conforme tolerância, inclua exercícios supervisionados de equilíbrio e mobilidade."]:[]),
  ...(a.goal==="weight"?["A atividade física favorece saúde, condicionamento e preservação muscular. Não há meta de calorias, dieta ou promessa de perda de peso."]:[])
 ];
 return {blocked:false,split,days:effectiveDays,availableDays:a.days,minutes:a.minutes,warmup,cardio,cardioMode:a.screen==="cleared"||a.limitation!=="none"?"Baixo impacto: bicicleta, caminhada confortável ou atividade aquática, se liberada":"Caminhada ou bicicleta em ritmo que permita conversar",workouts,notes,answers:a,source:"rules-v1",createdAt:new Date().toISOString()};
}
export function isValidPlan(p){
 return !!p&&Array.isArray(p.workouts)&&p.workouts.length>0&&p.workouts.every(w=>typeof w.id==="string"&&typeof w.title==="string"&&Array.isArray(w.exercises)&&w.exercises.length>0&&w.exercises.every(e=>typeof e.name==="string"&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=5));
}
