function showLesson(name,i){
 const lesson=graphLessons[name], final=document.getElementById('final');
 const overview=final.querySelectorAll('p')[1].innerHTML;
 const isMap=name==='Map';
 const sections=['Overview','Body 1','Body 2'];
 const samples=[overview,...lesson.answers[i]];
 const lead=isMap?'Body 1-এ আগের অবস্থা, Body 2-তে কী বদলেছে':'Body 1-এ শুরুর ধাপ, Body 2-তে বাকি ধাপ ও ফলাফল';
 let panel=document.getElementById('diagramLesson');
 if(!panel){
  panel=document.createElement('section');
  panel.id='diagramLesson';
  document.getElementById('finish').before(panel);
 }
 const model=[lesson.overview,...lesson.templates];
 panel.innerHTML='<details open><summary>Lesson · Overview ও Body 1 &amp; 2</summary><h2>'+lead+'</h2>'+
 model.map((text,k)=>'<h3>'+sections[k]+' · Template</h3><div class="pattern" lang="en">'+highlightGraphTemplate(text)+'</div>').join('')+
 '<ol>'+lesson.tips.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+
 '<h2>নমুনা উত্তর · '+document.getElementById('title').textContent+'</h2>'+
 '<div class="adapt">'+overviewHelp(name,overview)+'</div>'+
 samples.map((text,k)=>'<h3>'+sections[k]+'</h3><div class="model" lang="en">'+text+'</div>').join('')+'</details>';
 final.insertAdjacentHTML('beforeend',lesson.answers[i].map((text,k)=>'<h3>Body '+(k+1)+'</h3><p>'+text+'</p>').join(''));
}
