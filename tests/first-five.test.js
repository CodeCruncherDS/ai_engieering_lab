import {test} from "node:test";import assert from "node:assert/strict";
import t0 from "../module/mlops/topics/data-validation/index.js";
import t1 from "../module/mlops/topics/data-engineering/index.js";
import t2 from "../module/mlops/topics/data-versioning/index.js";
import t3 from "../module/mlops/topics/feature-engineering/index.js";
import t4 from "../module/mlops/topics/feature-stores/index.js";
const concepts=[...t0,...t1,...t2,...t3,...t4];
test("inventory and valid sequences",()=>{assert.equal(concepts.length,16);assert.equal(new Set(concepts.map(c=>c.id)).size,16);for(const c of concepts){assert.equal(c.sections.length,6);assert.equal(c.sections.filter(s=>s.animation).length,2);for(const s of c.sections.filter(s=>s.animation))assert.ok(s.animation.duration>=30&&s.animation.duration<=60);for(const v of [0,10,50,100])assert.ok(!/NaN|Infinity/.test(c.experiment.calculate(v)));}});
