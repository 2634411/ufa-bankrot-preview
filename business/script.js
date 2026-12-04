const menu=document.querySelector('.menu');
const nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#consult-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-status').hidden=false;});

const months=document.querySelector('#payment-months');
months.addEventListener('change',()=>{document.querySelector('#payment-result').textContent=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(150000/Number(months.value))+' ₽ в месяц';});

const miniForm=document.querySelector('#mini-form');
const checkSteps=[...miniForm.querySelectorAll('.check-step')];
let activeStep=0;
function showCheckStep(){
 checkSteps.forEach((step,i)=>step.hidden=i!==activeStep);
 document.querySelector('#step-count').textContent='Вопрос '+(activeStep+1)+' из 3';
 const progress=document.querySelector('.step-progress');
 progress.setAttribute('aria-valuenow',String(activeStep+1));
 progress.firstElementChild.style.width=((activeStep+1)/3*100)+'%';
 document.querySelector('#step-back').hidden=activeStep===0;
 const next=document.querySelector('#step-next');
 next.textContent=activeStep===2?'Получить список вопросов':'Далее';
 next.disabled=!checkSteps[activeStep].querySelector('input:checked');
}
miniForm.addEventListener('change',showCheckStep);
document.querySelector('#step-back').addEventListener('click',()=>{if(activeStep>0){activeStep--;showCheckStep();}});
document.querySelector('#step-reset').addEventListener('click',()=>{
 activeStep=0;document.querySelector('#mini-result').hidden=true;
 document.querySelector('#step-reset').hidden=true;
 miniForm.querySelector('.step-actions').hidden=false;miniForm.querySelector('.step-meta').hidden=false;showCheckStep();
});
miniForm.addEventListener('submit',event=>{
 event.preventDefault();
 if(!checkSteps[activeStep].querySelector('input:checked'))return;
 if(activeStep<2){activeStep++;showCheckStep();return;}
 const debts=miniForm.querySelector('[name="check-debts"]:checked').value;
 const property=miniForm.querySelector('[name="check-property"]:checked').value;
 const payments=miniForm.querySelector('[name="check-payments"]:checked').value;
 const questions=['Какие обязательства можно рассмотреть для списания?','Каков полный бюджет и график оплаты?'];
 if(debts==='business')questions.push('Как учитываются долги ИП или обязательства по поручительству?');
 if(debts==='other')questions.push('Какие из моих обязательств не прекращаются после банкротства?');
 questions.push(property==='home'?'Какие риски есть для квартиры и ипотеки?':property==='income'?'Как в моем случае защищаются зарплата и социальные выплаты?':'Как оценить риски для имущества и недавних сделок?');
 if(payments==='enforcement')questions.push('Кто ограничил счет и что меняет введение процедуры судом?');
 const result=document.querySelector('#mini-result');result.replaceChildren();
 const title=document.createElement('strong');title.textContent='Ваши вопросы для консультации';result.append(title);
 const list=document.createElement('ul');questions.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li)});result.append(list);
 const link=document.createElement('a');link.href='#consult';link.className='calc-next';link.textContent='Получить план действий';result.append(link);
 checkSteps.forEach(step=>step.hidden=true);miniForm.querySelector('.step-actions').hidden=true;miniForm.querySelector('.step-meta').hidden=true;
 result.hidden=false;document.querySelector('#step-reset').hidden=false;
});
showCheckStep();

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
 const box=document.querySelector('.current-result');box.dataset.state=bad?'error':empty?'empty':'ready';
 document.querySelector('.calc-placeholder').hidden=!empty;document.querySelector('.current-result .calc-next').hidden=bad||empty;
 document.querySelector('#current-total').textContent=bad?'Проверьте сумму':empty?'-':new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(payment*Number(currentPeriod.value))+' ₽';
}
currentMonthly.addEventListener('input',updateCurrentPayments);
currentPeriod.addEventListener('change',updateCurrentPayments);
updateCurrentPayments();

// Use Ufa's calendar for callback preferences without claiming an appointment.
const ufaToday=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Yekaterinburg',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateField=document.querySelector('#callback-date');
dateField.min=ufaToday;
const dayValue=offset=>{const d=new Date(ufaToday+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+offset);return d.toISOString().slice(0,10);};
const isWorkday=value=>{const n=new Date(value+'T12:00:00Z').getUTCDay();return n>0&&n<6;};
document.querySelectorAll('[name="callback-day"]').forEach(radio=>{
 if(radio.value!=='other'){
  const value=dayValue(radio.value==='today'?0:1);radio.dataset.date=value;radio.disabled=!isWorkday(value);
  if(radio.disabled)radio.closest('label').title='В этот день офис не работает';
 }
 radio.addEventListener('change',()=>{
  document.querySelector('#callback-date-field').hidden=radio.value!=='other';
  dateField.value=radio.value==='other'?'':radio.dataset.date;
  dateField.setCustomValidity('');document.querySelector('#callback-date-error').hidden=true;
 });
});
dateField.addEventListener('change',()=>{
 const invalid=dateField.value&&(!isWorkday(dateField.value)||dateField.value<ufaToday);
 document.querySelector('#callback-date-error').hidden=!invalid;
 dateField.setCustomValidity(invalid?'Выберите рабочий день не раньше сегодняшнего.':'');
});
