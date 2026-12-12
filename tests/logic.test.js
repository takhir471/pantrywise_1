import test from 'node:test';import assert from 'node:assert/strict';import {recipeMatch,addShoppingItems,expiringSoon} from '../src/logic.js';
test('recipe match shows missing ingredients',()=>{const r=recipeMatch({ingredients:['eggs','rice']},[{name:'eggs',quantity:2}]);assert.equal(r.match,50);assert.deepEqual(r.missing,['rice'])});
test('shopping items deduplicate',()=>{const result=addShoppingItems([{id:'a',name:'Milk',checked:false}],['milk','Tomato']);assert.equal(result.length,2)});
test('expiry prioritization',()=>{assert.equal(expiringSoon([{expires:'2027-01-02',quantity:1}],7,new Date('2027-01-01')).length,1)});
