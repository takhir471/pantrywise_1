import test from 'node:test';import assert from 'node:assert/strict';import {recipeMatch,addShoppingItems,expiringSoon,expiredItems,chefSuggestion,createMealPlan,validatePantryItem} from '../src/logic.js';
test('recipe match handles case and missing stock',()=>{const r=recipeMatch({ingredients:['Eggs','rice']},[{name:'eggs',quantity:2}]);assert.equal(r.match,50);assert.deepEqual(r.missing,['rice'])});
test('shopping list ignores duplicates case-insensitively',()=>{assert.equal(addShoppingItems([{id:'a',name:'Milk',checked:false}],['milk','Tomato']).length,2)});
test('expiry includes only future seven-day window',()=>{const a=[{expires:'2027-01-02',quantity:1},{expires:'2026-12-31',quantity:1}];assert.equal(expiringSoon(a,7,new Date('2027-01-01')).length,1);assert.equal(expiredItems(a,new Date('2027-01-01')).length,1)});
test('chef recognizes pilaf query',()=>{assert.match(chefSuggestion('I want pilaf',[{name:'rice',quantity:1}]),/Vegetable Pilaf/)});
test('meal plan produces a week',()=>{assert.equal(createMealPlan([]).length,7)});
test('rejects invalid quantities and names',()=>{assert.ok(validatePantryItem({name:'',quantity:1,unit:'g'}));assert.ok(validatePantryItem({name:'Milk',quantity:-2,unit:'g'}));assert.equal(validatePantryItem({name:'Milk',quantity:2,unit:'L',expires:''}),null)});
