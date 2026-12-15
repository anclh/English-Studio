(() => {
  const intervals = [1,3,7,14,30,60];
  const cards = lessons.flatMap(l => l.items.map((item,i) => ({
    id:l.n+'-'+i, lesson:l.n, item
  })));
  const storageKey = 'studio-review-v1';
  const warn = () => $('#save-warning').textContent='未能存取溫習紀錄，請保持此頁開啟。';
  let records = {};
  try {
    const data = JSON.parse(localStorage.getItem(storageKey)||'{}');
    for (const {id} of cards) {
      const r = data[id];
      if (Number.isFinite(r?.due) && Number.isInteger(r.step) && r.step>=0 && r.step<=intervals.length) records[id]=r;
    }
  } catch { warn(); }
  let queue=[], total=0, missed=0;
  const panel = $('#session');
  const button = (action,label) => '<button type="button" data-rate="'+action+'">'+label+'</button>';
  function plan(now) {
    const due = cards.filter(c=>records[c.id]?.due<=now)
      .sort((a,b)=>records[a.id].step-records[b.id].step || records[a.id].due-records[b.id].due);
    const fresh = cards.filter(c=>!records[c.id])
      .sort((a,b)=>Number(state.known.has(a.id))-Number(state.known.has(b.id)));
    return {due,fresh};
  }
  function home(message='') {
    const {due,fresh}=plan(Date.now());
    $('#summary').textContent='到期 '+due.length+' 張 · 未排期 '+fresh.length+' 張';
    const next=Math.min(...Object.values(records).map(r=>r.due));
    const when=!due.length && Number.isFinite(next)?'<p>下次到期 '+new Date(next).toLocaleString('zh-HK')+'</p>':'';
    const size=Math.min(10,due.length+fresh.length);
    panel.innerHTML=message+when+(size?button('start','開始溫習 · '+size+' 張'):'今輪已完成');
  }
  function show(open=false) {
    const {lesson,item}=queue[0];
    $('#summary').textContent='Lesson '+lesson+' · '+(total-queue.length+1)+' / '+total;
    panel.innerHTML='<h3 lang="en">'+safe(item.p)+'</h3>'+(open?
      '<p>'+safe(item.m)+'</p><p lang="en">'+markup(item.s)+'</p>'+button('again','未記熟 · 10 分鐘')+
      button('good','記得 · '+intervals[Math.min(records[queue[0].id]?.step||0,intervals.length-1)]+' 日'):
      '<p>試吓講出意思，再用呢個搭配造句。</p>'+button('show','睇答案'))+button('stop','結束');
  }
  panel.addEventListener('click',event=>{
    const action=event.target.dataset.rate;
    if(!action)return;
    if(action==='start'){
      const {due,fresh}=plan(Date.now());
      queue=due.concat(fresh).slice(0,10);
      total=queue.length;
      missed=0;
      if(total)show(); else home();
    } else if(action==='stop'){
      queue=[]; home();
    } else if(action==='show')show(true);
    else {
      const {id}=queue.shift();
      const good=action==='good';
      const step=good?Math.min((records[id]?.step||0)+1,intervals.length):0;
      if(!good)missed++;
      records[id]={step,due:Date.now()+(good?intervals[step-1]*86400000:600000)};
      try {localStorage.setItem(storageKey,JSON.stringify(records));} catch {warn();}
      if(queue.length)show();
      else home('<p>完成 '+total+' 張 · 記得 '+(total-missed)+' 張 · 再試 '+missed+' 張</p>');
    }
    panel.querySelector('button')?.focus({preventScroll:true});
  });
  const refresh=()=>{if(!queue.length)home();};
  window.addEventListener('focus',refresh);
  setInterval(()=>{if(!queue.length && Object.values(records).some(r=>r.due<=Date.now() && r.due>Date.now()-61000))home();},60000);
  home();
})();