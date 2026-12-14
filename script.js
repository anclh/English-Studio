const lessons = [
  {n:28,date:'2026-12-14',title:'Solutions and Measures',full:true,items:[
    {p:'impose stricter regulations on',m:'對……實施更嚴格嘅規管',f:'impose stricter regulations on + industry / activity / platform',s:'Authorities may need to impose stricter regulations on online payment platforms to curb digital fraud.',e:'impose stricter regulations to（規管對象前面用介詞 on，唔係 to）'},
    {p:'step up efforts to',m:'加強力度去……；加緊推行……',f:'step up efforts to + verb',s:'Police and banks have stepped up efforts to intercept suspicious transfers before funds leave the city.',e:'step up efforts for doing（固定搭配係 step up efforts to + 原形動詞）'},
    {p:'strike a balance between',m:'喺……之間取得平衡',f:'strike a balance between + A + and + B',s:'Policymakers must strike a balance between convenience for users and tight security checks.',e:'strike a balance among A and B（兩者之間用 between A and B）'},
    {p:'launch a targeted campaign',m:'展開有針對性嘅宣傳／行動（針對特定群組或問題）',f:'launch a targeted campaign (to + verb / against + noun)',s:'The consumer council launched a targeted campaign to warn elderly residents about phishing SMS links.',e:'launch a targeting campaign（形容詞用過去分詞 targeted，唔係 targeting）'},
    {p:'ensure strict compliance with',m:'確保嚴格遵守……（法例、指引或標準）',f:'ensure strict compliance with + rules / standards / guidelines',s:'Regular audits help ensure strict compliance with data-protection guidelines across all departments.',e:'ensure strict compliance to（compliance 後面固定用 with，唔係 to）'}
  ]},
  {n:27,date:'2026-11-10',title:'Problems and Threats',items:['be fraught with danger','expose someone to the risk of','fall victim to','compound the problem','undermine public trust in'].map(p=>({p}))},
  {n:26,date:'2026-11-08',title:'Cause and Result',items:['stem from','contribute to','set off a chain reaction','pave the way for','culminate in'].map(p=>({p}))},
  {n:25,date:'2026-11-05',title:'Impact & Effect',items:['have far-reaching consequences for','have a knock-on effect on','make a significant difference to','exert a positive influence on','take a toll on'].map(p=>({p}))}
];
const $=s=>document.querySelector(s);
const safe=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state={lesson:28,index:0,flipped:false,tab:'cards',known:new Set(),search:''};
try { state.known=new Set(JSON.parse(localStorage.getItem('collocation-known')||'[]')); } catch {}
const lesson=()=>lessons.find(x=>x.n===state.lesson);
const key=()=>`${state.lesson}-${state.index}`;
function setHash(){ try { history.replaceState(null,'',`#lesson-${state.lesson}/${state.tab}`); } catch {} }
function renderNav(){
  const q=state.search.trim().toLowerCase();
  const shown=lessons.filter(x=>!q||x.title.toLowerCase().includes(q)||String(x.n).includes(q)||x.items.some(y=>y.p.toLowerCase().includes(q)));
  $('#lesson-nav').innerHTML=shown.map(x=>`<button type="button" class="lesson-option lesson-${x.n} ${x.n===state.lesson?'active':''}" data-lesson="${x.n}" ${x.n===state.lesson?'aria-current="page"':''}><span>Lesson ${x.n}</span><strong>${safe(x.title)}</strong><small>${x.full?'有例句與練習':'搭配清單'}</small><span class="lesson-arrow" aria-hidden="true">↗</span></button>`).join('');
  $('#search-status').textContent=q?shown.length?`搵到 ${shown.length} 課`:'搵唔到相符課堂或搭配。試其他字詞。':'';
}
function renderProgress(){
  const keys=lessons.flatMap(x=>x.items.map((_,i)=>`${x.n}-${i}`));
  const count=keys.filter(k=>state.known.has(k)).length;
  $('#known-count').textContent=count;
  $('#progress-track').innerHTML=keys.map(k=>`<span class="progress-dot ${state.known.has(k)?'is-known':''}"></span>`).join('');
  $('#progress-track').setAttribute('aria-label',`20 個搭配之中，已識 ${count} 個`);
}
function renderCard(){
  const item=lesson().items[state.index];
  $('#card-count').textContent=`${state.index+1} / ${lesson().items.length}`;
  $('#card-status').textContent=state.known.has(key())?'已識':'未標記';
  $('#card-front').innerHTML=state.flipped&&item.m?`<span class="meaning">${safe(item.m)}</span><span class="phrase-small">${safe(item.p)}</span><span class="frame">${safe(item.f)}</span><span class="example">${safe(item.s)}</span>`:`<span class="phrase-large">${safe(item.p)}</span>`;
  $('#card-hint').textContent=state.flipped?(item.m?'按一下返回搭配':'呢課未有解釋'):item.m?'按一下睇解釋':'呢課暫時只有搭配清單';
  $('#flashcard').setAttribute('aria-label',state.flipped?'返回搭配':'翻開卡片');
  $('#mark-card').textContent=state.known.has(key())?'取消已識':'標記已識';
}
function renderList(){ $('#phrase-list').innerHTML=lesson().items.map((x,i)=>`<li><span class="list-index">${i+1}</span><div><strong>${safe(x.p)}</strong>${x.m?`<p>${safe(x.m)}</p><details><summary>例句與用法</summary><div class="details-body"><p>${safe(x.f)}</p><blockquote>${safe(x.s)}</blockquote><p>常見錯誤：${safe(x.e)}</p></div></details>`:''}</div></li>`).join(''); }
function renderQuiz(){
  const el=$('#quiz-content');
  if(!lesson().full){ el.innerHTML='<div class="empty-state"><h3>呢課未有練習題</h3><p>目前只有原有搭配清單。可以先用翻卡溫習。</p><button type="button" id="back-to-cards" class="primary">返回翻卡</button></div>'; return; }
  el.innerHTML=`<p class="quiz-lead">第 28 課原有 Mini Drill：填答案，再逐題核對。</p><form id="quiz-form" novalidate>
  <div class="question"><label for="answer-a"><b>A</b> The government should ________ ________ ________ ________ online lending platforms to protect borrowers.</label><input id="answer-a" name="a" autocomplete="off" placeholder="填入搭配"><p class="feedback" id="feedback-a" aria-live="polite"></p></div>
  <div class="question"><label for="answer-b"><b>B</b> Regular inspections help ensure strict compliance (with / to) food-safety standards.</label><select id="answer-b" name="b"><option value="">揀介詞</option><option value="with">with</option><option value="to">to</option></select><p class="feedback" id="feedback-b" aria-live="polite"></p></div>
  <div class="question"><label for="answer-c"><b>C</b> 改錯：Banks must strike a balance among fast transactions and customer protection.</label><input id="answer-c" name="c" autocomplete="off" placeholder="輸入修正後句子"><p class="feedback" id="feedback-c" aria-live="polite"></p></div>
  <button type="submit" class="primary">核對答案</button> <button type="reset" class="secondary">重新作答</button><p class="quiz-result" id="quiz-result" aria-live="polite"></p></form>`;
}
function render(){
  renderNav(); renderProgress(); const x=lesson();
  $('#lesson-meta').textContent=`Lesson ${x.n} / ${x.date}`;
  $('#lesson-title').textContent=x.title;
  $('#data-note').textContent=x.full?'完整課堂':'只有搭配清單';
  ['cards','list','quiz'].forEach(t=>{$(`#panel-${t}`).hidden=t!==state.tab; $(`#tab-${t}`).setAttribute('aria-selected',t===state.tab?'true':'false');});
  renderCard(); renderList(); renderQuiz(); setHash();
}
function goCard(delta){state.index=(state.index+delta+lesson().items.length)%lesson().items.length;state.flipped=false;renderCard();}
$('#lesson-nav').addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(!b)return;state.lesson=Number(b.dataset.lesson);state.index=0;state.flipped=false;render();});
document.querySelectorAll('[role=tab]').forEach(b=>b.addEventListener('click',()=>{state.tab=b.id.slice(4);render();}));
$('#flashcard').addEventListener('click',()=>{if(!lesson().items[state.index].m)return;state.flipped=!state.flipped;renderCard();});
$('#prev-card').addEventListener('click',()=>goCard(-1));
$('#next-card').addEventListener('click',()=>goCard(1));
$('#mark-card').addEventListener('click',()=>{state.known.has(key())?state.known.delete(key()):state.known.add(key());try{localStorage.setItem('collocation-known',JSON.stringify([...state.known]));}catch{}globalThis.mausbot?.state?.set('collocation-known',[...state.known]).catch(()=>{});renderCard();renderProgress();});
$('#lesson-search').addEventListener('input',e=>{state.search=e.target.value;renderNav();});
$('#start-review').addEventListener('click',()=>$('#lessons').scrollIntoView({behavior:'smooth'}));
$('.mobile-dock').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const go=b.dataset.go;if(go==='quiz'){state.tab='quiz';render();$('#review').scrollIntoView({behavior:'smooth'});}else if(go==='review'){state.tab='cards';render();$('#review').scrollIntoView({behavior:'smooth'});}else $(`#${go}`).scrollIntoView({behavior:'smooth'});});
$('#panel-quiz').addEventListener('click',e=>{if(e.target.id==='back-to-cards'){state.tab='cards';render();}});
$('#panel-quiz').addEventListener('submit',e=>{
  e.preventDefault();const form=e.target;
  const norm=v=>v.trim().toLowerCase().replace(/[.。]+$/,'').replace(/\s+/g,' ');
  const answers={a:'impose stricter regulations on',b:'with',c:'Banks must strike a balance between fast transactions and customer protection.'};
  let score=0;
  for(const id of ['a','b','c']){const right=norm(form.elements[id].value)===norm(answers[id]);score+=Number(right);const f=$(`#feedback-${id}`);f.textContent=right?'答啱咗':`參考答案：${answers[id]}`;f.dataset.ok=String(right);}
  $('#quiz-result').textContent=`答啱 ${score} / 3 題`;
});
$('#panel-quiz').addEventListener('reset',()=>{setTimeout(()=>{for(const id of ['a','b','c'])$(`#feedback-${id}`).textContent='';$('#quiz-result').textContent='';},0);});
$('#theme-toggle').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';$('#theme-toggle').textContent=dark?'淺色模式':'深色模式';$('#theme-toggle').setAttribute('aria-label',`切換${dark?'淺色':'深色'}模式`);try{localStorage.setItem('collocation-theme',dark?'dark':'light');}catch{}globalThis.mausbot?.state?.set('collocation-theme',dark?'dark':'light').catch(()=>{});});
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)||state.tab!=='cards')return;if(e.key==='ArrowLeft'){goCard(-1);}if(e.key==='ArrowRight'){goCard(1);}if(e.code==='Space'&&document.activeElement===document.body){e.preventDefault();$('#flashcard').click();}});
try{if(localStorage.getItem('collocation-theme')==='dark'){$('#theme-toggle').click();}}catch{}
const match=location.hash.match(/^#lesson-(\d+)\/(cards|list|quiz)$/);if(match&&lessons.some(x=>x.n===Number(match[1]))){state.lesson=Number(match[1]);state.tab=match[2];}
render();
if(globalThis.mausbot?.state){
  Promise.all([mausbot.state.get('collocation-known'),mausbot.state.get('collocation-theme')]).then(([known,theme])=>{
    if(Array.isArray(known))state.known=new Set(known);
    if(theme==='dark'&&document.documentElement.dataset.theme!=='dark')$('#theme-toggle').click();
    render();
  }).catch(()=>{});
}
