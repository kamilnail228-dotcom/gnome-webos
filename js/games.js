function init2048(body){
  body.innerHTML='<div class="g2048-app"><div class="g2048-header"><div class="g2048-score">Счёт: 0</div><button class="paint-btn" id="g-new">Новая</button></div><div class="g2048-grid" id="g-grid"></div><div class="snake-hint">Стрелки или W/A/S/D</div></div>';
  const gridEl=body.querySelector('#g-grid'),scoreEl=body.querySelector('.g2048-score');
  let grid,score,best=Number(localStorage.getItem('g2048-best')||0);
  const colors={2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
  function init(){grid=Array(4).fill().map(()=>Array(4).fill(0));score=0;add();add();render();}
  function add(){const e=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(!grid[r][c])e.push([r,c]);if(!e.length)return;const [r,c]=e[Math.floor(Math.random()*e.length)];grid[r][c]=Math.random()<0.9?2:4;}
  function render(){
    gridEl.innerHTML='';
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){
      const v=grid[r][c],el=document.createElement('div');el.className='g2048-cell';el.textContent=v||'';
      if(v){el.style.background=colors[v]||'#3c3a32';el.style.color=v>4?'#f9f6f2':'#776e65';}
      gridEl.appendChild(el);
    }
    if(score>best){best=score;localStorage.setItem('g2048-best',best);}
    scoreEl.textContent=`Счёт: ${score} | Рекорд: ${best}`;
  }
  function slide(row){let a=row.filter(x=>x);for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;score+=a[i];a[i+1]=0;}a=a.filter(x=>x);while(a.length<4)a.push(0);return a;}
  function move(dir){
    const old=JSON.stringify(grid);
    if(dir==='left')for(let r=0;r<4;r++)grid[r]=slide(grid[r]);
    else if(dir==='right')for(let r=0;r<4;r++)grid[r]=slide(grid[r].slice().reverse()).reverse();
    else if(dir==='up')for(let c=0;c<4;c++){const col=slide([grid[0][c],grid[1][c],grid[2][c],grid[3][c]]);for(let r=0;r<4;r++)grid[r][c]=col[r];}
    else if(dir==='down')for(let c=0;c<4;c++){const col=slide([grid[3][c],grid[2][c],grid[1][c],grid[0][c]]);for(let r=0;r<4;r++)grid[3-r][c]=col[r];}
    if(JSON.stringify(grid)!==old){add();render();}
  }
  const kh=e=>{if(!body.isConnected){document.removeEventListener('keydown',kh);return;}const k=e.key.toLowerCase(),m={arrowleft:'left',arrowright:'right',arrowup:'up',arrowdown:'down',a:'left',d:'right',w:'up',s:'down'};if(m[k]){e.preventDefault();move(m[k]);}};
  document.addEventListener('keydown',kh);body.querySelector('#g-new').onclick=init;init();
}
function initSnake(body){
  body.innerHTML='<div class="snake-app"><div class="snake-header"><span>Счёт: <span id="s-score">0</span></span><span>Рекорд: <span id="s-best">0</span></span></div><canvas class="snake-canvas" width="400" height="400"></canvas><div class="snake-hint">Стрелки/WASD. Пауза: пробел. R — заново</div></div>';
  const canvas=body.querySelector('canvas'),ctx=canvas.getContext('2d'),SIZE=20,CELL=20;
  let snake,dir,nextDir,food,score,paused,gameOver,timer;
  let best=Number(localStorage.getItem('snake-best')||0);body.querySelector('#s-best').textContent=best;
  function reset(){
    snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];dir={x:1,y:0};nextDir={x:1,y:0};food={x:15,y:10};score=0;paused=false;gameOver=false;
    body.querySelector('#s-score').textContent=0;if(timer)clearInterval(timer);timer=setInterval(tick,110);
  }
  function tick(){
    if(!body.isConnected){clearInterval(timer);return;}if(paused||gameOver)return;
    dir=nextDir;const head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
    if(head.x<0||head.x>=SIZE||head.y<0||head.y>=SIZE||snake.some(s=>s.x===head.x&&s.y===head.y)){gameOver=true;draw();return;}
    snake.unshift(head);
    if(head.x===food.x&&head.y===food.y){score++;body.querySelector('#s-score').textContent=score;if(score>best){best=score;localStorage.setItem('snake-best',best);body.querySelector('#s-best').textContent=best;}do{food={x:Math.floor(Math.random()*SIZE),y:Math.floor(Math.random()*SIZE)};}while(snake.some(s=>s.x===food.x&&s.y===food.y));}else snake.pop();
    draw();
  }
  function draw(){
    ctx.fillStyle='#1a1a1a';ctx.fillRect(0,0,400,400);ctx.fillStyle='#e01b24';ctx.fillRect(food.x*CELL+2,food.y*CELL+2,CELL-4,CELL-4);
    snake.forEach((s,i)=>{ctx.fillStyle=i===0?'#8ff0a4':'#2ec27e';ctx.fillRect(s.x*CELL+1,s.y*CELL+1,CELL-2,CELL-2);});
    if(gameOver){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,400,400);ctx.fillStyle='#fff';ctx.font='bold 30px sans-serif';ctx.textAlign='center';ctx.fillText('Игра окончена',200,190);ctx.font='16px sans-serif';ctx.fillText('Нажмите R',200,220);}
    if(paused&&!gameOver){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,400,400);ctx.fillStyle='#fff';ctx.font='bold 24px sans-serif';ctx.textAlign='center';ctx.fillText('Пауза',200,200);}
  }
  const kh=e=>{
    if(!body.isConnected){document.removeEventListener('keydown',kh);return;}
    const k=e.key.toLowerCase();if(k==='r'){reset();draw();return;}
    if(k===' '){paused=!paused;draw();e.preventDefault();return;}
    const m={arrowleft:{x:-1,y:0},arrowright:{x:1,y:0},arrowup:{x:0,y:-1},arrowdown:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0},w:{x:0,y:-1},s:{x:0,y:1}},nd=m[k];
    if(nd&&!(nd.x===-dir.x&&nd.y===-dir.y)){nextDir=nd;e.preventDefault();}
  };
  document.addEventListener('keydown',kh);reset();draw();
}
function initMines(body){
  body.innerHTML='<div class="mines-app"><div class="mines-header"><span>💣 <span id="m-mines">15</span></span><button class="paint-btn" id="m-new">Новая игра</button><span>⏱ <span id="m-timer">0</span></span></div><div class="mines-grid" id="m-grid"></div><div class="snake-hint">ЛКМ — открыть, ПКМ — флажок</div></div>';
  const SIZE=10,MINES=15,gridEl=body.querySelector('#m-grid');
  let cells,revealed,started,timerId,gameOver;
  function init(){
    cells=[];revealed=0;started=false;gameOver=false;if(timerId)clearInterval(timerId);
    body.querySelector('#m-timer').textContent='0';gridEl.style.gridTemplateColumns=`repeat(${SIZE},1fr)`;gridEl.innerHTML='';
    for(let i=0;i<SIZE*SIZE;i++)cells.push({mine:false,open:false,flag:false,near:0});
    let p=0;while(p<MINES){const i=Math.floor(Math.random()*cells.length);if(!cells[i].mine){cells[i].mine=true;p++;}}
    for(let i=0;i<cells.length;i++){
      if(cells[i].mine)continue;const r=Math.floor(i/SIZE),c=i%SIZE;let cnt=0;
      for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc;if(nr>=0&&nr<SIZE&&nc>=0&&nc<SIZE&&cells[nr*SIZE+nc].mine)cnt++;}
      cells[i].near=cnt;
    }
    cells.forEach((cell,i)=>{
      const el=document.createElement('button');el.className='mines-cell';el.dataset.i=i;
      el.addEventListener('click',()=>reveal(i));
      el.addEventListener('contextmenu',e=>{e.preventDefault();toggleFlag(i);});
      gridEl.appendChild(el);
    });
  }
  function render(){
    cells.forEach((cell,i)=>{
      const el=gridEl.children[i];el.className='mines-cell';el.dataset.n='';
      if(cell.open){el.classList.add('open');if(cell.mine){el.classList.add('mine');el.textContent='💣';}else if(cell.near){el.textContent=cell.near;el.dataset.n=cell.near;}}
      else if(cell.flag){el.classList.add('flag');el.textContent='🚩';}
      else el.textContent='';
    });
  }
  function reveal(i){
    if(gameOver||cells[i].flag||cells[i].open)return;
    if(!started){started=true;let sec=0;timerId=setInterval(()=>{if(!body.isConnected){clearInterval(timerId);return;}body.querySelector('#m-timer').textContent=++sec;},1000);}
    cells[i].open=true;
    if(cells[i].mine){gameOver=true;cells.forEach(c=>{if(c.mine)c.open=true;});render();clearInterval(timerId);toast('Вы подорвались!','💥');return;}
    revealed++;
    if(cells[i].near===0){const r=Math.floor(i/SIZE),c=i%SIZE;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc;if(nr>=0&&nr<SIZE&&nc>=0&&nc<SIZE){const ni=nr*SIZE+nc;if(!cells[ni].open&&!cells[ni].flag)reveal(ni);}}}
    render();
    if(revealed===SIZE*SIZE-MINES&&!gameOver){gameOver=true;clearInterval(timerId);toast('Победа!','🏆');}
  }
  function toggleFlag(i){if(gameOver||cells[i].open)return;cells[i].flag=!cells[i].flag;render();}
  body.querySelector('#m-new').onclick=init;init();
}