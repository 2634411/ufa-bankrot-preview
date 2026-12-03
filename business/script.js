const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#consult-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-status').hidden=false;});

const months=document.querySelector('#payment-months');
months.addEventListener('change',()=>{document.querySelector('#payment-result').textContent=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(150000/Number(months.value))+' ₽ в месяц';});

const miniForm=document.querySelector('#mini-form');
if(miniForm)miniForm.addEventListener('submit',event=>{
 event.preventDefault();
 const property=document.querySelector('#check-property').value;
 const debts=document.querySelector('#check-debts').value;
 const payments=document.querySelector('#check-payments').value;
 const questions=['Какие обязательства можно рассмотреть для списания?','Каков полный бюджет и график оплаты?'];
 if(debts==='business')questions.push('Как учитываются долги ИП или обязательства по поручительству?');
 if(debts==='other')questions.push('Какие из моих обязательств не прекращаются после банкротства?');
 questions.push(property==='home'?'Какие риски есть для квартиры и ипотеки?':property==='income'?'Как в моем случае защищаются зарплата и социальные выплаты?':'Как оценить риски для имущества и недавних сделок?');
 if(payments==='enforcement')questions.push('Кто ограничил счет и что меняет введение процедуры судом?');
 const result=document.querySelector('#mini-result');
 result.replaceChildren();
 const title=document.createElement('strong');title.textContent='Вот что стоит спросить на консультации';result.append(title);
 const list=document.createElement('ul');questions.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li)});result.append(list);
 const note=document.createElement('p');note.textContent='Подготовьте сведения о долгах, доходах и имуществе. Эти ответы не определяют право на банкротство.';result.append(note);result.hidden=false;
});

// A blank input is different from a reported zero payment.
const currentMonthly=document.querySelector('#current-monthly');
const currentPeriod=document.querySelector('#current-period');
function updateCurrentPayments(){
 const raw=currentMonthly.value.trim();
 const payment=Number(raw);
 const invalid=raw!==''&&(!Number.isFinite(payment)||payment<0||payment>10000000||!Number.isInteger(payment));
 const empty=raw===''&&!currentMonthly.validity.badInput;
 const bad=invalid||currentMonthly.validity.badInput;
 document.querySelector('#current-error').hidden=!bad;
 currentMonthly.setAttribute('aria-invalid',String(bad));
 document.querySelector('#current-period-label').textContent='За '+currentPeriod.options[currentPeriod.selectedIndex].textContent.toLowerCase()+' вы заплатите';
 document.querySelector('#current-total').textContent=bad?'Проверьте сумму':empty?'Введите платеж':new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(payment*Number(currentPeriod.value))+' ₽';
}
currentMonthly.addEventListener('input',updateCurrentPayments);
currentPeriod.addEventListener('change',updateCurrentPayments);
updateCurrentPayments();
document.querySelectorAll('a[href="#mini-check"]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('#mini-check').open=true;}));
if(location.hash==='#mini-check')document.querySelector('#mini-check').open=true;
