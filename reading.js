const status=document.querySelector('#save-status');
const readingId=document.body.dataset.readingId||'ai-inequality';
document.querySelectorAll('[data-answer]').forEach(field=>{
  const key=`collocation-reading-${readingId}-${field.dataset.answer}`;
  try{field.value=localStorage.getItem(key)||''}catch{}
  field.addEventListener('input',()=>{try{localStorage.setItem(key,field.value);if(status)status.textContent='答案已儲存喺呢個瀏覽器。'}catch{if(status)status.textContent='未能儲存答案；請複製文字備份。'}});
});
