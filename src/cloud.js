import {createClient} from '@supabase/supabase-js';
import {validateBackup} from './backup.js';
import {recipes} from './logic.js';
import {publicSupabaseUrl,publicSupabaseKey} from './publicSupabaseConfig.js';

const url=import.meta.env.VITE_SUPABASE_URL || publicSupabaseUrl;
const anonKey=import.meta.env.VITE_SUPABASE_ANON_KEY || publicSupabaseKey;
export const cloudConfigured=Boolean(url&&anonKey);
export const cloud=cloudConfigured?createClient(url,anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;

export async function register(email,password){
 if(!cloud)throw new Error('Cloud configuration is missing.');
 const emailRedirectTo=typeof window==='undefined'?undefined:window.location.origin+window.location.pathname;
 const {data,error}=await cloud.auth.signUp({email,password,options:{emailRedirectTo}});
 if(error)throw error;
 return data;
}
export async function login(email,password){
 if(!cloud)throw new Error('Cloud configuration is missing.');
 const {data,error}=await cloud.auth.signInWithPassword({email,password});
 if(error)throw error;
 return data;
}
export async function logout(){
 if(!cloud)return;
 const {error}=await cloud.auth.signOut();
 if(error)throw error;
}
export async function saveCloudState(user,pantry,shopping,week){
 if(!cloud||!user?.id)throw new Error('Sign in before syncing.');
 const cleaned=validateBackup({format:'pantrywise-backup-v1',pantry,shopping,week});
 const {error}=await cloud.from('user_state').upsert({
  user_id:user.id,
  pantry:cleaned.pantry,
  shopping:cleaned.shopping,
  meal_plan:cleaned.week.map(day=>({day:day.day,recipe:{id:day.recipe.id}})),
  updated_at:new Date().toISOString()
 },{onConflict:'user_id'});
 if(error)throw error;
}
export async function fetchCloudState(user){
 if(!cloud||!user?.id)throw new Error('Sign in before restoring.');
 const {data,error}=await cloud.from('user_state').select('pantry,shopping,meal_plan,updated_at').eq('user_id',user.id).maybeSingle();
 if(error)throw error;
 if(!data)return null;
 const cleaned=validateBackup({format:'pantrywise-backup-v1',pantry:data.pantry,shopping:data.shopping,week:data.meal_plan});
 return {
  pantry:cleaned.pantry,
  shopping:cleaned.shopping,
  week:cleaned.week.map(day=>({...day,recipe:recipes.find(r=>r.id===day.recipe.id)})).filter(day=>day.recipe),
  updatedAt:data.updated_at
 };
}

export async function deleteCloudBackup(user){
 if(!cloud||!user?.id)throw new Error('Sign in before deleting.');
 const {error}=await cloud.from('user_state').delete().eq('user_id',user.id);
 if(error)throw error;
}

export async function requestPasswordReset(email){
 if(!cloud)throw new Error('Cloud configuration is missing.');
 const redirectTo=typeof window==='undefined'?undefined:window.location.origin+window.location.pathname;
 const {error}=await cloud.auth.resetPasswordForEmail(email,{redirectTo});
 if(error)throw error;
}
export async function updateAccountPassword(password){
 if(!cloud)throw new Error('Cloud configuration is missing.');
 const {error}=await cloud.auth.updateUser({password});
 if(error)throw error;
}
