import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {exerciseMedia,exerciseMediaIds,exerciseImage} from "../public/exercise-media.js";
test("todos os exercícios do catálogo do questionário têm referência visual",()=>{
 const source=readFileSync(new URL("../public/training-rules.js",import.meta.url),"utf8").split("const C={")[1].split("// Shared vocabulary")[0];
 const names=[...source.matchAll(/(?:gym|home|bodyweight):\["([^"]+)"/g)].map(v=>v[1]);
 assert.ok(names.length>=40);
 for(const name of names)assert.ok(exerciseMedia(name),name);
});
test("ficha de cinco divisões tem referência visual e variantes identificadas",()=>{
 const names=["Supino reto máquina","Crucifixo na polia baixa","Crucifixo polia alta","Elevação lateral na máquina","Elevação frontal no banco inclinado unilateral","Tríceps francês com corda","T-Bar Row","Puxada alta pronada","Remada baixa unilateral neutra","Crucifixo inverso máquina","Rosca Scott máquina","Rosca martelo sentado","Abdômen na polia alta","Cadeira flexora","Agachamento Hack 45","Cadeira adutora","Elevação pélvica na máquina","Cadeira extensora","Extensão de panturrilhas em pé","Supino inclinado máquina","Puxada alta com triângulo","Crucifixo máquina","Kelso Shrugs","Elevação lateral com halteres","Rosca direta de costas para polia (pegador V ou W)","Tríceps de costas para a polia (barra W)","Stiff","Leg press 45","Mesa flexora","Búlgaro no Smith","Banco solear"];
 for(const name of names)assert.ok(exerciseMedia(name),name);
 assert.ok(exerciseMedia("Kelso Shrugs").setupOnly);
 assert.ok(exerciseMedia("Búlgaro no Smith").note.includes("Smith"));
 assert.equal(exerciseMedia("EXERCÍCIO DESCONHECIDO"),null);
 assert.equal(exerciseMedia("  CADEIRA FLEXORA  ").id,"seated-leg-curl");
});
test("cada referência utiliza WebP local (sem dependência externa)",()=>{
 for(const id of exerciseMediaIds){
   for(const frame of id==="standing-brace"?["start"]:["start","end"]){
      const path=new URL("../public"+exerciseImage(id,frame),import.meta.url);
      assert.ok(existsSync(path),path.pathname);
      const buffer=readFileSync(path);
      assert.equal(buffer.toString("ascii",0,4),"RIFF");
      assert.equal(buffer.toString("ascii",8,12),"WEBP");
      assert.ok(buffer.length<100000,path.pathname);
   }
 }
});
