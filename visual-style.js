(()=>{
  const key='dans-arcade:visual-style', fallback='standard', root=document.documentElement;
  let mode=fallback;
  try { const saved=localStorage.getItem(key); if(saved==='glass'||saved==='standard') mode=saved; } catch {}
  const render=()=>{
    root.dataset.visualStyle=mode;
    document.querySelectorAll('[data-glass-toggle]').forEach(button=>{
      button.setAttribute('aria-pressed',String(mode==='glass'));
      button.querySelector('[data-glass-status]').textContent=mode==='glass'?'Aktif':'Nonaktif';
    });
  };
  render();
  const init=()=>{render();document.querySelectorAll('[data-glass-toggle]').forEach(button=>button.addEventListener('click',()=>{mode=mode==='glass'?'standard':'glass';try{localStorage.setItem(key,mode)}catch{}render()}));};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
