'use strict';
const db=window.supabase?.createClient('https://rnqnzdqxsacjqmenbzfp.supabase.co','sb_publishable__H0GnrVHWg24M71-sib5aQ_rvn7Jsmu',{auth:{storageKey:'chopper-mission-auth',flowType:'pkce'}});
const redirect='https://redrocteam.github.io/chopper-secret-mission/';
async function googleLogin(admin=false){if(!db)throw Error('Connessione non disponibile');const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirect+(admin?'admin.html':''),queryParams:{prompt:'select_account'}}});if(error)throw error;}
