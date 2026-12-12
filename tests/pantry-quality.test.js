import test from 'node:test';
import assert from 'node:assert/strict';
import {recipeMatch,validatePantryItem} from '../src/logic.js';
import {validateBackup,makeBackup} from '../src/backup.js';

test('expired pantry ingredients are not counted as available',()=>{
 const r=recipeMatch({ingredients:['eggs','rice']},[{name:'eggs',quantity:2,expires:'2020-01-01'},{name:'rice',quantity:1,expires:''}]);
 assert.equal(r.match,50);
 assert.deepEqual(r.missing,['eggs']);
});
test('fresh ingredients count as matches',()=>{
 const r=recipeMatch({ingredients:['eggs']},[{name:'eggs',quantity:2,expires:'2099-01-01'}]);
 assert.equal(r.match,100);
});
test('category and storage are validated',()=>{
 assert.ok(validatePantryItem({name:'Egg',quantity:1,unit:'pcs',category:'Unknown'}));
 assert.ok(validatePantryItem({name:'Egg',quantity:1,unit:'pcs',location:'Moon'}));
 assert.equal(validatePantryItem({name:'Egg',quantity:1,unit:'pcs',category:'Protein',location:'Fridge'}),null);
});
test('backups preserve category and storage',()=>{
 const data=validateBackup(makeBackup([{id:'x',name:'Milk',quantity:1,unit:'L',expires:'',category:'Dairy',location:'Fridge'}],[],[]));
 assert.equal(data.pantry[0].category,'Dairy');
 assert.equal(data.pantry[0].location,'Fridge');
});
