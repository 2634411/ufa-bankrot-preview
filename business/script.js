const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#consult-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-status').hidden=false;});

const months=document.querySelector('#payment-months');
months.addEventListener('change',()=>{document.querySelector('#payment-result').textContent=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(150000/Number(months.value))+' ₽ в месяц';});
