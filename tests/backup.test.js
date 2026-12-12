import test from 'node:test';import assert from 'node:assert/strict';import {validateBackup,makeBackup,applyBackupToStorage} from '../src/backup.js';
test('backup roundtrip validates',()=>{const data=makeBackup([{id:'a',name:'Milk',quantity:1,unit:'L',expires:''}],[],[]);assert.equal(validateBackup(data).pantry[0].name,'Milk')});
test('malformed backup rejected',()=>{assert.throws(()=>validateBackup({format:'pantrywise-backup-v1',pantry:[{name:'Bad',quantity:-1,unit:'g'}],shopping:[],week:[]}))});
test('backup storage import',()=>{const saved={};const store={setItem:(k,v)=>saved[k]=v};applyBackupToStorage(makeBackup([],[],[]),store);assert.equal(saved['pw-pantry'],'[]')});
