'use strict';
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const num = n=>String(n).padStart(2,'0');
const esc = t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function fmt(t){
 return esc(t).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\{([^{}]+)\}/g,'<sub>$1</sub>').replace(/\^\[([^\]]+)\]/g,'<sup>$1</sup>');
}
const main=$('main'), side=$('#side'), modal=$('#modal');
const storageKey='thermo-review:course-v1';
let saved=true;
let state={current:1,done:[],marks:[],answers:{}};
try{
 const read=JSON.parse(localStorage.getItem(storageKey));
 if(read && course[read.current-1] && Array.isArray(read.done) && Array.isArray(read.marks) && read.answers) state=read;
}catch{saved=false}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(state));saved=true}catch{saved=false}
}
let toastTimer;
function toast(message){
 const box=$('#toast');box.textContent=message;box.classList.add('on');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('on'),2300);
}
const tabs=[['book','知识讲解'],['pen','分步例题'],['quiz','随堂自测'],['link','关联资料']];
const pages=[['learn','book','课程学习'],['formula','formula','公式速查'],['gallery','image','原题图库'],['library','folder','课件资料']];
let page,tab,active,expanded=new Set([course[state.current-1].ch]),group=0,filter=0,viewer=null,returnTo=null;
const url=(id,t=0)=>'#learn/'+id+'/'+t;
const current=()=>course[state.current-1];
const own=(l)=>state.answers[l.id]||{};
const allQs=assignments.flatMap((g,a)=>g.map((q,i)=>({...q,a,n:i+1})));
const nth=(a,n)=>allQs[a*12+n-1];
const pdfOrder=Object.keys(books).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
const local=file=>'./'+file.split('/').map(encodeURIComponent).join('/');
const tag=(label,ic='info')=>'<div class="note">'+icon(ic,17)+'<span>'+label+'</span></div>';
const star=(id)=>state.marks.includes(id);
const finished=(id)=>state.done.includes(id);
const markButton=(id)=>`<button data-act="star" data-id="${id}" class="bookmark ${star(id)?'saved':''}" aria-pressed="${star(id)}">${icon('mark',17)}${star(id)?'已收藏':'收藏本节'}</button>`;
const pageLinks=pages.map(([id,i,name])=>`<a href="#${id}" data-page="${id}">${icon(i,19)}${name}</a>`).join('');
$('#nav').innerHTML=pageLinks;
$('.search').innerHTML=icon('search')+'<span>搜索知识点、公式</span><kbd>/</kbd>';
$('[data-act="marks"]').innerHTML=icon('mark',22);$('#menu').innerHTML=icon('menu',24);$('#up').innerHTML=icon('up',22);
function renderSide(){
 const done=state.done.length,percentage=Math.round(100*done/course.length);
 const scroll=side.scrollTop;
 side.innerHTML=`<div class="sidecard progress">
  <div class="between"><b>学习进度</b><strong>${percentage}%</strong><button class="iconbtn hide-side" data-act="menu" aria-label="关闭目录">${icon('close')}</button></div>
  <progress max="${course.length}" value="${done}" aria-label="学习进度"></progress>
  <div class="between"><span>已完成 <b>${done}</b> / ${course.length} 节</span><button class="link" data-act="history">学习记录${icon('right',14)}</button></div>
 </div>
 <div class="sidecard chapters"><div class="between subhead"><b>课程目录</b><button class="iconbtn" data-act="fold" title="${expanded.size?'全部收起':'全部展开'}" aria-label="${expanded.size?'全部收起':'全部展开'}">${icon(expanded.size?'fold':'list',19)}</button></div>
 ${chapters.map((ch,i)=>{
  let n=i+1,selected=active.ch===n && page==='learn',open=expanded.has(n),list=course.filter(l=>l.ch===n);
  return `<div class="chapter${selected?' selected':''}"><button class="chapterBtn" data-act="chapter" data-id="${n}" aria-expanded="${open}">
    <span class="index">${list.every(l=>finished(l.id))?icon('done',17):num(n)}</span>${ch}${icon('down',16)}</button>
    <div class="branch" ${open?'':'hidden'}>${list.map(l=>`<a href="${url(l.id)}" ${selected&&active.id===l.id?'aria-current="page"':''}><i class="${finished(l.id)?'complete':''}">${finished(l.id)?icon('check',11):''}</i>${l.title}</a>`).join('')}</div></div>`
 }).join('')}</div>
 <div class="status">${icon(saved?'offline':'warn',16)}${saved?'离线可用 · 进度保存在此浏览器':'存储不可用 · 仅本次打开有效'}</div>`;
 side.scrollTop=scroll;
}
function drawer(open){
 document.body.classList.toggle('showMenu',open);$('#shade').hidden=!open;
 $('#menu').setAttribute('aria-expanded',String(open));
 if(open) $('.hide-side').focus(); else if(side.contains(document.activeElement))$('#menu').focus();
}
function render(){
 drawer(false);
 if(modal.open)modal.close();
 let [route,p,t]=location.hash.slice(1).split('/');
 page=pages.some(r=>r[0]===route)?route:'learn';
 tab=Number.isInteger(+t)&&tabs[+t]?+t:0;
 active=page==='learn'&&course[+p-1]?course[+p-1]:current();
 if(page==='learn'){
  if(active.id!==state.current)expanded=new Set();
  expanded.add(active.ch); state.current=active.id;save();
 }
 if(page==='gallery'&&p&&assignments[+p])group=+p;
 $$('#nav a').forEach(a=>a.dataset.page===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=(page==='learn'?active.title+' · '+tabs[tab][1]:pages.find(r=>r[0]===page)[2])+' | 工程热力学';
 renderSide();
 main.innerHTML=({learn:lessonPage,formula:symbolPage,library:libraryPage,gallery:galleryPage})[page]();
 if(page==='learn'&&tab===0) updateLab();
 if(page==='learn'&&tab===2) fillQuiz();
 if(page==='formula') filterEquations();
 if(page==='library') filterBooks();
 window.scrollTo(0,0);
 const here=$('.branch [aria-current]',side);
 if(here && here.offsetTop>side.clientHeight-50)side.scrollTop=here.offsetTop-side.clientHeight/2;
 if(here && here.offsetTop<side.scrollTop)side.scrollTop=0;
}
function lessonPage(){
 const l=active;
 return `<section class="hero">
   <div class="heroText"><div class="eyebrow">第 ${num(l.ch)} 章<span></span>${chapters[l.ch-1]}</div>
   <h1>${l.title}</h1><p>${l.lead}</p>
   <div class="meta"><span>${icon('clock',16)}约 ${l.minutes} 分钟</span><span>${icon('pen',16)}1 道例题</span><span>${icon('quiz',16)}2 道自测</span></div></div>
   <button class="artZoom" data-act="diagram" aria-label="放大本节示意图" title="放大示意图">${heroArt(l)}</button>
  </section>
  <article class="paper">
   <div class="paperNav"><nav aria-label="本节内容">${tabs.map(([ic,name],i)=>`<a href="${url(l.id,i)}" ${tab===i?'aria-current="page"':''}>${icon(ic)}${name}</a>`).join('')}</nav>${markButton(l.id)}</div>
   <section class="lesson">${[explain,example,quizPage,resources][tab](l)}</section>
   <div class="footer">
    ${l.id>1?`<a class="btn prev" href="${url(l.id-1)}">${icon('left',16)}上一节</a>`:'<span></span>'}
    <button data-act="complete" class="btn ${finished(l.id)?'checked':''}" aria-pressed="${finished(l.id)}">${icon('done')}${finished(l.id)?'已学完':'标记学完'}</button>
    ${l.id<course.length?`<a href="${url(l.id+1)}" class="btn primary">下一节${icon('right',16)}</a>`:'<button data-act="history" class="btn primary">学习记录</button>'}
   </div>
  </article>
  <div class="footnote">第 ${l.id} / ${course.length} 节 · ${l.id<course.length?'下一节　'+course[l.id].title:'已到最后一节，可在学习记录中回顾错题'}</div>`
}
function heading(txt){return '<h2>'+txt+'</h2>'}
function callout(title,desc,warn=false){return `<div class="callout ${warn?'warning':''}">${icon(warn?'warn':'bulb',20)}<div><b>${title}</b><p>${fmt(desc)}</p></div></div>`}
function nextTab(i){return `<div class="stepLink"><a class="link" href="${url(active.id,i)}">${['回到知识讲解','查看分步例题','开始随堂自测','查看关联资料'][i]}${icon('arrow',17)}</a></div>`}
const cases=[
 ['开口系统','敞口热水杯','质量与能量均可交换','热水蒸发时，水蒸气穿过杯口。杯中的水还能通过杯壁向外传热。选杯内空间为控制体，水蒸气离开就计作质量流出。'],
 ['闭口系统','密封玻璃罐','只允许能量交换','罐内的水即使蒸发，水蒸气也留在罐里。玻璃能导热，所以罐内全部物质可以降温，质量保持不变。'],
 ['孤立系统','理想保温瓶','质量与能量均不交换','假想瓶子完全密封、刚性、绝热且没有其他功输入。真实保温瓶会缓慢漏热，只能在短时间内作近似。']
];
function casesBlock(){
 return `<h3 class="caseTitle">三种常见的热力系统<span>点击图示查看说明</span></h3>
 <div class="cases">${cases.map(([title,label,desc],i)=>`<button data-act="case" data-id="${i}" aria-expanded="false">${systemArt(i)}<b>${title}</b><span>${label}</span><small>${desc}</small></button>`).join('')}</div><div id="caseInfo" class="caseInfo" aria-live="polite" hidden></div>`
}
const labs={
 3:['恒压膨胀的面积','末体积 V₂',.1,.6,.01,.4,'m³',x=>['恒定外压 150 kPa，初体积 0.20 m³。图中阴影表示边界功的大小。','W = '+(150*(x-.2)).toFixed(1)+' kJ，'+(x>.2?'膨胀做正功':x<.2?'压缩做负功':'体积不变，边界功为零'),`<svg class="plot" viewBox="0 0 330 136" role="img" aria-label="等压过程的体积变化"><path d="M32 9v102h280" stroke="#5c726f" fill="none"/><path d="m120 40H${32+x*440}V111H120Z" fill="${x>=.2?'#98e0ca':'#ffcd88'}"/><path d="M32 40H305" stroke="#0b8678" stroke-dasharray="3 4"/><circle cx="${32+x*440}" cy="40" r="4" fill="#0b8678"/><text x="12" y="16">p</text><text x="310" y="125">V</text><text x="107" y="129">0.20</text><text x="${20+x*440}" y="30">${x.toFixed(2)}</text></svg>`]],
 4:['刚性容器中的空气','绝对温度',200,600,5,300,'K',x=>['密闭罐体积固定，初态为 300 K、100 kPa。','新压力 p₂ = 100 × T₂/300 ≈ '+(x/3).toFixed(1)+' kPa']],
 5:['在饱和表的两端之间移动','干度 x',0,1,.01,.25,'',x=>['2 bar 下，饱和液焓 504.7 kJ/kg，饱和汽焓 2706.3 kJ/kg。','h = 504.7 + x × 2201.6 = '+(504.7+x*2201.6).toFixed(1)+' kJ/kg，蒸汽占质量的 '+Math.round(x*100)+'%。']],
 10:['热源温度与效率上限','热源温度',301,1200,1,600,'K',x=>['冷源恒为 300 K，升高热源温度，观察效率上限。','卡诺效率 = '+(100*(1-300/x)).toFixed(1)+'%']],
 18:['每消耗一份功能搬多少热量','冷端温度',235,295,1,270,'K',x=>['理想逆卡诺制冷机，热端保持 310 K。','制冷 COP = '+(x/(310-x)).toFixed(2)+'，供热 COP = '+(310/(310-x)).toFixed(2)]],
 23:['改变流速，观察总温','气流速度',0,680,5,175,'m/s',x=>['空气静温为 288 K，γ = 1.4，声速约 340.2 m/s。','Ma ≈ '+(x/340.17).toFixed(2)+'，总温约 '+(288+x*x/2009).toFixed(1)+' K']],
 24:['降低渐缩喷管的背压','背压',50,400,5,300,'kPa',x=>['理想空气，总压 400 kPa，临界压力约 211.3 kPa。',x<=211.3?'已壅塞，出口静压约 211.3 kPa，流量达到上限。':x<400?'未壅塞，出口静压为 '+x+' kPa。':'无压差，气体没有流动。']]
};
function labBlock(l){
 if(!labs[l.id])return '';
 const [title,label,min,max,step,value]=labs[l.id];
 return `<div class="lab"><h3>${icon('layers')}动手试一试 · ${title}</h3><div id="labTip"></div><label for="slider">${label}<output for="slider" id="labValue"></output></label><input type="range" id="slider" min="${min}" max="${max}" value="${value}" step="${step}"><div id="labResult"></div></div>`
}
function updateLab(){
 const range=$('#slider');if(!range)return;
 const lab=labs[active.id],x=+range.value,[tip,result,plot]=lab[7](x);
 $('#labValue').textContent=x+' '+lab[6];$('#labTip').innerHTML=tip+(plot||'');$('#labResult').textContent=result;
}
function explain(l){
 const [title,help,more]=reading[l.id-1];
 return `${heading(l.heading)}<p>${fmt(l.intro)}</p>
 ${l.id===1?casesBlock():''}<p>${fmt(l.detail)}</p>
 ${heading('核心公式与符号')}<div class="symbolPrompt">点公式中的字母，查看单位和用法。<a href="#formula/letters">查全部字母${icon('right',15)}</a></div>${equations(l)}
 <div class="reading"><b>${title}</b><p>${fmt(help)}</p></div>
 ${symbolTable(l)}
 ${callout('适用条件',l.scope)}${callout('常见误区',l.trap,true)}${labBlock(l)}
 <details class="more"><summary>再学一点 · ${l.title}</summary><p>${fmt(more)}</p></details>
 ${nextTab(1)}`
}
function example(l){
 return `${heading('分步例题')}<p class="question">${fmt(l.example)}</p>
 <details class="exampleSymbols"><summary>本题公式与字母含义</summary>${equations(l)}<p>${fmt(l.scope)}</p></details>
 <div class="steps">${l.steps.map(([title,desc],i)=>`<section><b>${i+1}</b><div><h3>${title}</h3><p>${fmt(desc)}</p></div></section>`).join('')}</div>
 ${nextTab(2)}`
}
function quizPage(l){
 return `${heading('随堂自测')}<div class="between quizHeader"><span>原创单选题 · 选择后查看解析</span><button class="link" data-act="retry">${icon('refresh',16)}重新练习</button></div>
 <div id="questions"></div><div id="score" role="status"></div>${nextTab(3)}`
}
function fillQuiz(){
 const chosen=own(active);
 $('#questions').innerHTML=active.quiz.map(({question,options,why,correct},i)=>{
 let pick=chosen[i],has=Number.isInteger(pick),ok=pick===correct;
 return `<section class="qBlock"><h3>${i+1}. ${fmt(question)}</h3>
 ${options.map((opt,j)=>`<button class="option ${has&&correct===j?'good':has&&j===pick?'bad':''}" data-act="answer" data-id="${i}" data-n="${j}" aria-pressed="${j===pick}" ${has?'disabled':''}><b>${'ABC'[j]}</b>${fmt(opt)}${has&&(j===pick||j===correct)?icon(j===correct?'check':'close'):''}</button>`).join('')}
 ${has?callout((ok?'回答正确':'再想一想')+' · 正确选项 '+'ABC'[correct],why,!ok):''}</section>`
 }).join('');
 const answered=Object.keys(chosen).length,score=active.quiz.filter((q,i)=>q.correct===chosen[i]).length;
 $('#score').textContent=answered===2?'本节答对 '+score+' / 2 题。'+(score===2?'可以标记学完了。':'回看解析后，可以重新练习。'):'已作答 '+answered+' / 2 题';
}
function refLink(id,range){
 const b=books[id],href=local(b.file)+(range?'#page='+range.split('-')[0]:'');
 return `<a class="fileRow" href="${href}" target="_blank" rel="noopener"><i>${icon('file',20)}</i><div><b>${id==='A'?'附录信息2025':b.file.split('/').pop().slice(0,-4)}<small>${range?'第 '+range.replace('-','–')+' 页':b.pages+' 页'}</small></b><span>${b.title}</span></div>${icon('external',17)}</a>`
}
const missing='<b>Lecture_10 正课未找到，Lecture_10P 已存。</b> 气体动力循环可结合 Lecture_9 和 Lecture_11 复习。';
const sourceTip='页码按 PDF 文件顺序标注。部分阅读器会从首页打开，请按标注翻页。Lecture_1 和 1P 的原页可顺时针旋转 90° 阅读。';
const assignmentTip='仅浏览本地原图。部分截图自带批改或手写内容，未核实全部截止时间。本系统不解答或提交原作业。';
function resources(l){
 const relevant=l.id===9?[nth(2,2),nth(2,3)]:allQs.filter(q=>q.lesson===l.id);
 return `${heading('课件原页')}${l.ch===5?tag(missing):''}
 <div class="files">${l.refs.map(r=>refLink(...r)).join('')}</div><p class="muted">${sourceTip}</p>
 ${heading(l.id===9?'对照练习 · 辨别稳流条件':'相关原题')}${l.id===9?'<p>本节充气练习见 5P。下面两题可用来对照稳流假设，思考储罐充气时哪些条件发生了变化。</p>':''}${relevant.length?`<p class="muted">${assignmentTip}</p><div class="related">${relevant.map(q=>`<button data-act="photo" data-a="${q.a}" data-id="${q.n}"><small>Assignment ${q.a} · Q${num(q.n)}</small>${q.topic}${icon('image',16)}</button>`).join('')}</div>`:'<p>该小节没有独立题图，建议先练习本节例题，再按章节查找相近主题。</p>'}
 <div class="stepLink"><a class="link" href="#gallery/${relevant[0]?.a??2}">打开原题图库${icon('arrow',17)}</a></div>`
}
function panelTitle(title,desc){
 return `<div class="panelTitle"><h1>${title}</h1><p>${desc}</p></div>`
}
const selectChapter=()=>`<select id="selectChapter" aria-label="按章节筛选"><option value="0">全部章节</option>${chapters.map((c,i)=>`<option value="${i+1}" ${filter===i+1?'selected':''}>${num(i+1)} ${c}</option>`).join('')}</select>`;
function findBox(text,id){return `<label class="find">${icon('search',19)}<input type="search" id="${id}" aria-label="${text}" placeholder="${text}" autocomplete="off"></label>`}
const empty=txt=>`<div class="empty">${icon('book',32)}${txt}</div>`;
const normalize=t=>String(t).normalize('NFKC').toLowerCase().replace(/[\s{}^\[\]*_–-]/g,'');
function matches(l,q){return normalize([l.title,chapters[l.ch-1],l.lead,l.intro,l.detail,l.scope,l.trap,l.formula.join(''),l.terms.flat().join(''),symbolGuide[l.id-1].terms.map(t=>t.name).join(' '),l.example,reading[l.id-1].join(''),l.refs.map(r=>r[0]==='A'?'附录':'Lecture'+r[0]).join(' ')].join('')).includes(q)}
function filterEquations(){
 if($('#eqList').dataset.mode==='letters')return letterResults();
 const q=normalize($('#eqFind').value);
 $('#eqList').innerHTML=course.filter(l=>(!filter||l.ch===filter)&&matches(l,q)).map(l=>`<div class="eqRow"><a class="between" href="${url(l.id)}"><b><small>${num(l.ch)}</small>${l.title}</b>${icon('right')}</a>${equations(l)}
 <details><summary>适用条件</summary><p>${fmt(l.scope)}</p></details></div>`).join('')||empty('没有找到相关公式，请换个关键词。');
}
function libraryPage(){
 return `<article class="paper panel">${panelTitle('课件资料','27 份正课与习题课 PDF · 1 份附录 · 共 785 页')}
 ${tag(missing)}<div class="bar">${findBox('搜索文件名或课件主题','bookFind')}<select id="bookType" aria-label="课件类型"><option value="all">全部课件</option><option value="main">正课</option><option value="practice">习题课</option><option value="appendix">附录</option></select></div>
 <div id="bookList" class="files"></div>
 <p class="muted">${sourceTip}</p>
 ${heading('附录快速定位')}<div class="related">${[['常用符号与常数','1-2'],['基本公式与循环','3-8'],['燃烧与气流','9-10'],['实际气体与偏导','10-12'],['饱和表 · 按温度','14-15'],['饱和表 · 按压力','16-24'],['过热蒸汽表','25-29'],['超临界蒸汽表','30']].map(([name,r])=>`<a target="_blank" rel="noopener" href="${local(books.A.file)}#page=${r.split('-')[0]}"><small>第 ${r.replace('-','–')} 页</small>${name}${icon('external',16)}</a>`).join('')}</div></article>`
}
function filterBooks(){
 const t=$('#bookType').value,q=normalize($('#bookFind').value);
 $('#bookList').innerHTML=pdfOrder.filter(id=>(t==='all'||(id==='A'?'appendix':id.includes('P')?'practice':'main')===t)&&normalize(books[id].file+books[id].title).includes(q)).map(id=>refLink(id)).join('')||empty('没有匹配的课件。');
}
const topics=['基本概念与功','气体与蒸汽性质','第一定律和稳流','热力过程','第二定律与熵','㶲与压缩机','蒸汽动力循环','混合物与湿空气','活塞式动力循环','其他气体循环','制冷循环','燃烧与热值','可压缩流动','实际气体与一般关系式'];
function galleryPage(){
 const qs=allQs.filter(q=>q.a===group);
 return `<article class="paper panel">${panelTitle('原题图库','Assignment 0–13 · 168 道原题 · 178 张原始截图')}${tag(assignmentTip)}
 <nav class="groups" aria-label="选择作业组">${topics.map((t,i)=>`<a href="#gallery/${i}" title="Assignment ${i} · ${t}" aria-label="Assignment ${i}" ${i===group?'aria-current="page"':''}>${num(i)}</a>`).join('')}</nav>
 ${heading('Assignment '+group+' · '+topics[group])}
 <div class="thumbs">${qs.map(q=>`<button data-act="photo" data-a="${group}" data-id="${q.n}"><span><img loading="lazy" src="${local(q.imgs[0])}" alt="Assignment ${group} 第 ${q.n} 题截图">${q.imgs.length>1?'<i>'+q.imgs.length+' 张</i>':''}</span><b><small>Q${num(q.n)}</small>${q.topic}</b></button>`).join('')}</div>
 </article>`
}
function openModal(title,content,cls=''){
 if(!modal.open)returnTo=document.activeElement;
 modal.className=cls;
 modal.innerHTML=`<div class="dialogHead"><h2 id="dialogTitle">${title}</h2><button class="iconbtn" data-act="close" aria-label="关闭">${icon('close',22)}</button></div>${content}`;
 if(!modal.open) modal.showModal();
 document.body.classList.add('modalOpen');
}
function showPhoto(a,n,j=0){
 const q=nth(a,n),file=q.imgs[j],idx=a*12+n-1;
 viewer={q,j,idx,scale:1,angle:0};
 openModal(`Assignment ${a} · Q${num(n)}　${q.topic}`,`
 <div class="photoBar"><div class="photoControls"><button class="iconbtn" title="缩小" aria-label="缩小" data-act="minus">${icon('minus')}</button><span id="ratio">100%</span><button class="iconbtn" title="放大" aria-label="放大" data-act="plus">${icon('plus')}</button>
 <button class="iconbtn" title="适应窗口" aria-label="适应窗口" data-act="fit">${icon('fit')}</button><button class="iconbtn" title="旋转" aria-label="旋转" data-act="rotate">${icon('rotate')}</button></div>
 <a target="_blank" rel="noopener" href="${local(file)}" class="link">打开原图${icon('external',15)}</a></div>
 <div class="photoStage" tabindex="0"><div class="canvas"><img draggable="false" alt="${esc(file.split('/').pop())}"></div></div>
 <div class="photoNav"><button class="btn" data-act="previous" ${!idx?'disabled':''}>${icon('left',15)}上一题</button>
 ${q.imgs.length>1?`<div class="miniTabs">${q.imgs.map((_,k)=>`<button data-act="subimage" data-id="${k}" aria-pressed="${j===k}">${k+1}</button>`).join('')}</div>`:'<span>'+n+' / 12</span>'}
 <button class="btn" data-act="next" ${idx===allQs.length-1?'disabled':''}>下一题${icon('right',15)}</button></div>
 <div class="photoFoot"><a href="${url(q.lesson)}" class="link">${icon('book',16)}${course[q.lesson-1].title}</a>
 ${q.refs.map(f=>`<a class="link" href="${local(f)}" rel="noopener" target="_blank" title="${esc(f)}">${f.includes('L10_Q4')?'原附件 L10_Q4':'原有解答附件'} · ${f.split('.').pop().toUpperCase()}${icon('external',14)}</a>`).join('')}
 <span>${q.imgs.length>1?'图 '+(j+1)+' / '+q.imgs.length+(q.a===1&&q.n>10&&j===1?' · 原手写页':'')+'　':''}← → 切题 · Esc 关闭</span></div>`,'viewer');
 const img=$('.canvas img');
 img.onload=()=>resizePhoto(false);
 img.onerror=()=>{$('.canvas').textContent='未能加载原图，请检查 resource 是否与系统在同一目录。'};
 img.src=local(file);
 const stage=$('.photoStage');
 stage.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  stage.setPointerCapture(e.pointerId);const x=stage.scrollLeft+e.clientX,y=stage.scrollTop+e.clientY;
  stage.onpointermove=ev=>{stage.scrollLeft=x-ev.clientX;stage.scrollTop=y-ev.clientY};
 });
 stage.onlostpointercapture=()=>stage.onpointermove=null;
}
function resizePhoto(preserve=true){
 const stage=$('.photoStage'),img=$('.canvas img'),canvas=$('.canvas');if(!viewer||!img?.naturalWidth)return;
 const x=(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth,y=(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight;
 const turn=viewer.angle%180!==0, w=turn?img.naturalHeight:img.naturalWidth,h=turn?img.naturalWidth:img.naturalHeight;
 const s=Math.min(1,(stage.clientWidth-24)/w,(stage.clientHeight-24)/h)*viewer.scale;
 canvas.style.width=Math.max(stage.clientWidth,w*s+24)+'px';canvas.style.height=Math.max(stage.clientHeight,h*s+24)+'px';
 img.style.width=img.naturalWidth*s+'px'; img.style.transform='translate(-50%, -50%) rotate('+viewer.angle+'deg)';
 $('#ratio').textContent=Math.round(viewer.scale*100)+'%';
 stage.scrollLeft=preserve?stage.scrollWidth*x-stage.clientWidth/2:0;stage.scrollTop=preserve?stage.scrollHeight*y-stage.clientHeight/2:0;
}
function nextPhoto(d){
 const q=allQs[viewer.idx+d];if(q)showPhoto(q.a,q.n);
}
function resultLink(l,txt=''){
 return `<a class="result" href="${url(l.id)}">${icon(finished(l.id)?'done':'book')}<div>${l.title}<small>${txt||'第 '+num(l.ch)+' 章 · '+chapters[l.ch-1]}</small></div>${icon('right')}</a>`
}
function searchPanel(){
 openModal('全站搜索',findBox('搜索知识点、公式、课件或题目主题','globalFind')+'<div class="dialogBody" id="results"></div>','searchPanel');
 $('#globalFind').focus();runSearch();
}
function runSearch(){
 const q=normalize($('#globalFind').value),div=$('#results');
 if(!q){
  div.innerHTML='<h3>常用关键词</h3><div class="suggestions">'+['边界功','比热容','干度','熵变','朗肯','湿空气','卡诺','制冷','马赫数'].map(s=>'<button data-act="suggest">'+s+'</button>').join('')+'</div>';
  return;
 }
 const ls=course.filter(l=>matches(l,q)).sort((a,b)=>Number(normalize(b.title).includes(q))-Number(normalize(a.title).includes(q)));
 const files=pdfOrder.filter(k=>normalize(books[k].title+books[k].file).includes(q));
 const qs=allQs.filter(v=>normalize(v.topic+' Assignment '+v.a+' Q'+num(v.n)).includes(q));
 div.innerHTML=(ls.length?'<h3>课程 · '+ls.length+'</h3>'+ls.map(l=>resultLink(l)).join(''):'')+(files.length?'<h3>课件 · '+files.length+'</h3>'+files.map(k=>refLink(k)).join(''):'')+
 (qs.length?'<h3>原题 · '+qs.length+'</h3>'+qs.map(v=>`<button class="result" data-act="photo" data-a="${v.a}" data-id="${v.n}">${icon('image')}<div>${v.topic}<small>Assignment ${v.a} · Q${num(v.n)}</small></div>${icon('right')}</button>`).join(''):'')||empty('没有相关结果，请换一个关键词。');
 div.scrollTop=0;
}
function historyPanel(){
 const attempted=course.filter(l=>Object.keys(own(l)).length);
 const wrong=attempted.filter(l=>l.quiz.some((v,i)=>own(l)[i]!==undefined&&own(l)[i]!==v.correct));
 const count=attempted.reduce((s,l)=>s+Object.keys(own(l)).length,0),correct=attempted.reduce((s,l)=>s+l.quiz.filter((q,i)=>own(l)[i]===q.correct).length,0);
 openModal('学习记录',`<div class="dialogBody">
 ${tag(saved?'完成状态、收藏与最近一次作答保存在当前浏览器。清除浏览器数据或移动文件可能使记录失效。':'当前浏览器禁用了本地存储，仅本次打开有效。')}
 <div class="stats"><div>已学完<b>${state.done.length} / 24</b></div><div>已答自测<b>${count} / 48</b></div><div>答对题数<b>${correct} / ${count}</b></div></div>
 <h3>待复习的自测 · ${wrong.length} 节</h3>
 ${wrong.map(l=>resultLink(l,'回看本节自测与解析').replace(url(l.id),url(l.id,2))).join('')||'<p class="muted">暂无错题。</p>'}
 <h3>各章完成情况</h3>${chapters.map((ch,i)=>{const list=course.filter(l=>l.ch===i+1),done=list.filter(l=>finished(l.id)).length;
 return `<a class="result" href="${url((list.find(l=>!finished(l.id))||list[0]).id)}"><div>${num(i+1)}　${ch}</div><span>${done} / ${list.length}</span>${icon('right',16)}</a>`}).join('')}</div>`);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a){
  if(a.classList.contains('skip')){e.preventDefault();main.focus();return}
  if(modal.open)modal.close();drawer(false);
  if(a.hash===location.hash){e.preventDefault();render()}
  return;
 }
 const el=e.target.closest('button[data-act],#shade');if(!el||el.disabled)return;
 const act=el.dataset.act,id=+el.dataset.id;
 switch(act){
 case 'menu':drawer(!document.body.classList.contains('showMenu'));break;
 case 'chapter':
  expanded.has(id)?expanded.delete(id):expanded.add(id);renderSide();
  $('.chapter:nth-of-type('+(id+1)+') button',side)?.focus({preventScroll:true});break;
 case 'fold':expanded=expanded.size?new Set():new Set(chapters.map((_,i)=>i+1));renderSide();break;
 case 'symbol':selectSymbol(el);break;
 case 'lookup':$('#eqFind').value=el.dataset.key;filterEquations();break;
 case 'diagram':{
  const graphic=$('.artZoom svg').cloneNode(true);
  for(const item of graphic.querySelectorAll('[id]'))item.id='zoom-'+item.id;
  const svg=graphic.outerHTML.replaceAll('url(#','url(#zoom-');
  openModal(active.title+' · 图解','<div class="dialogBody"><div class="largeDiagram">'+svg+'</div><p class="caption">'+fmt(active.intro)+'</p></div>','diagramModal');
  break;
 }
 case 'case':{
  const open=el.getAttribute('aria-expanded')==='false';
  $$('.cases button').forEach(b=>b.setAttribute('aria-expanded','false'));
  el.setAttribute('aria-expanded',String(open));
  $('#caseInfo').hidden=!open;$('#caseInfo').textContent=cases[id][3];break;
 }
 case 'complete':{
  const i=active.id;
  state.done=finished(i)?state.done.filter(x=>x!==i):[...state.done,i];save();renderSide();
  el.setAttribute('aria-pressed',String(finished(i)));el.classList.toggle('checked',finished(i));el.innerHTML=icon('done')+(finished(i)?'已学完':'标记学完');
  toast(finished(i)?'本节已学完 · '+state.done.length+' / 24':'已取消学完标记');break;
 }
 case 'star':
  state.marks=star(id)?state.marks.filter(x=>x!==id):[id,...state.marks];save();
  el.outerHTML=markButton(id);toast(star(id)?'已加入我的收藏':'已取消收藏');break;
 case 'answer':{
  if(own(active)[id]!==undefined)break;
  state.answers[active.id]={...own(active),[id]:+el.dataset.n};save();fillQuiz();break;
 }
 case 'retry':delete state.answers[active.id];save();fillQuiz();break;
 case 'history':drawer(false);historyPanel();break;
 case 'marks':openModal('我的收藏','<div class="dialogBody">'+(state.marks.map(id=>resultLink(course[id-1])).join('')||empty('在课程内点击“收藏本节”，即可在这里快速回看。'))+'</div>');break;
 case 'search':searchPanel();break;
 case 'suggest':$('#globalFind').value=el.textContent;runSearch();$('#globalFind').focus();break;
 case 'photo':showPhoto(+el.dataset.a,id);break;
 case 'subimage':showPhoto(viewer.q.a,viewer.q.n,id);break;
 case 'previous':nextPhoto(-1);break;
 case 'next':nextPhoto(1);break;
 case 'plus':case 'minus':viewer.scale=Math.min(6,Math.max(.5,viewer.scale+(act==='plus' ? 0.25 : -0.25)));resizePhoto();break;
 case 'rotate':viewer.angle=(viewer.angle+90)%360;resizePhoto(false);break;
 case 'fit':viewer.scale=1;resizePhoto(false);break;
 case 'close':modal.close();break;
 case 'up':window.scrollTo(0,0);break;
 }
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
modal.addEventListener('close',()=>{
 viewer=null;document.body.classList.remove('modalOpen');modal.innerHTML='';
 if(returnTo?.isConnected)returnTo.focus({preventScroll:true});returnTo=null;
});
document.addEventListener('input',({target:el})=>{
 if(el.id==='globalFind')runSearch();
 if(el.id==='slider')updateLab();
 if(el.id==='eqFind')filterEquations();
 if(el.id==='bookFind')filterBooks();
});
document.addEventListener('change',({target:el})=>{
 if(el.id==='selectChapter'){filter=+el.value;filterEquations()}
 if(el.id==='bookType')filterBooks();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open&&document.body.classList.contains('showMenu'))drawer(false);
 if(viewer){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();nextPhoto(e.key==='ArrowRight'?1:-1)}
  else if(['+','=','-'].includes(e.key)&&!e.ctrlKey)$('[data-act="'+(e.key==='-'?'minus':'plus')+'"]',modal).click();
 }
 if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,select,textarea')){
  e.preventDefault();drawer(false);searchPanel();
 }
});
addEventListener('resize',()=>{if(viewer)resizePhoto();if(innerWidth>900&&document.body.classList.contains('showMenu'))drawer(false)});
addEventListener('scroll',()=>{$('#up').hidden=scrollY<540},{passive:true});
addEventListener('hashchange',render);render();
