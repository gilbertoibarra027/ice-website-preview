/* Waitlist form for courses.html — same endpoint and thank-you flow as the live contact form. */
(function(){
  var form=document.getElementById('waitlist-form'); if(!form) return;
  var ENDPOINT='https://formsubmit.co/ajax/support@incomecreditequity.com';
  var em=form.elements.email, cb=form.elements.consent, err=document.getElementById('wl-err'), btn=form.querySelector('button[type=submit]');
  function validate(){
    var f=em.closest('.field'), msg='';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) msg='Please enter a valid email address.';
    else if(!cb.checked) msg='Please confirm you agree to be contacted.';
    err.textContent=msg;
    if(msg){f.setAttribute('data-invalid','');em.setAttribute('aria-invalid','true');} else {f.removeAttribute('data-invalid');em.removeAttribute('aria-invalid');}
    return !msg;
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(form.elements.company_website.value) return; // honeypot
    if(!validate()){ (em.getAttribute('aria-invalid')?em:cb).focus(); return; }
    btn.disabled=true;
    fetch(ENDPOINT,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
      .then(function(r){ if(!r.ok) throw 0; location.href='thanks.html'; })
      .catch(function(){ btn.disabled=false; alert('Something went wrong. Please try again later.'); });
  });
})();
