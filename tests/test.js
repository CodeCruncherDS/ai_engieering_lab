import {test} from 'node:test';import assert from 'node:assert/strict';import {curriculum,labs,sections,extraLabs,cases} from '../config/module-registry.js';test('all domains have labs and valid outputs',()=>{assert.equal(curriculum.length,10);for(const d of curriculum){assert.ok(d.topics.length>=20);const l=labs[d.id];for(const v of [l.min,l.value,l.max])for(let s=0;s<l.nodes.length;s++)assert.ok(l.calc(v,s).length>0)}});test('LoRA and HPA calculations',()=>{assert.match(labs.finetuning.calc(16),/131,072/);assert.match(labs.kubernetes.calc(90),/5/)});test('vector ranking',()=>assert.match(labs.vectors.calc(1),/Vector 2/));
import foundations from '../module/foundations/index.js';test('all original sections have explanations',()=>{for(const d of curriculum){assert.equal(sections[d.id].length,d.topics.length);for(const x of sections[d.id])assert.ok(x.length>60)}});test('additional labs produce outputs at bounds',()=>{for(const d of curriculum)for(const l of extraLabs[d.id])for(const v of [l.min,l.value,l.max])for(let s=0;s<l.nodes.length;s++){let out=l.calc(v,s);assert.ok(out.length);assert.doesNotMatch(out,/NaN|Infinity/)}});test('shared foundations',()=>assert.equal(foundations.length,13));

import {scene} from '../module/common/animation/scene.js';

import {test as check} from 'node:test';
import {strict as verify} from 'node:assert';
check('animated renderer includes moving packets only during playback',()=>{const l={title:'Test',nodes:['A','B']};verify.match(scene(l,1,1,true),/animateMotion/);verify.doesNotMatch(scene(l,1,1,false),/animateMotion/);});
check('ten production scenarios include validation criteria',()=>{verify.equal(Object.keys(cases).length,10);for(const c of Object.values(cases))verify.equal(c.length,4)});

test('curriculum inventory preserved',()=>{assert.equal(curriculum.reduce((n,d)=>n+d.topics.length,0),212);assert.equal(curriculum.reduce((n,d)=>n+d.topics.reduce((s,t)=>s+t.concepts.length,0),0),690)});
