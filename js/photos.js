const photoSession=[];
function initPhotos(body){
  body.innerHTML='<div class="photos-app"><label class="photos-upload">📷 Загрузить фотографии<input type="file" accept="image/*" multiple></label><div class="photos-grid"></div></div>';
  const grid=body.querySelector('.photos-grid');
  function render(){
    if(!photoSession.length){grid.innerHTML='<div class="photos-empty">Нет изображений. Загрузите фотографии.</div>';return;}
    grid.innerHTML=photoSession.map((p,i)=>`<div class="photo-thumb" data-i="${i}"><img src="${p}" alt=""></div>`).join('');
    grid.querySelectorAll('.photo-thumb').forEach(el=>el.onclick=()=>view(photoSession[Number(el.dataset.i)]));
  }
  function view(src){const ov=document.createElement('div');ov.className='photos-view';ov.innerHTML=`<img src="${src}" alt="">`;ov.onclick=()=>ov.remove();body.appendChild(ov);}
  body.querySelector('input[type=file]').onchange=e=>{
    [...e.target.files].forEach(f=>{
      if(!f.type.startsWith('image/'))return;
      const r=new FileReader();r.onload=ev=>{photoSession.push(ev.target.result);render();};r.readAsDataURL(f);
    });
  };
  render();
}