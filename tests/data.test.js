import test from 'node:test';import assert from 'node:assert/strict';import {foods,validFood,validGrams,amount,totals,previousDays,csv} from '../src/data.js';
test('catalog is valid and unique',()=>{assert.equal(new Set(foods.map(f=>f.id)).size,foods.length);assert.ok(foods.every(validFood));});
test('portion scaling and totals',()=>{const f=foods[0];assert.equal(amount(f,200).calories,104);assert.equal(totals([{food:f,grams:50},{food:f,grams:150}]).calories,104);assert.equal(totals([]).calories,0);});
test('date boundaries',()=>assert.deepEqual(previousDays('2026-01-02',3),['2025-12-31','2026-01-01','2026-01-02']));
test('input guards and CSV escaping',()=>{assert.ok(!validGrams(0)&&!validGrams(Infinity)&&validGrams(50));assert.ok(csv([{date:'2026-01-01',meal:'Lunch',food:{...foods[0],name:'=test'},grams:100}]).includes("'=test"));});
