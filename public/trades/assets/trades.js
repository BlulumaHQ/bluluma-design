const h=document.querySelector("header");addEventListener("scroll",()=>h.classList.toggle("on",scrollY>8),{passive:true});
// Hero example leans a little toward the cursor (desktop mouse only).
const art=document.querySelector(".art");
if(art&&matchMedia("(hover:hover) and (min-width:1081px) and (prefers-reduced-motion:no-preference)").matches){
  const box=art.closest(".hero");
  box.addEventListener("pointermove",e=>{art.style.transform=`perspective(1400px) rotateY(${(e.clientX/innerWidth-.5)*4}deg) rotateX(${(.5-e.clientY/innerHeight)*3}deg)`});
  box.addEventListener("pointerleave",()=>{art.style.transform=""});
}
// Demo form → the same contact function as the rest of bluluma.com (Cloudflare Turnstile + n8n lead flow).
const f=document.querySelector("#demo form");
if(f){
  const zh=f.dataset.lang==="zh",err=f.querySelector(".err"),btn=f.querySelector("button"),box=f.querySelector(".ts");let id,state="off";
  f._t.value=Date.now();f.source.value="Bluluma Build "+location.pathname;
  const say=m=>{err.textContent=m;err.hidden=!m};
  new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();state="wait";const s=document.createElement("script");
    s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;s.onerror=()=>state="off";
    s.onload=()=>{id=turnstile.render(box,{sitekey:"0x4AAAAAAHAE-j54yWV5wls4",appearance:"interaction-only",language:zh?"zh-tw":"en",theme:"light",size:"flexible",
      callback:()=>{state="ok";say("")},"expired-callback":()=>state="wait","before-interactive-callback":()=>state="click","after-interactive-callback":()=>{if(state==="click")state="wait"},"error-callback":()=>{state="off";return true}});if(!id)state="off"};
    document.head.appendChild(s)},{rootMargin:"400px"}).observe(f);
  f.addEventListener("submit",async e=>{e.preventDefault();if(btn.disabled)return;say("");btn.disabled=true;
    for(let i=0;state==="wait"&&i<60;i++)await new Promise(r=>setTimeout(r,100));
    if(state==="click"){btn.disabled=false;return say(zh?"請先勾選上面的方框，再送出一次。":"Please tick the box above, then send again.")}
    try{const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});if(!r.ok)throw 0;
      const d=document.createElement("p");d.className="lead ok";d.setAttribute("role","status");d.tabIndex=-1;d.textContent=zh?"收到了，謝謝。我們會用 email 跟你約時間。":"Got it, thank you. We'll email you to set a time.";f.replaceWith(d);d.focus()}
    catch{btn.disabled=false;if(id){state="wait";turnstile.reset(id)}say(zh?"沒有送出去，請再試一次，或直接寫到 sony@bluluma.com。":"That didn't send. Please try again, or write to sony@bluluma.com.")}})
}
