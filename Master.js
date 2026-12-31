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
if(mode!=='study')part=Number(sessionStorageSafe('openpart'))%4||0;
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
 const pagesByMode={study:['Templates','Task-2-New.html'],compare:['Compare Essays','Master-Compare.html'],learn:['সহজে শিখি','Master-Learn.html'],exam:['Template Exam','Master-Exam.html']};
 for(const [key,[name,file]] of Object.entries(pagesByMode)){
  if(key==='study'&&mode==='study')continue;
  const btn=button(nav,name,()=>{if(key!==mode){sessionStorageSafe('openpart',String(part%4));go(file)}},key===mode);
  btn.className='tool '+key;
 }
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
 const lesson=$('.lesson');
 if(!hints)lesson.querySelector('.guide').hidden=true;
 lesson.querySelector('.guide').after(similarity());
 const formHelp=grammar(a);
 if(!hints)formHelp.hidden=true;
 lesson.querySelector('.card').after(formHelp);
 button($('.lesson'),'আবার অনুশীলন',()=>{hints=false;draw()});
}
function draw(){
 controls.replaceChildren();main.replaceChildren();main.scrollTop=0;
 if(mode==='exam'){exam();return}
 if(mode!=='study')labels.forEach((x,i)=>button(controls,x,()=>{part=i;draw()},part===i));
 if(mode==='study')study(masters[type]);else if(mode==='compare')compare();else learn(masters[type]);
}
for(const [id,step] of [['sm',-1],['lg',1]])$('#'+id).onclick=()=>main.style.setProperty('--size',Math.min(28,Math.max(14,parseFloat(getComputedStyle(main).fontSize)+step))+'px');
// The fixed words come from the master paragraph. Example text never enters the key.
function keyFor(section){
 const holder=document.createElement('div');
 holder.innerHTML=section.text;
 holder.querySelectorAll('mark').forEach(m=>m.replaceWith('....'));
 return holder.textContent;
}
function tokens(s){
 return (s.normalize('NFKC').replace(/[’‘]/g,"'").match(/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}]+)*|\.{2,}/gu)||[])
 .map(t=>t.startsWith('.')?'....':t);
}
const gap='....';
function grade(key,typed){
 const target=tokens(key),input=tokens(typed);
 const n=target.length,m=input.length;
 // Align in order, prioritising fixed words over gaps. A typo does not shift the rest.
 const cost=Array.from({length:n+1},()=>new Int32Array(m+1));
 const step=Array.from({length:n+1},()=>new Uint8Array(m+1));
 const weight=t=>t===gap?4:1000;
 for(let i=1;i<=n;i++){cost[i][0]=cost[i-1][0]+weight(target[i-1]);step[i][0]=1}
 for(let j=1;j<=m;j++){cost[0][j]=cost[0][j-1]+weight(input[j-1]);step[0][j]=2}
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
  const a=target[i-1],b=input[j-1];
  const sub=cost[i-1][j-1]+(a.toLowerCase()===b.toLowerCase()?0:a===gap||b===gap?10000:1000);
  // Prefer one contiguous omission over splitting a paragraph around a repeated word.
  const miss=cost[i-1][j]+weight(a)+(step[i-1][j]===1?0:2);
  const extra=cost[i][j-1]+weight(b)+(step[i][j-1]===2?0:2);
  cost[i][j]=Math.min(sub,miss,extra);
  step[i][j]=cost[i][j]===miss?1:cost[i][j]===extra?2:0;
 }
 const changes=[];
 for(let i=n,j=m;i||j;){
  const s=step[i][j],a=s===2?'':target[--i],b=s===1?'':input[--j];
  changes.push({a,b,kind:s===1?'miss':s===2?'extra':a.toLowerCase()===b.toLowerCase()?'ok':'wrong'});
 }
 changes.reverse();
 const stats={ok:0,miss:0,extra:0,wrong:0,gaps:0,totalGaps:0,extraGaps:0};
 for(const {a,b,kind} of changes){
  if(a===gap){stats.totalGaps++;if(kind==='ok')stats.gaps++}
  else if(b===gap)stats.extraGaps++;
  else stats[kind]++;
 }
 return {changes,stats,key};
}
const score=s=>Math.round(1000*s.ok/Math.max(1,s.ok+s.wrong+s.miss+s.extra))/10;
function statsText(s){
 return s.ok+' / '+(s.ok+s.wrong+s.miss)+' শব্দ মিলেছে · ভুল '+s.wrong+' · বাদ '+s.miss+' · বাড়তি '+s.extra;
}
function feedback(result){
 const panel=document.createElement('div');
 panel.className='feedback';
 const s=result.stats;
 panel.innerHTML='<div class="metrics"><strong>'+score(s)+'%</strong> '+statsText(s)+'</div><small>ফাঁকা ঘর ঠিক '+s.gaps+' / '+s.totalGaps+' · বাড়তি ঘর '+s.extraGaps+'</small>';
 const diff=document.createElement('div');diff.className='diff';diff.lang='en';
 for(const {a,b,kind} of result.changes){
  const word=document.createElement('span');word.className=kind;
  if(kind==='ok')word.textContent=a;
  else{
   if(b){const del=document.createElement('del');del.textContent=b;word.append(del)}
   if(a){const ins=document.createElement('ins');ins.textContent=a;word.append(b?' → ':'+ ',ins)}
  }
  diff.append(word,' ');
 }
 panel.append(diff);
 const correct=document.createElement('details');
 correct.innerHTML='<summary>সঠিক টেমপ্লেট দেখো</summary><p lang="en"></p>';
 correct.lastChild.textContent=result.key;panel.append(correct);
 return panel;
}
const drafts=new Map();
function exam(){
 const a=masters[type],full=part===4;
 [...labels,'Full Essay'].forEach((label,i)=>button(controls,label,()=>{if(part!==i){part=i;draw()}},i===part));
 const selected=full?[0,1,2,3]:[part];
 main.innerHTML='<div class="paper"><div class="examIntro"><div><small>Template Exam</small><h1>'+names[type]+' · '+(full?'Full Essay':labels[part])+'</h1></div><details><summary>নম্বর কীভাবে হবে?</summary>সঠিক ক্রমে মেলা শব্দ ÷ (টেমপ্লেটের মোট শব্দ + বাড়তি শব্দ) × ১০০। বড়–ছোট অক্ষর, বিরামচিহ্ন ও ফাঁকা ঘরের ডট নম্বরে ধরা হয় না। প্রতিটি ঘরের জন্য আলাদা করে .... দাও। এটি মুখস্থ অনুশীলনের স্কোর, IELTS ব্যান্ড নয়।</details></div><p class="instruction">মনে করে শুধু টেমপ্লেট লেখো। সবুজ ঘরের তথ্যের বদলে <code>....</code> বসাও। পাশাপাশি দুটি ঘর থাকলে <code>.... ....</code> লেখো।</p><div class="total" role="status" tabindex="-1" hidden></div><div class="sheets"></div><div class="submitRow"></div></div>';
 const total=$('.total'),sheets=$('.sheets'),actions=$('.submitRow');
 const boxes=[];
 function invalidate(){
  total.hidden=true;
  sheets.querySelectorAll('.feedback').forEach(el=>el.remove());
  check.textContent=full?'Check full essay':'Check answer';
 }
 for(const index of selected){
  const section=a.parts[index],id='draft-'+type+'-'+index,key=keyFor(section);
  const box=document.createElement('section');box.className='sheet';
  box.innerHTML='<div class="sheetHead"><label for="'+id+'">'+labels[index]+'</label><small>'+section.lines.length+' বাক্য · '+(key.match(/\.{4}/g)||[]).length+' ঘর</small></div><textarea id="'+id+'" lang="en" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="3500" placeholder="Write the '+labels[index]+' template here…"></textarea><div class="sheetFoot"><small></small></div>';
  sheets.append(box);
  const field=box.querySelector('textarea'),foot=box.lastChild;
  field.rows=full?4:8;
  field.value=drafts.get(id)??sessionStorageSafe(id)??'';
  function save(){
   drafts.set(id,field.value);sessionStorageSafe(id,field.value);
   foot.firstChild.textContent=tokens(field.value).filter(x=>x!==gap).length+' শব্দ লেখা হয়েছে';
  }
  field.oninput=()=>{boxes[0]?.field.setCustomValidity('');save();invalidate()};save();
  button(foot,'+ .... বসাও',()=>{
   const left=field.value.slice(0,field.selectionStart);
   field.setRangeText((left&&!/\s$/.test(left)?' ':'')+'.... ',field.selectionStart,field.selectionEnd,'end');
   field.focus();field.oninput();
  });
  boxes.push({box,field,key,save});
 }
 const check=button(actions,full?'Check full essay':'Check answer',()=>{
  if(!boxes.some(x=>x.field.value.trim())){
   boxes[0].field.setCustomValidity('আগে টেমপ্লেট লিখে নাও।');boxes[0].field.reportValidity();return;
  }
  invalidate();
  const sum={}, jump=document.createElement('div');jump.className='jump';
  for(const {box,field,key} of boxes){
   const result=grade(key,field.value);
   for(const [k,v] of Object.entries(result.stats))sum[k]=(sum[k]||0)+v;
   const review=feedback(result);
   box.append(review);
   button(jump,box.querySelector('label').textContent+' · '+score(result.stats)+'% ↓',()=>review.scrollIntoView({block:'center'}));
  }
  total.innerHTML='<div class="percent">'+score(sum)+'%<small>শব্দের স্কোর</small></div><div><strong>'+statsText(sum)+'</strong><div>ফাঁকা ঘর ঠিক '+sum.gaps+' / '+sum.totalGaps+' · বাড়তি ঘর '+sum.extraGaps+'</div><div class="legend"><span class="ok">মিলেছে</span> <del>ভুল বা বাড়তি</del> <ins>সঠিক বা বাদ পড়া</ins></div></div>';
  total.append(jump);total.hidden=false;check.textContent='আবার মিলিয়ে দেখো';total.focus({preventScroll:true});total.scrollIntoView({block:'start'});
 });check.className='primary';
 button(actions,'নতুন করে লিখি',()=>{
  if(!boxes.some(x=>x.field.value)||confirm('এই অংশের লেখা মুছে আবার শুরু করবে?')){
   for(const x of boxes){x.field.value='';x.save()}
   invalidate();boxes[0].field.focus();
  }
 });
}
// One grammar choice per green slot, in Master-Data order.
const forms=[
 ['gncscv','cncccnnnpp','ccccccc','nncvvn'],
 ['ccccc','gcovcdc','ccnccncc','cccn'],
 ['nvnnc','gcnnrcvnn','cccccccc','gnnovvn'],
 ['nnnnnn','ccccccc','nvncnvcc','nnnnnpnn']
];
const rules={
 g:['V-ing','কাজটাকে বিষয় বা ধারণা হিসেবে বলো। এখানে verb-এর সঙ্গে -ing বসে। যেমন study → studying, ban → banning।'],
 n:['Noun phrase','কে, কী বা কোন বিষয় তা নাম দিয়ে বলো। যেমন plastic waste বা high costs। আলাদা করে is বা are বসাতে হয় না।'],
 c:['Subject + verb','কে কী করে বা কী ঘটে বলো। যেমন people use plastic। কাজ নিজেই subject হলে studying abroad-এর পরেও একটি verb লাগবে।'],
 v:['Base verb','ক্রিয়ার মূল রূপ নাও। যেমন study, reduce, improve। এই ঘরে নতুন করে to, -s বা -ing যোগ কোরো না।'],
 o:['Object','কাকে সাহায্য করছে তা বসাও। যেমন helps them। তারপর কী করতে সাহায্য করছে তা base verb দিয়ে বলো।'],
 p:['Present simple','কে কাজ করছে তা আগে দেখো। governments offer কিন্তু a government offers। and-এর দুই পাশের verb একই subject-এর সঙ্গে মিলবে।'],
 r:['Who + verb','এখানে who নিজেই subject। students বহুবচন বলে who often pay হবে। আবার they লিখতে হবে না।'],
 s:['Opinion phrase','I আগেই আছে। এরপর completely agree বা completely disagree দিয়ে নিজের অবস্থান বলো।'],
 d:['কাকে + কী','gives-এর পর আগে কাকে, তারপর কী সুবিধা দিচ্ছে লেখো। যেমন gives children an academic head start।']
};
const special={
 '0-0-0':'about এখানে preposition। এর পরে কোনো কাজের কথা বললে banning লিখবে। about ban বা about to ban এই বাক্যে মানায় না।',
 '0-0-5':'আগের অংশের they দুটো কাজই করে। তাই they pollute … and block …। নতুন subject নিলে তার সঙ্গে verb মেলাবে।',
 '0-3-3':'এই টেমপ্লেটে helps-এর পরে সরাসরি reduce এবং prevent বসেছে। help-এর পর to reduce-ও ব্যাকরণসম্মত। এখানে মূল ছকটাই অনুশীলন করো।',
 '1-0-0':'whether-এর পরে প্রথম মতটি subject ও verb দিয়ে লেখো। or whether-এর পরে একইভাবে দ্বিতীয় মত দাও।',
 '1-1-0':'support-এর পরে এখানে কাজের নাম বসেছে। তাই starting school early। একটি noun phrase দিয়েও মতটি বোঝানো যায়।',
 '1-1-3':'helps them perform-এ them হলো কাকে, perform হলো কী করতে। তাই performs নয়।',
 '1-2-0':'আগের অংশে support + starting ছিল। এখানে believe that-এর পরে formal schooling should begin লিখে সম্পূর্ণ মতটি দাও।',
 '2-0-1':'for young people to study। এখানে to আগেই আছে। ঘরে শুধু study দিয়ে শুরু করো।',
 '2-1-0':'এখানে পড়াশোনা করাটাই subject। Studying abroad has …। একই কাজ Introduction-এ ছিল to study।',
 '2-1-6':'may একটি modal verb। তাই may affect, কখনো may affects বা may affecting নয়।',
 '2-3-1':'lead to-তে to একটি preposition। এখানে financial pressure-এর মতো noun phrase নাও। for students to study-এর to আলাদা।',
 '3-0-2':'because of-এর পর কারণের নাম বসে। তুলনা করো because of weak waste collection এবং because waste collection is weak।',
 '3-1-1':'The first cause is that-এর পরে শুধু কারণের নাম দিলে বাক্য অসম্পূর্ণ থাকবে। people use … দিয়ে পূর্ণ বক্তব্য দাও।',
 '3-2-1':'for governments to ban। এখানে সরকারের কাজটি বোঝাতে to-এর পরে ban বসে।',
 '3-3-5':'দুটি দল and দিয়ে যুক্ত, তাই limit এবং strengthen বসবে। if-এর এই অংশে will লাগবে না।'
};
const hooks=[
 ['In recent years, there has been growing debate about …','People have different views about whether … or whether …','In recent years, it has become increasingly common for … to …','In many parts of the world, … has become a serious issue …'],
 ['Admittedly, there are some points on the other side.','On the one hand, there are some reasons why people support …','Admittedly, … has a few real drawbacks.','There are two main causes behind this problem.'],
 ['Despite these concerns, I believe …','On the other hand, I agree more with those who believe that …','Despite these drawbacks, the benefits are much stronger.','Fortunately, several practical steps can help solve this issue.'],
 ['In conclusion, although … → This helps …','In conclusion, although … → Since …','In conclusion, although … → It helps …','In conclusion, … → However, if … → Without such action, …']
];
const routines=[
 'একই বিষয় নিয়ে দুবার বলো। প্রথমে “debate about studying abroad”, তারপর “common for students to study abroad”। এবার বিষয় বদলে working আর work দিয়ে বলো।',
 'Opinion আর Advantages একসঙ্গে পড়ো। দুটিতেই Admittedly → Another concern → However। তারপর Discussion-এর প্রথম পক্ষ আর Problem-এর প্রথম কারণ মনে করে আলাদা করে বলো।',
 'Opinion ও Advantages-এর সাত বাক্যের ক্রম একবার শিখলেই দুটোতে কাজে লাগবে। Despite → Firstly → This is … because → For example → Secondly → When → As a result। এবার শুধু concerns আর drawbacks বদলে বলো।',
 'সবগুলোতে In conclusion একবার লিখে রাখো। এরপর প্রথম তিনটিতে although বসাও। চতুর্থটিতে কারণ দুটো দিয়ে শুরু করে সমাধান ও সতর্কতায় শেষ করো।'
];
function similarity(){
 const box=document.createElement('section');box.className='card patterns';
 box.innerHTML='<h2>একসঙ্গে পড়ো · '+labels[part]+'</h2><div class="pairs">'+hooks[part].map((text,i)=>{
 const cue=text.replace(/^(In recent years,|Admittedly,|Despite these|On the (?:one|other) hand,|In conclusion,)/,'<mark>$1</mark>');
 return '<div style="--tone:'+colors[i]+'"><strong>'+names[i]+'</strong><div lang="en">'+cue+'</div></div>';
 }).join('')+'</div><p>'+routines[part]+'</p>';
 if(!hints)box.hidden=true;
 return box;
}
const tests=[
 ['debate about ___ plastic bags','ban','banning','banning','about-এর পর কাজের নাম, তাই V-ing।'],
 ['common for students to ___ abroad','study','studying','study','এখানে to + base verb।'],
 ['Costs rose because of ___.','higher fees','fees increased','higher fees','because of-এর পর noun phrase। পূর্ণ বাক্য হলে because fees increased বলবে।'],
 ['This helps them ___ better.','performing','perform','perform','এই ছকে helps + object + base verb।'],
 ['Living alone may ___ students.','affect','affects','affect','may-এর পর base verb বসে।'],
 ['___ abroad has a few drawbacks.','Study','Studying','Studying','কাজটি subject হিসেবে আছে। তাই studying abroad।'],
 ['I believe that ___.','a later start','children need time to play','children need time to play','that-এর পরে এখানে subject ও verb দুটোই দরকার।'],
 ['The policy can lead to ___.','lower costs','reduce costs','lower costs','lead to-এর পরে ফলের নাম আসে। এখানে to preposition।']
];
function grammar(a){
 const box=document.createElement('section');box.className='card grammar';
 const p=a.parts[part],slots=[...p.text.matchAll(/<mark>(.*?)<\/mark>/g)];
 const values=p.lines.flatMap(l=>[...l.text.matchAll(/<mark>(.*?)<\/mark>/g)].map(m=>m[1]));
 box.innerHTML='<h2>কোন ঘরে কী বসবে?</h2><p>ঘরের আগের শব্দটা আগে পড়ো। <b>about + V-ing</b> দিয়ে কাজের নাম বলো। <b>for someone to + base verb</b> দিয়ে কে কী করবে বলো। <b>because</b> এর পরে কারণটা বাক্যে বলো, <b>because of</b> এর পরে কারণের নাম দাও।</p><details class="slots"><summary>'+names[type]+' · '+labels[part]+' · '+slots.length+'টি ঘরের ব্যাখ্যা</summary></details><details class="quick"><summary>ছোট পরীক্ষা · সঠিক রূপ বেছে নাও</summary></details>';
 slots.forEach((match,k)=>{
  const block=document.createElement('div');block.className='rule';
  const [kind,why]=rules[forms[type][part][k]]||['উদাহরণ','আগের শব্দের সঙ্গে মিলিয়ে লেখো।'];
  const before=p.text.slice(0,match.index).replace(/<mark>.*?<\/mark>/g,'…').trim().split(/\s+/).slice(-4).join(' ');
  block.innerHTML='<strong>'+(k+1)+' · '+match[1].split(':')[0]+'</strong> <span>'+kind+'</span><div lang="en">'+before+' <mark>'+values[k]+'</mark></div><p>'+(special[[type,part,k].join('-')]||why)+'</p>';
  box.querySelector('.slots').append(block);
 });
 const quiz=box.querySelector('.quick');
 let q=0;
 function question(){
  quiz.querySelector('.quiz')?.remove();
  const area=document.createElement('div');area.className='quiz';
  const [sentence,a,b,right,why]=tests[q];
  area.innerHTML='<small>'+(q+1)+' / '+tests.length+'</small><strong lang="en">'+sentence+'</strong><div class="steps"></div><div role="status"></div>';
  quiz.append(area);
  for(const option of [a,b])button(area.querySelector('.steps'),option,()=>{
   const status=area.lastChild;
   status.textContent=option===right?'ঠিক হয়েছে। '+why:'আরেকবার চেষ্টা করো। '+why;
   status.className=option===right?'hint':'retry';
   if(option===right){
    area.querySelectorAll('button').forEach(b=>b.disabled=true);
    button(status,q===tests.length-1?'আবার শুরু':'পরের প্রশ্ন',()=>{q=(q+1)%tests.length;question()});
   }
  });
 }
 question();return box;
}

tools();draw();
})();
