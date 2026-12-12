export const starterPantry = [
  {id:'milk',name:'Milk',quantity:1,unit:'L',expires:''},
  {id:'tomatoes',name:'Tomatoes',quantity:5,unit:'pcs',expires:''},
  {id:'rice',name:'Rice',quantity:120,unit:'g',expires:''},
  {id:'eggs',name:'Eggs',quantity:6,unit:'pcs',expires:''},
  {id:'spinach',name:'Spinach',quantity:2,unit:'cups',expires:''}
];
export const recipes=[
  {id:'pasta',title:'Creamy Tomato Pasta',time:25,ingredients:['tomatoes','milk','pasta','garlic'],steps:['Cook pasta according to its package.','Sauté chopped tomatoes and garlic until softened.','Stir in milk over low heat and combine with pasta.'],emoji:'🍝',diet:'Vegetarian',servings:2},
  {id:'rice',title:'Garden Fried Rice',time:20,ingredients:['rice','eggs','spinach','soy sauce'],steps:['Cook rice fully and let it cool slightly.','Scramble eggs until cooked through.','Sauté spinach, add rice, eggs and soy sauce, then heat thoroughly.'],emoji:'🍚',diet:'Vegetarian',servings:2},
  {id:'omelette',title:'Spinach & Tomato Omelette',time:15,ingredients:['eggs','spinach','tomatoes'],steps:['Wash and chop vegetables.','Cook tomatoes and spinach until softened.','Add beaten eggs and cook until fully set.'],emoji:'🍳',diet:'Vegetarian',servings:1},
  {id:'soup',title:'Rustic Tomato Soup',time:30,ingredients:['tomatoes','milk','onion','garlic'],steps:['Sauté onion and garlic until softened.','Add chopped tomatoes and simmer until tender.','Blend carefully, stir in milk and heat gently.'],emoji:'🥣',diet:'Vegetarian',servings:2},
  {id:'pilaf',title:'Simple Vegetable Pilaf',time:40,ingredients:['rice','carrots','onion','oil'],steps:['Rinse rice and chop carrots and onion.','Sauté vegetables in oil.','Add rice and water according to rice package instructions; simmer until rice is fully cooked.'],emoji:'🍲',diet:'Vegan',servings:3}
];
export const normalize=name=>String(name??'').trim().toLocaleLowerCase();
export function recipeMatch(recipe,pantry){
  const today=new Date();today.setHours(0,0,0,0);
  const stock=new Set(pantry.filter(p=>Number(p.quantity)>0&&(!p.expires||new Date(p.expires+'T00:00:00')>=today)).map(p=>normalize(p.name)));
  const missing=recipe.ingredients.filter(n=>!stock.has(normalize(n)));
  return {...recipe,missing,match:Math.round(100*(recipe.ingredients.length-missing.length)/recipe.ingredients.length)};
}
export function addShoppingItems(current,items){
  const result=[...current];
  for(const raw of items){
    const name=String(raw??'').trim();
    if(name&&!result.some(i=>normalize(i.name)===normalize(name)))
      result.push({id:globalThis.crypto?.randomUUID?.()??'item-'+Date.now()+'-'+result.length,name,checked:false});
  }
  return result;
}
export function expiringSoon(items,days=7,now=new Date()){
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const cutoff=new Date(today);cutoff.setDate(cutoff.getDate()+days);
  return items.filter(i=>{
    if(!i.expires||Number(i.quantity)<=0)return false;
    const expiry=new Date(i.expires+'T00:00:00');
    return Number.isFinite(expiry.valueOf())&&expiry>=today&&expiry<=cutoff;
  }).sort((a,b)=>a.expires.localeCompare(b.expires));
}
export function expiredItems(items,now=new Date()){
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  return items.filter(i=>i.expires&&Number(i.quantity)>0&&new Date(i.expires+'T00:00:00')<today);
}
export function createMealPlan(pantry,days=7){
  const ranked=recipes.map(r=>recipeMatch(r,pantry)).sort((a,b)=>b.match-a.match||a.time-b.time);
  const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  return Array.from({length:days},(_,i)=>({day:weekdays[i%7],recipe:ranked[i%ranked.length]}));
}
export function chefSuggestion(message,pantry){
  const words=normalize(message);
  if(!words)return '';
  const named=recipes.find(r=>words.includes(normalize(r.title))||words.includes(r.id));
  const ingredientRecipes=recipes.filter(r=>r.ingredients.some(i=>words.includes(normalize(i))));
  const matches=(named?[named]:ingredientRecipes.length?ingredientRecipes:recipes).map(r=>recipeMatch(r,pantry)).sort((a,b)=>b.match-a.match);
  const result=matches[0];
  return 'Suggested: '+result.title+' ('+result.time+' min, '+result.match+'% ingredient match). '+(result.missing.length?'You may need: '+result.missing.join(', ')+'. ':'Your pantry contains the listed ingredients. ')+result.steps.join(' ')+' This is a rule-based suggestion, not a live AI response. Check allergens and food safety yourself.';
}
export function validatePantryItem(item){
  if(!normalize(item.name)||String(item.name).length>100)return 'Ingredient name must be 1–100 characters.';
  if(!Number.isFinite(Number(item.quantity))||Number(item.quantity)<0)return 'Quantity must be a nonnegative number.';
  if(!['pcs','g','kg','ml','L','cups','tbsp','tsp'].includes(item.unit))return 'Select a valid unit.';
  if(item.expires){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(item.expires))return 'Expiry must be a valid date.';
    const date=new Date(item.expires+'T00:00:00');
    const valid=Number.isFinite(date.getTime())&&[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')===item.expires;
    if(!valid)return 'Expiry must be a real calendar date.';
  }
  if(item.category&&!['Other','Produce','Dairy','Protein','Grains','Canned','Spices','Frozen'].includes(item.category))return 'Select a valid category.';
  if(item.location&&!['Pantry','Fridge','Freezer'].includes(item.location))return 'Select a valid storage location.';
  return null;
}
