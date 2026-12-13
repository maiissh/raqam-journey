/* ================= render ================= */
const VIEWS={home,r1,r2,py,r3,r4,tf,vault,err,fx,r5,r6,end:rend};
function render(){
 $('tabs').innerHTML=`<button class="tab${S.view==='home'?' on':''}" data-a="go" data-v="home"${S.view==='home'?' aria-current="page"':''}><span class="bub" style="--c:#23204A">${ic('home',18)}</span>الخريطة</button>`+ROUNDS.map(x=>`<button class="tab${S.view===x.id?' on':''}" data-a="go" data-v="${x.id}" style="--c:${x.c}"${S.view===x.id?' aria-current="page"':''}><span class="bub">${ic(x.ic,18)}</span>${x.name}${S.seen[x.id]&&S.view!==x.id?`<span class="dn">${ic('star',14)}</span>`:''}</button>`).join('');
 $('score').innerHTML=teams().map(t=>`<div class="tok${S.view==='r5'&&S.r5.turn%S.n===t?' turn':''}" id="tk${t}" style="--c:${COLORS[t]}">${av(t)}<div><div class="nm">${esc(S.names[t])}</div><div class="pt">${S.score[t]}</div></div><button class="pm" data-a="plus" data-t="${t}" aria-label="نقطة لفريق ${esc(S.names[t])}">+</button><button class="pm" data-a="minus" data-t="${t}" aria-label="إنقاص نقطة من فريق ${esc(S.names[t])}">−</button></div>`).join('');
 $('stage').innerHTML=(VIEWS[S.view]||home)();
 $('bundo').disabled=!hist.length;
 for(const [t,p] of ui.fx){const el=$('tk'+t);if(!el)continue;el.classList.add('bump');const f=document.createElement('span');f.className='fly';f.innerHTML=`<bdi class="m">${p>0?'+':''}${p}</bdi>`;el.appendChild(f)}
 ui.fx=[];save()}

/* ================= timer ================= */
const T={len:600,left:600,run:false,id:0};
function tdraw(){const m=Math.floor(T.left/60),s=T.left%60;$('tout').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');$('tplay').innerHTML=ic(T.run?'pause':'play',18);$('tplay').setAttribute('aria-label',T.run?'إيقاف المؤقّت':'تشغيل المؤقّت');$('timer').classList.toggle('done',T.left===0);$('timer').classList.toggle('low',T.left>0&&T.left<=30)}
function tset(m){clearInterval(T.id);T.run=false;T.len=T.left=m*60;tdraw()}
function tplay(){if(T.run){clearInterval(T.id);T.run=false}else{tone([660],.08,.05);if(T.left===0)T.left=T.len;T.run=true;T.id=setInterval(()=>{T.left--;if(T.left<=0){T.left=0;clearInterval(T.id);T.run=false;tone([880,880,880,1175],.3,.25)}tdraw()},1000)}tdraw()}
setInterval(()=>{const c=S.r6.card;if(S.view!=='r6'||!c||c.rev)return;const L=LV6[c.lv],el=(Date.now()-c.t0)/1000,s=$('sec'),fc=$('fc');if(!s)return;s.textContent=Math.max(0,Math.ceil(L.s-el));if(el>=L.s&&fc&&!fc.classList.contains('over')){fc.classList.add('over');boo()}},250);

/* ================= colours ================= */
const BGS=[['#FFF3E3','مشمشي'],['#F7F5F1','كريمي'],['#FFFFFF','أبيض'],['#EAF2FB','سماوي'],['#E9F6EF','نعناعي'],['#F1ECFA','بنفسجي'],['#FCEDE6','خوخي'],['#FFF6D6','ليموني'],['#EDEBE6','رمادي دافئ'],['#1E2340','كحلي'],['#16142B','ليلي']];
const ACC=[['#5B4BF5','بنفسجي'],['#2F78D6','أزرق'],['#12946E','أخضر'],['#D23D82','وردي'],['#D2601C','برتقالي'],['#0D8792','فيروزي'],['#2A2747','كحلي']];
const LK0={bg:'#FFF3E3',sh:0,acc:'#5B4BF5'};
let LK={...LK0};try{Object.assign(LK,JSON.parse(localStorage.getItem('raqam-look2')||'{}'))}catch(e){}
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toHex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
function shade(h,p){const c=hx(h),t=p<0?255:0,k=Math.abs(p)/100;return toHex(c.map(v=>v+(t-v)*k))}
function lum(h){const [r,g,b]=hx(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
function applyLook(){const bg=shade(LK.bg,LK.sh),r=document.documentElement,c=hx(bg);
 r.style.setProperty('--bg',bg);r.style.setProperty('--bg2',bg==='#fff3e3'?'#FFE3C2':shade(bg,7));r.style.setProperty('--indigo',LK.acc);
 const dark=lum(bg)<.2;r.style.colorScheme=dark?'dark':'light';
 if(dark){r.style.setProperty('--card',toHex(c.map(v=>v+(255-v)*.07)));r.style.setProperty('--card2',toHex(c.map(v=>v+(255-v)*.13)));r.style.setProperty('--line',toHex(c.map(v=>v+(255-v)*.2)))}
 else{['--card','--card2','--line'].forEach(k=>r.style.removeProperty(k))}
 try{localStorage.setItem('raqam-look2',JSON.stringify(LK))}catch(e){}}
function renderLook(){$('dlg').className='dlg lk';
 $('dlg').innerHTML=`<div class="dbox clay" role="dialog" aria-modal="false" aria-labelledby="lt"><div class="drow"><h2 id="lt">الألوان</h2><button class="ibtn" data-a="dclose" aria-label="إغلاق">${ic('x')}</button></div>
 <h3 class="lh">لون الخلفية</h3><div class="sw">${BGS.map(([c,n])=>`<button class="swb${LK.bg===c?' on':''}" style="--s:${c}" data-a="lkbg" data-c="${c}" aria-label="${n}" aria-pressed="${LK.bg===c}" title="${n}"></button>`).join('')}
 <label class="swb cus" title="لون من اختياركم" aria-label="لون خلفية من اختياركم"><input type="color" id="lkpick" value="${LK.bg}">${ic('palette',18)}</label></div>
 <h3 class="lh">فاتح أو غامق</h3><div class="rng"><span>أفتح</span><input type="range" id="lksh" min="-60" max="60" step="5" value="${LK.sh}" aria-label="درجة الخلفية: فاتح أو غامق"><span>أغمق</span></div>
 <h3 class="lh">لون الأزرار</h3><div class="sw">${ACC.map(([c,n])=>`<button class="swb${LK.acc===c?' on':''}" style="--s:${c}" data-a="lkacc" data-c="${c}" aria-label="${n}" aria-pressed="${LK.acc===c}" title="${n}"></button>`).join('')}</div>
 <div class="dact"><button class="btn" data-a="dclose">${ic('check',20,3)} تمام</button><button class="btn lite" data-a="lkreset">${ic('reset')} الألوان الأصلية</button></div></div>`;
 $('dlg').hidden=false}

/* ================= teams dialog ================= */
function renderDlg(){const n=ui.dn;
 $('dlg').innerHTML=`<div class="dbox clay" role="dialog" aria-modal="true" aria-labelledby="dt"><h2 id="dt">الفرق</h2>
 <div class="drow"><span>عدد الفرق</span><div class="cnt">${[2,3,4,5,6].map(k=>`<button class="${k===n?'on':''}" data-a="dn" data-n="${k}" aria-pressed="${k===n}">${k}</button>`).join('')}</div></div>
 ${Array.from({length:n},(_,i)=>`<label>${av(i)}<input id="nm${i}" data-i="${i}" maxlength="18" value="${esc(ui.names[i]||'')}" aria-label="اسم الفريق ${i+1}"></label>`).join('')}
 <div class="dact"><button class="btn" data-a="dsave">${ic('check',20,3)} حفظ</button><button class="btn lite" data-a="dclose">إلغاء</button><button class="btn warn" data-a="dreset">${ui.cr?'اضغطوا مرة أخرى للتأكيد':'رحلة جديدة: صفّروا كل شيء'}</button></div></div>`}
function openDlg(){$('dlg').className='dlg';ui.dn=S.n;ui.names=S.names.slice();ui.cr=false;renderDlg();$('dlg').hidden=false;$('nm0')?.focus()}
const closeDlg=()=>{$('dlg').hidden=true};

/* ================= actions ================= */
function go(v){S.view=v;if(v!=='home')S.seen[v]=true;ui.sel=null;if(!T.run&&v!=='home')tset(RD(v).min);render();window.scrollTo({top:0});if(v==='end'&&S.score.some(x=>x>0))setTimeout(()=>{confetti(90);yay()},200)}
function run(b){const d=b.dataset,t=+d.t;
 switch(d.a){
 case 'go':go(d.v);break;
 case 'plus':act(()=>give(t,1));break;
 case 'minus':act(()=>give(t,-1));break;
 case 'undo':if(hist.length){S=JSON.parse(hist.pop());render()}break;
 case 'teams':openDlg();break;
 case 'fs':{const de=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else (de.requestFullscreen||de.webkitRequestFullscreen).call(de)?.catch?.(()=>{})}catch(e){}break}
 case 'tplay':tplay();break;
 case 'treset':clearInterval(T.id);T.run=false;T.left=T.len;tdraw();break;
 case 'tmenu':{const p=$('tpop');p.hidden=!p.hidden;$('tout').setAttribute('aria-expanded',!p.hidden);break}
 case 'tset':tset(+d.m);$('tpop').hidden=true;break;
 case 'pick':{const st=S[d.k],z=LISTS[d.k][st.q];let v=d.v;if(typeof z.a==='number')v=+v;const pk=st.pick[st.q]=st.pick[st.q]||[];if(!pk.includes(v))pk.push(v);if(v===z.a){yay();confetti(40)}else boo();render();break}
 case 'reveal':{const st=S[d.k],z=LISTS[d.k][st.q],pk=st.pick[st.q]=st.pick[st.q]||[];pk.push(z.a);render();break}
 case 'hint':S[d.k].hint[S[d.k].q]=true;render();break;
 case 'qnav':{const st=S[d.k];st.q=Math.max(0,Math.min(LEN[d.k]-1,st.q+ +d.d));ui.sel=null;render();break}
 case 'qaw':act(()=>{const st=S[d.k],q=st.q;st.aw[q]=st.aw[q]||[];tog(st.aw[q],t,LISTS[d.k][q].p)});break;
 case 'cell':ui.sel=+d.i;render();break;
 case 'key':{const st=S.r3,g=st.g[st.q];if(ui.sel==null)break;g[ui.sel]=+d.v;const z=MAG[st.q],val=j=>j in z.giv?z.giv[j]:g[j];
  const done=[...Array(9).keys()].every(j=>val(j)!=null)&&new Set([...Array(9).keys()].map(val)).size===9&&LINES.every(L=>L.reduce((a,j)=>a+val(j),0)===z.t);
  const nx=[...Array(9).keys()].find(j=>!(j in z.giv)&&g[j]==null);ui.sel=done?null:(nx??ui.sel);render();if(done){yay();confetti(80)}break}
 case 'clr':S.r3.g[S.r3.q][ui.sel]=null;render();break;
 case 'msreset':S.r3.g[S.r3.q]=Array(9).fill(null);ui.sel=null;render();break;
 case 'mssol':{const z=MAG[S.r3.q];S.r3.g[S.r3.q]=z.sol.map((v,j)=>j in z.giv?null:v);ui.sel=null;render();break}
 case 'maw':act(()=>{const st=S.r3,q=st.q;st.aw[q]=st.aw[q]||[];tog(st.aw[q],t,MAG[q].p)});break;
 case 'spin':{if(ui.spin||S.r5.cur)break;const i=rnd(0,7),st=S.r5,base=Math.ceil(st.rot/360)*360,target=base+360*6-(i*45+22.5)+rnd(-14,14);
  ui.spin=true;b.disabled=true;b.innerHTML=ic('wheel')+' العجلة تدور…';const g=$('wg');tone([440],.05,.04);
  requestAnimationFrame(()=>{g.style.transition='transform 4.2s cubic-bezier(.12,.7,.15,1)';g.style.transform=`rotate(${target}deg)`});
  setTimeout(()=>{ui.spin=false;st.rot=target%360;const w=WHEEL[i];let qi=null;
   if(BANK[w.k]){const u=st.used[w.k]=st.used[w.k]||[];if(u.length>=BANK[w.k].length)u.length=0;const free=BANK[w.k].map((_,j)=>j).filter(j=>!u.includes(j));qi=free[rnd(0,free.length-1)];u.push(qi)}
   st.cur={i,qi,rev:false};w.k==='skip'?boo():tone([523,784],.14,.12);render()},4400);break}
 case 'r5rev':S.r5.cur.rev=true;render();break;
 case 'r5ok':act(()=>{const st=S.r5,w=WHEEL[st.cur.i];give(st.turn%S.n,w.p*(st.dbl?2:1));st.dbl=false;st.cur=null;st.turn=(st.turn+1)%S.n});yay();break;
 case 'r5no':{const st=S.r5;st.dbl=false;st.cur=null;st.turn=(st.turn+1)%S.n;render();break}
 case 'r5free':act(()=>{const st=S.r5;give(st.turn%S.n,1);st.cur=null;st.turn=(st.turn+1)%S.n});yay();break;
 case 'r5dbl':S.r5.dbl=true;S.r5.cur=null;render();break;
 case 'r5skip':{const st=S.r5;st.cur=null;st.dbl=false;st.turn=(st.turn+1)%S.n;render();break}
 case 'r5turn':S.r5.turn=t;render();break;
 case 'lv':S.r6.lv=+d.i;render();break;
 case 'dial':{const st=S.vault,i=st.q,a=st.d[i]=st.d[i]||[0,0,0];a[+d.i]=(a[+d.i]+ +d.d+10)%10;render();break}
 case 'vtry':{const st=S.vault,i=st.q,z=VAULT[i],code=(st.d[i]||[0,0,0]).join('');st.tries[i]=(st.tries[i]||0)+1;if(code===z.code){st.open[i]=true;yay();confetti(80)}else{ui.vbad=true;boo()}render();break}
 case 'vrev':{const st=S.vault,i=st.q;st.open[i]=true;st.d[i]=VAULT[i].code.split('').map(Number);render();break}
 case 'vaw':act(()=>{const st=S.vault,q=st.q;st.aw[q]=st.aw[q]||[];tog(st.aw[q],t,VAULT[q].p)});break;
 case 'feed':{const st=S.fx,tr=st.tr[st.q]=st.tr[st.q]||[];const v=+d.v;if(tr[tr.length-1]!==v||tr.length===0){tr.push(v)}ui.fxRun=true;tone([440,660],.1,.06);render();break}
 case 'fxclr':S.fx.tr[S.fx.q]=[];render();break;
 case 'epick':{const st=S.err,i=st.q,pk=st.pick[i]=st.pick[i]||[],k=+d.i;if(!pk.includes(k))pk.push(k);if(k===ERR[i].b){yay();confetti(40)}else boo();render();break}
 case 'erev':{const st=S.err,i=st.q,pk=st.pick[i]=st.pick[i]||[];pk.push(ERR[i].b);render();break}
 case 'eaw':act(()=>{const st=S.err,q=st.q;st.aw[q]=st.aw[q]||[];tog(st.aw[q],t,ERR[q].p)});break;
 case 'newc':{const st=S.r6;if(st.card){st.past.unshift([st.card.e,st.card.a]);st.past=st.past.slice(0,5)}const [e,a]=V2.gen(st.lv);st.card={e,a,lv:st.lv,t0:Date.now(),rev:false,aw:[]};tone([700],.06,.05);render();break}
 case 'rev6':S.r6.card.rev=true;render();break;
 case 'faw':act(()=>{const c=S.r6.card;tog(c.aw,t,LV6[c.lv].p)});break;
 case 'party':confetti(100);yay();break;
 case 'look':renderLook();break;
 case 'lkbg':LK.bg=d.c;LK.sh=0;applyLook();renderLook();break;
 case 'lkacc':LK.acc=d.c;applyLook();renderLook();break;
 case 'lkreset':LK={...LK0};applyLook();renderLook();break;
 case 'dn':ui.dn=+d.n;renderDlg();break;
 case 'dclose':closeDlg();break;
 case 'dsave':act(()=>{S.n=ui.dn;S.names=DEF.map((x,i)=>String(ui.names[i]||'').trim().slice(0,18)||x);S.r5.turn%=S.n});closeDlg();break;
 case 'dreset':if(!ui.cr){ui.cr=true;renderDlg()}else{hist.push(JSON.stringify(S));const keep={n:S.n,names:S.names};S=fresh();Object.assign(S,keep);closeDlg();tset(10);render()}break;
 }}
document.addEventListener('click',e=>{
 if(e.target.id==='dlg'){closeDlg();return}
 const p=$('tpop');if(!p.hidden&&!e.target.closest('#timer'))p.hidden=true;
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;run(b)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('dlg').hidden)closeDlg();$('tpop').hidden=true;return}
 const b=e.target.closest&&e.target.closest('[role=button][data-a]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();run(b);return}
 if(e.target.matches&&e.target.matches('input'))return;
 if(S.view==='r3'&&ui.sel!=null&&/^[1-9]$/.test(e.key)&&MAG[S.r3.q].t===15){const k=document.querySelector(`.key[data-v="${e.key}"]`);if(k&&!k.disabled)run(k)}});
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='lksh'){LK.sh=+el.value;applyLook();return}
 if(el.id==='lkpick'){LK.bg=el.value.toUpperCase();applyLook();document.querySelectorAll('.swb.on[data-a="lkbg"]').forEach(x=>x.classList.remove('on'));return}
 if(el.id&&el.id.startsWith('nm'))ui.names[+el.dataset.i]=el.value});
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;$('bfs').innerHTML=ic(on?'fsx':'fs');$('bfs').setAttribute('aria-label',on?'الخروج من ملء الشاشة':'ملء الشاشة')});

$('tpop').insertAdjacentHTML('beforeend',[1,2,3,5,8,10,12,15,20].map(m=>`<button data-a="tset" data-m="${m}">${m}</button>`).join(''));
$('trst').innerHTML=ic('reset',18);$('bteams').innerHTML=ic('users');$('bundo').innerHTML=ic('undo');$('blook').innerHTML=ic('palette');$('bfs').innerHTML=ic('fs');
applyLook();
S=load()||fresh();if(!VIEWS[S.view])S.view='home';if(S.r5.cur&&S.r5.cur.i==null)S.r5.cur=null;
const r0=RD(S.view);T.len=T.left=(r0?r0.min:10)*60;
render();tdraw();
