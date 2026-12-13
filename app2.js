/* ================= shared parts ================= */
const RD=id=>ROUNDS.find(r=>r.id===id);
function rule(id){const r=RD(id);return `<section class="rule clay" style="--c:${r.c}"><span class="bb">${ic(r.ic,22)}</span><p>${r.rule}</p><button class="chipb" data-a="tset" data-m="${r.min}">${ic('clock',16)} المؤقّت: ${mins(r.min)}</button></section>`}
const LEN={vault:VAULT.length,fx:FX.length,err:ERR.length,r1:R1.length,r2:R2.length,r4:R4.length,py:PY.length,tf:TF.length,r3:MAG.length};
function qn(key,word,p){const i=S[key].q,n=LEN[key];
 return `<div class="qn"><button class="nb2" data-a="qnav" data-k="${key}" data-d="-1"${i===0?' disabled':''} aria-label="السابق">${ic('prev',20)}</button><span>${word} <b>${i+1}</b> من ${n}</span><button class="nb2" data-a="qnav" data-k="${key}" data-d="1"${i===n-1?' disabled':''} aria-label="التالي">${ic('next',20)}</button><span class="pts">${pts(p)}</span></div>`}
function awardRow(a,on,p,extra=''){return `<div class="aw">${teams().map(t=>`<button class="chip${on.includes(t)?' on':''}" style="--c:${COLORS[t]}" data-a="${a}" data-t="${t}"${extra} aria-pressed="${on.includes(t)}">${av(t)}${esc(S.names[t])}${on.includes(t)?` <span class="plus"><bdi class="m">+${p}</bdi></span>`:''}</button>`).join('')}</div>`}
const LISTS={r1:R1,r2:R2,r4:R4,py:PY,tf:TF,fx:FX};
function choices(key,fmt,hint,cls=''){const L=LISTS[key],st=S[key],i=st.q,z=L[i],pk=st.pick[i]||[],solved=pk.includes(z.a);
 return `<aside class="side clay"><div class="opts ${cls}">${ord(key,i,z.o).map((v,j)=>{const was=pk.includes(v),c=was?(v===z.a?' yes':' no'):'';
  return `<button class="opt${c}" data-a="pick" data-k="${key}" data-v="${esc(v)}"${solved||was?' disabled':''}><span class="lt">${LET[j]}</span>${fmt(v)}</button>`}).join('')}</div>
 ${solved?`<div class="ans"><b>${ic('check',20,3)} الجواب الصحيح</b><span>${fill(z.x)}</span></div>`:`<div class="row">${hint&&!st.hint[i]?`<button class="btn lite" data-a="hint" data-k="${key}">${ic('bulb')} تلميح</button>`:''}<button class="btn lite" data-a="reveal" data-k="${key}">${ic('eye')} اكشفوا الجواب</button></div>${hint&&st.hint[i]?`<div class="hint">${fill(hint)}</div>`:''}`}
 <h3>${key==='tf'?'أيّ الفرق أصابت؟':'من حلّ أولًا؟'} (${pts(z.p)})</h3>${awardRow('qaw',st.aw[i]||[],z.p,` data-k="${key}"`)}</aside>`}
const solvedQ=key=>{const st=S[key],z=LISTS[key][st.q];return (st.pick[st.q]||[]).includes(z.a)};

/* ================= home ================= */
const MAPP=[[910,112],[750,150],[590,108],[430,150],[270,112],[100,168],[160,300],[300,262],[450,306],[600,262],[740,306],[890,270]];
function smooth(p){let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=` C${[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6]} ${[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6]} ${c}`}return d}
function home(){const path=smooth(MAPP);
 const crew=teams().map(t=>`<g transform="translate(${948-t*40} ${190+(t%2)*8}) scale(.42)">${av(t).replace('<svg class="av" viewBox="0 0 100 108" aria-hidden="true">','<svg width="100" height="108" viewBox="0 0 100 108">')}</g>`).join('');
 const st=ROUNDS.map((r,i)=>{const [x,y]=MAPP[i],dn=S.seen[r.id],up=i<6;return `<g class="stn" role="button" tabindex="0" data-a="go" data-v="${r.id}" aria-label="المحطة ${i+1}: ${r.name}" transform="translate(${x} ${y})">
  <ellipse cx="0" cy="40" rx="34" ry="7" fill="rgba(40,20,90,.12)"/><circle r="38" fill="${r.c}"/><circle r="38" fill="url(#gl)"/>
  <svg x="-17" y="-17" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${I[r.ic]}</svg>
  <circle cx="28" cy="-28" r="14" fill="#fff"/><text x="28" y="-21.5" text-anchor="middle" class="sn">${i+1}</text>
  ${dn?`<g transform="translate(-30 -30)"><circle r="13" fill="#FFC83D" stroke="#fff" stroke-width="3"/><svg x="-8" y="-8" width="16" height="16" viewBox="0 0 24 24" fill="#fff">${I.star.replace(' fill="currentColor"','')}</svg></g>`:''}
  <text y="${up?-52:66}" text-anchor="middle" class="sl">${r.name}</text></g>`}).join('');
 return `<section class="hero clay"><div class="htxt"><h1>رحلة الأرقام</h1><p>اثنتا عشرة محطة من الألغاز والتحديات: موازين، وشيفرات، وخزائن سرّية، وآلات دوال، وإثباتات مستحيلة، وعجلة حظ. كوّنوا الفرق، فكّروا بطريقة مبدعة، واجمعوا النقاط!</p></div>
 <div class="hbtn"><button class="btn" data-a="go" data-v="r1">${ic('play',20)} ابدأوا الرحلة</button><button class="btn lite" data-a="teams">${ic('users')} جهّزوا الفرق</button></div>
 <div class="map"><svg viewBox="0 0 1000 400" role="group" aria-label="خريطة الرحلة">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sk1"/><stop offset="1" class="sk2"/></linearGradient>
  <radialGradient id="gl" cx=".35" cy=".25" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient></defs>
  <rect width="1000" height="400" rx="30" fill="url(#sky)"/>
  <g class="sun"><circle cx="50" cy="50" r="32" fill="#FFC83D"/><circle cx="41" cy="46" r="3.5" fill="#23204A"/><circle cx="59" cy="46" r="3.5" fill="#23204A"/><path d="M42 58Q50 65 58 58" stroke="#23204A" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
  <g class="cloud" fill="#fff" opacity=".9"><g><ellipse cx="560" cy="214" rx="38" ry="14"/><ellipse cx="582" cy="204" rx="22" ry="15"/></g><g><ellipse cx="330" cy="212" rx="34" ry="13"/><ellipse cx="350" cy="203" rx="20" ry="13"/></g></g>
  <path d="M0 300Q160 240 320 295T640 280T1000 270V400H0Z" class="h1"/><path d="M0 345Q200 305 420 352T1000 325V400H0Z" class="h2"/>
  ${crew}
  <path d="${path}" fill="none" class="road" stroke-width="28" stroke-linecap="round"/>
  <path d="${path}" fill="none" stroke="#FFC83D" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>
  ${st}</svg></div></section>`}

/* ================= r1 balance ================= */
function blk(v,x,rev,a){const q=v==='?',t=q?(rev?a:'؟'):v;
 return `<g transform="translate(${x} 0)"><rect x="-29" y="-60" width="58" height="58" rx="14" fill="${q?'url(#bx)':'url(#wt)'}"/><rect x="-29" y="-60" width="58" height="14" rx="7" fill="#fff" opacity=".28"/><text y="-17" text-anchor="middle" class="bt${q?' q':''}${String(t).length>1?' sm':''}">${t}</text></g>`}
function pan(items,rev,a){const n=items.length,w=58,g=5,s=-(n*w+(n-1)*g)/2+w/2;return items.map((v,i)=>blk(v,s+i*(w+g),rev,a)).join('')}
function r1(){const i=S.r1.q,z=R1[i],rev=solvedQ('r1');
 const side=(x,items)=>`<path d="M${x} 100 L${x-86} 214 M${x} 100 L${x+86} 214" stroke="var(--soft)" stroke-width="3"/><path d="M${x-100} 214 H${x+100} Q${x+88} 254 ${x} 254 Q${x-88} 254 ${x-100} 214Z" fill="url(#pn)"/><g transform="translate(${x} 212)">${pan(items,rev,z.a)}</g>`;
 const svg=`<svg class="bal full${rev?' ok':''}" viewBox="-30 0 700 370" role="img" aria-label="ميزان متوازن: في الكفّة الأولى ${z.l.join(' و ').replace(/\?/g,'صندوق')}، وفي الثانية ${z.r.join(' و ').replace(/\?/g,'صندوق')}">
  <defs><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD866"/><stop offset="1" stop-color="#FFAE2B"/></linearGradient>
  <linearGradient id="bx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9D7BFF"/><stop offset="1" stop-color="#5B4BF5"/></linearGradient>
  <linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D3E8"/><stop offset="1" stop-color="#8E9BBE"/></linearGradient></defs>
  <ellipse cx="320" cy="352" rx="150" ry="12" fill="rgba(40,20,90,.1)"/>
  <path d="M320 96 L270 336 H370Z" fill="#8E9BBE"/><rect x="230" y="330" width="180" height="22" rx="11" fill="#6F7CA3"/>
  <g class="beam">${side(90,z.l)}${side(550,z.r)}<rect x="80" y="93" width="480" height="14" rx="7" fill="#6F7CA3"/></g>
  <circle cx="320" cy="100" r="16" fill="#FFC83D" stroke="#fff" stroke-width="4"/></svg>`;
 return rule('r1')+`<div class="play"><div class="pic clay">${qn('r1','سؤال',z.p)}<p class="ask">كم يزن الصندوق البنفسجي؟</p><div class="vis">${svg}</div></div>${choices('r1',num)}</div>`}

/* ================= r2 shape code ================= */
function tok(k){if(SHC[k])return `<span class="sh">${shape(k,SHC[k],SHN[k])}</span>`;if(typeof k==='number')return `<span class="nb">${k}</span>`;return `<span class="op">${k}</span>`}
function r2(){const i=S.r2.q,z=R2[i],rev=solvedQ('r2');
 const rows=z.rows.map(r=>`<div class="eqr" dir="ltr">${r.map(tok).join('')}</div>`).join('');
 const ask=`<div class="eqr ask2" dir="ltr">${z.ask.map(tok).join('')}<span class="op">=</span><span class="qb${rev?' ok':''}">${rev?z.a:'؟'}</span></div>`;
 const key=rev?`<div class="legend">${Object.entries(z.v).map(([k,v])=>`<span>${shape(k,SHC[k],SHN[k])}<b>= ${v}</b></span>`).join('')}</div>`:'';
 return rule('r2')+`<div class="play"><div class="pic clay">${qn('r2','سؤال',z.p)}<div class="vis code">${rows}${ask}${key}</div></div>${choices('r2',num,(z.ask.includes('×')&&(z.ask.includes('+')||z.ask.includes('−')))?'احسبوا قيمة كل شكل أولًا، ثم تذكّروا: الضرب قبل الجمع والطرح!':'ابدؤوا بالسطر الذي فيه شكل واحد فقط يتكرر.')}</div>`}

/* ================= pyramid ================= */
function py(){const i=S.py.q,z=PY[i],rev=solvedQ('py'),H=z.rows.length;
 const hid=(r,c)=>z.hide.some(h=>h[0]===r&&h[1]===c),isAsk=(r,c)=>z.ask[0]===r&&z.ask[1]===c;
 const rows=z.rows.map((row,r)=>`<div class="pyr">${row.map((v,c)=>{const a=isAsk(r,c),h=hid(r,c);
  return `<span class="brk${a?' q':''}${h&&!rev?' blank':''}${(a||h)&&rev?' got':''}">${a?(rev?v:'؟'):h?(rev?v:''):v}</span>`}).join('')}</div>`).reverse().join('');
 return rule('py')+`<div class="play"><div class="pic clay">${qn('py','هرم',z.p)}<p class="ask">ما العدد مكان علامة السؤال؟</p><div class="vis"><div class="pyw" style="--h:${H}">${rows}</div></div></div>${choices('py',num,'ابدؤوا من الحجر الذي تعرفون الحجرين تحته، أو اطرحوا من الحجر الذي فوقه.')}</div>`}

/* ================= r3 magic square ================= */
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function r3(){const st=S.r3,i=st.q,z=MAG[i],g=st.g[i]||(st.g[i]=Array(9).fill(null)),val=j=>j in z.giv?z.giv[j]:g[j];
 const used=new Set([...Array(9).keys()].map(val).filter(v=>v!=null));
 const lineSt=L=>{const v=L.map(val),s=v.reduce((a,b)=>a+(b||0),0),full=v.every(x=>x!=null);return [s,full?(s===z.t?'good':'bad'):'']};
 const solved=[...Array(9).keys()].every(j=>val(j)!=null)&&used.size===9&&LINES.every(L=>lineSt(L)[0]===z.t);
 const badge=(L,lab)=>{const [s,c]=lineSt(L);return `<span class="sum ${c}" aria-label="${lab}: ${s}">${s}</span>`};
 let cells='';
 for(let r=0;r<3;r++){for(let c=0;c<3;c++){const j=r*3+c,gv=j in z.giv;cells+=`<button class="cell${gv?' giv':''}${ui.sel===j?' sel':''}${g[j]!=null&&!gv?' fill':''}" data-a="cell" data-i="${j}"${gv?' disabled':''} aria-label="خانة ${j+1}${val(j)!=null?': '+val(j):' فارغة'}">${val(j)??''}</button>`}cells+=badge(LINES[r],'مجموع الصف '+(r+1))}
 cells+=[3,4,5].map(k=>badge(LINES[k],'مجموع العمود '+(k-2))).join('')+badge(LINES[6],'مجموع القطر');
 const pad=z.set.map(v=>{const u=used.has(v)&&!(ui.sel!=null&&g[ui.sel]===v);return `<button class="key" data-a="key" data-v="${v}"${u||ui.sel==null||solved?' disabled':''}>${v}</button>`}).join('');
 return rule('r3')+`<div class="play"><div class="pic clay">${qn('r3','مربع',z.p)}
  <p class="ask">اجعلوا كل مجموع يساوي <span class="tgt">${z.t}</span></p>
  <div class="vis"><div class="msq" dir="ltr">${cells}</div><p class="dg">القطر الآخر: ${badge(LINES[7],'مجموع القطر الآخر')}</p></div>
  ${solved?`<div class="win">${ic('star',24)} مربع سحري كامل!</div>`:''}</div>
  <aside class="side clay"><h3>${ui.sel==null?'اختاروا خانة فارغة أولًا':'اختاروا عددًا للخانة'}</h3><div class="pad">${pad}</div>
  <div class="row"><button class="btn lite" data-a="clr"${ui.sel==null||g[ui.sel]==null?' disabled':''}>${ic('x')} امسحوا</button><button class="btn lite" data-a="msreset">${ic('reset')} من جديد</button><button class="btn lite" data-a="mssol">${ic('eye')} الحل</button></div>
  <h3>من حلّ المربع؟ (${pts(z.p)})</h3>${awardRow('maw',st.aw[i]||[],z.p)}</aside></div>`}

/* ================= r4 pizza ================= */
function pizza(n,k,mode,eat){const R=96,cx=110,cy=110,pt=(a,r)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];let o='';
 const eaten=mode==='eat'?eat.reduce((a,b)=>a+b,0):0;
 for(let i=0;i<n;i++){const a0=i*360/n,a1=(i+1)*360/n,p0=pt(a0,R),p1=pt(a1,R),d=`M${cx} ${cy}L${p0}A${R} ${R} 0 0 1 ${p1}Z`;
  if(i<eaten){o+=`<path d="${d}" fill="none" stroke="${i<eat[0]?'#FF5C9D':'#3AA8FF'}" stroke-width="3" stroke-dasharray="6 6"/>`;continue}
  const top=mode==='eat'||i<k;o+=`<path d="${d}" fill="${top?'#FFC24A':'#FFE08A'}" stroke="#E79A3C" stroke-width="3"/>`;
  if(top){const m=(a0+a1)/2;[[m,48],[m-360/n/4,78],[m+360/n/4,76]].forEach(([a,r],j)=>{if(n>6&&j===2)return;const [x,y]=pt(a,r);o+=`<circle cx="${x}" cy="${y}" r="${n>6?9:11}" fill="#E5484D"/><circle cx="${x-3}" cy="${y-3}" r="2.4" fill="#fff" opacity=".45"/>`})}}
 return `<svg class="pz" viewBox="0 0 220 222" role="img" aria-label="بيتزا من ${n} شرائح"><circle cx="110" cy="114" r="106" fill="rgba(40,20,90,.1)"/><circle cx="110" cy="110" r="106" fill="#D9893A"/>${o}</svg>`}
function r4(){const i=S.r4.q,z=R4[i],rev=solvedQ('r4');let pic='',fmt=v=>frac(v),cls='',extra='';
 if(z.k==='show')pic=pizza(z.n,z.f,'top');
 if(z.k==='pct'){pic=pizza(z.n,z.f,'top');fmt=num}
 if(z.k==='eat'){pic=rev?pizza(z.n,0,'eat',z.e):pizza(z.n,z.n,'top');fmt=num;if(rev)extra=`<p class="lg"><span style="--c:#FF5C9D">ما أكله ${z.nm[0]}</span><span style="--c:#3AA8FF">ما أكله ${z.nm[1]}</span></p>`}
 if(z.k==='cmp'){const [an,ad]=z.A.split('/').map(Number),[bn,bd]=z.B.split('/').map(Number);cls='o1';
  pic=`<div class="pzrow"><div class="pzc"><span class="tag">أ</span>${frac(z.A)}${rev?pizza(ad,an,'top'):''}</div><span class="vs">${rev?(z.a==='='?'=':z.a==='A'?'&lt;':'&gt;'):'؟'}</span><div class="pzc"><span class="tag">ب</span>${frac(z.B)}${rev?pizza(bd,bn,'top'):''}</div></div>`;
  fmt=v=>v==='A'?'البيتزا أ':v==='B'?'البيتزا ب':'متساويتان'}
 return rule('r4')+`<div class="play"><div class="pic clay">${qn('r4','سؤال',z.p)}<p class="ask">${fill(z.q)}</p><div class="vis${z.k==='cmp'?' cmp':''}">${pic}</div>${extra}</div>${choices('r4',fmt,z.k==='cmp'?'ارسموا البيتزا في أذهانكم، أو وحّدوا المقامات.':'',cls)}</div>`}

/* ================= true / false ================= */
function tf(){const i=S.tf.q,z=TF[i],rev=solvedQ('tf');
 return rule('tf')+`<div class="play"><div class="pic clay">${qn('tf','جملة',z.p)}<div class="vis"><div class="tfc${rev?(z.a==='T'?' t':' f'):''}"><p>${fill(z.s)}</p>${rev?`<span class="tfb">${ic(z.a==='T'?'check':'x',40,3)} ${z.a==='T'?'صح':'خطأ'}</span>`:'<span class="tfh">صح أم خطأ؟</span>'}</div></div></div>
 ${choices('tf',v=>v==='T'?`${ic('check',28,3)} صح`:`${ic('x',28,3)} خطأ`,'','tfo')}</div>`}

/* ================= vault ================= */
function vault(){const st=S.vault,i=st.q,z=VAULT[i],d=st.d[i]||[0,0,0],op=!!st.open[i],tr=st.tries[i]||0,bad=ui.vbad;ui.vbad=false;
 const clues=z.cl.map((c,k)=>`<div class="clue"><span class="cn">${k+1}</span>${c.d?`<span class="dg3">${[...c.d].map(x=>`<i>${x}</i>`).join('')}</span>`:''}<span>${fill(c.t)}</span></div>`).join('');
 const hdl=`<svg class="hdl" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="14" fill="#5C6784"/>${[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})"><rect x="-4" y="-44" width="8" height="34" rx="4" fill="#5C6784"/><circle cy="-44" r="7" fill="#39425A"/></g>`).join('')}</svg>`;
 return rule('vault')+`<div class="play"><div class="pic clay">${qn('vault','خزنة',z.p)}<div class="vis vt"><div class="clues">${clues}</div>
  <div class="vbox"><div class="safe${op?' open':''}${bad?' no':''}"><div class="inside">${ic('star',40)}${ic('star',28)}${ic('star',34)}</div><div class="door">${hdl}</div><i class="lamp"></i></div>
  <div class="dials">${d.map((v,k)=>`<div class="dial"><button data-a="dial" data-i="${k}" data-d="1" aria-label="زيادة الخانة ${k+1}"${op?' disabled':''}>${ic('up',22,3)}</button><span>${op?z.code[k]:v}</span><button data-a="dial" data-i="${k}" data-d="-1" aria-label="إنقاص الخانة ${k+1}"${op?' disabled':''}>${ic('down',22,3)}</button></div>`).join('')}</div>
  ${op?`<div class="win">${ic('lock',22)} فُتحت الخزنة!</div>`:`<button class="btn" data-a="vtry" style="--c:#0E9F8E">${ic('lock')} افتحوا الخزنة</button>`}</div></div></div>
 <aside class="side clay"><h3>المحاولات: ${tr}</h3>${op?`<div class="ans"><b>${ic('check',20,3)} الرقم السرّي: ${num(z.code)}</b><span>${fill(z.x)}</span></div>`:`<div class="row"><button class="btn lite" data-a="vrev">${ic('eye')} اكشفوا الرقم</button></div><div class="hint">نصيحة: ابدؤوا بالدليل الذي يستبعد أكثر الاحتمالات.</div>`}
 <h3>من فتح الخزنة أولًا؟ (${pts(z.p)})</h3>${awardRow('vaw',st.aw[i]||[],z.p)}</aside></div>`}

/* ================= function machine ================= */
const fmtN=v=>Number.isInteger(v)?String(v).replace('-','−'):String(+v.toFixed(3));
function fx(){const st=S.fx,i=st.q,z=FX[i],tr=st.tr[i]||[],last=tr[tr.length-1],run=ui.fxRun;ui.fxRun=false;
 const gear=`<svg viewBox="-50 -50 100 100" aria-hidden="true"><path fill="#fff" d="${Array.from({length:8},(_,k)=>{const a=k*45*Math.PI/180,b=(k*45+22.5)*Math.PI/180;return `${k?'L':'M'}${(46*Math.cos(a-.2)).toFixed(1)} ${(46*Math.sin(a-.2)).toFixed(1)}L${(46*Math.cos(a+.2)).toFixed(1)} ${(46*Math.sin(a+.2)).toFixed(1)}L${(34*Math.cos(b-.25)).toFixed(1)} ${(34*Math.sin(b-.25)).toFixed(1)}L${(34*Math.cos(b+.25)).toFixed(1)} ${(34*Math.sin(b+.25)).toFixed(1)}`}).join('')}Z"/><circle r="14" fill="#7C5CFF"/></svg>`;
 const tab=tr.slice(-8);
 return rule('fx')+`<div class="play"><div class="pic clay">${qn('fx','آلة',z.p)}<div class="vis fxv"><div class="mach${run?' run':''}" dir="ltr"><div class="mio in">${last!=null?fmtN(last):'x'}</div><span class="arw">→</span><div class="mbox"><span class="g g1">${gear}</span><span class="g g2">${gear}</span><b>f</b></div><span class="arw">→</span><div class="mio out">${last!=null?fmtN(z.f(last)):'؟'}</div></div>
  <p class="fxl">اختاروا عددًا يدخل الآلة:</p><div class="ins">${z.ins.map(v=>`<button data-a="feed" data-v="${v}" class="${tr.includes(v)?'used':''}">${fmtN(v)}</button>`).join('')}</div>
  ${tab.length?`<div class="ftab" dir="ltr"><span class="h">x</span><span class="h">f(x)</span>${tab.map(v=>`<span>${fmtN(v)}</span><span class="y">${fmtN(z.f(v))}</span>`).join('')}</div>`:''}</div></div>
 ${choices('fx',v=>`<bdi class="m">f(x) = ${v}</bdi>`,'جرّبوا [x = 0] أولًا، ثم [x = 1] و[x = 2]، وانظروا كم يزيد الناتج في كل مرة.','o1').replace('<aside class="side clay">',`<aside class="side clay"><h3>عدد التجارب: ${tr.length}${tr.length?` <button class="lnk" data-a="fxclr">امسحوا</button>`:''}</h3>`)}</div>`}

/* ================= spot the mistake ================= */
function err(){const st=S.err,i=st.q,z=ERR[i],pk=st.pick[i]||[],solved=pk.includes(z.b);
 const lines=z.l.map((t,k)=>{const c=pk.includes(k)?(k===z.b?' bad':' no'):'',ar=/[؀-ۿ]/.test(t);return `<button class="stp${c}${ar?' ar':''}" data-a="epick" data-i="${k}"${solved||pk.includes(k)?' disabled':''}><span class="k">${k+1}</span><bdi>${ar?fill(t):t.replace(/[\[\]]/g,'')}</bdi>${k===z.b&&solved?ic('x',26,3):''}</button>`}).join('');
 return rule('err')+`<div class="play"><div class="pic clay">${qn('err','حلّ',z.p)}<p class="ask">${z.q}: أين الخدعة؟</p>${z.pre?`<p class="pre">${fill(z.pre)}</p>`:''}<div class="vis"><div class="steps" style="--n:${z.l.length}">${lines}</div></div></div>
 <aside class="side clay">${solved?`<div class="ans"><b>${ic('check',20,3)} الخدعة في السطر ${z.b+1}</b><span>${fill(z.x)}</span></div>`:`<p class="tip">اضغطوا على السطر الذي فيه الخدعة. كل الأسطر تبدو بريئة… إلا واحدًا!</p><div class="row"><button class="btn lite" data-a="erev">${ic('eye')} اكشفوا الخدعة</button></div>`}
 <h3>من اصطاد الخدعة وشرحها؟ (${pts(z.p)})</h3>${awardRow('eaw',st.aw[i]||[],z.p)}</aside></div>`}

/* ================= r5 wheel ================= */
function wheelSvg(){const R=190,pt=a=>[200+R*Math.sin(a*Math.PI/180),200-R*Math.cos(a*Math.PI/180)];
 return `<svg viewBox="0 0 400 400" class="whl" role="img" aria-label="عجلة التحديات"><g id="wg" style="transform:rotate(${S.r5.rot}deg)">${WHEEL.map((w,i)=>{const a0=i*45,a1=a0+45,[x0,y0]=pt(a0),[x1,y1]=pt(a1),m=a0+22.5,flip=m>90&&m<270;
  return `<path d="M200 200L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${w.c}" stroke="#fff" stroke-width="4"/><text transform="rotate(${flip?m+180:m} 200 200)" x="200" y="${flip?(w.l.length>4?350:354):(w.l.length>4?62:66)}" text-anchor="middle" class="wl${w.l.length>4?' sm':''}">${w.l}</text>`}).join('')}
  ${Array.from({length:8},(_,i)=>{const [x,y]=pt(i*45);return `<circle cx="${200+(x-200)*.95}" cy="${200+(y-200)*.95}" r="5" fill="#fff"/>`}).join('')}</g>
  <circle cx="200" cy="200" r="40" fill="#fff"/><circle cx="200" cy="200" r="30" fill="#2A2747"/><text x="200" y="208" text-anchor="middle" class="wc">لِف</text></svg>`}
function r5(){const st=S.r5,t=st.turn%S.n,c=st.cur,w=c?WHEEL[c.i]:null;let card='';
 if(c){const q=c.qi!=null?BANK[w.k][c.qi]:null,p=(w.p||0)*(st.dbl?2:1);
  if(q)card=`<div class="chal" style="--c:${w.c}"><span class="ctag">${w.n} · ${pts(p)}${st.dbl?' (مضاعفة!)':''}</span><p class="cq">${fill(q[0])}</p>${c.rev?`<div class="ans"><b>الجواب: ${num(q[1])}</b></div>`:`<button class="btn lite" data-a="r5rev">${ic('eye')} اكشفوا الجواب</button>`}
   <div class="dact"><button class="btn" style="--c:var(--ok)" data-a="r5ok">${ic('check',20,3)} صحيحة: ${pts(p)} لـ${esc(S.names[t])}</button><button class="btn lite" data-a="r5no">${ic('x')} خطأ، الدور التالي</button></div></div>`;
  else if(w.k==='free')card=`<div class="chal" style="--c:${w.c}"><span class="ctag">هدية!</span><p class="cq">نقطة مجانية لفريق ${esc(S.names[t])}</p><div class="dact"><button class="btn" style="--c:var(--ok)" data-a="r5free">${ic('gift')} خذوا النقطة</button></div></div>`;
  else if(w.k==='dbl')card=`<div class="chal" style="--c:${w.c}"><span class="ctag">مضاعفة ×2</span><p class="cq">فريق ${esc(S.names[t])} يدير العجلة مرة أخرى، ونقاط سؤاله القادم مضاعفة!</p><div class="dact"><button class="btn" data-a="r5dbl">${ic('spark')} لِفّوا من جديد</button></div></div>`;
  else card=`<div class="chal" style="--c:${w.c}"><span class="ctag">دور ضائع</span><p class="cq">للأسف! ينتقل الدور إلى الفريق التالي.</p><div class="dact"><button class="btn lite" data-a="r5skip">الدور التالي ${ic('next')}</button></div></div>`}
 return rule('r5')+`<div class="play"><div class="pic clay"><div class="vis wv"><div class="ptr" aria-hidden="true"></div>${wheelSvg()}</div><button class="btn" data-a="spin" id="spinb"${c||ui.spin?' disabled':''}>${ic('wheel')} ${ui.spin?'العجلة تدور…':st.dbl?'لِفّوا (مضاعفة ×2)':'لِفّوا العجلة'}</button></div>
 <aside class="side clay"><h3>دور من؟</h3><div class="aw">${teams().map(k=>`<button class="chip${k===t?' on':''}" style="--c:${COLORS[k]}" data-a="r5turn" data-t="${k}" aria-pressed="${k===t}">${av(k)}${esc(S.names[k])}</button>`).join('')}</div>
 ${card||`<div class="empty">${shape(SHAPES[t],COLORS[t])}<p>دور فريق <b>${esc(S.names[t])}</b>. اضغطوا «لِفّوا العجلة» وانتظروا المفاجأة!</p></div>`}
 <p class="lg">${WHEEL.map(w=>`<span style="--c:${w.c}">${w.n}${w.p?' ('+w.p+')':''}</span>`).join('')}</p></aside></div>`}

/* ================= r6 flash ================= */
function r6(){const st=S.r6,c=st.card,L=LV6[c?c.lv:st.lv];let body;
 if(!c)body=`<div class="fc idle"><span class="fbig">${ic('bolt',80,2)}</span><p>اختاروا المستوى ثم اضغطوا «بطاقة جديدة»</p></div>`;
 else{const el=Math.min(L.s,(Date.now()-c.t0)/1000),over=el>=L.s;
  body=`<div class="fc${over&&!c.rev?' over':''}" id="fc"><svg class="rg" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="rb"/><circle cx="60" cy="60" r="52" class="rf" style="animation-duration:${L.s}s;animation-delay:-${el.toFixed(2)}s"/></svg><span class="sec" id="sec">${Math.ceil(L.s-el)}</span>
  <p class="fe${c.e.replace(/\[|\]/g,'').length>16?' long':''}">${fill(c.e)}</p>${c.rev?`<p class="fa">= ${num(c.a)}</p>`:`<p class="tu">انتهى الوقت!</p>`}</div>`}
 return rule('r6')+`<div class="play"><div class="pic clay"><div class="vis">${body}</div></div>
 <aside class="side clay"><h3>المستوى</h3><div class="aw">${LV6.map((l,k)=>`<button class="chip${st.lv===k?' on':''}" style="--c:${['#22C99A','#3AA8FF','#FF5C9D','#A46BFF'][k]};padding-inline-start:12px" data-a="lv" data-i="${k}" aria-pressed="${st.lv===k}">${l.n} · ${l.s} ث · ${pts(l.p)}</button>`).join('')}</div>
 <div class="row"><button class="btn" data-a="newc">${ic('bolt')} بطاقة جديدة</button>${c&&!c.rev?`<button class="btn lite" data-a="rev6">${ic('eye')} اكشفوا الجواب</button>`:''}</div>
 ${c?`<h3>من قال الجواب أولًا؟ (${pts(L.p)})</h3>${awardRow('faw',c.aw,L.p)}`:''}
 ${st.past.length?`<h3>البطاقات السابقة</h3><ul class="past">${st.past.slice(0,3).map(p=>`<li><span>${fill(p[0])}</span><b>${num(p[1])}</b></li>`).join('')}</ul>`:''}</aside></div>`}

/* ================= end ================= */
function rend(){const ord2=teams().sort((a,b)=>S.score[b]-S.score[a]),top=S.score[ord2[0]],win=ord2.filter(t=>S.score[t]===top);
 const title=top<=0?'لم تُجمع نقاط بعد':win.length>1?'تعادل في القمة!':'البطل: '+esc(S.names[win[0]]);
 let rk=0,prev=null;const ranks=ord2.map((t,j)=>{if(S.score[t]!==prev){rk=j+1;prev=S.score[t]}return rk});
 const pod=[1,0,2].filter(j=>j<ord2.length).map(j=>{const t=ord2[j];return `<div class="pd p${ranks[j]}" style="--c:${COLORS[t]}"><div class="pav">${av(t)}</div><b class="pn">${esc(S.names[t])}</b><div class="blk"><span class="pr">${ranks[j]}</span><span class="ps">${S.score[t]} نقطة</span></div></div>`}).join('');
 const rest=ord2.slice(3).map((t,j)=>`<li style="--c:${COLORS[t]}"><span class="rk">${ranks[j+3]}</span>${av(t)}<b>${esc(S.names[t])}</b><span class="rs">${S.score[t]}</span></li>`).join('');
 return `<section class="endc clay"><span class="crown">${ic('trophy',36,2)}</span><h2 class="champ">${title}</h2><p>أحسنتم جميعًا! هذه نتيجة رحلة اليوم.</p><div class="podium">${pod}</div>${rest?`<ol class="rest">${rest}</ol>`:''}
 <div class="dact" style="justify-content:center"><button class="btn" data-a="party">${ic('spark')} احتفلوا من جديد</button><button class="btn lite" data-a="teams">${ic('reset')} رحلة جديدة</button></div></section>`}
