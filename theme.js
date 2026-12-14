const themeButton=document.querySelector('#theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'淺色模式':'深色模式';themeButton.setAttribute('aria-label',`切換${theme==='dark'?'淺色':'深色'}模式`);try{localStorage.setItem('collocation-theme',theme)}catch{}}
try{setTheme(localStorage.getItem('collocation-theme')==='dark'?'dark':'light')}catch{setTheme('light')}
themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));

if(globalThis.mausbot?.state){
  mausbot.state.get('collocation-theme').then(theme=>{if(theme==='dark'||theme==='light')setTheme(theme)}).catch(()=>{});
  themeButton.addEventListener('click',()=>mausbot.state.set('collocation-theme',document.documentElement.dataset.theme).catch(()=>{}));
}
