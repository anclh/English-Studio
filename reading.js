const themeButton=document.querySelector('#theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'淺色模式':'深色模式';themeButton.setAttribute('aria-label',`切換${theme==='dark'?'淺色':'深色'}模式`);try{localStorage.setItem('collocation-theme',theme)}catch{}}
try{setTheme(localStorage.getItem('collocation-theme')==='dark'?'dark':'light')}catch{setTheme('light')}
themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const status=document.querySelector('#save-status');
document.querySelectorAll('[data-answer]').forEach(field=>{
  const key=`collocation-reading-ai-inequality-${field.dataset.answer}`;
  try{field.value=localStorage.getItem(key)||''}catch{}
  field.addEventListener('input',()=>{try{localStorage.setItem(key,field.value);status.textContent='答案已儲存喺呢個瀏覽器。'}catch{status.textContent='未能儲存答案；請複製文字備份。'}});
});
