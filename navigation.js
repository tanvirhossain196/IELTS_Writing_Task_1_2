const pages = {
  "Map": "Map.html",
  "Bar Chart": "Bar_chart.html",
  "Line Graph": "Line_Graph.html",
  "Table": "Table.html",
  "Pie Chart": "Pie_chart.html",
  "Process Diagram": "Process_Diagram.html",
  "Compare Graph": "Compare.html",
  "Task-2": "Task-2.html",
  "Task-2 (New)": "Task-2-New.html"
};

const studio = document.getElementById('studio');
const essays = ["Task-2.html", "Task-2-Discussion.html", "Task-2-Advantages.html", "Task-2-Problem.html", "Compare-Essays.html"];
const files = [...Object.values(pages),...essays.slice(1),'Master-Compare.html','Master-Learn.html'];
if (studio) {
  function syncScreen() {
    studio.contentWindow.postMessage({fullscreen: !!document.fullscreenElement}, '*');
  }
  studio.onload = syncScreen;
  document.addEventListener('fullscreenchange', syncScreen);
  window.addEventListener('message', async event => {
    if (event.source !== studio.contentWindow) return;
    if (files.includes(event.data)) studio.src = event.data;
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
      return [op.text,...Array.from(document.querySelectorAll('#final p'),p=>p.innerHTML)];
    });
    parent.postMessage({templates:document.querySelector('#compare section:first-child') && location.pathname.endsWith('Process_Diagram.html') ? Array.from(document.querySelectorAll('#compare section:first-child p'),p=>p.textContent) : [lines[0],lines.slice(1).join(' ')],examples},'*');
  }
  const style = document.createElement('style');
  style.textContent = `
    @media screen{header{position:sticky;top:0;z-index:1000}}
    header .brand{font-size:clamp(18px,1.55vw,24px)}
    header .switcher{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-right:auto}
    header .switcher button{background:transparent;color:white;border:0;padding:9px clamp(5px,.65vw,12px);font-size:clamp(12px,1.1vw,16px);white-space:nowrap;border-radius:7px}
    header .switcher button:not([aria-current]):hover{background:#ffffff22}
    header .switcher [aria-current]{background:#74e3c3;color:#112e40}
    @media(max-width:1570px){header .switcher{order:2;width:100%}header>div.row{padding:10px 0}}
    @media(max-width:820px){header>div.row{justify-content:center;gap:5px}header .brand{width:100%;text-align:center}header button{font-size:12px;padding:7px}header .switcher{flex-wrap:wrap}}
  `;
  document.head.append(style);
  const menu = document.createElement('div');
  menu.className = 'switcher';
  menu.setAttribute('role','navigation');
  for (const [name,file] of Object.entries(pages)) {
    const button = document.createElement('button');
    button.textContent = name;
    if ((name==='Task-2 (New)' && /Master-(Compare|Learn)\.html$/.test(location.pathname)) || location.pathname.endsWith('/'+file) || (name==='Task-2' && essays.includes(location.pathname.split('/').pop()))) button.setAttribute('aria-current','page');
    else button.onclick = () => parent.postMessage(file,'*');
    menu.append(button);
  }
  document.querySelector('header .brand').after(menu);
  const toggle = document.getElementById('full');
  toggle.onclick = () => parent.postMessage('toggle-screen','*');
  window.addEventListener('message', event => {
    if (event.source === parent && typeof event.data?.fullscreen === 'boolean')
      toggle.textContent = event.data.fullscreen ? 'Exit full screen' : '⛶ Full screen';
  });
}
