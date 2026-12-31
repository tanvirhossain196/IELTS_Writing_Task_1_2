(()=>{
const isGraph=document.body.dataset.mode==='graph';
const names=isGraph?Object.keys(dataset):['Opinion','Discussion','Advantages & Disadvantages','Problem & Solution'];
const labels=isGraph?['Introduction','Overview','Body 1','Body 2']:['Introduction','Body 1','Body 2','Conclusion'];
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
const graphStart=isGraph && location.hash.match(/^#([0-5])-(\d+)$/);
if(graphStart){
 type=Number(graphStart[1]);
 sessionStorageSafe('type',type);
 sessionStorageSafe('question-'+type,graphStart[2]);
}
if(!names[type])type=0;
if(mode!=='study')part=Number(sessionStorageSafe('openpart'))%4||0;
function sessionStorageSafe(k,v){
 const name=(isGraph?'graph-':'master-')+k;
 try{
  if(v!==undefined)sessionStorage.setItem(name,v);
  return sessionStorage.getItem(name);
 }catch{return null}
}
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
 if(isGraph)return;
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
 main.innerHTML='<div class="lesson"><div class="guide"><strong>'+names[type]+' · '+labels[part]+'</strong><br>'+notes[4*type+part][0]+'</div><div class="card"><strong>'+names[type]+' · '+a.parts.map(p=>p.lines.length).join(' → ')+'</strong><div>'+p.summary+'</div><p>বাংলা সংকেত দেখে পুরো বাক্য বলো। তারপর লাইন খুলে মিলিয়ে নাও। শেষে সব বন্ধ করে ক্রমটা আবার বলো।</p><details><summary>খালি টেমপ্লেট দেখো</summary><div class="template">'+p.text+'</div></details></div>'+p.lines.map((l,i)=>{
 const lead=l.text.split('<mark>')[0].trim().split(/\s+/).slice(0,6).join(' ');
 return '<article><details><summary>'+(i+1)+'. '+keys[i]+(hints?'<small>'+lead+' …</small>':'')+'</summary>'+answer(l,i)+'</details></article>';
 }).join('')+'</div>';
 const lesson=$('.lesson');
 if(!hints)lesson.querySelector('.guide').hidden=true;
 lesson.querySelector('.card').after(similarity());
 const formHelp=grammar(a);
 if(!hints)formHelp.hidden=true;
 lesson.querySelector('.card').after(formHelp);
 button($('.lesson'),'আবার অনুশীলন',()=>{hints=false;draw()});
}
function draw(){
 controls.replaceChildren();main.replaceChildren();main.scrollTop=0;
 if(mode==='exam'||isGraph){exam();return}
 if(mode!=='study')labels.forEach((x,i)=>button(controls,x,()=>{part=i;draw()},part===i));
 if(mode==='study')study(masters[type]);else if(mode==='compare')compare();else learn(masters[type]);
}
for(const [id,step] of [['sm',-1],['lg',1]])$('#'+id).onclick=()=>main.style.setProperty('--size',Math.min(28,Math.max(14,parseFloat(getComputedStyle(main).fontSize)+step))+'px');
// The fixed words come from the master paragraph. Example text never enters the key.
function keyFor(section){
 const holder=document.createElement('div');
 holder.innerHTML=section.text;
 holder.querySelectorAll('mark').forEach(m=>m.replaceWith('....'));
 return isGraph?holder.textContent.replace(/\.{5,}/g,'....'):holder.textContent;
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
// Use the local studio if a question has been updated since the bundle was made.
const requestedGraphs=new Set(),questions=new Map();
if(graphStart)questions.set(type,Number(graphStart[2]));
function syncExamData(name){
 if(requestedGraphs.has(name))return;
 requestedGraphs.add(name);
 const before=JSON.stringify(dataset[name]);
 refreshGraph(name,()=>{
  if(names[type]===name && before!==JSON.stringify(dataset[name]) &&
     !main.querySelector('textarea:focus,.feedback,details[open]'))draw();
 });
}
function exam(){
 const full=part===4,fullLabel=isGraph?'Full Report':'Full Essay';
 const checkLabel=full?(isGraph?'Check full report':'Check full essay'):'Check answer';
 let question=0,a;
 if(isGraph){
  const name=names[type],examples=dataset[name].examples;
  question=questions.get(type)??(Number(sessionStorageSafe('question-'+type))||0);
  if(!examples[question])question=0;
  const picker=select(controls,examples.map(e=>e[0]),i=>{
   questions.set(type,i);
   sessionStorageSafe('question-'+type,i);
   draw();
  },'Select question');
  picker.selectedIndex=question;
  a={parts:labels.map((_,i)=>graphSection(name,question,i))};
  syncExamData(name);
 }else a=masters[type];
 [...labels,fullLabel].forEach((label,i)=>button(controls,label,()=>{if(part!==i){part=i;draw()}},i===part));
 const selected=full?[0,1,2,3]:[part];
 main.innerHTML='<div class="paper"><div class="examIntro"><div><small>Template Exam</small><h1>'+names[type]+' · '+(full?fullLabel:labels[part])+'</h1></div><details><summary>নম্বর কীভাবে হবে?</summary>সঠিক ক্রমে মেলা শব্দ ÷ (টেমপ্লেটের মোট শব্দ + বাড়তি শব্দ) × ১০০। বড়–ছোট অক্ষর, বিরামচিহ্ন ও ফাঁকা ঘরের ডট নম্বরে ধরা হয় না। প্রতিটি ঘরের জন্য আলাদা করে .... দাও। এটি মুখস্থ অনুশীলনের স্কোর, IELTS ব্যান্ড নয়।</details></div><p class="instruction">মনে করে শুধু টেমপ্লেট লেখো। সবুজ ঘরের তথ্যের বদলে <code>....</code> বসাও। পাশাপাশি দুটি ঘর থাকলে <code>.... ....</code> লেখো।</p><div class="total" role="status" tabindex="-1" hidden></div><div class="sheets"></div><div class="submitRow"></div></div>';
 if(isGraph){
  $('.examIntro small').textContent=dataset[names[type]].examples[question][0];
  $('.instruction').innerHTML='টেমপ্লেটের স্থায়ী শব্দগুলো লেখো। প্রতিটি <mark>[ঘর]</mark> এর জায়গায় <code>....</code> দাও। পরপর দুটি ঘর হলে <code>.... ....</code> লেখো। নমুনা উত্তরে প্রশ্ন অনুযায়ী বাক্য বদলাতে পারে।';
 }
 const total=$('.total'),sheets=$('.sheets'),actions=$('.submitRow');
 const boxes=[];
 function invalidate(){
  total.hidden=true;
  sheets.querySelectorAll('.feedback').forEach(el=>el.remove());
  check.textContent=checkLabel;
 }
 for(const index of selected){
  const section=a.parts[index],id='draft-'+type+'-'+(isGraph?question+'-':'')+index,key=keyFor(section);
  const box=document.createElement('section');box.className='sheet';
  box.innerHTML='<div class="sheetHead"><label for="'+id+'">'+labels[index]+'</label><small>'+(section.sentenceCount??section.lines.length)+' বাক্য · '+(key.match(/\.{4}/g)||[]).length+' ঘর</small></div><textarea id="'+id+'" lang="en" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="3500" placeholder="Write the '+labels[index]+' template here…"></textarea><div class="sheetFoot"><small></small></div>';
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
  if(isGraph){
   const guide=document.createElement('details');
   guide.className='graphGuide';
   guide.innerHTML='<summary>Template ও Sample Answer দেখো</summary><div class="pairs"><div><strong>Template</strong><div class="template" lang="en">'+section.text+'</div></div><div><strong>Sample Answer</strong><div class="sample" lang="en">'+section.sample+'</div></div></div>';
   if(index===1 && graphLessons[names[type]]){
    const note=document.createElement('div');
    note.className='overviewNote';
    note.innerHTML=overviewHelp(names[type],section.sample);
    guide.append(note);
   }
   box.append(guide);
  }
  boxes.push({box,field,key,save});
 }
 const check=button(actions,checkLabel,()=>{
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
 const box=document.createElement('details');box.className='card patterns';
 box.innerHTML='<summary>অন্য তিনটির সঙ্গে মিলিয়ে পড়ো · '+labels[part]+'</summary><p>'+clues[part]+'</p><div class="pairs">'+hooks[part].map((_,k)=>{
 const i=(type+k)%4,text=hooks[part][i];
 const cue=text.replace(/^(In recent years,|Admittedly,|Despite these|On the (?:one|other) hand,|In conclusion,)/,'<mark>$1</mark>');
 return '<div style="--tone:'+colors[i]+'"><strong>'+names[i]+'</strong><div lang="en">'+cue+'</div></div>';
 }).join('')+'</div><p>'+routines[part]+'</p>';
 if(!hints)box.hidden=true;
 return box;
}
const notes=[
 [
  "প্লাস্টিক ব্যাগ নিষিদ্ধ করা নিয়ে বিতর্ক → কারা প্রভাবিত → নিজের মত ও দুই কারণ।",
  "debate about-এর পর কাজের নাম, তাই banning। Although দিয়ে ব্যাগের সুবিধা মেনে নিয়ে I completely agree দিয়ে নিজের মত দাও।",
  "banning",
  "ban",
  "about-এর পর এখানে V-ing বসে।"
 ],
 [
  "বিপক্ষের দুটি উদ্বেগ ধরো। ব্যাগ সহজে পাওয়া যায় আর বিকল্প কিনতে বেশি খরচ হয়। শেষে প্রতিকার বলো।",
  "The first point আর Another concern দিয়ে যুক্তি সাজাও। However-এর পর if governments লিখলে দুটি কাজ offer ও phase out হবে।",
  "offer",
  "offers",
  "governments বহুবচন, তাই offer।"
 ],
 [
  "নিজের দুই কারণের জন্য সমুদ্র আর শহর মনে রাখো। আগে সামুদ্রিক প্রাণীর ক্ষতি, পরে ড্রেন বন্ধ হয়ে বন্যা।",
  "Despite these concerns দিয়ে নিজের মতে ফেরো। Firstly-এর পর ব্যাখ্যা ও উদাহরণ, Secondly-এর পর When দিয়ে পরিস্থিতি, তারপর As a result।",
  "pass",
  "passes",
  "cannot-এর পর base verb লাগে।"
 ],
 [
  "বেশি খরচ ও সুবিধা হারানো মেনে নিয়েও নিষেধাজ্ঞার পক্ষে থাকো। শেষে বর্জ্য ও বন্যা কমার কথা বলো।",
  "দুটি উদ্বেগ একসঙ্গে বলে are fair concerns। তারপর I still believe that। This helps-এর পরে reduce আর prevent একই রূপে রাখো।",
  "prevent",
  "prevents",
  "reduce-এর সঙ্গে একই রূপে prevent বসে।"
 ],
 [
  "স্কুল শুরু হবে খুব ছোট বয়সে, নাকি সাত বছর বয়সে? প্রথম বাক্যে দুই মত, দ্বিতীয় বাক্যে তোমার পছন্দ ও কারণ দাও।",
  "whether … or whether দিয়ে দুটো মত বলো। While দিয়ে আগে শুরুর সুবিধা মেনে নিয়ে I believe that-এর পরে সাত বছর বেছে নেওয়ার কারণ বলো।",
  "start",
  "starting",
  "whether-এর পরে পূর্ণ বক্তব্য আছে। should-এর পরে base verb লাগে।"
 ],
 [
  "আগে স্কুল শুরুর পক্ষে বলো। পড়া ও সংখ্যা শেখা → চার বছরের শিশুর উদাহরণ → পড়ার চাপের সীমাবদ্ধতা।",
  "On the one hand দিয়ে প্রথম পক্ষ ধরো। support-এর পরে starting, কিন্তু helps them-এর পরে perform। However দিয়ে সীমাবদ্ধতা বলো।",
  "starting",
  "start",
  "support-এর object হিসেবে কাজের নাম, তাই starting।"
 ],
 [
  "এবার সাত বছরে শুরুর পক্ষে বলো। খেলার সময় → পড়ার প্রস্তুতি → ফিনল্যান্ডের উদাহরণ → শেখার আনন্দ।",
  "On the other hand দিয়ে পক্ষ বদলাও। In practice, when দিয়ে বাস্তব অভিজ্ঞতা বলো। Finland-এর পর where দিয়ে সেখানকার উদাহরণ দাও।",
  "where",
  "when",
  "Finland জায়গার নাম। সেখানে কী ঘটে বোঝাতে where।"
 ],
 [
  "আগে শুরুর সুবিধা মেনে নাও। তারপর দেরিতে শুরু করলে শেখার আগ্রহ কীভাবে টেকে বলো।",
  "although-এর পরে প্রথম পক্ষের সুবিধা, I still believe that-এর পরে নিজের মত। Since দিয়ে কারণ আর better for দিয়ে কাদের লাভ বোঝাও।",
  "teaches",
  "teach",
  "starting early একটি কাজ, তাই teaches।"
 ],
 [
  "বিদেশে পড়ার প্রবণতা → খরচ ও বাড়ির জন্য মন খারাপ → শিক্ষা আর চাকরির সুযোগ কেন বেশি গুরুত্বপূর্ণ।",
  "common for-এর পর কারা, তারপর to + base verb। such as-এর পরে দুটি অসুবিধার নাম দাও। outweigh them-এ them হলো অসুবিধাগুলো।",
  "study",
  "studying",
  "for young people to-এর পরে মূল ক্রিয়া study।"
 ],
 [
  "প্রথম অসুবিধা খরচ, দ্বিতীয়টি একাকিত্ব। শেষে বৃত্তি ও বিশ্ববিদ্যালয়ের সহায়তা দিয়ে দুটি অসুবিধা কমাও।",
  "Introduction-এ to study ছিল। এখন পড়তে যাওয়াটাই subject, তাই studying abroad has। may-এর পরে affect বসে।",
  "affect",
  "affects",
  "may-এর পর base verb লাগে।"
 ],
 [
  "প্রথম লাভ ভালো শিক্ষা, যার উদাহরণ বিদেশের ল্যাবে প্রশিক্ষণ। দ্বিতীয় লাভ ভাষা ও সংস্কৃতি শেখা।",
  "Despite these drawbacks দিয়ে সুবিধায় ফেরো। প্রথম সুবিধায় which means দিয়ে ফল বোঝাও। দ্বিতীয়টির পরে When দিয়ে পরিস্থিতি দেখাও।",
  "helps",
  "help",
  "living in another country একটিই কাজ, তাই helps।"
 ],
 [
  "খরচ আর একাকিত্বের পরেও লাভ বেশি কেন বলো। যোগ্যতা ও জীবনদক্ষতা শিক্ষার্থী আর দেশের কী কাজে লাগে তা দিয়ে শেষ করো।",
  "can lead to-এর পরে ফলের নাম দাও। It helps young people-এর পরে gain ও build পাশাপাশি বসবে।",
  "build",
  "building",
  "gain-এর সঙ্গে একই রূপে build বসে।"
 ],
 [
  "সমুদ্রে প্লাস্টিক দূষণ → ক্ষতিগ্রস্ত প্রাণী ও মানুষ → দুটি কারণ → দুটি সমাধান।",
  "affecting-এর পরে ক্ষতিগ্রস্তদের নাম। because of দিয়ে কারণের নাম, through দিয়ে সমাধানের নাম বলো।",
  "has",
  "have",
  "subject হলো pollution। কাছের oceans দেখে have বসিও না।"
 ],
 [
  "প্রথম কারণ সস্তা প্লাস্টিকের ব্যাপক ব্যবহার। দ্বিতীয় কারণ বর্জ্য সংগ্রহের ঘাটতি। নদী থেকে সাগরে যাওয়ার পথ বোঝাও।",
  "The first cause is that-এর পরে সম্পূর্ণ বক্তব্য দাও। because দিয়ে কারণ ও so দিয়ে ফল জোড়ো। দ্বিতীয় কারণের পরে When দিয়ে ঘটনা বোঝাও।",
  "are",
  "is",
  "two main causes বহুবচন।"
 ],
 [
  "সরকার প্লাস্টিকের ব্যবহার কমাবে, স্থানীয় কর্তৃপক্ষ সংগ্রহ ও পুনর্ব্যবহার উন্নত করবে।",
  "Fortunately দিয়ে সমাধানে যাও। for governments to ban এবং for local councils to improve একই ছক। so that দিয়ে উদ্দেশ্য দাও।",
  "ban",
  "banning",
  "for + কর্তা + to + base verb। এখানে ban হবে।"
 ],
 [
  "দুই কারণ ফিরিয়ে আনো। ব্যবস্থা নিলে কার উপকার হবে বলো। ব্যবস্থা না নিলে কী হবে, সেই সতর্কতায় শেষ করো।",
  "is mainly caused by-এর পরে কারণ দাও। if অংশে present simple, ফলে will + base verb। Without such action দিয়ে ঝুঁকি বলো।",
  "get",
  "gets",
  "is likely to-এর পরে base verb লাগে।"
 ]
];

function lessonQuestions(p,note){
 const [, ,correct,other,why]=note;
 const text=p.lines.map(line=>{
  const holder=document.createElement('div');
  holder.innerHTML=line.text;
  return holder.textContent;
 });
 const word=new RegExp('\\b'+correct+'\\b');
 const source=text.find(line=>word.test(line));
 const tests=[];
 if(source)tests.push([source.replace(word,'___'),correct,other,why]);
 const jobs=cues[type][part].split('|');
 text.forEach((sentence,i)=>{
  const next=(i+1)%text.length;
  const lead=s=>s.split(/\s+/).slice(0,6).join(' ');
  tests.push(['টেমপ্লেটের '+(i+1)+' নম্বর বাক্য কীভাবে শুরু হবে? '+jobs[i],lead(sentence),lead(text[next]),sentence+' — '+p.lines[i].bn]);
 });
 return tests;
}
function grammar(a){
 const box=document.createElement('section');box.className='card grammar';
 const p=a.parts[part],slots=[...p.text.matchAll(/<mark>(.*?)<\/mark>/g)];
 const values=p.lines.flatMap(l=>[...l.text.matchAll(/<mark>(.*?)<\/mark>/g)].map(m=>m[1]));
 const note=notes[4*type+part],tests=lessonQuestions(p,note);
 box.innerHTML='<h2>'+names[type]+' · '+labels[part]+'</h2><p>'+note[1]+'</p><details class="slots"><summary>'+names[type]+' · '+labels[part]+' · '+slots.length+'টি ঘরের ব্যাখ্যা</summary></details><details class="quick"><summary>ছোট পরীক্ষা · '+names[type]+' · '+labels[part]+' · '+tests.length+'টি প্রশ্ন</summary></details>';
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
  const [sentence,right,wrong,why]=tests[q];
  const [a,b]=Math.random()<.5?[right,wrong]:[wrong,right];
  area.innerHTML='<small>'+(q+1)+' / '+tests.length+'</small><strong>'+sentence+'</strong><div class="steps"></div><div role="status"></div>';
  quiz.append(area);
  for(const option of [a,b])button(area.querySelector('.steps'),option,()=>{
   const status=area.lastChild;
   status.textContent=option===right?'ঠিক হয়েছে। '+why:'আবার চেষ্টা করো। '+(q===0?'ঘরের আগের শব্দটা দেখো।':'বাক্যটি কী কাজ করছে খেয়াল করো।');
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
