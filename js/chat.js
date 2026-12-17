function initChat(body){
  body.innerHTML='<div class="chat-app"><div class="chat-msgs"></div><div class="chat-input-row"><input class="chat-input" placeholder="Напишите сообщение…"><button class="chat-send">➤</button></div></div>';
  const msgs=body.querySelector('.chat-msgs'),input=body.querySelector('.chat-input');
  function add(text,who){const m=document.createElement('div');m.className='chat-msg '+who;m.textContent=text;msgs.appendChild(m);msgs.scrollTop=msgs.scrollHeight;}
  const replies=[
    [/привет|здравствуй|hi|hello/i,'Привет! Как дела?'],
    [/как дела|how are you/i,'Отлично! У меня всё работает стабильно 😊'],
    [/имя|name/i,'Меня зовут GNOME-бот.'],
    [/время|time/i,()=>'Сейчас '+new Date().toLocaleTimeString('ru-RU')],
    [/дата|date/i,()=>'Сегодня '+new Date().toLocaleDateString('ru-RU')],
    [/спасибо|thanks/i,'Пожалуйста!'],
    [/пока|bye/i,'До встречи!'],
    [/помощь|help|\?/i,'Спроси про привет, время, дату или имя.']
  ];
  function bot(text){for(const [re,r] of replies)if(re.test(text))return typeof r==='function'?r():r;return 'Интересно! Расскажи подробнее.';}
  function send(){const v=input.value.trim();if(!v)return;add(v,'user');input.value='';setTimeout(()=>add(bot(v),'bot'),350);}
  body.querySelector('.chat-send').onclick=send;input.addEventListener('keydown',e=>{if(e.key==='Enter')send();});
  add('Привет! Я GNOME-бот. Спроси что-нибудь 👋','bot');input.focus();
}