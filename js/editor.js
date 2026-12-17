function initEditor(body){
  body.innerHTML='<textarea class="editor-area" spellcheck="false" placeholder="Начните печатать…"></textarea>';
  body.querySelector('textarea').focus();
}