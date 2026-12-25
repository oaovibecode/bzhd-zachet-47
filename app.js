const $=s=>document.querySelector(s),id=n=>document.getElementById(n),pad=n=>String(n).padStart(2,'0')
const icons={
 cards:'M6 6h12a2 2 0 0 1 2 2v12H4V8a2 2 0 0 1 2-2ZM7 3h10M8 11h8m-8 4h5',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1m-1 7h1',
 save:'M6 3H18Q19 3 19 5V21L12 16L5 21V5Q5 3 6 3Z',
 moon:'M20.5 14A9 9 0 0 1 10 3.5a9 9 0 1 0 10.5 10.5Z',
 sun:'M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 help:'M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3m0 3v.1',
 shuffle:'M3 6h2q3 0 7 6t7 6h2m-4-4 4 4-4 4M3 18h2q2 0 4-3m6-6q2-3 4-3h2m-4 4 4-4-4-4',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0a2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
 down:'M6 9l6 6 6-6',reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',
 hint:'M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4',
 next:'M5 5v14l11-7zM19 5v14',
 show:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0',
 check:'M4 12l5 5L20 6',clock:'M21 13a9 9 0 1 1-18 0a9 9 0 0 1 18 0M10 1h4m6 4-1 1M12 8v5l3 2',
 play:'M6 4v16l13-8Z',pause:'M8 5v14M16 5v14'
}
function ico(key,size=20,fill=false){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[key]+'"/></svg>'}
const get=n=>tickets[n-1], all=tickets.map(t=>t.id),mixed=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const initial=()=>({order:[11,...mixed(all.filter(n=>n!==11))],marks:{},saved:[],group:-1,night:false,timer:false})
let st=initial()
try{let stored=JSON.parse(localStorage.getItem('bzhd-v1'));if(stored?.order?.length===47&&new Set(stored.order).size===47&&stored.order.every(get))st=stored}catch{}
let mode='train',search='',listFilter=-1,session=null,shown=false,hint=false,start=0,elapsed=0,paused=false,hideToast,saveFailed=false
const current=()=>session?session[0]:st.order.find(n=>st.group<0||get(n).g===st.group)
const matches=(g)=>tickets.filter(t=>g<0||t.g===g)
const notify=msg=>{id('toast').textContent=msg;id('toast').style.display='block';clearTimeout(hideToast);hideToast=setTimeout(()=>id('toast').style.display='none',2300)}
function save(){try{localStorage.setItem('bzhd-v1',JSON.stringify(st))}catch{if(!saveFailed){notify('Память браузера недоступна. Прогресс сохранится только до перезагрузки.');saveFailed=true}}}
function skin(){document.documentElement.classList.toggle('night',st.night);id('theme').innerHTML=ico(st.night?'sun':'moon',21)}
skin()
for(const [n,k] of [['train','cards'],['all','list'],['review','save']])id(n).insertAdjacentHTML('afterbegin',ico(k,18))
id('theme').onclick=()=>{st.night=!st.night;skin();save()}
id('help').innerHTML=ico('help',21)
const modal=id('modal')
function popup(reset){
 id('message').innerHTML=reset?'<h2>Начать заново?</h2><p>Все оценки будут удалены. Закладки на повтор останутся.</p>':'<h2>Как тренироваться</h2><p>Прочитай билет и сразу отвечай вслух. Попробуй уложиться в минуту. Часы под билетом включают секундомер.</p><p>Открой ответ, сравни со своим и проверь себя на дополнительном вопросе. Закладка сохраняет билет на повтор без оценки.</p><p>Пробел открывает ответ. N пропускает билет. После ответа нажми 1, если знаешь, или 2 для повтора.</p><p>47 вопросов по БЖД. Формулировки сокращены для устной практики. Оценки и закладки хранятся в этом браузере. В круге каждый билет встречается один раз, пропущенные возвращаются в конце.</p>'
 id('sure').hidden=!reset;modal.returnValue='';modal.showModal()
}
modal.onclose=()=>{if(modal.returnValue==='yes'){st.marks={};round=null;st.order=mixed(all);session=null;nextView()}}
id('help').onclick=()=>popup(false)
function filter(g){return '<label class="filter">'+ico('filter',18)+'<select id="group" aria-label="Выбрать тему"><option value="-1">Все темы</option>'+sections.map((s,i)=>'<option value="'+i+'" '+(i===g?'selected':'')+'>'+s+'</option>').join('')+'</select>'+ico('down',16)+'</label>'}
function button(cmd,html,cl='',label='',attrs=''){return '<button data-do="'+cmd+'" class="'+cl+'" '+(label?'aria-label="'+label+'" title="'+label+'"':'')+' '+attrs+'>'+html+'</button>'}
function bookmark(n){let on=st.saved.includes(n);return button('mark',ico('save',23,on),'plain '+(on?'saved':''),on?'Убрать из повтора':'На повтор','data-id="'+n+'" aria-pressed="'+on+'"')}
function header(){
 id('badge').textContent=st.saved.length
 for(let a of document.querySelectorAll('nav a')){a.classList.toggle('active',a.id===mode);if(a.id===mode)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 $('h1').textContent=session?'Повторение':({train:'Тренировка',all:'Все билеты',review:'На повтор'})[mode]
 id('content').className=mode==='train'?'practice':''
 $('.toolbar').classList.toggle('listing',mode==='all')
 id('options').innerHTML=session?button('exit','К списку'):mode==='train'?filter(st.group)+button('shuffle',ico('shuffle',19)+'<span>Перемешать</span>','','Перемешать билеты'):mode==='all'?'<input id="find" type="search" placeholder="Тема или №" aria-label="Поиск по теме или номеру">'+filter(listFilter):st.saved.length?button('repeat',ico('play',17)+'Повторить все','primary'):''
 if(id('find')){id('find').value=search;id('find').oninput=e=>{search=e.target.value;catalog()}}
 if(id('group'))id('group').onchange=e=>{if(mode==='all'){listFilter=+e.target.value;catalog()}else{st.group=+e.target.value;round=null;chooseFirst();nextView()}}
}
function catalog(){
 const norm=x=>x.toLowerCase().replaceAll('ё','е')
 const val=norm(search.trim().replace(/^№\s*/,'')),items=mode==='review'?st.saved.map(get):matches(listFilter).filter(t=>/^\d+$/.test(val)?t.id===+val:norm([t.title,t.q,t.a,t.b,sections[t.g]].join(' ')).includes(val))
 id('content').innerHTML=items.length?'<div class="panel" id="catalog">'+items.map(t=>'<div class="row entry">'+button('jump','<span class="tile '+(st.marks[t.id]||'')+'">'+pad(t.id)+'</span><span>'+t.title+'<small>'+sections[t.g]+'</small></span>','','','data-id="'+t.id+'"')+bookmark(t.id)+'</div>').join('')+'</div>':'<div class="panel empty">'+(mode==='review'?'<h2>Пока нет закладок</h2><p>Нажми на закладку в углу билета или выбери «На повтор» после ответа.</p><a href="#train">К тренировке</a>':'<h2>Нет совпадений</h2><p>Попробуй другой запрос или выбери все темы.</p>'+button('clear','Очистить фильтры'))+'</div>'
}
function progress(){
 const ids=session?reviewIds:matches(st.group).map(t=>t.id),m=st.marks
 const good=ids.filter(n=>m[n]==='good').length,again=ids.filter(n=>m[n]==='again').length,total=ids.length,done=good+again
 const cells=ids.map(n=>button('jump',pad(n),'tile '+(n===current()?'now':(m[n]||'')),n+'. '+get(n).title+(m[n]==='good'?' — знаю':m[n]?' — на повтор':''),'data-id="'+n+'" '+(n===current()?'aria-current="true"':''))).join('')
 return '<aside class="panel"><div class="row"><h2>'+(session?'Повторение':st.group<0?'Мой прогресс':'Прогресс по теме')+'</h2>'+(session?'':button('reset',ico('reset',19),'plain','Сбросить оценки'))+'</div><div class="status"><span>Пройдено <b>'+done+'</b> из '+total+'</span><b>'+Math.round(done*100/total)+'%</b></div><div class="track"><span style="width:'+good*100/total+'%"></span><span style="width:'+again*100/total+'%"></span></div><div class="grid">'+cells+'</div><div class="legend">'+[['ok','Знаю',good],['wait','На повтор',again],['','Без оценки',total-done]].map(([c,label,count])=>'<div><i class="'+c+'"></i>'+label+'<b>'+count+'</b></div>').join('')+'</div></aside>'
}
function solution(t){return '<div class="solution"><h2 class="question">'+t.q+'</h2><p class="lead">'+t.a+'</p><p>'+t.b+'</p><details><summary>'+t.extra+'</summary><p>'+t.key+'</p></details>'+(sources[t.id]?'<a class="source" href="'+sources[t.id]+'" target="_blank" rel="noopener noreferrer">Источник · '+new URL(sources[t.id]).hostname.replace('www.','')+'</a>':'')+'</div>'}
function card(){
 let n=current(),t=get(n)
 let content=shown?solution(t):'<div class="face">'+drawing(n)+'<h2 class="question">'+t.q+'</h2>'+button('hint',ico('hint',18)+(hint?'Скрыть подсказку':'Подсказка'),'link')+(hint?'<p class="hint">'+t.h+'</p>':'')+'</div>'
 let action=shown?button('good',ico('check')+'Знаю','primary')+button('again',ico('save',18)+'На повтор'):button('answer',ico('show')+'Показать ответ','primary')+button('skip','Пропустить'+ico('next',17))
 return '<div><div class="stack"><article class="panel sheet"><div class="meta"><div class="label"><strong class="num">БИЛЕТ № '+pad(n)+'</strong><span class="category">'+sections[t.g]+'</span></div>'+bookmark(n)+'</div>'+content+'<div class="actions">'+action+'</div></article></div><div class="foot"><div class="time">'+button('time',ico(start?'pause':st.timer?'play':'clock',18)+'<output id="watch">00:00</output>','plain',start?'Пауза':'Включить секундомер')+(st.timer?button('stop',ico('reset',15),'plain','Выключить секундомер'):'')+'</div><span>'+(shown?'<kbd>1</kbd> Знаю　 <kbd>2</kbd> На повтор':'<kbd>Пробел</kbd> Ответ　 <kbd>N</kbd> Пропустить')+'</span></div></div>'
}
function paint(){
 header()
 if(mode!=='train')return catalog()
 id('content').innerHTML=(finished?'<div class="panel empty"><h2>Круг завершён</h2><p>'+(st.saved.length?'На повтор отложено билетов — '+st.saved.length+'.':'Все билеты этого круга разобраны.')+'</p>'+(st.saved.length?button('repeat','Повторить сложные','primary'):'')+button('more','Ещё один круг')+'</div>':card())+progress()
 tick()
}
let reviewIds=[],finished=false,round=null
function tick(){if(!id('watch'))return;let secs=Math.floor((elapsed+(start?Date.now()-start:0))/1000);id('watch').textContent=pad(Math.floor(secs/60))+':'+pad(secs%60)}
setInterval(tick,500)
function pause(){if(start)elapsed+=Date.now()-start;start=0}
function nextView(complete=false){finished=complete;hint=shown=false;elapsed=0;start=st.timer&&!complete&&mode==='train'?Date.now():0;save();paint();window.scrollTo(0,0)}
function front(n){st.order=[n,...st.order.filter(i=>i!==n)]}
function chooseFirst(){let f=st.order.find(n=>(st.group<0||get(n).g===st.group)&&!st.marks[n]);if(f)front(f)}
function go(to){if(location.hash!=='#'+to)history.pushState(null,'','#'+to);mode=to;session=round=null;nextView()}
function route(){go(['all','review'].includes(location.hash.slice(1))?location.hash.slice(1):'train')}
window.onpopstate=route
document.querySelectorAll('header a').forEach(el=>el.onclick=e=>{e.preventDefault();go(el.hash.slice(1))})
function mark(n,on){st.saved=st.saved.filter(x=>x!==n);if(on)st.saved.push(n)}
function execute(cmd,n){
 if(cmd==='reset')return popup(true)
 if(cmd==='clear'){listFilter=-1;search='';return paint()}
 if(cmd==='exit')return go('review')
 if(cmd==='jump'){
  if(session){session=[n,...session.filter(x=>x!==n)];return nextView()}
  if(mode!=='train'){st.group=mode==='all'?listFilter:-1;front(n);return go('train')}
  front(n);return nextView()
 }
 if(cmd==='repeat'){if(!st.saved.length)return go('review');mode='train';history.replaceState(null,'','#train');reviewIds=[...st.saved].sort((a,b)=>a-b);session=mixed(reviewIds);return nextView()}
 if(cmd==='more'){if(session){session=mixed(reviewIds);return nextView()}round=matches(st.group).map(t=>t.id);st.order=mixed(all);return nextView()}
 if(cmd==='mark'){
  let on=!st.saved.includes(n);mark(n,on);if(!on&&st.marks[n]==='again')delete st.marks[n]
  save();
  if(mode==='train'){id('badge').textContent=st.saved.length;$('.meta button').outerHTML=bookmark(n);$('aside').outerHTML=progress()}
  else paint()
  return notify(on?'Билет № '+n+' добавлен на повтор':'Билет № '+n+' убран из повтора')
 }
 if(cmd==='shuffle'){if(finished)round=matches(st.group).map(t=>t.id);const old=current();st.order=mixed(all);chooseFirst();let pool=st.order.filter(i=>(st.group<0||get(i).g===st.group)&&!st.marks[i]);if(pool.length<2)pool=st.order.filter(i=>st.group<0||get(i).g===st.group);if(current()===old&&pool.length>1)front(pool.find(i=>i!==old));nextView();return notify('Билеты перемешаны')}
 if(cmd==='hint'){hint=!hint;return paint()}
 if(cmd==='answer'){shown=true;pause();paint();if(innerWidth<801)$('.sheet').scrollIntoView({block:'start'});return}
 if(cmd==='time'){st.timer=true;if(start)pause();else start=Date.now();save();return paint()}
 if(cmd==='stop'){st.timer=false;pause();elapsed=0;save();return paint()}
 if(!['good','again','skip'].includes(cmd))return
 n=current()
 if(cmd!=='skip'){st.marks[n]=cmd;mark(n,cmd==='again');if(round)round=round.filter(i=>i!==n)}
 if(session){session.shift();if(cmd==='skip')session.push(n);return nextView(!session.length)}
 st.order=st.order.filter(i=>i!==n).concat(n)
 const pool=st.order.filter(i=>st.group<0||get(i).g===st.group)
 const pending=pool.filter(i=>round?round.includes(i):!st.marks[i])
 if(!pending.length&&cmd!=='skip'){round=null;return nextView(true)}
 if(pending.length&&pending[0]!==n)front(pending[0])
 nextView()
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(b)execute(b.dataset.do,+b.dataset.id)})
document.addEventListener('keydown',e=>{if(modal.open||mode!=='train'||finished||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.closest('select,summary,input,button,a'))return
 let cmd=({'Space':shown?'':'answer',KeyN:'skip',Digit1:shown?'good':'',Digit2:shown?'again':''})[e.code]
 if(cmd){e.preventDefault();execute(cmd)}
})
mode=['all','review'].includes(location.hash.slice(1))?location.hash.slice(1):'train';nextView()
