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
 coreSafe:{gym:["Contração abdominal em pé","abdômen"],home:["Contração abdominal em pé","abdômen"],bodyweight:["Contração abdominal em pé","abdômen"]},
 elbowSeated:{gym:["Rosca sentada com halteres leves","bíceps"],home:["Rosca sentada com halteres leves","bíceps"],bodyweight:["Flexão e extensão de cotovelos sentada, sem carga","mobilidade"]},
 elbowMobility:{gym:["Flexão e extensão de cotovelos sentada, sem carga","mobilidade"],home:["Flexão e extensão de cotovelos sentada, sem carga","mobilidade"],bodyweight:["Flexão e extensão de cotovelos sentada, sem carga","mobilidade"]},
 ankleMobility:{gym:["Elevação de calcanhares sentada, sem carga","mobilidade"],home:["Elevação de calcanhares sentada, sem carga","mobilidade"],bodyweight:["Elevação de calcanhares sentada, sem carga","mobilidade"]}
};

// Shared vocabulary and conservative restriction gates. Clinical conditions do not
// imply particular exercises are safe. These filters identify candidates and never replace clinical judgement.
export const QUESTIONNAIRE_VERSION=2;
export const conditionOptions=[
 ["none","Nenhuma condição ou lesão conhecida"],
 ["lipedema","Lipedema / linfedema"],
 ["bursitis","Bursite"],
 ["disc","Protrusão ou hérnia de disco"],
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
 ["not_assessed","Ainda não recebi avaliação específica para musculação, mas não recebi ordem para suspender"],
 ["pending","Estou em tratamento sem liberação, tenho orientação para suspender o treino ou não sei se posso treinar"]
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
 squat:["knee_bend","knee_load","weight_bearing","lumbar_load","hip_load","ankle_load"],
 kneeSafe:["knee_bend","knee_load","lumbar_load","hip_load"],
 ham:["knee_bend","knee_load"],hinge:["knee_bend","knee_load","lumbar_load","spine_bend","weight_bearing","hip_load"],
 glute:["knee_bend","knee_load","lumbar_load","hip_load"],side:["knee_load","hip_load"],calf:["knee_load","ankle_load"],
 push:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load"],
 row:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load","lumbar_load"],
 pulldown:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load"],
 shoulder:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load"],
 lateral:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load"],
 rear:["arm_raise","shoulder_load","shoulder_motion","grip_load","neck_load"],
 triceps:["shoulder_load","grip_load"],biceps:["shoulder_load","grip_load"],
 core:["arm_raise","shoulder_load","spine_bend","lumbar_load","grip_load"],
 coreSafe:["lumbar_load","weight_bearing"],
 elbowSeated:["shoulder_load","grip_load"],elbowMobility:["elbow_motion"],ankleMobility:["ankle_motion"]
};
const unweighted=new Set(["Ponte de glúteos","Contração abdominal em pé","Panturrilha em pé com apoio","Agachamento assistido à cadeira","Flexão e extensão de cotovelos sentada, sem carga","Elevação de calcanhares sentada, sem carga","Ponte de glúteos com pausa","Retração escapular em pé","Sentar e levantar de cadeira","Elevação lateral sem carga","Flexão inclinada na parede","Flexão de braços na parede, pegada confortável","Dead bug","Abdução de quadril em pé com apoio","Rosca com auto-resistência","Remada isométrica com auto-resistência"]);
const catalog=new Map();
for(const [key,variants] of Object.entries(C)){
 for(const [equipment,[name,muscle]] of Object.entries(variants)){
  const item=catalog.get(name)||{name,muscle,equipment:[],flags:new Set()};
  item.equipment.push(equipment);for(const tag of keyFlags[key]||[])item.flags.add(tag);
  if(name.toLowerCase().includes("leg press"))item.flags.add("legpress");
  if(!unweighted.has(name)&&equipment!=="bodyweight")item.flags.add("external_load");
  // Setup and support requirements of specific variants. Cable pushdown requires a neutral elbow position.
  if(["Tríceps na corda","Extensão de tríceps com faixa","Rosca com halteres","Puxada com faixa elástica (fixação segura)","Elevação lateral com halteres","Elevação lateral sem carga","Abdução de quadril com faixa","Abdução de quadril em pé com apoio","Panturrilha em pé com apoio","Rosca com auto-resistência","Retração escapular em pé"].includes(name))item.flags.add("weight_bearing");
  if(["Tríceps na corda","Extensão de tríceps com faixa","Rosca com halteres","Rosca com auto-resistência","Abdução de quadril com faixa","Abdução de quadril em pé com apoio","Panturrilha em pé com apoio"].includes(name))item.flags.add("lumbar_load");
  if(["Flexão de braços na parede, pegada confortável","Rosca Scott na máquina"].includes(name)){item.flags.add("arm_raise");item.flags.add("shoulder_motion");}
  if(name==="Flexão de braços na parede, pegada confortável"||name==="Flexão inclinada na parede")item.flags.add("weight_bearing");
  if(name==="Rosca com auto-resistência"||name==="Remada isométrica com auto-resistência")item.flags.add("grip_load");
  if(name==="Flexão e extensão de cotovelos sentada, sem carga"){item.flags.delete("shoulder_load");item.flags.delete("grip_load");item.muscle="mobilidade";}

  catalog.set(name,item);
 }
}
export const exerciseCatalog=[...catalog.values()].map(x=>({...x,equipment:[...new Set(x.equipment)],flags:[...x.flags]}));
export function permittedCatalog(a){
 const equip=a.equipment==="gym"?["gym","home","bodyweight"]:a.equipment==="home"?["home","bodyweight"]:["bodyweight"];
 return exerciseCatalog.filter(x=>x.equipment.some(e=>equip.includes(e))&&!x.flags.some(f=>(a.restrictions||[]).includes(f)));
}

// Additional precautionary exclusions are kept separate from declared restrictions.
// No exercise is represented as medically approved merely because it passes a filter.
export const precautionLabels={
 impact:"Impacto, corrida e saltos",
 arm_raise:"Elevação dos braços / ombros",
 shoulder_load:"Carga ou esforço no ombro",
 shoulder_motion:"Exercícios que exigem movimentação do ombro sob resistência",
 legpress:"Leg press, inclusive horizontal e 45°",
 knee_bend:"Flexão do joelho sob carga, agachamento e flexoras",
 knee_load:"Exercícios com carga ou pressão no joelho",
 weight_bearing:"Exercícios em pé ou com apoio de peso nas pernas",
 lumbar_load:"Esforço lombar e movimentos sem apoio do tronco",
 spine_bend:"Flexão ou rotação da coluna sob esforço",
 external_load:"Pesos, máquinas e elásticos",
 hip_load:"Sobrecarga do quadril",
 ankle_load:"Sobrecarga do tornozelo",
 ankle_motion:"Movimentos do tornozelo",
 grip_load:"Pegada e carga nos punhos / cotovelos",
 elbow_motion:"Movimentos do cotovelo",
 neck_load:"Esforço na região cervical"
};
export function restrictionProfile(a){
 const declared=new Set((a.restrictions||[]).filter(k=>k!=="none"&&k!=="other"));
 const auto=new Set(),add=(...tags)=>tags.forEach(k=>auto.add(k));
 const cond=new Set(a.conditions||[]),regions=new Set(a.regions||[]);
 if(clinicalContext(a))add("impact");
 if(regions.has("shoulder")||cond.has("bursitis")&&regions.has("none"))add("arm_raise","shoulder_motion");
 if(regions.has("lumbar")||cond.has("disc")||cond.has("spine"))add("lumbar_load","spine_bend");
 if(regions.has("knee"))add("legpress","knee_bend");
 if(cond.has("effusion")&&(regions.has("knee")||regions.has("none")))add("legpress","knee_bend","knee_load","weight_bearing");
 if(regions.has("hip"))add("hip_load");
 if(regions.has("ankle"))add("ankle_load","ankle_motion","weight_bearing");
 if(regions.has("neck"))add("neck_load");
 if(regions.has("wrist"))add("grip_load","elbow_motion");
 return {declared:[...declared],automatic:[...auto].filter(k=>!declared.has(k)),all:[...new Set([...declared,...auto])]};
}
export function adaptedCatalog(a){
 const exclusions=restrictionProfile(a).all;
 return permittedCatalog(a).filter(x=>!x.flags.some(f=>exclusions.includes(f)));
}
export function exerciseHoldReason(a){
 if(a.symptoms==="urgent")return "Você relatou sinais de alerta. Não inicie exercício. Se estiver acontecendo agora, procure atendimento urgente; em emergência, ligue 192 (SAMU).";
 if(a.symptoms==="active")return "Dor nova ou em piora, inchaço, travamento ou instabilidade precisam de avaliação antes de iniciar esta ficha. A ficha permanece disponível para consulta.";
 if(a.clearance==="pending")return "Sua resposta informa ausência de liberação ou possível orientação para suspender os exercícios. Confirme a situação na triagem antes de iniciar. A ficha está disponível para revisão.";
 if(a.clearance==="restricted"&&!hasSelections(a.restrictions))return "Você informou liberação com restrições, mas não indicou quais. Revise as restrições antes de iniciar.";
 const c=new Set(a.conditions||[]),r=new Set(a.regions||[]);
 const unknown=(a.restrictions||[]).includes("other")||r.has("other")||c.has("other")||!!a.safetyNotes?.trim()&&a.notesCovered!==true;
 if(unknown)return "Há orientações específicas em texto ou restrições não classificadas. A ficha é uma proposta parcial: registre as restrições correspondentes ou confirme os exercícios individualmente com quem acompanha você, antes de iniciar.";
 if(c.has("cardiometabolic")||c.has("surgery")||c.has("pregnancy"))return "Esta condição exige parâmetros individualizados. Use a ficha como referência para conversar com o profissional; nenhum treino automático deve ser iniciado sem orientação específica.";
 const assessed=["cleared","restricted"].includes(a.clearance);
 if(!assessed&&(c.has("effusion")||c.has("disc")||c.has("bursitis")||c.has("joint")||c.has("tendon")||c.has("spine")||hasSelections(a.regions)||((a.restrictions||[]).some(k=>!["none","impact"].includes(k)))||a.symptoms==="stable"&&!c.has("lipedema")))return "Você informou limitações articulares, musculares ou da coluna sem avaliação específica para musculação. Confira com o profissional quais movimentos e limites são permitidos antes de iniciar os exercícios sugeridos.";
 return "";
}
