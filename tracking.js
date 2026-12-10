'use strict';
let missionUser=null, attempt=null, sharing=false, queue=Promise.resolve();
const gate=document.getElementById('authGate'), statusLine=document.getElementById('authStatus'), consent=document.getElementById('consent'), startButton=document.getElementById('start');
function notice(text){statusLine.textContent=text;}
function saveNotice(text){document.getElementById('saveStatus').textContent=text;}
function enqueue(fn){if(!sharing||!attempt)return;const id=attempt;queue=queue.then(async()=>{const {error}=await fn(id);if(error)throw error;}).catch(e=>{saveNotice('Salvataggio non riuscito: '+e.message);});return queue;}
window.missionRecord=(question,answer)=>enqueue(id=>db.from('mission_answers').insert({attempt_id:id,question,answer}));
window.missionFinish=(status,result)=>enqueue(id=>db.from('mission_attempts').update({status,result,completed_at:new Date().toISOString()}).eq('id',id));
window.missionStart=async()=>{if(!missionUser||!consent.checked)return false;sharing=false;const {data,error}=await db.from('mission_attempts').insert({user_id:missionUser.id,consent_at:new Date().toISOString()}).select('id').single();if(error){notice('Impossibile salvare il tentativo: '+error.message+' — riprova.');return false;}attempt=data.id;sharing=true;saveNotice('');return true;};
async function init(){try{if(!db)throw Error('Libreria non caricata');const {data:{user},error}=await db.auth.getUser();if(error||!user){notice('Accedi con Google per iniziare.');return;}missionUser=user;document.getElementById('loginGoogle').hidden=true;document.getElementById('authOptions').hidden=false;document.getElementById('logoutGoogle').hidden=false;startButton.disabled=!consent.checked;notice('Account: '+(user.email||'Google'));}catch(e){notice(e.message);}}
document.getElementById('loginGoogle').onclick=()=>googleLogin().catch(e=>notice(e.message));document.getElementById('logoutGoogle').onclick=async()=>{await db.auth.signOut({scope:'local'});location.reload();};
consent.addEventListener('change',()=>{startButton.disabled=!missionUser||!consent.checked;});
init();
