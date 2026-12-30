export const C={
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

// Shared vocabulary and conservative restriction gates. Clinical conditions do not
// imply particular exercises are safe. Complex cases require an individually approved list.
export const QUESTIONNAIRE_VERSION=2;
export const conditionOptions=[
 ["none","Nenhuma condição ou lesão conhecida"],
 ["lipedema","Lipedema / linfedema"],
 ["bursitis","Bursite"],
 ["disc","Protusão ou hérnia de disco"],
 ["effusion","Derrame articular / líquido na articulação"],
 ["joint","Lesão ligamentar, menisco, artrose ou outra condição articular"],
 ["tendon","Tendinite / lesão de tendão ou músculo"],
 ["spine","Dor ou outra alteração na coluna"],
 ["surgery","Cirurgia, fratura ou lesão recente"],
 ["cardiometabolic","Condição cardíaca, respiratória, metabólica ou pressão não controlada"],
 ["pregnancy","Gestação ou pós-parto"],
 ["other","Outra condição que precisa de atenção"]
];
export const regionOptions=[
 ["none","Nenhuma região com limitação"],
 ["shoulder","Ombro / braço"],["neck","Cervical"],["lumbar","Lombar / coluna"],["hip","Quadril"],["knee","Joelho"],["ankle","Tornozelo / pé"],["wrist","Punho / cotovelo"],["other","Outra região"]
];
export const restrictionOptions=[
 ["none","Nenhuma restrição específica"],
 ["impact","Sem impacto: corrida, saltos ou exercícios de impacto"],
 ["arm_raise","Sem elevar braços / ombros (inclusive acima da cabeça)"],
 ["shoulder_load","Sem carga ou esforço no ombro"],
 ["legpress","Sem leg press (qualquer variação)"],
 ["knee_bend","Sem agachar ou flexionar o joelho sob carga"],
 ["knee_load","Sem carga / esforço no joelho"],
 ["weight_bearing","Sem exercício em pé ou apoio de peso nas pernas"],
 ["lumbar_load","Sem sobrecarga, inclinação ou esforço na lombar"],
 ["spine_bend","Sem flexão, extensão ou rotação da coluna sob esforço"],
 ["external_load","Sem carga externa (máquinas, pesos, elásticos)"],
 ["other","Outra restrição ou limite de amplitude/carga"]
];
export const symptomOptions=[
 ["none","Não tenho sintomas atuais ou piora recente"],
 ["stable","Tenho sintomas conhecidos, estáveis e acompanhados"],
 ["active","Dor nova ou piorando, inchaço novo/aumentando, travamento ou instabilidade"],
 ["urgent","Dor no peito, desmaio, tontura inexplicada, falta de ar intensa, joelho muito inchado/quente com febre, incapacidade de apoiar a perna, fraqueza nova importante, dormência genital ou alteração nova no controle da urina/fezes"]
];
export const clearanceOptions=[
 ["none","Não tenho condição/restrição que exija liberação"],
 ["cleared","Fui avaliado e liberado para musculação, sem restrição específica"],
 ["restricted","Fui liberado para musculação com restrições ou exercícios específicos"],
 ["pending","Não fui liberado, estou em tratamento sem liberação para academia, ou tenho dúvida"]
];
export const cardioOptions=[["none","Nenhum cardio liberado / prefiro não fazer"],["bike","Bicicleta ergométrica"],["walk","Caminhada confortável (baixo impacto, se liberada)"],["water","Exercício aquático"]];
export const hasSelections=(xs)=>Array.isArray(xs)&&xs.some(x=>x!=="none");
export const clinicalContext=a=>hasSelections(a.conditions)||hasSelections(a.regions)||hasSelections(a.restrictions)||a.symptoms==="stable"||!!a.safetyNotes?.trim();
export const individualPlanRequired=a=>(
 (a.conditions||[]).some(x=>!["none","lipedema"].includes(x))||
 hasSelections(a.regions)||(a.restrictions||[]).some(x=>!["none","impact"].includes(x))||
 (a.symptoms==="stable"&&!(a.conditions||[]).includes("lipedema"))||!!a.safetyNotes?.trim()
);
export const eligibleForGuided=a=>["cleared","restricted"].includes(a.clearance)&&["none","stable"].includes(a.symptoms)&&individualPlanRequired(a);
// Tags describe broad movement categories, not clinical suitability.
// For ambiguous restrictions, deliberately exclude a larger class of movements.
const keyFlags={
 squat:["knee_bend","knee_load","weight_bearing","lumbar_load"],
 kneeSafe:["knee_bend","knee_load","lumbar_load"],
 ham:["knee_bend","knee_load"],hinge:["knee_bend","knee_load","lumbar_load","spine_bend","weight_bearing"],
 glute:["knee_bend","knee_load","lumbar_load"],side:["knee_load","weight_bearing"],calf:["knee_load","weight_bearing"],
 push:["arm_raise","shoulder_load"],row:["arm_raise","shoulder_load","lumbar_load"],pulldown:["arm_raise","shoulder_load"],
 shoulder:["arm_raise","shoulder_load"],lateral:["arm_raise","shoulder_load"],rear:["arm_raise","shoulder_load"],
 triceps:["shoulder_load","arm_raise"],biceps:["shoulder_load"],core:["arm_raise","shoulder_load","lumbar_load","spine_bend"],coreSafe:["lumbar_load","weight_bearing"]
};
const catalog=new Map();
for(const [key,variants] of Object.entries(C)){
 for(const [equipment,[name,muscle]] of Object.entries(variants)){
  const item=catalog.get(name)||{name,muscle,equipment:[],flags:new Set()};
  item.equipment.push(equipment);for(const tag of keyFlags[key]||[])item.flags.add(tag);
  if(name.toLowerCase().includes("leg press"))item.flags.add("legpress");
  if(equipment!=="bodyweight"&&!["Ponte de glúteos","Contração abdominal em pé","Panturrilha em pé com apoio","Agachamento assistido à cadeira"].includes(name))item.flags.add("external_load");
  catalog.set(name,item);
 }
}
export const exerciseCatalog=[...catalog.values()].map(x=>({...x,equipment:[...new Set(x.equipment)],flags:[...x.flags]}));
export function permittedCatalog(a){
 const equip=a.equipment==="gym"?["gym","home","bodyweight"]:a.equipment==="home"?["home","bodyweight"]:["bodyweight"];
 return exerciseCatalog.filter(x=>x.equipment.some(e=>equip.includes(e))&&!x.flags.some(f=>(a.restrictions||[]).includes(f)));
}
