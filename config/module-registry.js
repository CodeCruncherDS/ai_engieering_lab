import m0 from '../module/mlops/index.js';
import m1 from '../module/llmops/index.js';
import m2 from '../module/rag/index.js';
import m3 from '../module/agentic-ai/index.js';
import m4 from '../module/kubernetes/index.js';
import m5 from '../module/fine-tuning/index.js';
import m6 from '../module/mlflow/index.js';
import m7 from '../module/transformers/index.js';
import m8 from '../module/distributed-training/index.js';
import m9 from '../module/vector-databases/index.js';
export const modules=[m0,m1,m2,m3,m4,m5,m6,m7,m8,m9];
export const curriculum=modules.map(m=>m.curriculum);
const byId=key=>Object.fromEntries(modules.map(m=>[m.curriculum.id,m[key]]));
export const labs=byId('primary'),extraLabs=byId('additional'),sections=byId('sections'),cases=byId('caseStudy');

export const lessonCatalog=Object.fromEntries(modules.map(m=>[m.curriculum.id,m.lessons||[]]));
