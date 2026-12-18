(function(){
  const menu=document.querySelector('.menu-toggle');
  const nav=document.getElementById('site-nav');
  if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}})}
  const form=document.getElementById('enquiry-form');
  if(form){const params=new URLSearchParams(location.search);const requested=params.get('service');if(requested){const select=form.elements['service'];const map={dermatology:'Dermatology',weight:'Weight management',laser:'Laser hair reduction',beauty:'Hair & beauty',men:'Men’s grooming',physio:'Physiotherapy'};if(map[requested])select.value=map[requested]}
   form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const val=n=>(form.elements[n].value||'').trim();const message=['Hello Ample, I would like to request a consultation.', 'Name: '+val('full-name'), val('phone')?'Phone: '+val('phone'):'','Interested in: '+val('service'),val('preferred')?'Preferred time: '+val('preferred'):'',val('message')?'Message: '+val('message'):''].filter(Boolean).join('\n');window.open('https://wa.me/918800103944?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')});}
})();
