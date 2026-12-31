import test from "node:test";import assert from "node:assert/strict";
import {needsSafetyReview,reviewView,archiveReviewDraft,upgradeAdaptivePlan} from "../lib/review.js";
const old={protectPlan:false,questionnaire:{preference:"ppl"},plan:{workouts:[{id:"w0",title:"Anterior",focus:"Teste",exercises:[{name:"A",sets:2}]}]},history:[{id:"saved"}],draft:{id:"draft",workoutId:"w0",sets:[[{weight:"10",reps:"8",done:true},{weight:"",reps:"",done:false}]]}};
test("legacy adaptive plans require new assessment, protected plans do not",()=>{assert.ok(needsSafetyReview(old));assert.equal(needsSafetyReview({...old,protectPlan:true}),false);assert.equal(needsSafetyReview({...old,questionnaire:{version:2}}),false);assert.equal(reviewView(old).reviewDraft.completed,1)});
test("legacy drafts are archived only with explicit confirmation and history preserved",()=>{assert.throws(()=>archiveReviewDraft(old,false));const a=archiveReviewDraft(old,true,"2026-12-30T00:00:00Z");assert.equal(a.draft,null);assert.equal(a.history.length,2);assert.equal(a.history[0].id,"draft");assert.equal(a.history[0].partialReview,true);assert.equal(a.history[0].sets[0][0].weight,"10");assert.equal(a.history[1].id,"saved");assert.equal(old.draft.id,"draft");assert.equal(old.history.length,1)});

test("saved questionnaires upgrade without replacing history, protected plans or running sessions",()=>{
 const q={version:2,age:38,days:3,minutes:60,goal:"health",level:"beginner",equipment:"gym",focus:"balanced",symptoms:"stable",conditions:["lipedema"],regions:["none"],restrictions:["impact"],clearance:"restricted",safetyNotes:"",cardioChoice:"none",preference:"ppl"};
 const a={questionnaire:q,history:[{id:"saved",title:"PUSH"}],credentials:{hash:"example"},blockedReason:"Previous screening",revision:5};
 const p=upgradeAdaptivePlan(a);assert.equal(p.plan.source,"rules-v3");assert.equal(p.blockedReason,null);assert.equal(p.plan.workouts[3].title,"UPPER");assert.equal(p.next,1);assert.equal(p.history,a.history);assert.equal(p.credentials,a.credentials);assert.equal(p.revision,a.revision);assert.equal(upgradeAdaptivePlan(p),p);
 const existing={...a,plan:{source:"rules-v2"}};assert.equal(upgradeAdaptivePlan(existing).plan.source,"rules-v3");
 for(const v of [{...a,protectPlan:true},{...a,draft:{id:"test"}},{...a,plan:{source:"clinician-v2"}}])assert.equal(upgradeAdaptivePlan(v),v);
});
