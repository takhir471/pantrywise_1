const STORAGE_KEYS={pantry:'pw-pantry',shopping:'pw-shopping',week:'pw-week'};
export function validateBackup(raw){
 if(!raw||typeof raw!=='object'||raw.format!=='pantrywise-backup-v1')throw new Error('Not a PantryWise backup file.');
 if(!Array.isArray(raw.pantry)||!Array.isArray(raw.shopping)||!Array.isArray(raw.week))throw new Error('Backup is missing required lists.');
 if(raw.pantry.length>2000||raw.shopping.length>3000||raw.week.length>100)throw new Error('Backup contains too many items.');
 const units=new Set(['pcs','g','kg','ml','L','cups','tbsp','tsp']);
 const pantry=raw.pantry.map((i,index)=>{
  if(!i||typeof i.name!=='string'||!i.name.trim()||i.name.length>100||!Number.isFinite(Number(i.quantity))||Number(i.quantity)<0||!units.has(i.unit))throw new Error('Invalid pantry item '+(index+1));
  if(i.expires&&(!/^\d{4}-\d{2}-\d{2}$/.test(i.expires)||Number.isNaN(Date.parse(i.expires+'T00:00:00'))))throw new Error('Invalid expiry date.');
  return {id:String(i.id||index).slice(0,100),name:i.name.trim(),quantity:Number(i.quantity),unit:i.unit,expires:i.expires||'',category:typeof i.category==='string'&&['Other','Produce','Dairy','Protein','Grains','Canned','Spices','Frozen'].includes(i.category)?i.category:'Other',location:typeof i.location==='string'&&['Pantry','Fridge','Freezer'].includes(i.location)?i.location:'Pantry'};
 });
 const shopping=raw.shopping.map((i,index)=>{
  if(!i||typeof i.name!=='string'||!i.name.trim()||i.name.length>100)throw new Error('Invalid shopping item '+(index+1));
  return {id:String(i.id||index).slice(0,100),name:i.name.trim(),checked:Boolean(i.checked)};
 });
 const week=raw.week.map((i,index)=>{
  if(!i||typeof i.day!=='string'||i.day.length>30||typeof i.recipe?.id!=='string'||i.recipe.id.length>50)throw new Error('Invalid meal plan item '+(index+1));
  return {day:i.day,recipe:{id:i.recipe.id}};
 });
 return {pantry,shopping,week};
}
export function makeBackup(pantry,shopping,week){
 return {format:'pantrywise-backup-v1',exportedAt:new Date().toISOString(),pantry,shopping,week};
}
export function applyBackupToStorage(data,storage){
 const parsed=validateBackup(data);
 storage.setItem(STORAGE_KEYS.pantry,JSON.stringify(parsed.pantry));
 storage.setItem(STORAGE_KEYS.shopping,JSON.stringify(parsed.shopping));
 storage.setItem(STORAGE_KEYS.week,JSON.stringify(parsed.week));
 return parsed;
}
