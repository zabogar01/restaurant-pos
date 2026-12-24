/* M-6 placement over the read-only dashboard. Only local success is simulated.
   The shared shell fixture carries verification errors and account cooldowns. */
(() => {
  if(!document.documentElement.dataset.state.startsWith('reauth'))return;
  const $=s=>document.querySelector(s), O=window.Office;
  document.body.append($('#idle-session').content);
  const dialog=$('#reauth-dialog'), user=$('#manager'), password=$('#credential');
  const change=$('#switch-manager'), stay=$('#stay'), leave=$('#leave'), logout=$('#idle-logout');
  const opener=$('[aria-label="Quick actions"] a');
  let locked=true, other=false, queued=false;
  if(O.kitchen){
    $('#reauth-alert').hidden=false;
    $('#reauth-alert strong').textContent=O.kitchenIncident.title;
    $('#reauth-alert p').textContent=O.kitchenIncident.identity;
    $('#queue-incidents').onclick=()=>{
      queued=true;
      $('#queue-incidents').textContent='Print incidents will open after sign-in';
      (stay.hidden?password:stay).focus();
    };
  }
  function show(mode){
    const confirming=mode==='confirm', signingOut=mode==='logout', decision=confirming||signingOut;
    if(!decision)other=mode==='other';
    password.value='';
    $('#credential-message').textContent='';
    $('#reauth-title').textContent=signingOut?'Log out and discard your changes?':confirming?
      'Sign in as a different manager?':other?'Sign in as a different manager':'Your session timed out';
    $('#reauth-description').textContent=signingOut?'The unsaved changes to this draft will be lost. Anyone signing in next starts a separate session.':
      confirming?'The current manager’s unsaved changes will not be available to the manager signing in.':
      other?'Enter your own username and password. The current manager’s unsaved changes will not be available to you.':
      'Your unsaved changes are kept. Continue as m.iqbal to resume them.';
    $('#credential-fields').hidden=logout.hidden=$('#resume').hidden=decision;
    stay.hidden=leave.hidden=!decision;
    stay.textContent=signingOut?'Keep this draft':'Stay with current manager';
    leave.textContent=signingOut?'Discard changes and log out':'Continue to sign-in';
    leave.className='office-button '+(signingOut?'danger final':'primary');
    leave.onclick=()=>{if(signingOut)location.href=O.logout.href;else show('other');};
    stay.onclick=()=>{show(other?'other':'fixed');(signingOut?logout:change).focus();};
    user.readOnly=!other;
    user.value=other?'':'m.iqbal';
    change.textContent=other?'Back to m.iqbal':'Sign in as a different manager';
    $('#resume').textContent=other?'Sign in':'Continue';
    O.open(dialog,decision?stay:other?user:password);
  }
  dialog.addEventListener('cancel',e=>e.preventDefault());
  dialog.addEventListener('close',()=>{if(locked&&!dialog.open)show('fixed');});
  change.onclick=()=>show(other?'fixed':'confirm');
  logout.onclick=()=>show('logout');
  $('#verify-form').onsubmit=event=>{
    event.preventDefault();
    if(!stay.hidden)return;
    if(!user.value||!password.value||user.value.length>256||password.value.length>1024){
      const missing=!user.value||!password.value;
      $('#credential-message').textContent=missing?(!user.value?'Enter your username.':'Enter your password.'):
        other?'Sign-in failed. Check your username and password, then try again.':'Incorrect password. Try again.';
      if(!missing)password.value='';
      (!user.value||user.value.length>256?user:password).focus();
      return;
    }
    password.value='';
    if(other){location.href='shell.html?state=other-signed-in&size=window';return;}
    if(queued){$('.office-emergency a').click();return;}
    locked=false;
    O.setState('default');
    $('#today-status').innerHTML='<strong>Your session has resumed.</strong><p>Your changes are still here. Nothing has been submitted.</p>';
    $('#today-status').hidden=false;
    O.close(dialog,opener);
  };
  opener.focus();
  show('fixed');
})();
