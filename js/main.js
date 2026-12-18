// Поиск
var searchData=[
  {title:'Маникюр',url:'uslugi.html',text:'маникюр'},
  {title:'Покрытие',url:'uslugi.html#pokrytie',text:'покрытие гель-лак'},
  {title:'Наращивание',url:'uslugi.html#narashivanie',text:'наращивание'},
  {title:'Дизайн',url:'uslugi.html#dizain',text:'дизайн'},
  {title:'Уход',url:'uslugi.html#uhod',text:'уход'},
  {title:'Галерея',url:'galereya.html',text:'фото работы'},
  {title:'Мастера',url:'mastera.html',text:'мастера'},
  {title:'Отзывы',url:'otzyvy.html',text:'отзывы'},
  {title:'Запись',url:'zapis.html',text:'запись'},
  {title:'Контакты',url:'kontakty.html',text:'контакты'}
];
var si=document.getElementById('searchInput'),sr=document.getElementById('searchResults');
if(si){
  si.addEventListener('input',function(){
    var q=si.value.trim().toLowerCase();
    if(!q){sr.classList.remove('show');sr.innerHTML='';return;}
    var f=searchData.filter(function(i){return i.title.toLowerCase().indexOf(q)>-1||i.text.indexOf(q)>-1;});
    sr.innerHTML=f.length?f.map(function(i){return '<a href="'+i.url+'">'+i.title+'</a>';}).join(''):'<div class="empty">Ничего не найдено</div>';
    sr.classList.add('show');
  });
  si.addEventListener('focus',function(){if(si.value.trim())sr.classList.add('show');});
  si.addEventListener('blur',function(){setTimeout(function(){sr.classList.remove('show');},150);});
}

// Формы
document.querySelectorAll('form[data-validate]').forEach(function(form){
  form.querySelectorAll('input,textarea').forEach(function(f){
    f.addEventListener('focus',function(){var w=f.closest('.ff');if(w)w.classList.remove('error');});
    f.addEventListener('blur',function(){if(f.required&&!f.value.trim()){var w=f.closest('.ff');if(w)w.classList.add('error');}});
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var valid=true;
    form.querySelectorAll('[required]').forEach(function(f){
      var w=f.closest('.ff');
      if(!f.value.trim()){if(w)w.classList.add('error');valid=false;}
      else if(w)w.classList.remove('error');
    });
    if(!valid)return;
    var mail=form.dataset.mail;
    if(mail){
      var lines=[];
      form.querySelectorAll('input,textarea').forEach(function(f){if(f.value.trim())lines.push((f.getAttribute('aria-label')||f.placeholder||'Поле')+': '+f.value.trim());});
      window.location.href='mailto:'+mail+'?subject='+encodeURIComponent('Заявка с сайта Пилка')+'&body='+encodeURIComponent(lines.join('\n'));
    }
    var s=form.querySelector('.fsucc');
    if(s)s.classList.add('show');
    form.reset();
    setTimeout(function(){if(s)s.classList.remove('show');},6000);
  });
});

// Отзывы
var RK='pilka_reviews';
var DR=[
  {name:'Екатерина',text:'Очень аккуратно и красиво! Приду ещё.',stars:5},
  {name:'Ирина',text:'Чисто, стерильно, вежливо.',stars:5},
  {name:'Дарья',text:'Лучший мастер в городе.',stars:5},
  {name:'Ольга',text:'Делала наращивание — держится отлично, спасибо!',stars:5},
  {name:'Марина',text:'Уютно, не спешат, всё объяснят. Рекомендую.',stars:5},
  {name:'Светлана',text:'Хожу не первый раз, всегда на уровне.',stars:5}
];
function getReviews(){try{return JSON.parse(localStorage.getItem(RK))||DR;}catch(e){return DR;}}
function saveReviews(r){localStorage.setItem(RK,JSON.stringify(r));}
function renderReviews(){
  var list=document.getElementById('reviewsList');
  if(!list)return;
  list.innerHTML=getReviews().map(function(r){
    return '<div class="rev"><div class="stars">'+'★'.repeat(r.stars||5)+'</div><p class="rt">'+r.text+'</p><div class="ra">'+r.name+'</div></div>';
  }).join('');
}
renderReviews();
var rf=document.getElementById('reviewForm');
if(rf){
  rf.addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('reviewName'),t=document.getElementById('reviewText');
    var valid=true;
    [n,t].forEach(function(f){var w=f.closest('.ff');if(!f.value.trim()){if(w)w.classList.add('error');valid=false;}else if(w)w.classList.remove('error');});
    if(!valid)return;
    var rv=getReviews();rv.unshift({name:n.value.trim(),text:t.value.trim(),stars:5});saveReviews(rv);renderReviews();
    rf.reset();var s=rf.querySelector('.fsucc');if(s)s.classList.add('show');
    setTimeout(function(){if(s)s.classList.remove('show');},4000);
  });
}

// Drag'n'Drop
var dz=document.getElementById('dropZone'),sl=document.querySelector('.dl');
if(dz&&sl){
  var drag=null;
  var te=document.getElementById('dndTotal');
  var ut=function(){var sum=0;dz.querySelectorAll('.di').forEach(function(i){sum+=parseInt(i.dataset.cost||0);});if(te)te.textContent=sum+' ₽';};
  var md=function(item){
    item.draggable=true;
    item.addEventListener('dragstart',function(){drag=item;item.classList.add('dragging');});
    item.addEventListener('dragend',function(){item.classList.remove('dragging');});
  };
  sl.querySelectorAll('.di').forEach(md);
  dz.addEventListener('dragover',function(e){e.preventDefault();dz.classList.add('over');});
  dz.addEventListener('dragleave',function(){dz.classList.remove('over');});
  dz.addEventListener('drop',function(e){
    e.preventDefault();dz.classList.remove('over');
    if(!drag)return;
    var h=dz.querySelector('.eh');if(h)h.remove();
    drag.classList.remove('dragging');dz.appendChild(drag);drag=null;ut();
  });
  dz.addEventListener('click',function(e){
    var item=e.target.closest('.di');
    if(!item)return;
    sl.appendChild(item);md(item);
    if(!dz.querySelector('.di'))dz.innerHTML='<li class="eh">Перетащите услуги сюда</li>';
    ut();
  });
}

// FAQ
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click',function(){q.closest('.faq-item').classList.toggle('open');});
});