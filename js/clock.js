const DOW=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
const MONTHS=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

function tickClock(){
  const d=new Date();
  $('#tb-clock').textContent=`${DOW[d.getDay()]} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}
setInterval(tickClock,1000);tickClock();

let calYear,calMonth;
function renderCalendar(){
  const now=new Date();
  if(calYear===undefined){calYear=now.getFullYear();calMonth=now.getMonth();}
  const firstDow=(new Date(calYear,calMonth,1).getDay()+6)%7;
  const dim=new Date(calYear,calMonth+1,0).getDate();
  const dip=new Date(calYear,calMonth,0).getDate();
  let cells='';
  for(let i=firstDow-1;i>=0;i--)cells+=`<div class="cal-day other">${dip-i}</div>`;
  for(let d=1;d<=dim;d++){
    const t=d===now.getDate()&&calMonth===now.getMonth()&&calYear===now.getFullYear();
    cells+=`<div class="cal-day${t?' today':''}">${d}</div>`;
  }
  const tail=(7-(firstDow+dim)%7)%7;
  for(let i=1;i<=tail;i++)cells+=`<div class="cal-day other">${i}</div>`;
  $('#cal-panel').innerHTML=`<div class="cal-head"><button class="cal-nav" data-nav="-1">‹</button><span>${MONTHS[calMonth]} ${calYear}</span><button class="cal-nav" data-nav="1">›</button></div><div class="cal-grid">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<div class="cal-dow">${d}</div>`).join('')}${cells}</div>`;
  $$('#cal-panel .cal-nav').forEach(b=>{
    b.onclick=()=>{
      calMonth+=Number(b.dataset.nav);
      if(calMonth<0){calMonth=11;calYear--;}
      if(calMonth>11){calMonth=0;calYear++;}
      renderCalendar();
    };
  });
}