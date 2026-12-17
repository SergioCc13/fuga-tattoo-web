"use strict";
/* ===== DATOS DE CONTACTO: rellénalos cuando los tengas =====
   instagram: el usuario sin @ (ej. "aroa.tattoo")
   web3forms: la "Access Key" que Web3Forms manda por email al darte de alta con el email de Aroa.
   Mientras estén vacíos, la web no enlaza a ningún número ni cuenta, y el formulario
   prepara el mensaje para copiarlo en vez de enviarlo por email. */
/* Efecto del ratón: "anillo", "chispas", "tinta", "aguja" o "" (sin efecto).
   Para probarlos sin cambiar nada: añade ?raton=chispas (u otro) a la dirección de la web. */
const EFECTO_RATON="anillo";
const CONFIG={instagram:"fuga.tattoo_",web3forms:"33caa940-cd5f-4a29-a15e-554ab95155dc"};
{
const STYLES=[
  {id:"fineline",n:"Fineline"},
  {id:"anime",n:"Anime y manga"},
  {id:"micro",n:"Microrrealismo"}
];
/* Fotos de la galería: f = nombre del archivo en img/ (sin -480/-960), s = estilo */
const WORK=[
  {f:"lirios",t:"Lirios",s:"fineline"},
  {f:"personaje-anime",t:"Personaje anime",s:"anime"},
  {f:"perro",t:"Retrato de perrito",s:"micro"},
  {f:"hello-kitty",t:"Hello Kitty fresa",s:"anime"},
  {f:"ponyo",t:"Ponyo",s:"anime"},
  {f:"pez",t:"Pez",s:"fineline"},
  {f:"medusa",t:"Medusa",s:"fineline"},
  {f:"bellota",t:"Bellota",s:"anime"},
  {f:"craneo-flores",t:"Cráneo con flores",s:"fineline"},
  {f:"yin-yang",t:"Yin yang",s:"fineline"},
  {f:"boss-baby",t:"Boss Baby",s:"anime"},
  {f:"retrato-perro",t:"Retrato de perro",s:"micro"},
  {f:"geminis",t:"Géminis 1984",s:"fineline"},
  {f:"personaje-manga",t:"Personaje manga",s:"anime"},
  {f:"caracola",t:"Caracola",s:"fineline"},
  {f:"hibisco",t:"Flor de hibisco",s:"fineline"},
  {f:"olas-pareja",t:"Olas a juego",s:"fineline"},
  {f:"figuras-estrella",t:"Figuras y estrella",s:"fineline"}
];
const byId=Object.fromEntries(STYLES.map(s=>[s.id,s]));
const chips=document.getElementById("chips"),grid=document.getElementById("grid");
let cur="all";
let saved=null;try{saved=localStorage.getItem("aroa-filtro")}catch(e){}
if(saved&&(saved==="all"||byId[saved]))cur=saved;
function renderChips(){
  chips.innerHTML=[{id:"all",n:"Todos"},...STYLES].map(s=>`<button class="chip" type="button" data-f="${s.id}" aria-pressed="${s.id===cur}">${s.n}</button>`).join("");
}
function renderGrid(){
  const list=WORK.filter(w=>cur==="all"||w.s===cur);
  grid.innerHTML=list.map((w,i)=>`<figure class="tile"><button type="button" class="zoom" data-f="${w.f}" data-t="${w.t}" aria-label="Ver en grande: ${w.t}"><img src="img/${w.f}-480.webp" srcset="img/${w.f}-480.webp 480w, img/${w.f}-960.webp 960w" sizes="(max-width:600px) 72vw, 300px" width="480" height="640" alt="Tatuaje: ${w.t}" ${i<3?"":"loading=\"lazy\" "}decoding="async"></button><figcaption><b>${w.t}</b><span>${byId[w.s].n}</span></figcaption></figure>`).join("");
}
chips.addEventListener("click",e=>{
  const b=e.target.closest("[data-f]");if(!b)return;
  cur=b.dataset.f;try{localStorage.setItem("aroa-filtro",cur)}catch(e){}
  renderChips();renderGrid();
});
renderChips();renderGrid();
const lb=document.getElementById("lb"),lbImg=document.getElementById("lbImg"),lbCap=document.getElementById("lbCap");
grid.addEventListener("click",e=>{
  const b=e.target.closest(".zoom");if(!b||!lb.showModal)return;
  lbImg.src="img/"+b.dataset.f+"-960.webp";lbImg.alt="Tatuaje: "+b.dataset.t;lbCap.textContent=b.dataset.t;lb.showModal();
});
document.getElementById("lbX").addEventListener("click",()=>lb.close());
lb.addEventListener("click",e=>{if(e.target===lb)lb.close()});

const form=document.getElementById("form"),err=document.getElementById("err"),out=document.getElementById("out"),msg=document.getElementById("msg"),copy=document.getElementById("copy");
const val=id=>document.getElementById(id).value.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,"").trim();

const okIg=/^[A-Za-z0-9._]{1,30}$/.test(CONFIG.instagram);
const mkLink=(li,label,href,text)=>{li.textContent=label+": ";const a=document.createElement("a");a.href=href;a.rel="noopener noreferrer";a.target="_blank";a.textContent=text;li.appendChild(a)};
if(okIg)mkLink(document.getElementById("fIg"),"Instagram","https://www.instagram.com/"+CONFIG.instagram+"/","@"+CONFIG.instagram);
document.getElementById("waNote").textContent="Copia el mensaje y mándaselo a Aroa por Instagram (@"+CONFIG.instagram+").";
document.getElementById("year").textContent=new Date().getFullYear();
const okKey=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(CONFIG.web3forms);
const send=document.getElementById("send"),okMsg=document.getElementById("okMsg");
if(!okKey)send.textContent="Preparar mensaje";
/* ---- Antispam (gratis y sin terceros) ----
   1) campo trampa oculto "web": las personas no lo ven; si viene relleno, es un bot.
   2) tiempo mínimo: nadie rellena el formulario en menos de 4 segundos.
   3) límite por navegador: 1 envío por minuto y 3 por hora.
   4) validación: longitudes, contacto con formato de email o @usuario y como mucho 2 enlaces. */
const t0=Date.now(),HOUR=3600000;
const getLog=()=>{try{return JSON.parse(localStorage.getItem("aroa-envios")||"[]").filter(t=>typeof t==="number"&&Date.now()-t<HOUR)}catch(e){return[]}};
const putLog=l=>{try{localStorage.setItem("aroa-envios",JSON.stringify(l))}catch(e){}};
const okContact=c=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)||/^@?[A-Za-z0-9._]{2,30}$/.test(c);
const links=s=>(s.match(/https?:\/\/|www\./gi)||[]).length;
const buildText=()=>`¡Hola Aroa! Soy ${val("nombre")}.
Me gustaría tatuarme:
· Idea: ${val("idea")}
· Zona: ${val("zona")}
· Para responderme: ${val("contacto")}`;
const showCopy=text=>{
  msg.textContent=text;
  out.classList.add("on");copy.textContent="Copiar mensaje";
};
form.addEventListener("submit",async e=>{
  e.preventDefault();
  const miss=[];
  if(!val("nombre"))miss.push("nombre");
  if(!val("zona"))miss.push("zona del cuerpo");
  if(!val("contacto"))miss.push("tu email o Instagram");
  if(!val("idea"))miss.push("tu idea");
  if(!document.getElementById("rgpd").checked)miss.push("aceptar el envío de datos");
  okMsg.hidden=true;
  if(miss.length){err.textContent="Falta: "+miss.join(", ")+".";out.classList.remove("on");return}
  err.textContent="";
  const text=buildText();
  if(!okContact(val("contacto"))){err.textContent="Escribe un email válido o tu usuario de Instagram (por ejemplo @tuusuario).";return}
  if(val("idea").length<10){err.textContent="Cuéntame un poco más de tu idea (mínimo 10 letras).";return}
  if(links(val("idea"))>2){err.textContent="Pon como mucho 2 enlaces de referencia.";return}
  if(!okKey){showCopy(text);return}
  const fakeOk=()=>{form.reset();okMsg.textContent="¡Enviado! Aroa ha recibido tu idea y te responderá pronto.";okMsg.hidden=false};
  if(document.getElementById("web").value||Date.now()-t0<4000){fakeOk();return}
  const log=getLog();
  if(log.length&&Date.now()-log[log.length-1]<60000){err.textContent="Acabas de enviar un mensaje. Espera un minuto para enviar otro.";return}
  if(log.length>=3){err.textContent="Has enviado varios mensajes en la última hora. Si necesitas algo más, escríbele a Aroa por Instagram.";return}
  const c=val("contacto"),isMail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
  const data={access_key:CONFIG.web3forms,subject:"Nueva reserva de "+val("nombre")+" (web)",from_name:"Web Fuga Tattoo",nombre:val("nombre"),zona:val("zona"),contacto:c,idea:val("idea")};
  if(isMail)data.replyto=c;
  send.disabled=true;send.textContent="Enviando…";
  try{
    const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
    const res=await r.json().catch(()=>({}));
    if(!r.ok||res.success===false)throw new Error("envío");
    log.push(Date.now());putLog(log);form.reset();out.classList.remove("on");
    okMsg.textContent="¡Enviado! Aroa ha recibido tu idea y te responderá pronto.";okMsg.hidden=false;
  }catch(x){
    err.textContent="No se ha podido enviar ahora mismo. Copia el mensaje y mándaselo por Instagram.";
    showCopy(text);
  }finally{send.disabled=false;send.textContent="Enviar a Aroa"}
});
copy.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(msg.textContent);copy.textContent="¡Copiado!"}
  catch(e){copy.textContent="Selecciona el texto y cópialo"}
});

/* ---- Eventos: stand de tatuajes para bodas y fiestas ---- */
{
  const ef=document.getElementById("eform"),eerr=document.getElementById("eerr"),eok=document.getElementById("eok"),esend=document.getElementById("esend");
  const ev=id=>document.getElementById(id).value.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,"").trim();
  const now=new Date();document.getElementById("efecha").min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  ef.addEventListener("submit",async e=>{
    e.preventDefault();eok.hidden=true;
    const miss=[];
    if(!ev("enombre"))miss.push("tu nombre");
    if(!ev("econtacto"))miss.push("tu email o Instagram");
    if(!document.getElementById("ergpd").checked)miss.push("aceptar el envío de datos");
    if(miss.length){eerr.textContent="Falta: "+miss.join(", ")+".";return}
    if(!okContact(ev("econtacto"))){eerr.textContent="Escribe un email válido o tu usuario de Instagram (por ejemplo @tuusuario).";return}
    if(links(ev("emsg"))>2){eerr.textContent="Quita algunos enlaces del mensaje.";return}
    eerr.textContent="";
    const done=()=>{ef.reset();eok.textContent="¡Consulta enviada! Aroa te escribirá con los detalles.";eok.hidden=false};
    if(document.getElementById("eweb").value||Date.now()-t0<4000){done();return}
    if(!okKey){eerr.textContent="Ahora mismo no se puede enviar desde aquí. Escríbele a Aroa por Instagram (@"+CONFIG.instagram+").";return}
    const log=getLog();
    if(log.length&&Date.now()-log[log.length-1]<60000){eerr.textContent="Acabas de enviar un mensaje. Espera un minuto para enviar otro.";return}
    if(log.length>=3){eerr.textContent="Has enviado varios mensajes en la última hora. Escríbele a Aroa por Instagram.";return}
    const c=ev("econtacto");
    const data={access_key:CONFIG.web3forms,subject:`Evento (${ev("etipo")}): consulta de ${ev("enombre")} (web)`,from_name:"Web Fuga Tattoo",tipo:"Evento: "+ev("etipo"),nombre:ev("enombre"),contacto:c,fecha:ev("efecha")||"-",lugar:ev("elugar")||"-",mensaje:ev("emsg")||"-"};
    if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c))data.replyto=c;
    esend.disabled=true;esend.textContent="Enviando…";
    try{
      const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
      const res=await r.json().catch(()=>({}));
      if(!r.ok||res.success===false)throw new Error("envío");
      log.push(Date.now());putLog(log);done();
    }catch(x){eerr.textContent="No se ha podido enviar ahora mismo. Escríbele a Aroa por Instagram (@"+CONFIG.instagram+").";}
    finally{esend.disabled=false;esend.textContent="Pedir información"}
  });
}
/* ---- Tarjeta regalo ---- */
{
  let imp=0;
  const IMIN=1,IMAX=100000,gimp=document.getElementById("gimporte"),gsend=document.getElementById("gsend"),gerr=document.getElementById("gerr"),gok=document.getElementById("gok"),gform=document.getElementById("gform");
  const gval=id=>document.getElementById(id).value.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,"").trim();
  const readImp=()=>{const t=gimp.value.trim().replace(",",".");return /^\d{1,6}$/.test(t)?+t:NaN};
  const paint=()=>{const v=readImp();const ok=v>=IMIN&&v<=IMAX;gsend.textContent=ok?`Pedir tarjeta de ${v} €`:"Pedir tarjeta regalo";const gv=document.getElementById("gval");if(gv)gv.textContent=ok?v.toLocaleString("es-ES"):""};
  gimp.addEventListener("input",paint);paint();
  gform.addEventListener("submit",async e=>{
    e.preventDefault();gok.hidden=true;
    const miss=[];
    if(!gimp.value.trim())miss.push("el importe");
    if(!gval("gnombre"))miss.push("tu nombre");
    if(!gval("gcontacto"))miss.push("tu email o Instagram");
    if(!document.getElementById("grgpd").checked)miss.push("aceptar el envío de datos");
    if(miss.length){gerr.textContent="Falta: "+miss.join(", ")+".";return}
    imp=readImp();
    if(!(imp>=IMIN&&imp<=IMAX)){gerr.textContent="Escribe un importe válido en euros, sin céntimos.";gimp.focus();return}
    if(!okContact(gval("gcontacto"))){gerr.textContent="Escribe un email válido o tu usuario de Instagram (por ejemplo @tuusuario).";return}
    if(links(gval("gmsg"))>0){gerr.textContent="El mensaje de la tarjeta no puede llevar enlaces.";return}
    gerr.textContent="";
    const done=()=>{gform.reset();paint();gok.textContent=`¡Pedido enviado! Aroa te escribirá para el pago de la tarjeta de ${imp} €.`;gok.hidden=false};
    if(document.getElementById("gweb").value||Date.now()-t0<4000){done();return}
    if(!okKey){gerr.textContent="Ahora mismo no se puede enviar desde aquí. Pídesela a Aroa por Instagram (@"+CONFIG.instagram+").";return}
    const log=getLog();
    if(log.length&&Date.now()-log[log.length-1]<60000){gerr.textContent="Acabas de enviar un mensaje. Espera un minuto para enviar otro.";return}
    if(log.length>=3){gerr.textContent="Has enviado varios mensajes en la última hora. Escríbele a Aroa por Instagram.";return}
    const c=gval("gcontacto"),isMail=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c);
    const data={access_key:CONFIG.web3forms,subject:`Tarjeta regalo de ${imp} €, pedida por ${gval("gnombre")} (web)`,from_name:"Web Fuga Tattoo",tipo:"Tarjeta regalo",importe:imp+" €",nombre:gval("gnombre"),contacto:c,para:gval("gpara")||"-",entrega:(document.querySelector("input[name=gentrega]:checked")||{}).value||"Digital",mensaje_tarjeta:gval("gmsg")||"-"};
    if(isMail)data.replyto=c;
    gsend.disabled=true;gsend.textContent="Enviando…";
    try{
      const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
      const res=await r.json().catch(()=>({}));
      if(!r.ok||res.success===false)throw new Error("envío");
      log.push(Date.now());putLog(log);done();
    }catch(x){gerr.textContent="No se ha podido enviar ahora mismo. Pídesela a Aroa por Instagram (@"+CONFIG.instagram+").";}
    finally{gsend.disabled=false;paint()}
  });
}
const slide=dir=>{const t=grid.querySelector(".tile");grid.scrollBy({left:dir*((t?t.offsetWidth:280)+16),behavior:"smooth"})};
document.getElementById("prev").addEventListener("click",()=>slide(-1));
document.getElementById("next").addEventListener("click",()=>slide(1));
grid.addEventListener("keydown",e=>{if(e.key==="ArrowRight")slide(1);if(e.key==="ArrowLeft")slide(-1)});
grid.tabIndex=0;
}


/* Efectos de ratón. Modos: "anillo", "chispas", "tinta", "aguja" o "" (ninguno). Solo ordenador; se desactiva con «reducir movimiento». */
function cursorFX(mode){
  if(!mode||!matchMedia("(hover:hover) and (pointer:fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};
  const off=[],on=(t,ev,f,o)=>{t.addEventListener(ev,f,o);off.push(()=>t.removeEventListener(ev,f,o))};
  if(mode==="aguja"){
    const svg="<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><g transform='rotate(45 16 16)' stroke='#16060f' stroke-width='1.3' stroke-linejoin='round'><rect x='12' y='1' width='8' height='12' rx='3' fill='#ff3d9a'/><rect x='13' y='12' width='6' height='8' fill='#f2c14e'/><path d='M13 20h6l-3 7z' fill='#e8d9e1'/><path d='M16 27v4' stroke='#16060f' stroke-width='1.6'/></g></svg>";
    const st=document.createElement("style");
    st.textContent=`html.cur-aguja,html.cur-aguja *{cursor:url("data:image/svg+xml,${encodeURIComponent(svg)}") 5 27,auto!important}`;
    document.head.appendChild(st);document.documentElement.classList.add("cur-aguja");
    off.push(()=>{st.remove();document.documentElement.classList.remove("cur-aguja")});
  }
  const cv=document.createElement("canvas");cv.className="trail";cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999";
  document.body.appendChild(cv);off.push(()=>cv.remove());
  const ctx=cv.getContext("2d");
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)};
  size();on(window,"resize",size);
  let ps=[],raf=0,mx=-99,my=-99,rx=-99,ry=-99,rr=14,hot=false,last=0,lx=0,ly=0,live=true;
  const R=(a,b)=>a+Math.random()*(b-a),COL=["#ff3d9a","#ff8cc6","#f2c14e","#fff6cf"];
  const star=(x,y,s)=>{ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?s*.35:s;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath();ctx.fill()};
  const loop=t=>{
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(mode==="anillo"){
      rx+=(mx-rx)*.18;ry+=(my-ry)*.18;rr+=((hot?26:14)-rr)*.2;
      ctx.lineWidth=2;ctx.strokeStyle="#ff3d9a";ctx.shadowColor="#ff3d9a";ctx.shadowBlur=14;
      ctx.beginPath();ctx.arc(rx,ry,rr,0,7);ctx.stroke();
      ctx.shadowBlur=0;ctx.fillStyle=hot?"rgba(255,61,154,.12)":"rgba(0,0,0,0)";ctx.fill();
    }
    ps=ps.filter(p=>t-p.t<p.l);
    for(const p of ps){
      const k=1-(t-p.t)/p.l;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;
      ctx.globalAlpha=k;ctx.fillStyle=p.c;ctx.shadowColor=p.c;ctx.shadowBlur=p.b;
      if(mode==="chispas")star(p.x,p.y,p.s*(.5+k*.5));
      else{ctx.beginPath();ctx.arc(p.x,p.y,p.s*(mode==="tinta"?(.6+k*.4):k),0,7);ctx.fill()}
    }
    ctx.globalAlpha=1;ctx.shadowBlur=0;
    const moving=mode==="anillo"&&(Math.abs(mx-rx)>.3||Math.abs(my-ry)>.3||Math.abs((hot?26:14)-rr)>.3);
    raf=(live&&(ps.length||moving))?requestAnimationFrame(loop):0;
  };
  const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
  on(window,"pointermove",e=>{
    if(e.pointerType!=="mouse")return;const t=performance.now();
    if(rx<0){rx=e.clientX;ry=e.clientY}
    mx=e.clientX;my=e.clientY;hot=!!e.target.closest?.("a,button,input,textarea,label,.tile");
    const d=Math.hypot(mx-lx,my-ly);
    if(mode==="chispas"&&t-last>35){last=t;ps.push({x:mx,y:my,vx:R(-.8,.8),vy:R(-1.2,.2),g:.04,s:R(3,6),c:COL[ps.length%4],b:10,l:R(500,800),t})}
    if(mode==="tinta"&&d>22){ps.push({x:mx+R(-3,3),y:my+R(-3,3),vx:0,vy:R(.1,.4),g:.035,s:R(1.8,4),c:Math.random()<.7?"#ff3d9a":"#b0105f",b:4,l:R(700,1100),t})}
    if(mode==="aguja"&&d>6){ps.push({x:mx,y:my,vx:0,vy:0,g:0,s:2.2,c:"#ff3d9a",b:8,l:450,t})}
    if(d>6||mode==="anillo"){lx=mx;ly=my}
    kick();
  },{passive:true});
  on(window,"pointerdown",e=>{
    if(e.pointerType!=="mouse")return;const t=performance.now();
    if(mode==="tinta")for(let i=0;i<12;i++){const a=R(0,6.28),v=R(.8,3);ps.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.5,g:.09,s:R(1.5,4.5),c:i%3?"#ff3d9a":"#b0105f",b:4,l:R(600,900),t})}
    if(mode==="chispas")for(let i=0;i<10;i++){const a=i*.628,v=R(1.5,3);ps.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.03,s:R(4,7),c:COL[i%4],b:12,l:700,t})}
    if(mode==="anillo"){rr=36}
    kick();
  });
  on(document,"mouseleave",()=>{mx=my=rx=ry=-99;kick()});
  return()=>{live=false;cancelAnimationFrame(raf);off.forEach(f=>f())};
}
{const q=new URLSearchParams(location.search).get("raton");cursorFX(["anillo","chispas","tinta","aguja"].includes(q)?q:EFECTO_RATON)}
