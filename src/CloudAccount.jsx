import React,{useEffect,useState} from 'react';
import {cloud,cloudConfigured,register,login,logout,saveCloudState,fetchCloudState,deleteCloudBackup,requestPasswordReset,updateAccountPassword} from './cloud.js';

export default function CloudAccount({pantry,shopping,week,onRestore}){
 const [user,setUser]=useState(null);
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [mode,setMode]=useState('login');
 const [recovery,setRecovery]=useState(false);
 const [newPassword,setNewPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 useEffect(()=>{
  if(!cloud)return;
  let active=true;
  cloud.auth.getSession().then(async ({data,error})=>{
   if(!active)return;
   if(error){setMessage(error.message);return}
   if(!data?.session){setUser(null);return}
   const {data:verified,error:verifyError}=await cloud.auth.getUser();
   if(!active)return;
   setUser(verified?.user??null);
   if(verifyError&&verifyError.name!=='AuthSessionMissingError')setMessage(verifyError.message);
  }).catch(error=>{if(active)setMessage(error.message||'Unable to check your login status.');});
  const {data:{subscription}}=cloud.auth.onAuthStateChange((event,session)=>{if(!active)return;setUser(session?.user??null);if(event==='PASSWORD_RECOVERY'){setRecovery(true);setMessage('Password recovery link verified. Set your new password below.')}});
  return ()=>{active=false;subscription.unsubscribe()};
 },[]);
 async function submit(event){
  event.preventDefault();setBusy(true);setMessage('');
  try{
   if(mode==='register'){
    const result=await register(email,password);
    setMessage(result.session?'Account created and signed in.':'Account created. Confirm the email sent by Supabase, then sign in.');
   }else{
    await login(email,password);setPassword('');setMessage('Signed in. You can now save or restore your data.');
   }
  }catch(error){setMessage(error.message)}finally{setBusy(false)}
 }
 async function resetPassword(event){event.preventDefault();setBusy(true);setMessage('');try{await requestPasswordReset(email);setMessage('If the address is registered, a password reset email will arrive. Check spam too.')}catch(error){setMessage(error.message)}finally{setBusy(false)}}
 async function changePassword(event){event.preventDefault();setBusy(true);setMessage('');try{await updateAccountPassword(newPassword);setRecovery(false);setNewPassword('');setMessage('Password updated.')}catch(error){setMessage(error.message)}finally{setBusy(false)}}
 async function handle(action){
  setBusy(true);setMessage('');
  try{
   if(action==='save'){
    if(!window.confirm('Replace your cloud backup with the data currently in this browser?'))return;
    await saveCloudState(user,pantry,shopping,week);
    setMessage('Your current browser data is now backed up to your account.');
   }else if(action==='restore'){
    if(!window.confirm('Replace all pantry, shopping, and meal plan data in this browser with the cloud version?'))return;
    const data=await fetchCloudState(user);
    if(!data){setMessage('No cloud data found yet. Save this browser first.');return}
    onRestore(data);
    setMessage('Cloud data restored successfully.');
   }else if(action==='delete'){
    if(!window.confirm('Permanently delete your cloud backup? Your browser data will remain unchanged.'))return;
    await deleteCloudBackup(user);setMessage('Cloud backup deleted. Local browser data remains.');
   }else if(action==='logout'){
    await logout();setMessage('Signed out.');
   }
  }catch(error){setMessage(error.message)}finally{setBusy(false)}
 }
 if(!cloudConfigured)return <section className="panel cloud-panel">
  <h3>Cloud accounts are not configured yet</h3>
  <p>PantryWise works locally at no cost. To enable private accounts and cross-device backup, configure a free Supabase project and add its public URL and publishable key to the build. See <code>CLOUD_SETUP.md</code> in GitHub.</p>
  <p><strong>Never paste your service-role key or database password into this website.</strong></p>
 </section>;
 return <section className="panel cloud-panel">
  <h3>Private cloud account</h3>
  {message&&<p role="status" className="cloud-message">{message}</p>}
  {recovery&&<form className="cloud-form" onSubmit={changePassword}><h4>Choose a new password</h4><label>New password<input type="password" minLength={8} required autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)}/></label><button disabled={busy}>Update password</button></form>}
  {user?<><p>Signed in as <strong>{user.email}</strong>.</p>
   <p>Cloud synchronization is manual to prevent accidental overwriting. Save your browser data, then restore it on another device after signing in.</p>
   <div className="button-row"><button disabled={busy} onClick={()=>handle('save')}>Back up to cloud</button><button disabled={busy} className="outline-btn" onClick={()=>handle('restore')}>Restore from cloud</button><button disabled={busy} className="outline-btn" onClick={()=>handle('delete')}>Delete cloud backup</button><button disabled={busy} className="outline-btn" onClick={()=>handle('logout')}>Sign out</button></div>
  </>:<>
   <p>Sign in to store your personal pantry privately using Supabase authentication and database row-level security.</p>
   <div className="button-row"><button type="button" className={mode==='login'?'':'outline-btn'} onClick={()=>setMode('login')}>Sign in</button><button type="button" className={mode==='register'?'':'outline-btn'} onClick={()=>setMode('register')}>Create account</button></div>
   <form className="cloud-form" onSubmit={submit}>
     <label>Email<input autoComplete="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label>
     <label>Password<input autoComplete={mode==='register'?'new-password':'current-password'} type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></label>
     <button disabled={busy}>{busy?'Processing…':mode==='register'?'Create account':'Sign in'}</button>
   </form>
   <form className="cloud-form" onSubmit={resetPassword}><p>Forgot your password?</p><label>Email for recovery<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></label><button className="outline-btn" disabled={busy}>Send password reset link</button></form>
  </>}
 </section>;
}
