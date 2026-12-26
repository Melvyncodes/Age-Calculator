const form=document.querySelector('form'), result=document.querySelector('output');
const now=new Date();
form.until.defaultValue=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
function calculate(birth,until){
 const start=new Date(birth),end=new Date(until);
 const y=end.getUTCFullYear(),m=start.getUTCMonth(),d=start.getUTCDate();
 let anniversary=new Date(start);
 anniversary.setUTCFullYear(y,m,d);
 const years=y-start.getUTCFullYear()-Number(end<anniversary);
 if(anniversary<=end) anniversary.setUTCFullYear(y+1,m,d);
 const days=(anniversary-end)/86400000;
 return [years+(years===1?' year':' years'),((end-start)/86400000).toLocaleString()+' days lived',days+' days to your next birthday',m===1&&d===29?'In non-leap years, we count 1 March.':''];
}
function clearResult(){
 result.textContent='Choose a birthday to see your age.';
 form.birth.setCustomValidity('');
}
form.oninput=form.onreset=clearResult;
form.onsubmit=e=>{
 e.preventDefault();
 if(form.birth.valueAsNumber>form.until.valueAsNumber){
 form.birth.setCustomValidity('Choose a date on or before the calculation date.');
 form.birth.reportValidity(); return;
 }
 const lines=calculate(form.birth.value,form.until.value);
 result.replaceChildren(...lines.map((line,i)=>{
 const el=document.createElement(i?'p':'strong'); el.textContent=line; return el;
 }));
};
clearResult();