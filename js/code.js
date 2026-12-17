function initCode(body){
  body.innerHTML='<div class="code-app"><div class="code-toolbar"><button class="code-run">▶ Запустить</button><span style="font-size:11.5px;color:var(--fg-dim)">JavaScript в песочнице</span></div><textarea class="code-input" spellcheck="false">// Привет!\nconsole.log(\'Hello, world!\');\nconst a = 5, b = 7;\nconsole.log(\'Сумма:\', a + b);\nconsole.log(\'Массив:\', [1,2,3].map(x => x * 2));</textarea><iframe class="code-output" sandbox="allow-scripts"></iframe></div>';
  const ta=body.querySelector('.code-input'),iframe=body.querySelector('.code-output');
  body.querySelector('.code-run').onclick=()=>{
    const code=ta.value;
    iframe.srcdoc=`<!DOCTYPE html><html><head><style>body{font-family:ui-monospace,Consolas,monospace;padding:12px;font-size:13px;background:#fff;color:#222;margin:0;line-height:1.6}div{padding:3px 0;border-bottom:1px solid #f0f0f0}.err{color:#c00}</style></head><body><script>
      const log=(...args)=>{const d=document.createElement('div');d.textContent=args.map(a=>{try{return typeof a==='object'?JSON.stringify(a):String(a);}catch(e){return String(a);}}).join(' ');document.body.appendChild(d);};
      console.log=log;
      window.onerror=(m)=>{const d=document.createElement('div');d.className='err';d.textContent='⚠ '+m;document.body.appendChild(d);};
      try{${code}}catch(e){const d=document.createElement('div');d.className='err';d.textContent='⚠ '+e.message;document.body.appendChild(d);}
    <\/script></body></html>`;
  };
}