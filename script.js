const switcher=document.getElementById('langSwitch');
const year=document.getElementById('year');
year.textContent=new Date().getFullYear();
let lang='en';
function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.body.classList.toggle('fa',lang==='fa');
  document.body.dir=lang==='fa'?'rtl':'ltr';
  document.querySelectorAll('[data-en][data-fa]').forEach(el=>{el.textContent=el.dataset[lang]});
  switcher.textContent=lang==='en'?'فارسی':'English';
}
switcher.addEventListener('click',()=>setLanguage(lang==='en'?'fa':'en'));
