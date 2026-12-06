{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),lerp=(a,b,t)=>a+(b-a)*t;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prog=(el)=>{const r=el.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};

// ---------- content
$('#mqTrack').innerHTML='<span>길티 바이 디폴트는 가상의 단체입니다.</span><i>Guilty by Default is a fictional organization.</i>'.repeat(8);
$('#simg').innerHTML=[['g','통제를 벗어난 AI — 관제 화면 경고'],['','응보 · 수습 · 변화 — 법정과 사과'],['b','AI 프레임워크·피드백 루프'],['','인간중심적 기준 — 회의실의 사람들'],['g','비인간 주체 — 로봇의 정면'],['w','선언 — 연대 운동의 집회']].map(([t,c],i)=>`<div class="ph ${t}${i?'':' on'}"><b>IMAGE ${i+1}</b>${c}</div>`).join('');
$('#strip').innerHTML=[['w','연대 운동 포스터','성명서 발표 포스터'],['g','집회 현장','“AI에게 책임을” 피켓을 든 시민들'],['b','법학자 공개 토론','토론회 현장 사진'],['','성명서','길티 바이 디폴트 성명서 인쇄물'],['w','뉴스 보도','2035년 가상의 뉴스 화면'],['g','굿즈','배지·스티커·토트백'],['b','서명 운동','온라인 서명 페이지 캡처']].map(([t,c,d])=>`<figure class="rise"><div class="ph ${t}"><b>IMAGE</b>${d}</div><figcaption>${c}</figcaption></figure>`).join('');
// case board data (positions in % of the stage)
const CLIPS=[{m:'THE EVENING CHRONICLE',t:'AI care-bots malfunction: a wave of elderly deaths?',x:3,y:35,w:17,r:-3},{m:'THE EVENING CHRONICLE',t:'Cybernetic homicide: is your nurse a killer?',x:21,y:64,w:15,r:2},{m:'CITY NEWS',t:'The synthetic threat: police probe ‘robot murder’ cases',x:3,y:62,w:18,r:-2},{m:'THE EVENING CHRONICLE',t:'Tech giants accused: ‘AI pushing old man’ not isolated incident',x:64,y:10,w:16,r:3},{m:'THE EVENING CHRONICLE',t:'Detective Shakespeare on the case: ‘a chilling pattern’ of AI killings',x:82,y:31,w:15.5,r:-2},{doc:1,m:'POLICE REPORT — EXCERPT',t:'Unit D-04 (배달 로봇)\n운영자 지시 기록: 없음\n제조 결함 기록: 없음',x:79,y:66,w:15,r:4},{ko:1,m:'시티 뉴스',t:'[속보] 배달 로봇 노신사 밀쳐 사망',x:37,y:72,w:15,r:-4}];
$('#clips').innerHTML=CLIPS.map((c,i)=>`<article class="cl${c.doc?' doc':''}" style="left:${c.x}%;top:${c.y}%;width:${c.w}vw" data-i="${i}"><span class="pin"></span><div class="mast">${esc(c.m)}</div><div class="hl${c.ko?' ko':''}">${esc(c.t).replace(/\n/g,'<br>')}</div>${c.doc?'<div class="lines"></div>':'<div class="body"><div class="ph2"></div><div class="lines"></div></div>'}</article>`).join('');
const NOTES=[['30분 무료 설정','업주가 건 조건',21,41,-4],['“지시는 없었다”','운영자 루소',47,12,3],['제조사 책임?','알고리즘 설계',64,74,-2],['델리-04 로그','판단은 누가 했나',52,81,5]];
$('#notesS').innerHTML=NOTES.map(([a,b,x,y,r])=>`<div class="note-s" style="left:${x}%;top:${y}%;--r:${r}deg">${a}<small>${b}</small></div>`).join('');
// HITL
$('#loops').innerHTML=[['In the loop','사람이 승인한다',60,14],['On the loop','사람이 지켜본다',110,30],['Out of the loop','사람이 개입할 수 없다',136,88]].map(([e,k,x,y])=>`<div><svg viewBox="0 0 150 100" aria-hidden="true"><circle cx="60" cy="50" r="36" fill="none" stroke="#460E21" stroke-width="1.5"/><text x="60" y="55" text-anchor="middle" font-size="14" fill="#460E21">AI</text><circle class="dot" cx="60" cy="50" r="7" fill="#AB073D" data-x="${x}" data-y="${y}"/></svg><b>${e}</b><span>${k}</span></div>`).join('');
// texture + floats (only floating instance on the site)
const words=['책임 주체?','행위 주체?','AI','인간','누구의 책임인가','공동 책임','개발사','운영자','사용자','델리-04'];
let th='';for(let r=0;r<9;r++){let s='';for(let i=0;i<18;i++)s+=words[(r*3+i)%words.length]+'   ';th+=`<p class="${r===4?'hl':''}" data-d="${r%2?-1:1}">${s}</p>`}
th+=[['사고 현장 기록 사진','g',10,10,.5,7],['배달 로봇 디테일','b',70,30,.8,8],['고개 숙인 운영자','',40,52,.3,6.5]].map(([c,t,x,y,s,d])=>`<figure class="fi" data-s="${s}" style="left:${x}%;top:${y}%"><div class="ph ${t}" style="--d:${d}s"><b>IMAGE</b>${c}</div></figure>`).join('');
$('#tex').insertAdjacentHTML('afterbegin',th);
// horizontal attempts rail
const TL=[['출발','시드 발굴','AI는 결과를 수용할 수 없어 처벌이 불가능하다','','형광펜 친 논문 페이지'],['한계','공적인 AI 시스템','사안이 무겁고, AI를 처벌한다는 말이 와닿지 않음','b','산업군별 퍼소나 시안'],['한계','개인 에이전트 사후수습','‘책임’이 무겁게 들리고, 실용적이라 전시와 안 맞음','','사과문 인터랙션 시안'],['깨달음','AI가 책임을 질 수 있는가?','‘AI가 질 수 있다’는 전제부터 관객이 갸우뚱','w','근본 질문 — 화이트보드 메모'],['다음','필드 리서치','책임을 질 수 없다 vs 있다, 의견 수합','g','1차 워크숍 현장']];
$('#rail').innerHTML=TL.map(([k,t,d,c,img],i)=>`<article class="card${k==='깨달음'?' acc':''}"><div class="ph ${c}"><b>IMAGE</b>${img}</div><span class="k">${String(i+1).padStart(2,'0')} · ${k}</span><h4>${t}</h4><p>${d}</p></article>`).join('');
// ring
const RING=[['사고 발생',''],['외부 피드백',''],['감정 표상에 의한 결과 수용','acc'],['퍼소나의 기질 반응',''],['발전하는 후속행동','']];
$('#ringRot').innerHTML=RING.map(([t,c],i)=>{const a=-90+i*72;const x=50+40*Math.cos(a*Math.PI/180),y=50+40*Math.sin(a*Math.PI/180);return `<div class="${c}" data-a="${a}" style="left:${x}%;top:${y}%">${t}</div>`}).join('');
// cases
$('#cases').innerHTML=['신상정보 노출','부정 채용 탈락','로봇팔 부상','자율주행 사고사'].map((s,i)=>`<article class="case"><div class="ph"><b>PHOTO</b>장면</div><div><div class="h">CASE 0${i+1}<small>실화 재구성</small></div><dl><div><dt>SCENARIO</dt><dd>${s}</dd></div><div><dt>WORKSHOP</dt><dd>1차 워크숍</dd></div><div><dt>QUESTION</dt><dd>책임은 누구에게 있는가?</dd></div></dl></div></article>`).join('');
// stepper
const STEPS=[['캐릭터 선택','유족 · 피자 가게 사장 · 대통령','w','게임 화면 — 인물 선택'],['CHOICE 01','무엇을 우선할 것인가?','g','게임 화면 — 첫 번째 선택지'],['CHOICE 02','누구에게 책임을 물을 것인가? AI · 인간 · 공동','b','게임 화면 — 두 번째 선택지'],['엔딩','두 선택의 조합에 따라 결말이 정해진다','w','게임 화면 — 엔딩']];
$('#stepList').innerHTML=STEPS.map(([t,s],i)=>`<li><button data-i="${i}" class="${i?'':'on'}"><b>${String(i+1).padStart(2,'0')} ${t}</b><span>${s}</span></button></li>`).join('');
$('#screen').innerHTML=STEPS.map(([,, c,n],i)=>`<div class="ph ${c}${i?'':' on'}"><b>SCREEN</b>${n}</div>`).join('')+'<button class="nx" id="nx">다음 →</button>';
let stepI=0;const goStep=i=>{stepI=(i+STEPS.length)%STEPS.length;$$('#stepList button').forEach((b,j)=>b.classList.toggle('on',j===stepI));$$('#screen .ph').forEach((p,j)=>p.classList.toggle('on',j===stepI))};
$('#stepList').addEventListener('click',e=>{const b=e.target.closest('button');if(b)goStep(+b.dataset.i)});$('#nx').addEventListener('click',()=>goStep(stepI+1));
// team
$('#mem').innerHTML=[['채현','#86857e'],['혜림','#6d6b63'],['지민','#b7b5ab']].map(([n,c])=>`<article class="rise"><div class="imgw"><div class="ph" style="background:${c};color:#fff"><b>PHOTO</b>${n} 프로필 사진</div><div class="ph alt w"><b>PHOTO</b>${n} 작업 중 모습</div></div><h3>${n}</h3><p>소개글 — 작성 예정</p></article>`).join('');

// ---------- stakeholder
const P={michael:{n:'마이클',x:50,y:30,c:'#6e6d69',role:'피해자',ds:'배달 로봇 델리-04에 밀쳐 사망했다.'},gbd:{n:'길티 바이 디폴트',x:686,y:30,c:'#4c5968',role:'2035 가상의 연대 운동',ds:'AI 참사에 맞서 “AI 개체 자체에 법적 책임을 묻고 처벌해야 한다”고 주장하는 시민·법학자 가상의 연대 운동이다.'},seoyeon:{n:'서연',x:50,y:380,c:'#5f5349',role:'유족',cat:'JUSTICE',ds:'서연은 이번 사고로 사망한 마이클의 딸이다.',real:'피해자 · 유족. 응보와 피해 구제를 원하지만, 누구에게 물어야 하는지 모른다.'},emma:{n:'엠마',x:686,y:380,c:'#686761',role:'제조 · 알고리즘 설계'},ruso:{n:'루소',x:368,y:440,c:'#66665c',role:'운영 · 사장'},d04:{n:'델리-04',role:'배달 로봇',ds:'제조물 결함도, 사장의 지시도 없었다. 자율 연산으로 마이클을 밀쳤다.',c:'#460e21'}};
const E=[['d04','michael','밀쳐서 사망',1,259,170,'',350,200,168,140],['gbd','d04','법적 책임 · 처벌 주장',1,603,170,'',692,140,514,200],['michael','seoyeon','딸',1,112,283,'3 4',112,186,112,376],['seoyeon','ruso','고발',1,271,515,'',168,500,374,530],['seoyeon','emma','소송 · 지원금',1,300,410,'7 5',168,410,692,410],['ruso','d04','운영 · “지시 없었다”',0,430,350,'3 4',430,436,430,274],['d04','emma','제조 · 알고리즘 설계',0,603,317,'3 4',514,252,692,382],['emma','ruso','책임 공방 · 지원안',1,589,536,'',692,526,486,546]];
const map=$('#map'),pct=(v,t)=>(v/t*100)+'%';
map.innerHTML=`<svg viewBox="0 0 840 600" aria-hidden="true"><defs><marker id="ahD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#460E21" stroke-width="1.5"/></marker><marker id="ahL" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#BCD8DD" stroke-width="1.5"/></marker></defs>${E.map((e,i)=>`<line id="e${i}" x1="${e[7]}" y1="${e[8]}" x2="${e[9]}" y2="${e[10]}" stroke-dasharray="${e[6]}"/>`).join('')}</svg>`
 +Object.entries(P).filter(([k])=>k!=='d04').map(([k,p])=>`<div class="p" data-k="${k}" role="button" tabindex="0" style="left:${pct(p.x,840)};top:${pct(p.y,600)}"><div class="ph" style="background:${p.c};color:#fff"><b>PHOTO</b></div><span class="nm">${esc(p.n)}</span></div>`).join('')
 +`<div class="d04" data-k="d04" role="button" tabindex="0"><b>D-04</b><small>델리-04</small></div>`+E.map((e,i)=>`<span class="lbl" id="l${i}" style="left:${pct(e[4],840)};top:${pct(e[5],600)}">${esc(e[2])}</span>`).join('');
const pf=$('#pf');
function sel(k,anim=true){const rel=E.filter(e=>e[0]===k||e[1]===k);const keys=new Set([k,...rel.flatMap(e=>[e[0],e[1]])]);
  $$('#map [data-k]').forEach(el=>{el.classList.toggle('sel',el.dataset.k===k);el.classList.toggle('dim',!keys.has(el.dataset.k))});
  E.forEach((e,i)=>{const on=e[0]===k||e[1]===k;const ln=$('#e'+i);ln.setAttribute('stroke',on?'#460E21':'#BCD8DD');ln.style.opacity=on?1:.35;if(e[3])ln.setAttribute('marker-end',on?'url(#ahD)':'url(#ahL)');$('#l'+i).classList.toggle('dim',!on);$('#l'+i).classList.toggle('hot',on)});
  const p=P[k];const rels=rel.map(e=>{const o=e[0]===k?e[1]:e[0];return `<button data-go="${o}">${esc(P[o].n)} ${e[0]===k?'→':'←'} ${esc(e[2])}</button>`}).join('');
  const fill=()=>{pf.innerHTML=`<div class="ph" style="background:${p.c};color:#fff"><b>PHOTO</b>${esc(p.n)} 대표 이미지</div><div class="c">${p.cat?`<div class="cat">${p.cat}</div>`:''}<h2>${esc(p.n)}</h2><div class="role">${esc(p.role)}</div><p class="ds ${p.ds?'':'todo'}">${p.ds?esc(p.ds):'소개글 — 작성 예정'}</p><div class="real"><small>현실에서는</small><p class="${p.real?'':'todo'}">${p.real?esc(p.real):'작성 예정'}</p></div><div class="rel">${rels}</div></div>`;pf.classList.remove('swap')};
  if(anim&&!reduce){pf.classList.add('swap');setTimeout(fill,220)}else fill();}
map.addEventListener('click',e=>{const el=e.target.closest('[data-k]');if(el)sel(el.dataset.k)});
map.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const el=e.target.closest('[data-k]');if(el){e.preventDefault();sel(el.dataset.k)}}});
pf.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)sel(b.dataset.go)});sel('seoyeon',false);

// ---------- routing & misc
const views=['home','research','stakeholder','team'];
function route(){let v=location.hash.slice(1);if(!views.includes(v))v='home';views.forEach(k=>$('#v-'+k).hidden=k!==v);$$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===v));document.body.dataset.view=v;window.scrollTo(0,0);setTimeout(()=>{layoutBoard();onScroll()},30)}
addEventListener('hashchange',route);
let tt;document.addEventListener('click',e=>{const a=e.target.closest('[data-soon]');if(!a)return;e.preventDefault();const t=$('#toast');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)});
$('#tog').addEventListener('click',e=>{const on=document.body.classList.toggle('notes');e.currentTarget.setAttribute('aria-pressed',on);e.currentTarget.textContent=on?'인터랙션 노트 숨기기':'인터랙션 노트 보기'});
// typewriter
function typeQuotes(){const ps=$$('#quotes p');let qi=0;const next=()=>{if(qi>=ps.length){$('#verdict').classList.add('on');return}const p=ps[qi],t=p.dataset.t;let i=0;p.innerHTML='<span class="cur"></span>';const tick=()=>{i++;p.innerHTML=esc(t.slice(0,i))+'<span class="cur"></span>';if(i<t.length)setTimeout(tick,reduce?0:55);else{p.innerHTML=esc(t);qi++;setTimeout(next,350)}};tick()};next()}
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;t.classList.add('in-view');io.unobserve(t);
  t.querySelectorAll('.dot').forEach(d=>{d.setAttribute('cx',d.dataset.x);d.setAttribute('cy',d.dataset.y)});if(t.id==='quotes')typeQuotes()}),{threshold:.25});
$$('.rise,.io,#fb35,.blur,.wipe,#quotes').forEach(el=>io.observe(el));
// archive
const strip=$('#strip');$('#aPrev').onclick=()=>strip.scrollBy({left:-380,behavior:'smooth'});$('#aNext').onclick=()=>strip.scrollBy({left:380,behavior:'smooth'});
let dragX=null,sl=0;strip.addEventListener('pointerdown',e=>{dragX=e.clientX;sl=strip.scrollLeft;strip.style.scrollSnapType='none'});addEventListener('pointerup',()=>{if(dragX!==null){dragX=null;strip.style.scrollSnapType=''}});strip.addEventListener('pointermove',e=>{if(dragX!==null)strip.scrollLeft=sl-(e.clientX-dragX)});

// compare
const cmp=$('#cmp');const setCmp=x=>{const r=cmp.getBoundingClientRect();const p=cl((x-r.left)/r.width,.05,.95)*100;$('#cmpYes').style.clipPath=`inset(0 0 0 ${p}%)`;$('#cmpH').style.left=p+'%'};
let cdrag=false;cmp.addEventListener('pointerdown',e=>{cdrag=true;cmp.setPointerCapture(e.pointerId);setCmp(e.clientX)});cmp.addEventListener('pointermove',e=>{if(cdrag)setCmp(e.clientX)});cmp.addEventListener('pointerup',()=>cdrag=false);
// TOC
const secs=$$('#v-research [data-sec]');const toc=$('#toc');
toc.innerHTML=secs.map((s,i)=>`<li><a href="#research" data-i="${i}"><span>${s.dataset.n}</span>${s.dataset.sec}</a></li>`).join('');
toc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();secs[+a.dataset.i].scrollIntoView({behavior:reduce?'auto':'smooth'})});
// team tilt
$('#mem').addEventListener('pointermove',e=>{const a=e.target.closest('article');if(!a||reduce)return;const r=a.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.transform=`rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
$('#mem').addEventListener('pointerout',e=>{const a=e.target.closest('article');if(a&&!a.contains(e.relatedTarget))a.style.transform=''});

// ---------- case board geometry
const caseS=$('#caseS'),paper=$('#paper'),paperKr=$('#paperKr'),paperPin=$('#paperPin'),wall=$('#wall'),strs=$('#strings'),clipEls=$$('#clips .cl'),noteEls=$$('#notesS .note-s'),ttl=$('#caseTtl'),scrim=$('#scrim');
let G=null;
function layoutBoard(){const W=innerWidth,H=innerHeight;const pw=paper.offsetWidth;const s1=(.34*W)/pw;const cy=H*.47;
  G={W,H,s1,dy:cy-H/2};
  const c=(el)=>[el.offsetLeft+el.offsetWidth/2,el.offsetTop+el.offsetHeight/2];
  strs.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const targets=[...clipEls.map(el=>c(el)),...noteEls.map(el=>[el.offsetLeft+el.offsetWidth/2,el.offsetTop])];
  strs.innerHTML=targets.map(([x,y])=>`<path pathLength="1" d="M${W/2} ${cy} Q ${(W/2+x)/2} ${Math.max(cy,y)+50} ${x} ${y}"/>`).join('')}
addEventListener('resize',layoutBoard);
// ---------- scroll
const hero=$('#hero'),big=$('#bigLogo'),shade=$('#shade'),meta=$('#heroMeta'),cue=$('#cue'),hdLogo=$('.hd .lg');
const giant=$('#giant'),qimg=$('#qimg'),ps=$$('#declPs p'),simgs=$$('#simg .ph'),fbin=$('#fb35in'),fb=$('#fb35');
const tex=$('#tex'),grow=$('#grow'),growImg=$('#growImg'),track=$('#track'),trBall=$('#trBall'),trFill=$('#trFill'),split=$('#split'),hz=$('#hz'),rail=$('#rail'),ringRot=$('#ringRot');
function onScroll(){
  const vh=innerHeight,W=innerWidth,v=document.body.dataset.view;document.body.classList.remove('home-top');
  if(v==='home'){
    const p=prog(hero),e=ease(p);const bw=big.offsetWidth,hr=hdLogo.getBoundingClientRect(),sx=hr.width/bw;
    big.style.transform=`translate(-50%,-50%) translate(${((hr.left+hr.width/2)-W/2)*e}px,${((hr.top+hr.height/2)-vh/2)*e}px) scale(${1+(sx-1)*e})`;big.style.opacity=p>=.995?0:1;
    document.body.classList.toggle('home-top',p<.995);shade.style.opacity=.75*(1-e)+.08;meta.style.opacity=cue.style.opacity=1-cl(p*3);
    // case board (all scroll-scrubbed)
    if(!G)layoutBoard();const c=prog(caseS);const ph=(s,d)=>cl((c-s)/d);
    const p2=ease(ph(.1,.2));wall.style.opacity=p2;
    paper.style.transform=`translate(-50%,-50%) translateY(${G.dy*p2}px) scale(${1+(G.s1-1)*p2}) rotate(${-1.5*p2}deg)`;
    paperKr.style.opacity=1-ph(.08,.06);paperPin.style.transform=`scale(${ease(ph(.28,.03))})`;
    clipEls.forEach((el,i)=>{const C=CLIPS[i];const t=ease(ph(.3+i*.055,.1));const dx=(C.x<50?-1:1)*G.W*.55,dy=(C.y<50?-1:1)*G.H*.35;
      el.style.opacity=t>0?1:0;el.style.transform=`translate(${dx*(1-t)}px,${dy*(1-t)}px) rotate(${C.r+(1-t)*C.r*5}deg) scale(${1+.3*(1-t)})`;
      el.querySelector('.pin').style.transform=`scale(${ease(ph(.4+i*.055,.02))})`});
    noteEls.forEach((el,i)=>{const t=ph(.72+i*.03,.04);const k=t<1?t*1.12:1;el.style.transform=`scale(${k}) rotate(var(--r))`});
    const s=ph(.82,.12);strs.querySelectorAll('path').forEach((pa,i,arr)=>pa.style.strokeDashoffset=1-cl(s*1.8-i/arr.length*.8));
    const tt=ph(.93,.04);ttl.style.opacity=tt;ttl.style.transform=`rotate(-1deg) translateY(${(1-tt)*20}px)`;
    // quote
    const g=giant.parentElement.getBoundingClientRect();const gp=cl((vh-g.top)/(vh+g.height));giant.style.transform=`translateX(${-gp*Math.max(0,giant.scrollWidth-W*.55)}px)`;
    const q=qimg.getBoundingClientRect();const qp=ease(cl((vh-q.top)/(vh*.75)));const ins=50*(1-qp);qimg.style.clipPath=`inset(0 ${ins}% 0 ${ins}%)`;
    let best=0,bd=1e9;ps.forEach((el,i)=>{const b=el.getBoundingClientRect();const d=Math.abs(b.top+b.height/2-vh*.5);if(d<bd){bd=d;best=i}});
    ps.forEach((el,i)=>el.classList.toggle('on',i===best));simgs.forEach((el,i)=>el.classList.toggle('on',i===best));
    const f=fb.getBoundingClientRect();const fp=cl((vh-f.top)/(vh+f.height));fbin.style.transform=`translateY(${(fp-.5)*-14}%)`;
  }else if(v==='research'){
    // year (scroll)
    {const yw=$('#yearwrap');const r=yw.getBoundingClientRect();const yp=cl((vh*.18-r.top)/(r.height-vh*.7));$('#yFill').style.width=(yp*100)+'%';$('#yKnob').style.left=(yp*100)+'%';const f=yp>.5;$('#yNow').classList.toggle('on',!f);$('#yFut').classList.toggle('on',f);$('#tNow').classList.toggle('off',f);$('#tFut').classList.toggle('off',!f)}
    // R2 grow
    const gr=grow.getBoundingClientRect();const gp=ease(cl((vh-gr.top)/vh));const ix=18*(1-gp),iy=22*(1-gp);growImg.style.clipPath=`inset(${iy}% ${ix}%)`;
    // crumple track
    const t=track.getBoundingClientRect();const tp=cl((vh*.85-t.top)/(vh*.6));trBall.style.left=(tp*100)+'%';trFill.style.width=(tp*100)+'%';$('#trEnd').classList.toggle('hit',tp>.97);
    // texture + floats
    const x=tex.getBoundingClientRect();const xp=cl((vh-x.top)/(vh+x.height));tex.querySelectorAll('p').forEach(pp=>pp.style.transform=`translateX(${(pp.dataset.d*(xp-.5)*320)-120}px)`);
    tex.querySelectorAll('.fi').forEach(fi=>fi.style.transform=`translateY(${(.5-xp)*fi.dataset.s*400}px)`);
    // split
    const sp=split.getBoundingClientRect();const spp=ease(cl((vh*.8-sp.top)/(vh*.6)));const off=spp*18;
    $('#spL').style.width=(50-off)+'%';$('#spR').style.width=(50-off)+'%';$('#spM').style.opacity=spp;
    // horizontal rail
    const hp=prog(hz);const max=rail.scrollWidth-W+parseFloat(getComputedStyle(rail).paddingLeft)*0+80;rail.style.transform=`translateX(${-hp*Math.max(0,max)}px)`;$('#hzBar').style.width=(hp*100)+'%';
    // ring rotation
    const rr=$('#ring').getBoundingClientRect();const rot=((vh-rr.top)/(vh+rr.height))*140;ringRot.style.transform=`rotate(${rot}deg)`;ringRot.querySelectorAll('div').forEach(d=>d.style.transform=`rotate(${-rot}deg)`);
    // TOC
    const heroB=$('.rh').getBoundingClientRect().bottom;const hzr=hz.getBoundingClientRect();toc.classList.toggle('on',heroB<vh*.4&&!(hzr.top<=1&&hzr.bottom>=vh-1));
    let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.5)cur=i});$$('#toc a').forEach((a,i)=>a.classList.toggle('cur',i===cur));
    toc.style.visibility='hidden';const under=document.elementFromPoint(Math.max(10,toc.getBoundingClientRect().left+20),vh/2);toc.style.visibility='';
    const tone=under&&under.closest('[data-tone]')?.dataset.tone;toc.classList.toggle('light',tone==='dark');toc.classList.toggle('dim',tone==='img');
  }
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{onScroll();tick=false})}},{passive:true});addEventListener('resize',onScroll);
// cursor preview
const kw=$('#kw'),prev=$('#prev');let mx=0,my=0,px=0,py=0,run=false;
function follow(){px+=(mx-px)*.18;py+=(my-py)*.18;prev.style.left=px+'px';prev.style.top=py+'px';if(prev.classList.contains('on'))requestAnimationFrame(follow);else run=false}
kw.addEventListener('mouseenter',e=>{px=mx=e.clientX;py=my=e.clientY;prev.classList.add('on');if(!run){run=true;follow()}});
kw.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});kw.addEventListener('mouseleave',()=>prev.classList.remove('on'));
route();
}
