// Generic public exercise references; no account information is sent to the image source.
// Source: https://github.com/hitmanrepo/open-exercise-illustrations (CC0).
const media = new Map();
const normalize = name => String(name ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function add(id,names,note="",setupOnly=false){
 for(const name of names)media.set(normalize(name),{id,note,setupOnly});
}
add("leg-press-moving-plate",["Leg press horizontal"]);
add("box-squat",["Agachamento assistido à cadeira","Sentar e levantar de cadeira"],"Referência do movimento de sentar e levantar. A cadeira firme e o apoio indicado na ficha substituem o banco.");
add("hip-thrust-machine",["Elevação pélvica na máquina","Elevação pélvica"]);
add("glute-bridge",["Ponte de glúteos","Ponte de glúteos com pausa"],"A pausa, quando prescrita, não aparece nas imagens.");
add("glute-bridge",["Ponte de glúteos com halter"],"A ilustração mostra a ponte sem carga. Na sua variante, use o halter conforme a orientação presencial.");
add("seated-leg-curl",["Cadeira flexora","Flexora sentada"]);
add("dumbbell-romanian-deadlift",["Levantamento terra romeno com halteres leves"]);
add("hip-abduction-machine",["Cadeira abdutora"]);
add("standing-hip-abduction",["Abdução de quadril com faixa"],"A imagem ilustra o movimento sem faixa; a ficha usa faixa elástica.");
add("standing-hip-abduction",["Abdução de quadril em pé com apoio"],"Use o apoio estável indicado na ficha.");
add("seated-calf-raise-machine",["Panturrilha sentada","Banco solear"]);
add("calf-raises",["Panturrilha em pé com apoio"],"Use apoio firme; a elevação pode ser feita no chão.");
add("standing-calf-raise-machine",["Extensão de panturrilhas em pé","Panturrilha em pé"]);
add("chest-press-machine",["Supino na máquina","Supino reto máquina","Supino reto na máquina"]);
add("dumbbell-floor-press",["Supino com halteres no chão"]);
add("wall-push-up",["Flexão inclinada na parede","Flexão de braços na parede, pegada confortável"]);
add("machine-row",["Remada na máquina com apoio"]);
add("dumbbell-row",["Remada unilateral com halter e apoio"]);
add("shoulder-blade-squeezes",["Retração escapular em pé"]);
add("lat-pulldown",["Puxada alta na polia","Puxada alta pronada","Puxada alta"]);
add("band-lat-pulldown",["Puxada com faixa elástica (fixação segura)"]);
add("shoulder-blade-squeezes",["Remada isométrica com auto-resistência"],"Referência de postura e retração escapular, não da execução isométrica. A resistência é aplicada pela própria pessoa, sem equipamento.",true);
add("shoulder-press-machine",["Desenvolvimento na máquina"]);
add("dumbbell-shoulder-press",["Desenvolvimento sentado com halteres leves"]);
add("lateral-raises",["Elevação lateral sem carga"],"A imagem mostra halteres. Neste exercício, faça o movimento sem carga.");
add("machine-lateral-raise",["Elevação lateral na máquina"]);
add("lateral-raises",["Elevação lateral com halteres"]);
add("tricep-pushdowns",["Tríceps na corda"],"O tipo de pegador pode variar; use a corda indicada.");
add("band-tricep-pushdown",["Extensão de tríceps com faixa"]);
add("machine-preacher-curl",["Rosca Scott na máquina","Rosca Scott máquina","Rosca Scott"]);
add("biceps-curl",["Rosca com halteres"]);
add("biceps-curl",["Rosca com auto-resistência"],"A imagem ilustra a flexão de cotovelo. Não use halteres: a resistência é feita com a outra mão.");
add("reverse-pec-deck",["Crucifixo invertido na máquina","Crucifixo inverso máquina","Crucifixo invertido"]);
add("cable-upright-row",["Remada alta com faixa leve"],"A ilustração usa polia; a ficha usa uma faixa elástica leve.");
add("pallof-press",["Pallof press na polia"]);
add("dead-bug",["Dead bug"]);
add("standing-brace",["Contração abdominal em pé"],"Referência de postura em pé; a contração abdominal é interna, sem deslocamento visível. Não prenda a respiração.",true);
add("cable-fly-low-to-high",["Crucifixo na polia baixa","Crucifixo baixa"]);
add("cable-fly-high-to-low",["Crucifixo polia alta","Crucifixo na polia alta","Crucifixo alta"]);
add("front-raises",["Elevação frontal no banco inclinado unilateral","Elevação frontal unilateral no banco inclinado","Elevação frontal unilateral"],"A ilustração mostra a elevação frontal em pé. A sua ficha indica execução unilateral no banco inclinado.");
add("cable-overhead-triceps-extension",["Tríceps francês com corda","Tríceps corda"]);
add("t-bar-row",["T-Bar Row","Remada T-Bar","T-Bar"]);
add("single-arm-cable-row",["Remada baixa unilateral neutra","Remada baixa"],"A ilustração mostra a remada unilateral em pé. Na sua ficha, use a remada baixa sentada com pegada neutra.");
add("hammer-curls",["Rosca martelo sentado","Rosca martelo"],"A imagem mostra a rosca martelo em pé; na sua ficha, faça sentado.");
add("cable-crunch",["Abdômen na polia alta","Abdômen"]);
add("hack-squat",["Agachamento Hack 45","Hack 45°","Hack 45"]);
add("hip-adduction-machine",["Cadeira adutora"]);
add("leg-extension",["Cadeira extensora","Extensora"]);
add("plate-loaded-incline-chest-press",["Supino inclinado máquina","Supino inclinado na máquina"]);
add("close-grip-lat-pulldown",["Puxada alta com triângulo"]);
add("pec-deck",["Crucifixo máquina","Crucifixo na máquina"]);
add("chest-supported-t-bar-row",["Kelso Shrugs","Kelso Shrug"],"Referência apenas do equipamento com apoio de peito. Kelso Shrugs é retração e relaxamento das escápulas sem remar nem flexionar os cotovelos.",true);
add("cable-curl",["Rosca direta de costas para polia (pegador V ou W)","Rosca direta de costas para a polia","Rosca direta de costas para polia"],"A imagem mostra uma rosca na polia de frente. Na sua variante, fique de costas para a polia, com o pegador V ou W.");
add("cable-overhead-triceps-extension",["Tríceps de costas para a polia (barra W)","Tríceps de costas para a polia"],"A referência mostra a extensão na polia; utilize a barra W da ficha, em vez do pegador ilustrado.");
add("romanian-deadlift",["Stiff"],"Movimento de referência: dobradiça de quadril. Mantenha a variante Stiff e as orientações da ficha.");
add("leg-press",["Leg press 45","Leg press 45°"]);
add("leg-curl",["Mesa flexora"]);
add("bulgarian-split-squat",["Búlgaro no Smith","Búlgaro Smith"],"A imagem mostra o agachamento búlgaro com halteres. Na sua ficha, use o aparelho Smith.");
export function exerciseMedia(name){return media.get(normalize(name))||null}
export const exerciseMediaIds=[...new Set([...media.values()].map(m=>m.id))];
export function exerciseImage(id,frame="start"){return "/exercises/"+id+"/"+frame+".webp"}
