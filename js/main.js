{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,3),lerp=(a,b,t)=>a+(b-a)*t;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prog=(el)=>{const r=el.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};

// ---------- content
$('#simg').innerHTML=[['g','통제를 벗어난 AI — 관제 화면 경고'],['','응보 · 수습 · 변화 — 법정과 사과'],['b','AI 프레임워크·피드백 루프'],['','인간중심적 기준 — 회의실의 사람들'],['g','비인간 주체 — 로봇의 정면'],['w','선언 — 연대 운동의 집회']].map(([t,c],i)=>`<div class="ph ${t}${i?'':' on'}"><b>IMAGE ${i+1}</b>${c}</div>`).join('');
$('#strip').innerHTML=[['w','인물 선택','유족 · 피자 가게 사장 · 대통령 중 한 명을 고른다'],['g','사건 브리핑','델리-04 사고 기록을 처음 마주하는 장면'],['w','CHOICE 01','무엇을 우선할 것인가?'],['g','CHOICE 02','누구에게 책임을 물을 것인가 — AI · 인간 · 공동'],['w','법정','책임을 묻는 재판 장면'],['g','엔딩','두 선택의 조합으로 정해지는 결말'],['w','2035 뉴스','엔딩 뒤에 이어지는 가상의 뉴스 화면']].map(([t,c,d],i)=>`<figure class="rise"><div class="ph ${t}"><b>STILL ${String(i+1).padStart(2,'0')}</b>게임 화면 — ${c}</div><figcaption><span>${String(i+1).padStart(2,'0')}</span>${c}<small>${d}</small></figcaption></figure>`).join('');
// case board data (positions in % of the stage)
const NEWS=[['01',520/780,'[우버 자율주행 시험차] 보행자 사망 사고… 안전 관리 책임 도마에.',-9,-4,-5],['02',520/320,'[테슬라 오토파일럿] 트럭과 충돌해 운전자 사망… 운전자 주의 의무 논란.',8,-8,4],['03',520/780,'[크루즈 무인택시] 보행자를 끌고 간 뒤 사고 보고 누락… 회사에 벌금.',12,-1,6],['04',520/560,'[아마존 채용 AI] 여성 지원자를 낮게 평가… 개발 중단.',-14,3,-3],['05',520/720,'[에어캐나다 챗봇] 잘못된 환불 안내… 항공사에 배상 책임.',3,-6,-7],['06',520/350,'[디트로이트 얼굴인식] 오인식으로 무고한 남성 체포… 경찰 절차도 도마에.',-6,6,3],['07',520/720,'[호주 로보데트] 소득 평균으로 복지 부채 산정… 자동화 제도 위법 판단.',14,4,-4],['08',520/350,'[네덜란드 SyRI] 복지 부정수급 예측 시스템… 법원, 사생활 침해 판단.',-2,-9,5],['09',520/720,'[위스콘신주 COMPAS] 재범 위험 점수 선고에 사용… 대법원, 사용 조건 제시.',-11,-2,7],['10',520/350,'[Mata v. Avianca] AI가 만든 허위 판례 제출… 변호사들에 제재.',5,3,-2]];
$('#pile').innerHTML=NEWS.map(([k,ar,cap,dx,dy,r],i)=>`<article class="np2" data-k="${k}" style="--dx:${dx}vw;--dy:${dy}vh;--r:${r}deg;--ar:${ar};z-index:${i+1}"><img src="img/news/${k}.jpg" alt="${esc(cap)}" onerror="this.parentNode.classList.add('noimg')"><div class="fake"><div class="m">Breaking News</div><div class="h">${esc(cap)}</div><div class="cols"><i></i><i class="pic"></i><i></i></div></div></article>`).join('');
// HITL
$('#loops').innerHTML=[['in','In the loop','사람이 승인한다'],['on','On the loop','사람이 지켜본다'],['out','Out of the loop','사람이 개입할 수 없다']].map(([m,e,k])=>`<div class="lp ${m}"><svg viewBox="0 0 160 120" aria-hidden="true"><circle cx="80" cy="60" r="36" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><circle class="run" cx="80" cy="60" r="36" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="40 186.2" stroke-linecap="round"/><text x="80" y="65" text-anchor="middle" font-size="15" fill="#fff">AI</text><g class="orb"><circle class="dot" cx="80" cy="${m==='in'?24:m==='on'?10:60}" r="7" fill="#FF4D7A"/></g></svg><b>${e}</b><span>${k}</span></div>`).join('');
// core title + 5 images
$('#core').insertAdjacentHTML('beforeend',[['사고 현장 기록 사진','g','a'],['배달 로봇 디테일','w','b'],['고개 숙인 운영자','','c'],['관제 화면 로그','g','d'],['기자회견 장면','w','e']].map(([c,t,k],i)=>`<figure class="ci ${k}" data-d="${[.6,1.25,.9,1.4,.7][i]}" data-r="${[-9,11,7,-13,5][i]}"><div class="ph ${t}"><b>IMAGE</b>${c}</div></figure>`).join(''));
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
const REL=[['사고','델리-04가 마이클을 밀쳐 사망하게 했다.'],['책임 요구','길티 바이 디폴트는 델리-04 자체에 법적 책임과 처벌을 요구한다.'],['가족','서연은 마이클의 딸이다.'],['고발','서연은 가게 사장 루소를 고발했다.'],['소송','서연은 제조사 엠마에게 소송을 걸고 지원금을 요구한다.'],['운영','루소는 델리-04를 운영했지만 “지시는 없었다”고 말한다.'],['제조','엠마는 델리-04를 제조하고 알고리즘을 설계했다.'],['책임 공방','엠마와 루소는 서로 책임을 미루며 지원안을 다툰다.']];
const map=$('#map'),pct=(v,t)=>(v/t*100)+'%';
map.innerHTML=`<svg viewBox="0 0 840 600" aria-hidden="true"><defs><marker id="ahD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#460E21" stroke-width="1.5"/></marker><marker id="ahL" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#BCD8DD" stroke-width="1.5"/></marker></defs>${E.map((e,i)=>`<line id="e${i}" x1="${e[7]}" y1="${e[8]}" x2="${e[9]}" y2="${e[10]}" stroke-dasharray="${e[6]}"/>`).join('')}</svg>`
 +Object.entries(P).filter(([k])=>k!=='d04').map(([k,p])=>`<div class="p" data-k="${k}" role="button" tabindex="0" style="left:${pct(p.x,840)};top:${pct(p.y,600)}"><div class="ph" style="background:${p.c};color:#fff"><b>PHOTO</b></div><span class="nm">${esc(p.n)}</span></div>`).join('')
 +`<div class="d04" data-k="d04" role="button" tabindex="0"><b>D-04</b><small>델리-04</small></div>`+E.map((e,i)=>`<span class="lbl" id="l${i}" style="left:${pct(e[4],840)};top:${pct(e[5],600)}">${esc(e[2])}</span>`).join('');
const pf=$('#pf');
function sel(k,anim=true){const rel=E.filter(e=>e[0]===k||e[1]===k);const keys=new Set([k,...rel.flatMap(e=>[e[0],e[1]])]);
  $$('#map [data-k]').forEach(el=>{el.classList.toggle('sel',el.dataset.k===k);el.classList.toggle('dim',!keys.has(el.dataset.k))});
  E.forEach((e,i)=>{const on=e[0]===k||e[1]===k;const ln=$('#e'+i);ln.setAttribute('stroke',on?'#460E21':'#BCD8DD');ln.style.opacity=on?1:.35;if(e[3])ln.setAttribute('marker-end',on?'url(#ahD)':'url(#ahL)');$('#l'+i).classList.toggle('dim',!on);$('#l'+i).classList.toggle('hot',on)});
  const p=P[k];const rels=rel.map(e=>{const o=e[0]===k?e[1]:e[0];const R=REL[E.indexOf(e)];return `<button data-go="${o}"><span class="who"><i style="background:${P[o].c}"></i><b>${esc(P[o].n)}</b><em>${esc(P[o].role)}</em></span><span class="kd">${R[0]}</span><span class="tx">${esc(R[1])}</span><span class="go" aria-hidden="true">→</span></button>`}).join('');
  const fill=()=>{pf.innerHTML=`<div class="ph" style="background:${p.c};color:#fff"><b>PHOTO</b>${esc(p.n)} 대표 이미지</div><div class="c">${p.cat?`<div class="cat">${p.cat}</div>`:''}<h2>${esc(p.n)}</h2><div class="role">${esc(p.role)}</div><p class="ds ${p.ds?'':'todo'}">${p.ds?esc(p.ds):'소개글 — 작성 예정'}</p><div class="real"><small>현실에서는</small><p class="${p.real?'':'todo'}">${p.real?esc(p.real):'작성 예정'}</p></div><div class="rel"><small>관계 · 눌러서 이동</small>${rels}</div></div>`;pf.classList.remove('swap')};
  if(anim&&!reduce){pf.classList.add('swap');setTimeout(fill,220)}else fill();}
map.addEventListener('click',e=>{const el=e.target.closest('[data-k]');if(el)sel(el.dataset.k)});
map.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const el=e.target.closest('[data-k]');if(el){e.preventDefault();sel(el.dataset.k)}}});
pf.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)sel(b.dataset.go)});sel('seoyeon',false);

// ---------- routing & misc
const views=['home','research','stakeholder','team'];
function route(){let v=location.hash.slice(1);if(!views.includes(v))v='home';views.forEach(k=>$('#v-'+k).hidden=k!==v);$$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===v));document.body.dataset.view=v;window.scrollTo(0,0);setTimeout(()=>{onScroll()},30)}
addEventListener('hashchange',route);
let tt;document.addEventListener('click',e=>{const a=e.target.closest('[data-soon]');if(!a)return;e.preventDefault();const t=$('#toast');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)});
$('#tog').addEventListener('click',e=>{const on=document.body.classList.toggle('notes');e.currentTarget.setAttribute('aria-pressed',on);e.currentTarget.textContent=on?'인터랙션 노트 숨기기':'인터랙션 노트 보기'});
// typewriter
function typeQuotes(){const ps=$$('#quotes p');let qi=0;const next=()=>{if(qi>=ps.length){$('#verdict').classList.add('on');return}const p=ps[qi],t=p.dataset.t;let i=0;p.innerHTML='<span class="cur"></span>';const tick=()=>{i++;p.innerHTML=esc(t.slice(0,i))+'<span class="cur"></span>';if(i<t.length)setTimeout(tick,reduce?0:55);else{p.innerHTML=esc(t);qi++;setTimeout(next,350)}};tick()};next()}
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;t.classList.add('in-view');io.unobserve(t);
  if(t.id==='quotes')typeQuotes()}),{threshold:.25});
$$('.rise,.io,#fb35,.blur,.wipe,#quotes,#np').forEach(el=>io.observe(el));
// language toggle
$$('.hd .lang button').forEach(b=>b.addEventListener('click',()=>{$$('.hd .lang button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});if(b.dataset.lang==='en'){const t=$('#toast');t.textContent='영문 페이지는 준비 중이에요';t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{t.classList.remove('on');t.textContent='PLAY!는 게임 페이지가 준비되면 연결돼요'},1800)}}));
// archive
const strip=$('#strip');$('#aPrev').onclick=()=>strip.scrollBy({left:-380,behavior:'smooth'});$('#aNext').onclick=()=>strip.scrollBy({left:380,behavior:'smooth'});
let dragX=null,sl=0;strip.addEventListener('pointerdown',e=>{dragX=e.clientX;sl=strip.scrollLeft;strip.style.scrollSnapType='none'});addEventListener('pointerup',()=>{if(dragX!==null){dragX=null;strip.style.scrollSnapType=''}});strip.addEventListener('pointermove',e=>{if(dragX!==null)strip.scrollLeft=sl-(e.clientX-dragX)});

// compare
// TOC
const secs=$$('#v-research [data-sec]');const toc=$('#toc');
toc.innerHTML=secs.map((s,i)=>`<li><a href="#research" data-i="${i}"><span>${s.dataset.n}</span>${s.dataset.sec}</a></li>`).join('');
toc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();secs[+a.dataset.i].scrollIntoView({behavior:reduce?'auto':'smooth'})});
// team tilt
$('#mem').addEventListener('pointermove',e=>{const a=e.target.closest('article');if(!a||reduce)return;const r=a.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.transform=`rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
$('#mem').addEventListener('pointerout',e=>{const a=e.target.closest('article');if(a&&!a.contains(e.relatedTarget))a.style.transform=''});

// ---------- case board (newspaper pile)
const caseS=$('#caseS'),paper=$('#paper'),paperKr=$('#paperKr'),pileEls=$$('#pile .np2');
const backOut=t=>{const c1=1.2,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
function drop(el,t,rot,base){const e=t<1?backOut(t):1;el.style.opacity=t>0?1:0;
  el.style.transform=`${base} translateY(${-(1-e)*90}vh) rotate(${rot+(1-Math.min(e,1))*(rot>=0?14:-14)}deg) scale(${1+.12*(1-Math.min(t*1.2,1))})`;
  el.style.setProperty('--lift',(1-cl(t*1.2)).toFixed(3))}
// ---------- scroll
const hero=$('#hero'),big=$('#bigLogo'),shade=$('#shade'),hdLogo=$('.hd .lg');
function logoRect(){let el=hdLogo,x=0,y=0;while(el&&!el.classList.contains('hd')){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return {left:x,top:y,width:hdLogo.offsetWidth,height:hdLogo.offsetHeight}}
const qimg=$('#qimg'),dfull=$('#dfull'),dfullIn=$('#dfullIn'),ps=$$('#declPs p'),simgs=$$('#simg .ph'),fbin=$('#fb35in'),fb=$('#fb35');
const gph=$('#gph'),grow=$('#grow'),growImg=$('#growImg'),track=$('#track'),trBall=$('#trBall'),trFill=$('#trFill'),split=$('#split'),hz=$('#hz'),rail=$('#rail'),ringRot=$('#ringRot');
const hdEl=$('.hd');let coreM=[0,0];
$('#core').addEventListener('pointermove',e=>{const r=e.currentTarget.getBoundingClientRect();coreM=[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1];requestAnimationFrame(onScroll)});$('#core').addEventListener('pointerleave',()=>{coreM=[0,0];requestAnimationFrame(onScroll)});
function bgDark(el){while(el&&el!==document.documentElement){if(el.classList&&el.classList.contains('ph'))return true;const c=getComputedStyle(el).backgroundColor;const m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5)){const [r,g,b]=m.map(Number);return (r*299+g*587+b*114)/1000<140}el=el.parentElement}return false}
function hdTone(){const y=hdEl.offsetHeight/2;hdEl.style.visibility='hidden';const pts=[innerWidth*.08,innerWidth*.5,innerWidth*.9].map(x=>document.elementFromPoint(x,y));hdEl.style.visibility='';const d=pts.filter(bgDark).length>=2;hdEl.classList.toggle('on-light',!d)}
function onScroll(){
  const vh=innerHeight,W=innerWidth,v=document.body.dataset.view;document.body.classList.remove('home-top');
  if(v==='home'){
    const p=prog(hero),e=ease(p);const bw=big.offsetWidth,hr=logoRect(),sx=hr.width/bw;
    big.style.transform=`translate(-50%,-50%) translate(${((hr.left+hr.width/2)-W/2)*e}px,${((hr.top+hr.height/2)-vh/2)*e}px) scale(${1+(sx-1)*e})`;big.style.opacity=p>=.995?0:1;
    document.body.classList.toggle('home-top',p<.995);shade.style.opacity=.72*(1-e)+.08;{const hb=$('#heroBg');if(hb)hb.style.filter=`blur(${12-9*e}px) saturate(.82) contrast(1.06) sepia(.12)`}
    // case board (all scroll-scrubbed)
    {const c=prog(caseS);const ph=(s,d)=>cl((c-s)/d);
     const N=NEWS.length,step=.068;let top=-1;
     pileEls.forEach((el,i)=>{const t=ph(.02+i*step,.06);if(t>.55)top=i;drop(el,t,NEWS[i][5],`translate(-50%,-50%) translate(var(--dx),var(--dy))`);el.style.filter=`brightness(${1-.06*cl((c-(.08+i*step))/.4)})`});
     const tp=ph(.02+N*step+.02,.07);drop(paper,tp,-.6,'translate(-50%,-50%)');if(tp>.55)top=N;
     const pc=$('#pileCap'),txt=top>=0&&top<N?NEWS[top][2]:'';if(pc.dataset.t!==txt){pc.dataset.t=txt;pc.classList.remove('on');void pc.offsetWidth;pc.textContent=txt;if(txt)pc.classList.add('on')}
     const k=ph(.02+N*step+.08,.05);paperKr.style.opacity=k;paperKr.style.transform=`translateX(-50%) translateY(${(1-ease(k))*16}px)`}
    // quote
    const q=qimg.getBoundingClientRect();const qp=ease(cl((vh-q.top)/(vh*.75)));const ins=50*(1-qp);qimg.style.clipPath=`inset(0 ${ins}% 0 ${ins}%)`;
    let best=0,bd=1e9;ps.forEach((el,i)=>{const b=el.getBoundingClientRect();const d=Math.abs(b.top+b.height/2-vh*.5);if(d<bd){bd=d;best=i}});
    ps.forEach((el,i)=>el.classList.toggle('on',i===best));simgs.forEach((el,i)=>el.classList.toggle('on',i===best));
    {const d=dfull.getBoundingClientRect();const dp=cl((vh-d.top)/vh),dq=cl(-d.top/d.height);dfullIn.style.transform=`scale(${1.08-.08*ease(dp)})`;dfullIn.style.filter=`brightness(${1-.45*dq})`}
    const f=fb.getBoundingClientRect();const fp=cl((vh-f.top)/(vh+f.height));fbin.style.transform=`translateY(${(fp-.5)*-14}%)`;
  }else if(v==='research'){
    // year (scroll)
    {const yw=$('#yearwrap');const r=yw.getBoundingClientRect();const yp=cl((vh*.18-r.top)/(r.height-vh*.7));$('#yFill').style.width=(yp*100)+'%';$('#yKnob').style.left=(yp*100)+'%';const f=yp>.5;$('#yNow').classList.toggle('on',!f);$('#yFut').classList.toggle('on',f);$('#tNow').classList.toggle('off',f);$('#tFut').classList.toggle('off',!f)}
    // R2 grow
    const gr=grow.getBoundingClientRect();const gp=ease(cl((vh-gr.top)/vh));const ix=18*(1-gp),iy=22*(1-gp);growImg.style.clipPath=`inset(${iy}% ${ix}%)`;
    // crumple track
    const t=track.getBoundingClientRect();const tp=cl((vh*.85-t.top)/(vh*.6));trBall.style.left=(tp*100)+'%';trFill.style.width=(tp*100)+'%';$('#trEnd').classList.toggle('hit',tp>.97);
    // graph grows with scroll
    {const g=gph.getBoundingClientRect();const gp=cl((vh*.85-g.top)/(vh*.55));$('#gAi').style.strokeDashoffset=1-gp;$('#gCt').style.strokeDashoffset=1-gp;$('#gClipR').setAttribute('width',40+650*gp);
     $('#gX').style.transform=`scale(${gp>.6?1:0})`;$('#gL1').style.opacity=cl((gp-.85)/.15);$('#gL2').style.opacity=cl((gp-.85)/.15);$('#gL3').style.opacity=cl((gp-.25)/.2)}
    // split
    if(W>860){const sp=split.getBoundingClientRect();const spp=ease(cl((vh*.8-sp.top)/(vh*.6)));const off=spp*18;
    $('#spL').style.width=(50-off)+'%';$('#spR').style.width=(50-off)+'%';$('#spM').style.opacity=spp}else{$('#spL').style.width=$('#spR').style.width='';$('#spM').style.opacity=1}
    // core: images burst out from behind the title, then drift by depth
    {const co=$('#core'),r=co.getBoundingClientRect();const cp=cl((vh-r.top)/(vh+r.height));const e=ease(cl((cp-.12)/.4));
     const cx=co.offsetWidth/2,cy=co.offsetHeight/2;
     $$('#core .ci').forEach(f=>{const d=+f.dataset.d,rt=+f.dataset.r;const dx=f.offsetLeft+f.offsetWidth/2-cx,dy=f.offsetTop+f.offsetHeight/2-cy;
       f.style.opacity=cl(e*1.8);f.style.transform=`translate(${-dx*(1-e)+coreM[0]*d*18}px,${-dy*(1-e)+(.5-cp)*d*180+coreM[1]*d*14}px) rotate(${rt*(1-e)}deg) scale(${.45+.55*e})`});
     $('#core h2').style.transform=`translate(-50%,-50%) scale(${1.08-.08*e})`}
    // horizontal rail
    const hp=prog(hz);const max=rail.scrollWidth-W+parseFloat(getComputedStyle(rail).paddingLeft)*0+80;rail.style.transform=`translateX(${-hp*Math.max(0,max)}px)`;$('#hzBar').style.width=(hp*100)+'%';
    // ring rotation
    const rr=$('#ring').getBoundingClientRect();const rot=((vh-rr.top)/(vh+rr.height))*140;ringRot.style.transform=`rotate(${rot}deg)`;ringRot.querySelectorAll('div').forEach(d=>d.style.transform=`rotate(${-rot}deg)`);
    // TOC
    const heroB=$('.rh').getBoundingClientRect().bottom;const hzr=hz.getBoundingClientRect();const cr=$('#core').getBoundingClientRect();toc.classList.toggle('on',heroB<vh*.4&&!(hzr.top<=1&&hzr.bottom>=vh-1)&&!(cr.top<vh*.6&&cr.bottom>vh*.4));
    let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.5)cur=i});$$('#toc a').forEach((a,i)=>a.classList.toggle('cur',i===cur));
    toc.style.visibility='hidden';const under=document.elementFromPoint(Math.max(10,toc.getBoundingClientRect().left+20),vh/2);toc.style.visibility='';
    const tone=under&&under.closest('[data-tone]')?.dataset.tone;toc.classList.toggle('light',tone==='dark');toc.classList.toggle('dim',tone==='img');
  }
  hdTone();
  const y=scrollY;hdEl.classList.toggle('up',y>lastY&&y>240&&!document.body.classList.contains('home-top'));lastY=y;
}
let lastY=0;
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{onScroll();tick=false})}},{passive:true});addEventListener('resize',onScroll);
route();
}
