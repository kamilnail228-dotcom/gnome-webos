function initPaint(body){
  body.innerHTML='<div class="paint-app"><div class="paint-toolbar"><input type="color" value="#3584e4"><input type="range" min="1" max="40" value="6"><button class="paint-btn" id="p-clear">Очистить</button><button class="paint-btn" id="p-save">Сохранить</button></div><div class="paint-canvas-wrap"><canvas class="paint-canvas" width="600" height="400"></canvas></div></div>';
  const canvas=body.querySelector('canvas'),ctx=canvas.getContext('2d'),color=body.querySelector('input[type=color]'),size=body.querySelector('input[type=range]');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  let drawing=false,lastX=0,lastY=0;
  const pos=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*(canvas.width/r.width),y:(e.clientY-r.top)*(canvas.height/r.height)};};
  canvas.addEventListener('pointerdown',e=>{drawing=true;const p=pos(e);lastX=p.x;lastY=p.y;});
  canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);ctx.strokeStyle=color.value;ctx.lineWidth=Number(size.value);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(lastX,lastY);ctx.lineTo(p.x,p.y);ctx.stroke();lastX=p.x;lastY=p.y;});
  canvas.addEventListener('pointerup',()=>drawing=false);canvas.addEventListener('pointerleave',()=>drawing=false);
  body.querySelector('#p-clear').onclick=()=>{ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);};
  body.querySelector('#p-save').onclick=()=>{const a=document.createElement('a');a.download='drawing-'+Date.now()+'.png';a.href=canvas.toDataURL();a.click();toast('Изображение сохранено','💾');};
}