const pages = {
  "Map": "Map.html",
  "Bar Chart": "Bar_chart.html",
  "Line Graph": "Line_Graph.html",
  "Table": "Table.html",
  "Pie Chart": "Pie_chart.html",
  "Process Diagram": "Process_Diagram.html",
  "Compare Graph": "Compare.html",
  "Graph Exam": "Graph-Exam.html",
  "Task-2": "Task-2.html",
  "Task-2 (New)": "Task-2-New.html"
};

const studio = document.getElementById('studio');
const essays = ["Task-2.html", "Task-2-Discussion.html", "Task-2-Advantages.html", "Task-2-Problem.html", "Compare-Essays.html"];
const files = [...Object.values(pages),...essays.slice(1),'Master-Compare.html','Master-Learn.html','Master-Exam.html'];
if (studio) {
  function syncScreen() {
    studio.contentWindow.postMessage({fullscreen: !!document.fullscreenElement}, '*');
  }
  studio.onload = syncScreen;
  document.addEventListener('fullscreenchange', syncScreen);
  window.addEventListener('message', async event => {
    if (event.source !== studio.contentWindow) return;
    if (files.includes(event.data) || (typeof event.data==='string' && /^Graph-Exam\.html#[0-5]-\d+$/.test(event.data))) studio.src = event.data;
    if (event.data === 'toggle-screen') {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        alert('Your browser does not support full screen here. On desktop, try F11.');
      }
    }
  });
  const start = location.hash.slice(1);
  studio.src = files.includes(start) ? start : files[0];
} else if (window === parent) {
  location.replace('index.html#' + location.pathname.split('/').pop());
} else {
  if (location.hash === '#compare-data' && document.querySelector('#pick')) {
    const lines=document.body.innerText.split('\n').filter(t=>t.includes('['));
    const selector=document.querySelector('#pick');
    const examples=Array.from(selector.options,(op,i)=>{
      selector.selectedIndex=i;
      selector.dispatchEvent(new Event('change'));
      const result=[op.text,...Array.from(document.querySelectorAll('#final p'),p=>p.innerHTML).slice(0,2)];
      const body=document.querySelectorAll(document.querySelector('#fullbody')?'#fullbody p':'#final p:nth-of-type(n+3)');
      if(body.length===2)result.push(...Array.from(body,p=>p.innerHTML));
      return result;
    });
    const fallback={"Bar Chart": ["The bar chart compares [group] in terms of [what] in [place] in [time].", "Overall, it is clear that [A] recorded the highest figure, while [B] had the lowest. Another noticeable feature is that [C] was considerably higher than [D]. Additionally, [E] experienced an upward trend, whereas [F] showed an opposite pattern."], "Table": ["The table compares [group] in terms of [what] [time]. The figures are given in [unit].", "Overall, it is clear that [highest] recorded the highest figures in [all / most categories], while [lowest] had the lowest. Another noticeable feature is that [main pattern], particularly in [group / category]."]};
    const name=Object.keys(pages).find(k=>location.pathname.endsWith('/'+pages[k]));
    parent.postMessage({templates:fallback[name] || (document.querySelector('#compare section:first-child') && location.pathname.endsWith('Process_Diagram.html') ? Array.from(document.querySelectorAll('#compare section:first-child p'),p=>p.textContent) : [lines[0],lines[1]]),examples},'*');
  }
  const style = document.createElement('style');
  style.textContent = `
    @media screen{header{position:sticky;top:0;z-index:1000}}
    header .brand{font-size:clamp(18px,1.55vw,24px)}
    header .switcher{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-right:auto}
    header .switcher button{background:transparent;color:white;border:0;padding:9px clamp(5px,.65vw,12px);font-size:clamp(12px,1.1vw,16px);white-space:nowrap;border-radius:7px}
    header .switcher button:not([aria-current]):hover{background:#ffffff22}
    header .switcher [aria-current]{background:#74e3c3;color:#112e40}

    header>div.row,header .switcher{flex-wrap:nowrap!important;white-space:nowrap}
    header>div.row{gap:clamp(3px,.4vw,8px);padding-block:10px}
    header .switcher{gap:0}
    header .switcher button,header .row>button{font-size:clamp(12px,.86vw,16px);padding:9px clamp(4px,.45vw,9px);flex:none}
    header .brand{font-size:clamp(15px,1.17vw,22px);flex:none}
    #navOpen,#navPanel:not([open]){display:none}
    #navPanel{position:fixed;inset:0 auto 0 0;margin:0;width:min(320px,88vw);max-width:none;height:100dvh;max-height:none;overflow:auto;overscroll-behavior:contain;border:none;border-radius:0;background:#132e45;color:white;padding:14px;box-sizing:border-box;white-space:normal}
    /* Keep the image viewer's sticky white toolbar out of the navigation. */
    #navPanel > div{position:static;background:transparent;padding:0}
    #navPanel{transform:translateX(-100%);transition:transform 190ms ease-in}
    #navPanel::backdrop{background:#07172799;opacity:0;transition:opacity 180ms ease}
    #navPanel.is-open{transform:translateX(0);transition:transform 260ms cubic-bezier(.2,.8,.25,1)}
    #navPanel.is-open::backdrop{opacity:1}
    @media(prefers-reduced-motion:reduce){#navPanel,#navPanel.is-open,#navPanel::backdrop{transition:none}}
    #navPanel[open]{display:flex;flex-wrap:wrap;align-content:flex-start;gap:8px}
    #navPanel .drawerTitle{width:100%;display:flex;justify-content:space-between;align-items:center;font:bold 18px Arial;color:#87ebd5}
    #navPanel .switcher{width:100%;display:grid;grid-template-columns:1fr;gap:2px;border-block:1px solid #ffffff30;padding:10px 0}
    #navPanel button{font:600 15px "Segoe UI",Arial,sans-serif;padding:11px;color:white;background:#ffffff12;border:0;border-radius:8px}
    #navPanel .drawerTitle button{font:26px/1 Arial;width:44px;height:44px;padding:0;background:#ffffff1a}
    #navPanel button:focus-visible{outline:2px solid #ffcf75;outline-offset:-2px}
    #navPanel .switcher button{text-align:left;background:transparent}
    #navPanel .switcher [aria-current]{background:#74e3c3;color:#112e40}
    #navPanel button:hover{background:#ffffff26}
    #navPanel .switcher button[aria-current]:hover{background:#74e3c3}
    @media(min-width:961px) and (max-width:1440px){header .brand span{display:none}header .brand{font-size:14px}}
    @media(max-width:960px){
      header>div.row{justify-content:flex-start;gap:10px;padding-block:6px}
      #navOpen{display:block;font:24px/1 Arial;padding:8px 10px;color:white;background:#ffffff1a;border:0;border-radius:8px}
      header .row .brand{display:block;font-size:16px;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;text-align:left}
    }
  `;
  document.head.append(style);
  const menu = document.createElement('div');
  menu.className = 'switcher';
  menu.setAttribute('role','navigation');
  for (const [name,file] of Object.entries(pages)) {
    const button = document.createElement('button');
    button.textContent = name;
    if ((name==='Task-2 (New)' && /Master-(Compare|Learn|Exam)\.html$/.test(location.pathname)) || location.pathname.endsWith('/'+file) || (name==='Task-2' && essays.includes(location.pathname.split('/').pop()))) button.setAttribute('aria-current','page');
    else button.onclick = () => {
      let target=file;
      if(file==='Graph-Exam.html' && document.querySelector('#pick')){
        const graph=Object.keys(pages).indexOf(menu.querySelector('[aria-current]').textContent);
        target=file+'#'+graph+'-'+document.querySelector('#pick').selectedIndex;
      }
      closeDrawer().then(()=>parent.postMessage(target,'*'));
    };
    menu.append(button);
  }
  const brand=document.querySelector('header .brand'),row=brand.parentElement;
  const controls=[menu,...row.querySelectorAll(':scope > button')];
  const opener=document.createElement('button'),drawer=document.createElement('dialog');
  opener.id='navOpen';opener.textContent='☰';opener.setAttribute('aria-label','Open menu');
  opener.setAttribute('aria-controls','navPanel');
  drawer.id='navPanel';drawer.setAttribute('aria-label','Navigation');
  drawer.innerHTML='<div class="drawerTitle">IELTS Writing<button aria-label="Close menu">×</button></div>';
  row.prepend(opener);row.append(drawer);
  const mobile=matchMedia('(max-width: 960px)');
  const current=menu.querySelector('[aria-current]').textContent;
  if(!brand.textContent.trim())brand.textContent=current;
  opener.setAttribute('aria-expanded','false');
  opener.onclick=()=>{
    drawer.showModal();
    drawer.scrollTop=0;
    // Establish the off-screen starting position before sliding in.
    drawer.getBoundingClientRect();
    drawer.classList.add('is-open');
    opener.setAttribute('aria-expanded','true');
  };
  async function closeDrawer(){
    if(!drawer.open || !drawer.classList.contains('is-open'))return;
    drawer.classList.remove('is-open');
    const motion=drawer.getAnimations?.().find(a=>a.transitionProperty==='transform');
    if(motion)await motion.finished.catch(()=>{});
    if(!drawer.classList.contains('is-open'))drawer.close();
  }
  drawer.onclose=()=>{if(!drawer.open)opener.setAttribute('aria-expanded','false')};
  drawer.oncancel=e=>{e.preventDefault();closeDrawer()};
  drawer.addEventListener('click',e=>{
    if(!drawer.classList.contains('is-open'))e.stopImmediatePropagation();
  },true);
  drawer.addEventListener('click',e=>{
    if(e.target.closest('button')||e.clientX>drawer.getBoundingClientRect().right)closeDrawer();
  });
  function arrange(){
    drawer.classList.remove('is-open');
    drawer.close();
    for(const item of controls)mobile.matches?drawer.append(item):row.insertBefore(item,drawer);
    fit();
  }
  function fit(){
    row.style.zoom='';
    if(mobile.matches)return;
    const available=row.clientWidth;
    if(row.scrollWidth>available)row.style.zoom=String((available-10)/row.scrollWidth);
  }
  arrange();
  mobile.addEventListener('change',arrange);
  window.addEventListener('resize',fit);
  document.fonts.ready.then(fit);
  new MutationObserver(fit).observe(row,{subtree:true,childList:true,characterData:true});

  const toggle = document.getElementById('full');
  toggle.onclick = () => parent.postMessage('toggle-screen','*');
  window.addEventListener('message', event => {
    if (event.source === parent && typeof event.data?.fullscreen === 'boolean')
      toggle.textContent = event.data.fullscreen ? 'Exit full screen' : '⛶ Full screen';
  });
}
