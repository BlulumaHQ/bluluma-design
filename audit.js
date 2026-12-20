// Read-only hero contact sheet: 4 desktop frames + up to 5 phone frames, one slide each.
(async()=>{const W=m=>new Promise(r=>setTimeout(r,m)),P=location.href;
document.documentElement.innerHTML='<body style="margin:0;background:#999;overflow:hidden"></body>';
const V=innerWidth,H=innerHeight,F=[];
const mk=(w,h,x,y,s)=>{const f=document.createElement('iframe');f.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:0;transform:scale(${s});transform-origin:0 0`;f.src=P;document.body.append(f);F.push(f);const t0=performance.now(),iv=setInterval(()=>{try{const w=f.contentWindow;if(w.location.href!=='about:blank'&&!w.__p){w.__p=1;w.requestAnimationFrame=cb=>w.setTimeout(()=>cb(w.performance.now()),16);w.cancelAnimationFrame=i=>w.clearTimeout(i)}if(performance.now()-t0>9000)clearInterval(iv)}catch(e){}},3)};
const ds=(V/4-6)/1440,top=Math.round(860*ds)+6,ps=(H-top)/740;
const L=window.LITE;if(L){for(let i=0;i<2;i++)mk(1440,860,i*V/4,0,ds);for(let i=0;i<3;i++)mk(390,740,i*(390*ps+10),top,ps)}else{for(let i=0;i<4;i++)mk(1440,860,i*V/4,0,ds);
for(let i=0;i<5;i++)mk(390,740,i*(390*ps+10),top,ps);}const ND=L?2:4;
await W(L?7000:5000);
const doc=f=>f.contentDocument;
F.forEach(f=>{try{const s=doc(f).createElement('style');s.textContent='html{scrollbar-width:none}';doc(f).head.append(s)}catch(e){}});
const D=f=>{const b=[...doc(f).querySelectorAll('button,[role=tab],a')].filter(b=>{const r=b.getBoundingClientRect();return r.top<1000&&r.width});
let d=b.filter(b=>/slide|^show |go to|投影|第.{0,3}張|切換|^\d+$/i.test(b.getAttribute('aria-label')||'')&&!/next|prev|pause|play|下一|上一|暫停|播放/i.test(b.getAttribute('aria-label')));
if(d.length<2)d=b.filter(x=>x.getAttribute('role')==='tab');return d};
const N=f=>[...doc(f).querySelectorAll('button')].find(b=>/next|下一/i.test(b.getAttribute('aria-label')||'')&&b.getBoundingClientRect().top<1000);
let n=0,err='';
try{n=D(F[0]).length;for(const f of[F[0],F[ND]]){const d=D(f);!L&&d.length>1&&d[d.length-1].click()}await W(2200);for(let i=0;i<F.length;i++){const f=F[i],k=L?(i<2?i+1:i-1):(i<4?i:i-4),d=D(f);if(d[k]){if(k||d.length)d[k].click()}else if(!d.length)for(let j=0;j<k;j++){const x=N(f);if(x){x.click();await W(150)}}}}catch(e){err=String(e)}
await W(4300);
const M=(f,dpr)=>{const w=f.contentWindow,o={};[...doc(f).querySelectorAll('img,video,section *,header *')].forEach(m=>{const r=m.getBoundingClientRect();if(r.top>600||r.width<w.innerWidth*.33||r.height<140)return;if(m.tagName==='IMG'&&m.naturalWidth){const k=(m.currentSrc||m.src).split('/').pop().slice(0,40);const x=Math.max(r.width/m.naturalWidth,r.height/m.naturalHeight)*dpr;if(!o[k]||o[k][1]<x)o[k]=[m.naturalWidth+'x'+m.naturalHeight,+x.toFixed(2)]}});return o};
let res;try{const s=doc(F[0]).querySelector('[aria-roledescription=carousel],main section,section');res={n,err:err||undefined,hero:s&&Math.round(s.getBoundingClientRect().height),phoneHero:Math.round(doc(F[ND]).querySelector('[aria-roledescription=carousel],main section,section')?.getBoundingClientRect().height||0),over:doc(F[ND]).documentElement.scrollWidth-390,up:Object.fromEntries(Object.entries(M(F[0],1920/1440)).filter(([k,v])=>v[1]>1.2)),ph:Object.fromEntries(Object.entries(M(F[ND],2)).filter(([k,v])=>v[1]>1.3))}}catch(e){res={err:String(e)}}
return JSON.stringify(res).slice(0,980)})()
