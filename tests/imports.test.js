import test from "node:test";
import assert from "node:assert/strict";
import {applyProfileImport,readImports} from "../lib/imports.js";
const plan={workouts:[{id:"a",title:"A",exercises:[{name:"x",sets:3}]},{id:"b",title:"B",exercises:[{name:"y",sets:2}]}]};
const row={id:"import-1",workoutId:"a",endedAt:"2026-12-28T15:00:00Z",exercises:["x"],sets:[[{done:true,weight:"20",reps:"5"}]]};
const seed={version:1,plan,history:[row]};
test("private imports are idempotent and retain credentials, history and session",()=>{
 const recent={...row,id:"app-session",endedAt:"2026-12-30T15:00:00Z",workoutId:"b"};
 const original={protectPlan:true,credentials:{hash:"original"},sessionVersion:"session",history:[recent],plan:null};
 const result=applyProfileImport(original,seed);
 assert.deepEqual(result.history,[recent,row]);assert.equal(result.next,0);
 assert.deepEqual(result.credentials,original.credentials);assert.equal(result.sessionVersion,"session");assert.equal(result.plan,plan);
 assert.equal(applyProfileImport(result,seed),result);
});
test("active drafts and adaptive accounts are untouched",()=>{
 const a={protectPlan:true,draft:{id:"session"}}, b={protectPlan:false};
 assert.equal(applyProfileImport(a,seed),a);assert.equal(applyProfileImport(b,seed),b);
 assert.deepEqual(readImports(undefined),{});
});
test("a new account imports its complete history and follows the latest workout",()=>{
 const a={protectPlan:true,history:[]};const r=applyProfileImport(a,seed);
 assert.equal(r.next,1);assert.equal(r.history.length,1);
 assert.equal(applyProfileImport({...r,history:[row]},{...seed,version:2}).history.length,1);
});
