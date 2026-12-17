/* Efectos visuales de la web (17 dic). Sin librerías. Con «reducir movimiento» solo queda lo estático. */
(()=>{
"use strict";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* Lo que no hace falta para pintar la página se prepara después de cargarla, cuando el navegador está libre */
const later=fn=>{const go=()=>("requestIdleCallback" in window?requestIdleCallback(fn,{timeout:1500}):setTimeout(fn,200));if(document.readyState==="complete")go();else addEventListener("load",go,{once:true})};
const seen=(els,cb,opt)=>{if(!("IntersectionObserver" in window)){els.forEach(cb);return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cb(e.target);io.unobserve(e.target)}}),opt||{threshold:.3});els.forEach(el=>io.observe(el));return io};

/* 1. Títulos: palabras que salen del desenfoque + trazo a mano debajo de cada sección */
const split=h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const s=document.createElement("span");s.className="fxw";s.style.setProperty("--i",i++);s.textContent=w;f.append(s)});c.replaceWith(f)}
  else if(c.nodeType===1)walk(c)})};walk(h)};
const LINE="M2 9 C 40 3, 80 12, 120 7 S 190 4, 218 8";
const hs=[...document.querySelectorAll("main h2, .band h2")].filter((h,i,a)=>a.indexOf(h)===i&&!h.closest(".legal"));
hs.forEach(h=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","fxline");s.setAttribute("viewBox","0 0 220 14");s.setAttribute("preserveAspectRatio","none");s.setAttribute("aria-hidden","true");
  const p=document.createElementNS(s.namespaceURI,"path");p.setAttribute("d",LINE);p.setAttribute("pathLength","1");s.append(p);h.after(s)});
const h1=document.querySelector(".hero h1");
if(!RM){[h1,...hs].forEach(h=>h&&split(h));
  if(h1)requestAnimationFrame(()=>requestAnimationFrame(()=>h1.classList.add("fxin")));
  seen(hs,h=>h.classList.add("fxin"),{threshold:.6});}

/* 2. Galería: cada foto se revela como una gota de tinta al entrar en pantalla */
const grid=document.getElementById("grid");
if(grid&&!RM&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("inkin");io.unobserve(e.target)}}),{threshold:.2});
  const arm=()=>grid.querySelectorAll(".tile:not(.inkwait)").forEach((t,i)=>{t.classList.add("inkwait");const im=t.querySelector("img");if(im)im.style.transitionDelay=(i%4)*90+"ms";io.observe(t)});
  arm();new MutationObserver(arm).observe(grid,{childList:true});}

/* 3. Tarjeta regalo: carta holográfica (muelle + purpurina) y dorso con vista previa del pedido */
const g=document.querySelector(".gpic");
if(g){
  /* Estructura: cara (imagen + importe) y dorso, dentro de un contenedor que gira */
  const flip=document.createElement("div");flip.className="gflip";
  const front=document.createElement("div");front.className="gfront";front.append(...g.childNodes);
  const back=document.createElement("div");back.className="gback";back.setAttribute("aria-hidden","true");
  const P=(c,t)=>{const p=document.createElement("p");p.className=c;if(t)p.textContent=t;back.append(p);return p};
  P("gb-k","Fuga Tattoo");P("gb-t","Tarjeta regalo");const bv=P("gb-v");const bto=P("gb-to","Para ");const bmsg=P("gb-msg");const bfr=P("gb-from","De ");P("gb-ig","@fuga.tattoo_");
  const bto_b=document.createElement("b");bto.append(bto_b);const bfr_b=document.createElement("b");bfr.append(bfr_b);
  flip.append(front,back);g.append(flip);
  const btn=document.createElement("button");btn.type="button";btn.className="btn gold gturn";btn.setAttribute("aria-pressed","false");
  g.after(btn);
  const val=id=>{const e=document.getElementById(id);return e?e.value.trim():""};
  const fill=()=>{const v=parseInt(val("gimporte"),10);bv.textContent=(v>=1&&v<=100000?v.toLocaleString("es-ES"):"…")+" €";
    bto_b.textContent=val("gpara")||"alguien especial";bmsg.textContent=val("gmsg")||"Aquí irá tu mensaje";bfr_b.textContent=val("gnombre")||"ti";
    bfr.hidden=!val("gnombre")};
  const turn=on=>{g.classList.toggle("flip",on);btn.setAttribute("aria-pressed",String(on));btn.textContent=on?"Ver la cara de la tarjeta":"Ver el dorso con tu mensaje"};
  btn.addEventListener("click",()=>turn(!g.classList.contains("flip")));
  g.addEventListener("click",()=>turn(!g.classList.contains("flip")));
  ["gimporte","gpara","gmsg","gnombre"].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener("input",fill)});
  /* al escribir el mensaje o el destinatario la tarjeta se gira sola; al poner el importe vuelve a la cara */
  ["gpara","gmsg"].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener("focus",()=>turn(true))});
  const gi=document.getElementById("gimporte");if(gi)gi.addEventListener("focus",()=>turn(false));
  const gf=document.getElementById("gform");if(gf)gf.addEventListener("reset",()=>setTimeout(fill));
  fill();turn(false);

  if(!RM){
    /* carta repartida: entra girando la primera vez que se ve */
    g.classList.add("fxpre");
    seen([g],el=>{el.classList.remove("fxpre");el.classList.add("fxdeal");el.addEventListener("animationend",()=>el.classList.remove("fxdeal"),{once:true})},{threshold:.35});
    /* purpurina: textura de destellos generada aquí (sin archivos externos) */
    later(()=>{const c=document.createElement("canvas");c.width=c.height=240;const x=c.getContext("2d");
    for(let i=0;i<420;i++){const px=Math.random()*240,py=Math.random()*240,r=Math.random()<.12?2.2:Math.random()*1.1+.3,a=Math.random()*.8+.2;
      x.fillStyle=`hsla(${[330,45,185,270][i%4]},100%,${75+Math.random()*25}%,${a})`;x.beginPath();x.arc(px,py,r,0,7);x.fill();
      if(r>2){x.fillRect(px-5,py-.4,10,.8);x.fillRect(px-.4,py-5,.8,10)}}
    g.style.setProperty("--glit",`url(${c.toDataURL()})`)});
    /* inclinación con muelle: rebota un poco al soltar y flota suave cuando nadie la toca */
    let rx=0,ry=0,vx=0,vy=0,tx=0,ty=0,hover=false,vis=false,raf=0,mx=.5,my=.3;
    const tick=t=>{raf=0;if(!vis)return;
      if(!hover){const s=t/1000;tx=Math.sin(s*.9)*3;ty=Math.cos(s*.7)*4;if(!FINE){mx=.5+Math.sin(s*.6)*.35;my=.4+Math.cos(s*.5)*.3}else{mx=.5+ty/40;my=.35-tx/40}}
      vx=(vx+(tx-rx)*.09)*.8;vy=(vy+(ty-ry)*.09)*.8;rx+=vx;ry+=vy;
      g.style.setProperty("--rx",rx.toFixed(2)+"deg");g.style.setProperty("--ry",ry.toFixed(2)+"deg");
      g.style.setProperty("--mx",(mx*100).toFixed(1)+"%");g.style.setProperty("--my",(my*100).toFixed(1)+"%");
      raf=requestAnimationFrame(tick)};
    const go=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
    new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(g);
    if(FINE){
      g.addEventListener("pointermove",e=>{const r=g.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;hover=true;
        const k=g.classList.contains("flip")?-1:1;ty=(mx-.5)*24*k;tx=(.5-my)*24;g.style.setProperty("--h",1)});
      g.addEventListener("pointerleave",()=>{hover=false;g.style.setProperty("--h",0)});
    }else g.style.setProperty("--h",.5);
  }
}

/* 4. Velos de luz neón detrás del título (WebGL, se pausa fuera de pantalla) */
const hero=document.querySelector(".hero");
if(hero&&!RM)later(()=>{
  const c=document.createElement("canvas");c.className="fxveil";c.setAttribute("aria-hidden","true");
  const gl=c.getContext("webgl",{alpha:false,antialias:false,depth:false,powerPreference:"low-power"});
  if(gl){
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,"precision mediump float;uniform vec2 r;uniform float t;void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*2.;for(int i=1;i<5;i++){float f=float(i);p+=vec2(.6*sin(f*1.3*p.y+t*.3+f),.5*cos(f*1.1*p.x+t*.26));}float b1=smoothstep(.6,1.,.5+.5*sin(p.x+p.y));float b2=smoothstep(.8,1.,.5+.5*sin(p.x*1.7-p.y+1.5));vec3 bg=vec3(.086,.024,.059);vec3 col=bg+vec3(1.,.24,.6)*b1*.3+vec3(.95,.76,.31)*b2*.1;col*=smoothstep(1.25,.15,length(uv-vec2(.72,.5)));gl_FragColor=vec4(max(col,bg*.9),1.);}"));
    gl.linkProgram(pr);
    if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
      gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const a=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
      const ur=gl.getUniformLocation(pr,"r"),ut=gl.getUniformLocation(pr,"t");
      const fit=()=>{c.width=Math.max(1,hero.clientWidth*.5|0);c.height=Math.max(1,hero.clientHeight*.5|0);gl.viewport(0,0,c.width,c.height)};
      hero.prepend(c);fit();addEventListener("resize",fit);
      let vis=true,raf=0,last=0;
      const loop=n=>{raf=0;if(!vis||document.hidden)return;if(n-last>33){last=n;gl.uniform2f(ur,c.width,c.height);gl.uniform1f(ut,n/1000);gl.drawArrays(gl.TRIANGLES,0,3)}raf=requestAnimationFrame(loop)};
      const go=()=>{if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)};
      new IntersectionObserver(e=>{vis=e[0].isIntersecting;go()}).observe(hero);document.addEventListener("visibilitychange",go);
      requestAnimationFrame(t=>{loop(t);c.classList.add("on")});
    }
  }
});
/* 5. Foto de Aroa: la trama de puntos se disuelve al entrar en pantalla */
const pt=document.querySelector(".portrait");
if(pt&&!RM){pt.classList.add("fxht");seen([pt],el=>el.classList.add("fxin"),{threshold:.35})}

/* 6. Galería: inclinación según la velocidad al deslizar */
if(grid&&!RM){let lx=grid.scrollLeft,v=0,raf=0;
  const step=()=>{v*=.85;grid.style.setProperty("--sk",(Math.abs(v)<.05?0:v).toFixed(2)+"deg");raf=Math.abs(v)<.05?0:requestAnimationFrame(step)};
  grid.addEventListener("scroll",()=>{const d=grid.scrollLeft-lx;lx=grid.scrollLeft;v=Math.max(-6,Math.min(6,v*.6-d*.08));if(!raf)raf=requestAnimationFrame(step)},{passive:true});}

/* 7. Botones principales magnéticos (solo ratón) */
if(FINE&&!RM)document.querySelectorAll(".btn.solid").forEach(b=>{
  b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.setProperty("--bx",((e.clientX-r.left-r.width/2)*.18).toFixed(1)+"px");b.style.setProperty("--by",((e.clientY-r.top-r.height/2)*.3).toFixed(1)+"px")});
  b.addEventListener("pointerleave",()=>{b.style.setProperty("--bx","0px");b.style.setProperty("--by","0px")});});
/* 8. Franja rosa: cinta infinita; el scroll la acelera e inclina un poco */
const strip=document.querySelector(".strip");
if(strip&&!RM){
  const tr=document.createElement("div");tr.className="fxtrack";tr.append(...strip.childNodes);strip.append(tr);strip.classList.add("fxmq");
  const base=[...tr.children];let w=0;
  const fill=()=>{while(tr.scrollWidth<strip.clientWidth*2+200)base.forEach(n=>tr.append(n.cloneNode(true)));
    w=0;base.forEach(n=>w+=n.getBoundingClientRect().width+28)};
  fill();addEventListener("resize",fill);
  let x=0,v=0,ly=scrollY,vis=false,raf=0,last=0;
  addEventListener("scroll",()=>{v+=(scrollY-ly)*.15;ly=scrollY},{passive:true});
  const tick=t=>{raf=0;if(!vis)return;const dt=Math.min(50,t-(last||t));last=t;v*=.9;
    x-=(.04+Math.abs(v)*.02)*dt*(v<-.5?-1:1);x=((x%w)-w)%w;
    tr.style.transform=`translateX(${x.toFixed(1)}px) skewX(${Math.max(-8,Math.min(8,-v*.6)).toFixed(2)}deg)`;raf=requestAnimationFrame(tick)};
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;last=0;if(vis&&!raf)raf=requestAnimationFrame(tick)}).observe(strip);
}

/* 9. Formularios: el borde se enciende como un tubo de neón al llegar */
const forms=[...document.querySelectorAll("#eform,#form")];
forms.forEach(f=>f.classList.add("fxneon"));
if(RM)forms.forEach(f=>f.classList.add("fxin"));else seen(forms,f=>f.classList.add("fxin"),{threshold:.25});

/* 10. Foto ampliada: la imagen vuela desde su miniatura (View Transitions, si el navegador lo admite) */
const lb=document.getElementById("lb");
if(lb&&document.startViewTransition&&!RM){
  const lbImg=document.getElementById("lbImg");let from=null;
  const vt=fn=>document.startViewTransition(fn);
  document.addEventListener("click",e=>{const z=e.target.closest(".zoom");if(z)from=z.querySelector("img")},true);
  const open=lb.showModal.bind(lb),close=lb.close.bind(lb);
  lb.showModal=()=>{if(!from){open();return}const f=from;f.style.viewTransitionName="fxzoom";
    const H=document.documentElement;H.classList.add("fx-open");
    const t=vt(()=>{f.style.viewTransitionName="";lbImg.style.viewTransitionName="fxzoom";open()});
    t.finished.finally(()=>{lbImg.style.viewTransitionName="";H.classList.remove("fx-open")})};
  lb.close=r=>{if(!from||!lb.open){close(r);return}const f=from;lbImg.style.viewTransitionName="fxzoom";
    const H=document.documentElement;H.classList.add("fx-close");
    const t=vt(()=>{lbImg.style.viewTransitionName="";f.style.viewTransitionName="fxzoom";close(r)});
    t.finished.finally(()=>{f.style.viewTransitionName="";from=null;H.classList.remove("fx-close")})};
}
})();
