(()=>{
const names=['Opinion','Discussion','Advantages & Disadvantages','Problem & Solution'];
const labels=['Introduction','Body 1','Body 2','Conclusion'];
const colors=['#096b63','#584895','#934b1c','#235a92'];
const cues=[
['বিতর্ক|প্রভাব|বিপরীত মত মেনে নিজের মত ও দুই কারণ','বিপক্ষের কথা|প্রথম যুক্তি|কাদের জন্য ও কেন|উদাহরণ|দ্বিতীয় উদ্বেগ|দুটি ব্যবস্থা','নিজের পক্ষে ফিরি|প্রথম কারণ|ব্যাখ্যা|উদাহরণ|দ্বিতীয় কারণ|কখন কী ঘটে|ফল','দুই উদ্বেগ মেনে নিজের মত|দুই লাভ ও উপকারভোগী'],
['দুই মত|অন্য মত মেনে নিজের মত ও কারণ','প্রথম পক্ষ|প্রধান যুক্তি|উদাহরণ|সুবিধা|যা বাদ পড়ছে','দ্বিতীয় পক্ষ|প্রধান কারণ|বাস্তবে কী ঘটে|উদাহরণ|ফল','প্রথম পক্ষের সুবিধা মেনে নিজের মত|দীর্ঘমেয়াদি লাভ'],
['প্রবণতা|দুই অসুবিধা মেনে লাভ বেশি কেন','অসুবিধা স্বীকার|প্রথম ক্ষতি|কার বেশি সমস্যা|দ্বিতীয় ক্ষতি|দুটি প্রতিকার','সুবিধায় ফিরি|প্রথম সুবিধা|গুরুত্ব|উদাহরণ|দ্বিতীয় সুবিধা|কখন কী ঘটে|ফল','দুই ক্ষতি মেনে লাভ বেশি|দুই সুবিধা ও উপকারভোগী'],
['সমস্যা ও ক্ষতিগ্রস্ত মানুষ|দুই কারণ ও দুই সমাধান','কারণ ঘোষণা|প্রথম কারণ|ব্যাখ্যা ও ফল|উদাহরণ|দ্বিতীয় কারণ|সমস্যা কীভাবে বাড়ে','সমাধান ঘোষণা|প্রথম ব্যবস্থা|উদাহরণ|দ্বিতীয় ব্যবস্থা|দুটির যৌথ ফল','দুই কারণ|সমাধান ও উপকার|না করলে ঝুঁকি']
];
const clues=[
'Opinion আর Advantages দুটোতেই In recent years আছে। Opinion-এ growing debate দিয়ে বিতর্ক ধরো। Advantages-এ increasingly common দিয়ে প্রবণতা ধরো। Discussion-এ whether … or whether, আর Problem-এ serious issue খুঁজে নাও।',
'Opinion ও Advantages-এ Admittedly দিয়ে শুরু। Opinion-এ বিপক্ষের যুক্তি, Advantages-এ অসুবিধা। Discussion-এর জন্য On the one hand আর Problem-এর জন্য two main causes বলো।',
'Opinion-এর concerns ও Advantages-এর drawbacks মনে রেখে Despite দিয়ে শুরু করো। দুটোতেই Firstly → উদাহরণ → Secondly → When → As a result। Discussion-এ হাত বদলাও। Problem-এ Fortunately দিয়ে সমাধান দাও।',
'In conclusion বলার পর শেষ বাক্য মনে করো। Opinion-এ This helps, Discussion-এ Since, Advantages-এ It helps। Problem-এ Without such action দিয়ে সতর্ক করো।'
];
const $=s=>document.querySelector(s), mode=document.body.dataset.mode,nav=$('nav'),controls=$('#controls'),main=$('main');
let type=Number(sessionStorageSafe('type'))||0,part=0,format=0,hints=true;
function sessionStorageSafe(k,v){try{if(v!==undefined)sessionStorage.setItem('master-'+k,v);return sessionStorage.getItem('master-'+k)}catch{return null}}
function button(host,text,fn,on){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;
 if(on!==undefined)b.setAttribute('aria-pressed',on);
 host.append(b);return b;
}
function select(host,items,fn,label){
 const s=document.createElement('select');s.setAttribute('aria-label',label);
 items.forEach((x,i)=>s.add(new Option(x,i)));s.onchange=()=>fn(s.selectedIndex);host.append(s);return s;
}
function go(file){parent.postMessage(file,'*')}
function tools(){
 nav.replaceChildren();
 names.forEach((name,i)=>button(nav,name,()=>{
  type=i;sessionStorageSafe('type',i);
  if(mode==='compare')go('Task-2-New.html');else{tools();draw()}
 },mode!=='compare'&&type===i));
 button(nav,mode==='learn'?'Two templates':'Compare Essays',()=>go(mode==='learn'?'Task-2-New.html':'Master-Compare.html'),mode==='compare');
 button(nav,mode==='learn'?'Compare Essays':'সহজে শিখি',()=>go(mode==='learn'?'Master-Compare.html':'Master-Learn.html'));
}
function answer(l,i){return '<div class="en"><span class="num">'+(i+1)+'</span>'+l.text+'</div><div class="bn">'+l.bn+'</div><div class="hint">'+l.hint+'</div>'}
function study(a){
 controls.innerHTML='<div id="mobile"></div>';
 function side(v){
  document.body.dataset.side=v;
  document.querySelectorAll('#mobile button').forEach((b,i)=>b.setAttribute('aria-pressed',i===(v==='A'?0:1)));
 }
 button($('#mobile'),'A · খালি টেমপ্লেট',()=>side('A'));
 button($('#mobile'),'B · উত্তরসহ',()=>side('B'));side('A');
 for(const key of ['A','B']){
  const left=key==='A',pane=document.createElement('div');
  pane.className='pane '+(left?'left':'right');
  pane.innerHTML='<div class="bar">'+(left?'A · Master Template':'B · উত্তরসহ ব্যাখ্যা')+'</div><div class="scroll" tabindex="0" role="region" aria-label="'+(left?'Template':'Answer')+'"></div>';
  main.append(pane);
  const area=pane.lastChild;
  area.innerHTML='<div class="meta">'+(left?a.A:a.topic)+'</div>'+a.parts.map(p=>'<section><h2>'+p[key]+'<small>'+p[key+'size']+'</small></h2>'+(left?'<div class="template">'+p.text+'</div>':p.lines.map((l,i)=>'<article>'+answer(l,i)+'</article>').join(''))+'</section>').join('')+'<section><h2>এক নজরে Structure</h2>'+a.parts.map((p,i)=>'<article><strong>'+labels[i]+' · '+p.lines.length+'</strong><br>'+p.summary+'</article>').join('')+'</section>';
  const sections=area.querySelectorAll('section');
  const menu=select(pane.firstChild,[...labels,'Summary'],i=>{
   area.style.paddingBottom=Math.max(24,area.clientHeight-sections[4].offsetHeight+4)+'px';
   area.scrollTop=i===0?0:area.scrollTop+sections[i].getBoundingClientRect().top-area.getBoundingClientRect().top-8;
  },key+' paragraph');
  area.onscroll=()=>{
   let i=0;
   sections.forEach((el,j)=>{if(el.getBoundingClientRect().top<=area.getBoundingClientRect().top+15)i=j});
   menu.selectedIndex=area.scrollTop+area.clientHeight>=area.scrollHeight-1?4:i;
  };
 }
}
function compare(){
 const pick=select(controls,['A · Master Template','B · উত্তরসহ','A + B · দুটোই'],i=>{format=i;draw()},'Format');
 pick.selectedIndex=format;
 main.innerHTML='<div class="board">'+masters.map((a,i)=>{
 const p=a.parts[part];
 return '<div class="card" style="--tone:'+colors[i]+'"><h2>'+names[i]+'</h2><strong>'+p.A+'</strong><small>'+p.Asize+' · '+p.Bsize+'</small>'+(format===1?'':'<div class="template">'+p.text+'</div>')+(format===0?'':p.lines.map((l,j)=>'<article><span class="num">'+(j+1)+'</span>'+l.text+'<details><summary>বাংলা ও নির্দেশনা</summary>'+l.bn+'<div class="hint">'+l.hint+'</div></details></article>').join(''))+'</div>';
 }).join('')+'</div>';
}
function learn(a){
 const p=a.parts[part],keys=cues[type][part].split('|');
 const toggle=button(controls,hints?'ইংরেজি ঢাকো':'শুরুর শব্দ দেখাও',()=>{hints=!hints;draw()});toggle.className='end';
 main.innerHTML='<div class="lesson"><div class="guide">'+clues[part]+'</div><div class="card"><strong>'+names[type]+' · '+a.parts.map(p=>p.lines.length).join(' → ')+'</strong><div>'+p.summary+'</div><p>বাংলা সংকেত দেখে পুরো বাক্য বলো। তারপর লাইন খুলে মিলিয়ে নাও। শেষে সব বন্ধ করে ক্রমটা আবার বলো।</p><details><summary>খালি টেমপ্লেট দেখো</summary><div class="template">'+p.text+'</div></details></div>'+p.lines.map((l,i)=>{
 const lead=l.text.split('<mark>')[0].trim().split(/\s+/).slice(0,6).join(' ');
 return '<article><details><summary>'+(i+1)+'. '+keys[i]+(hints?'<small>'+lead+' …</small>':'')+'</summary>'+answer(l,i)+'</details></article>';
 }).join('')+'</div>';
 button($('.lesson'),'আবার অনুশীলন',()=>{hints=false;draw()});
}
function draw(){
 controls.replaceChildren();main.replaceChildren();main.scrollTop=0;
 if(mode!=='study')labels.forEach((x,i)=>button(controls,x,()=>{part=i;draw()},part===i));
 if(mode==='study')study(masters[type]);else if(mode==='compare')compare();else learn(masters[type]);
}
for(const [id,step] of [['sm',-1],['lg',1]])$('#'+id).onclick=()=>main.style.setProperty('--size',Math.min(28,Math.max(14,parseFloat(getComputedStyle(main).fontSize)+step))+'px');
tools();draw();
})();
