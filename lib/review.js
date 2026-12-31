import {generatePlan} from "./engine.js";
import {QUESTIONNAIRE_VERSION} from "../public/training-rules.js";

// Protected/manual programs are intentionally exempt. Legacy adaptive programs
// are hidden and cannot be started/resumed until the new screening is submitted.
export const needsSafetyReview=a=>!a.protectPlan&&a.questionnaire?.version!==QUESTIONNAIRE_VERSION;
export function reviewView(a){
 const pending=needsSafetyReview(a),existing=!!(a.questionnaire||a.plan||a.draft);
 return {reviewRequired:pending&&existing,reviewDraft:pending&&a.draft?{completed:a.draft.sets?.flat().filter(s=>s.done).length||0}:null};
}
export function archiveReviewDraft(a,confirmed,endedAt=new Date().toISOString()){
 if(!a.draft)return a;
 if(!needsSafetyReview(a)||confirmed!==true)throw Object.assign(new Error("Confirme o encerramento do treino anterior antes de atualizar a ficha."),{status:409});
 const draft=a.draft,workout=a.plan?.workouts?.find(w=>w.id===draft.workoutId);
 if(!workout)throw Object.assign(new Error("Não foi possível localizar a ficha anterior. Seus registros foram mantidos."),{status:409});
 const history=a.history||[],hasSets=draft.sets?.flat().some(s=>s.done);
 if(!hasSets||history.some(h=>h.id===draft.id))return {...a,draft:null};
 const record={...draft,endedAt,title:workout.title,focus:workout.focus,exercises:workout.exercises.map(e=>e.name),seriesKinds:workout.exercises.map(e=>e.series?.map(s=>s.kind)||Array(e.sets).fill("w")),partialReview:true};
 return {...a,draft:null,history:[record,...history]};
}

// Upgrade only generated plans; never overwrite protected, clinician-entered,
// or in-progress programs. Preserve history, credentials and questionnaire.
export function upgradeAdaptivePlan(a){
 if(a.protectPlan||a.draft||a.questionnaire?.version!==QUESTIONNAIRE_VERSION)return a;
 if(a.plan?.source!=="rules-v2"&&(a.plan||!a.blockedReason))return a;
 try{
  const q=a.questionnaire,plan=generatePlan({...q,guided:[],guidedConfirmed:false});
  const last=a.history?.[0]?.title;
  const index=plan.workouts.findIndex(w=>w.title.toLowerCase()===String(last||"").toLowerCase());
  return {...a,plan,questionnaire:plan.answers,blockedReason:null,next:index<0?0:(index+1)%plan.workouts.length};
 }catch{return a} // Keep original answers and records if legacy validation fails.
}
