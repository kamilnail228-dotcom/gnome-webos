function initSysmon(body){
  body.innerHTML='<div class="sysmon-app"><div class="sysmon-row"><div class="sysmon-top"><span>CPU</span><span class="sysmon-value" id="sm-cpu">0%</span></div><canvas class="sysmon-graph" id="sm-cg"></canvas></div><div class="sysmon-row"><div class="sysmon-top"><span>RAM</span><span class="sysmon-value" id="sm-ram">0 МБ</span></div><canvas class="sysmon-graph" id="sm-rg"></canvas></div><div class="sysmon-info" id="sm-info"></div></div>';
  const cc=body.querySelector('#sm-cg'),rc=body.querySelector('#sm-rg'),cx=cc.getContext('2d'),rx=rc.getContext('2d'),ch=[],rh=[];
  cc.width=cc.clientWidth||400;cc.height=70;rc.width=rc.clientWidth||400;rc.height=70;
  function draw(ctx,c,data,color){
    ctx.clearRect(0,0,c.width,c.height);if(!data.length)return;
    const max=Math.max(...data,1);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();
    data.forEach((v,i)=>{const x=(i/(data.length-1||1))*c.width,y=c.height-(v/max)*c.height;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
    ctx.stroke();ctx.lineTo(c.width,c.height);ctx.lineTo(0,c.height);ctx.closePath();ctx.fillStyle=color.replace('rgb','rgba').replace(')',',0.15)');ctx.fill();
  }
  function tick(){
    if(!body.isConnected){clearInterval(iv);return;}
    const cpu=Math.max(3,Math.min(97,30+Math.sin(Date.now()/3000)*25+Math.random()*30)),ram=Math.max(200,Math.min(3900,1200+Math.sin(Date.now()/4000)*600+Math.random()*400));
    ch.push(cpu);if(ch.length>60)ch.shift();rh.push(ram);if(rh.length>60)rh.shift();
    body.querySelector('#sm-cpu').textContent=Math.round(cpu)+'%';body.querySelector('#sm-ram').textContent=Math.round(ram)+' МБ / 4096 МБ';
    draw(cx,cc,ch,'rgb(53,132,228)');draw(rx,rc,rh,'rgb(46,194,126)');
    body.querySelector('#sm-info').innerHTML=`<b>Система:</b> GNOME WebOS 2.0<br><b>Приложений открыто:</b> ${openWindows.size}<br><b>Установлено:</b> ${state.installed.length}`;
  }
  const iv=setInterval(tick,1000);tick();
}