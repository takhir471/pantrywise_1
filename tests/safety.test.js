import test from 'node:test';
import assert from 'node:assert/strict';
import {recipeMatch,validatePantryItem,expiredItems} from '../src/logic.js';

test('expired inventory is not offered as an available recipe ingredient',()=>{
  const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
  const stamp=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,'0'),String(yesterday.getDate()).padStart(2,'0')].join('-');
  const pantry=[{id:'a',name:'Milk',quantity:2,unit:'L',expires:stamp}];
  const recipe={ingredients:['milk']};
  assert.equal(recipeMatch(recipe,pantry).match,0);
  assert.deepEqual(recipeMatch(recipe,pantry).missing,['milk']);
  assert.equal(expiredItems(pantry).length,1);
});

test('impossible expiry dates are rejected',()=>{
  const invalid=validatePantryItem({name:'Eggs',quantity:2,unit:'pcs',expires:'2027-02-30'});
  assert.match(invalid,/calendar date/);
});

test('valid leap day is accepted',()=>{
  assert.equal(validatePantryItem({name:'Eggs',quantity:2,unit:'pcs',expires:'2028-02-29'}),null);
});
