const app=document.querySelector('#app')
const year=y=>y==='23'?'Years 2 & 3':'Year '+y
const setName=i=>i===7?'Set A · Year 2':i===6?'Set B · Year 3':'Session '+sessions.find(s=>s[5].includes(i))[0]
let filter='all',query=''
const gear=`<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#a7dbff" stroke-opacity=".2" fill="none"/></pattern></defs><rect width="400" height="300" fill="url(#grid)"/><g transform="translate(213 150)" fill="none" stroke="#95d6ff" stroke-width="1.4">
<circle r="136" stroke-dasharray="6 6"/><circle r="79"/><circle r="46"/><circle r="33"/>${Array.from({length:20},(_,i)=>`<path transform="rotate(${18*i})" d="M-16.27 -102.72 L-10 -104 L-7 -124 H7 L10 -104 L16.27 -102.72"/>`).join('')}
${Array.from({length:8},(_,i)=>`<circle transform="rotate(${45*i})" cy="-62" r="9"/>`).join('')}<path d="M-190 0H180M0 -145V145" stroke-dasharray="14 4 2 4"/><path stroke="#ff984f" stroke-width="3" d="M-97 97A137 137 0 0 1 -97 -97M97 -97A137 137 0 0 1 97 97"/><path d="M-25 -25L-135 -130H-202M25 25L134 130H185" stroke="#ffad73"/></g></svg>`
function home(practice){
app.innerHTML=`<div class="hero"><div>${gear}<small>Mechanical &amp; Aerospace Engineering</small><h1>Placement &amp;<br>Training Hub</h1><p>Bridging engineering fundamentals and industry expectations</p></div></div>
<section id="catalogue"><div class="row"><h2>${practice?'Practice quizzes':'Training sessions'}</h2><input type="search" placeholder="Search topics or cases" aria-label="Search topics or cases"></div><div class="filters">${[['all','All years'],['2','Second year'],['3','Third year']].map(([id,t])=>`<button data-id="${id}">${t}</button>`).join('')}</div><div class="grid"></div></section>`
const input=app.querySelector('input')
input.value=query
function list(){
app.querySelectorAll('[data-id]').forEach(b=>{b.className=filter===b.dataset.id?'active':'';b.setAttribute('aria-pressed',filter===b.dataset.id);b.onclick=()=>{filter=b.dataset.id;list()}})
app.querySelector('.grid').innerHTML=sessions.filter(s=>(filter==='all'||s[1].includes(filter))&&(!practice||+s[0]>=4||s[0].includes('A')||s[0].includes('B'))&&s.join(' ').toLowerCase().includes(query.trim().toLowerCase())).map(([id,y,t,n,c,sets])=>{
const card=(url,kicker,info,action)=>`<a class="card" href="#${url}"><small>${id} · ${kicker}</small><h3>${t}</h3><span>${info}</span><strong>${action}<b>→</b></strong></a>`
return practice?sets.map(i=>card('quiz-'+i,sets.length>1?setName(i):year(y),quizzes[i].length+' questions · '+(i===8?25:30)+' marks','Start quiz')).join(''):card(id,year(y),c.length+' case'+(c.length>1?'s':'')+' · '+(Number(id)<4?'Session 04 review':sets.length>1?'2 quiz sets':quizzes[sets[0]].length+' questions'),'Open session')
}).join('')||'<p>No matches. Try another topic or year.</p>'
}
input.oninput=()=>{query=input.value;list()};list()
}
function lesson(s){
const [id,y,t,n,c,sets]=s
app.innerHTML=`<section class="reader"><div class="row"><a href="#catalogue">← All sessions</a><button onclick="window.print()">Print / Save PDF</button></div><small>Session ${id} · ${year(y)}</small><h1>${t}</h1><article>${n.map(p=>'<p>'+p+'</p>').join('')}</article>
<h2>Case discussion</h2>${c.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
<aside class="sources" id="references"><h2>Sources and further reading</h2>
<p><strong>Class material</strong> · ${sources[id][0]}</p>
<p class="muted">These supporting references were added after the lesson was prepared.</p>
<ul>${sources[id][1].map(([key,topic])=>{const [title,url]=publications[key];return `<li><strong>${topic}</strong><br><a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a></li>`}).join('')}</ul></aside>
<div class="practice"><h2>Test your understanding</h2><p>Self-assessment only. Your score stays on this page.</p>${sets.map(i=>`<a class="btn" href="#quiz-${i}">${setName(i)} · ${quizzes[i].length} questions →</a>`).join('')}</div></section>`
}
function quiz(i){
const [id,y,title]=sessions.find(s=>s[5].includes(i)&&!['01','02','03'].includes(s[0]))
const qs=quizzes[i],points=i===8?1:2
app.innerHTML=`<section class="reader"><a href="#${id}">← Session ${id} notes</a><small>Practice · ${setName(i)}</small><h1>${title}</h1><p>${qs.length} questions × ${points} mark${points===1?'':'s'} · Choose one answer per question. Scores are private and unsaved.</p><p class="muted origin">${quizSource(i)} <a target="_blank" rel="noopener" href="#${id}-references">Session references</a></p><div id="score" role="status"></div><form>${qs.map(([q,opts],j)=>{
const order=[0,1,2,3];for(let k=3;k;k--){const r=Math.floor(Math.random()*(k+1));[order[k],order[r]]=[order[r],order[k]]}
return `<fieldset aria-labelledby="q${j}"><p id="q${j}">${j+1}. ${q}</p>${order.map(k=>`<label><input type="radio" required name="a${j}" value="${k}">${opts[k]}</label>`).join('')}<div></div></fieldset>`
}).join('')}<button class="active">Check answers</button></form><a class="btn" href="#practice">All quizzes</a></section>`
const form=app.querySelector('form')
form.onsubmit=e=>{
e.preventDefault()
if(form.dataset.done){quiz(i);scrollTo(0,0);return}
let total=0
qs.forEach(([,opts,key,why],j)=>{
const ok=Number(form.elements['a'+j].value)===key
total+=ok?points:0
const box=form.querySelectorAll('fieldset')[j]
box.disabled=true
const msg=box.querySelector('div');msg.className=ok?'ok':'bad';msg.textContent=(ok?'Correct. ':'Review this answer. ')+opts[key]+(why?' — '+why:'')
})
form.dataset.done='yes';form.querySelector('button').textContent='Try again'
app.querySelector('#score').textContent='Your score · '+total+' / '+qs.length*points
scrollTo(0,0)
}
}
let closed=[]
onbeforeprint=()=>{closed=[...app.querySelectorAll('details:not([open])')];closed.forEach(d=>d.open=true)}
onafterprint=()=>closed.forEach(d=>d.open=false)
function route(){
const id=location.hash.slice(1),s=sessions.find(x=>x[0]===id.replace(/-references$/,''))
if(s)lesson(s)
else if(/^quiz-\d+$/.test(id)&&quizzes[+id.slice(5)])quiz(+id.slice(5))
else home(id==='practice')
document.title=(app.querySelector('h1').innerText.replace(/\n/g,' '))+' · JJCET'
scrollTo(0,0);if(s&&id.endsWith('-references'))document.querySelector('#references').scrollIntoView();if(['catalogue','practice'].includes(id))document.querySelector('#catalogue').scrollIntoView()
}
onhashchange=route;route()
