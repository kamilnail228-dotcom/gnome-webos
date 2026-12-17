const WALLS=[
  'radial-gradient(circle at 30% 20%,#6a3ab2 0%,#2b1055 45%,#10061f 100%)',
  'linear-gradient(160deg,#0f2027 0%,#203a43 50%,#2c5364 100%)',
  'radial-gradient(circle at 70% 30%,#ff7a59 0%,#a4133c 50%,#2b0a12 100%)',
  'radial-gradient(circle at 25% 75%,#2ec27e 0%,#1a5e46 45%,#07130f 100%)',
  'radial-gradient(circle at 50% 15%,#f6d32d 0%,#c64600 45%,#2b1400 100%)',
  'radial-gradient(circle at 40% 60%,#99c1f1 0%,#1a5fb4 50%,#001a33 100%)'
];

function applyState(){
  document.documentElement.dataset.theme=state.theme;
  document.documentElement.style.setProperty('--accent',state.accent);
  $('#desktop').style.background=WALLS[state.wallpaper%WALLS.length];
}
function setTheme(t){state.theme=t;applyState();saveState();}
function setAccent(c){state.accent=c;applyState();saveState();}
function cycleWallpaper(){state.wallpaper=(state.wallpaper+1)%WALLS.length;applyState();saveState();}