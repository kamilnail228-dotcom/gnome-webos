function initCalc(body){
  const K=[['C','act'],['⌫','act'],['%','act'],['÷','op'],['7','num'],['8','num'],['9','num'],['×','op'],['4','num'],['5','num'],['6','num'],['−','op'],['1','num'],['2','num'],['3','num'],['+','op'],['0','num wide'],['.','num'],['=','eq']];
  body.innerHTML=`<div class="calc"><div class="calc-display">0</div><div class="calc-keys">${K.map(([k,c])=>`<button class="${c}" data-k="${k}">${k}</button>`).join('')}</div></div>`;
  const d=body.querySelector('.calc-display');let ex='';
  const show=v=>{d.textContent=v===''?'0':v;};
  function ev(raw){
    const c=raw.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');
    if(/[^0-9+\-*/().%\s]/.test(c))throw new Error('bad');
    const v=Function('"use strict";return('+c+')')();
    if(typeof v!=='number'||!isFinite(v))throw new Error('bad');
    return Math.round(v*1e10)/1e10;
  }
  body.querySelectorAll('.calc-keys button').forEach(b=>{
    b.onclick=()=>{
      const k=b.dataset.k;
      if(k==='C'){ex='';show('');return;}
      if(k==='⌫'){ex=ex.slice(0,-1);show(ex);return;}
      if(k==='='){try{ex=String(ev(ex));show(ex);}catch(_){show('Ошибка');ex='';}return;}
      ex+=k;show(ex);
    };
  });
}