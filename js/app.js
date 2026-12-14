(function(){
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const ICON={
 credencial:'<path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zM8 8a2 2 0 110 4 2 2 0 010-4zm4 8H4v-1c0-1.3 2.7-2 4-2s4 .7 4 2v1zm8-2h-6v-2h6v2zm0-4h-6V8h6v2z"/>',
 horario:'<path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V9h14v11zM7 11h4v4H7z"/>',
 plan:'<path d="M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z"/>',
 perfil:'<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a3 3 0 110 6 3 3 0 010-6zm0 14a8 8 0 01-6-2.8c0-2 4-3.1 6-3.1s6 1.1 6 3.1A8 8 0 0112 20z"/>',
 elegibilidad:'<path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h2v2h-2zm2 2h2v2h-2zm2-2h4v2h-4zm0 4h2v4h-2zm-4 2h2v2h-2z"/>',
 resumen:'<path d="M12 1l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V4h4l3-3zm-1.2 14.6l6-6-1.4-1.4-4.6 4.6-2.2-2.2-1.4 1.4 3.6 3.6z"/>'};
const NAMES={credencial:"Credencial",horario:"Horario",plan:"Mi Plan",perfil:"Perfil",elegibilidad:"Detalles",resumen:"Resumen"};
const svg=k=>`<svg viewBox="0 0 24 24">${ICON[k]}</svg>`;

/* Bimestres (ingreso enero 2026) */
const B=[
 ["Primer","Certificado en Bienestar Organizacional","Ene – Feb 2026","🌱"],
 ["Segundo","Certificado en Análisis de Datos para la Toma de Decisiones","Mar – Abr 2026","📊"],
 ["Tercer","Certificado en Reportes Financieros","May – Jun 2026","💼"],
 ["Cuarto","Certificado en Gestión de Operaciones","Jul – Ago 2026","⚙️"],
 ["Quinto","Certificado en Tecnologías Emergentes","Sep – Oct 2026","🤖"],
 ["Sexto","Certificado en Sistemas y Procesos Logísticos","Nov – Dic 2026","🔗"],
 ["Séptimo","Certificado en Administración de Inventarios y Almacenes","Ene – Feb 2027","📦"],
 ["Octavo","Certificado en Gestión de Mercancías","Mar – Abr 2027","🏷️"],
 ["Noveno","Certificado en Administración del Transporte","May – Jun 2027","🚚"],
 ["Décimo","Certificado en Logística Global","Jul – Ago 2027","🌎"]];
const CUR=5, pct=Math.round(CUR/B.length*100);
const st=i=>i<CUR?"done":i===CUR?"cur":"next";
const stTxt={done:"Acreditado",cur:"En curso",next:"Próximo"};

/* Login */
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();
 if($("#user").value.trim().length<4||$("#pass").value.length<4){$("#err").textContent="Ingresa matrícula y contraseña válidas.";return;}
 $("#err").textContent="";$("#login").classList.add("hidden");$("#app").classList.remove("hidden");show("credencial");});
$("#logout").addEventListener("click",()=>{toggleDrawer(false);$("#app").classList.add("hidden");$("#login").classList.remove("hidden");});

/* Menús */
$("#dnav").innerHTML=Object.keys(NAMES).map((k,i)=>`<button type="button" data-view="${k}" style="animation-delay:${.05+i*.05}s">${svg(k)}${NAMES[k]}</button>`).join("");
$("#bnav").innerHTML=["credencial","horario","plan","elegibilidad","perfil"].map(k=>`<button type="button" data-view="${k}">${svg(k)}${NAMES[k]}</button>`).join("");
function toggleDrawer(on){$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on);}
$("#menuBtn").addEventListener("click",()=>toggleDrawer(true));
$("#scrim").addEventListener("click",()=>toggleDrawer(false));
function show(v){
 $$(".section").forEach(s=>s.classList.toggle("hidden",s.dataset.sec!==v));
 $$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===v));
 $("#title").textContent=NAMES[v];toggleDrawer(false);
 $("#appbar").classList.remove("hide");$("#bnav").classList.remove("hide");
 window.scrollTo({top:0,behavior:"smooth"});if(v==="plan")ring();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)show(b.dataset.view);});

/* Ocultar barras al hacer scroll hacia abajo */
let lastY=0;window.addEventListener("scroll",()=>{const y=window.scrollY,down=y>lastY&&y>60;
 $("#appbar").classList.toggle("hide",down);$("#bnav").classList.toggle("hide",down);lastY=y;},{passive:true});

/* Credencial flip */
const card=$("#idcard");const flip=()=>card.classList.toggle("flip");
card.addEventListener("click",flip);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}});
$("#kCert").textContent=`${CUR} / ${B.length}`;$("#kAv").textContent=pct+"%";

/* Horario */
const live={done:"Sesión en vivo: Miércoles 19:00 – 20:30",cur:"Sesión en vivo: Miércoles 19:00 – 20:30",next:"Horario por publicar"};
const filters=[["actual","Actual"],["todos","Todos"],["acreditados","Acreditados"],["proximos","Próximos"]];
$("#chips").innerHTML=filters.map((f,i)=>`<button type="button" data-f="${f[0]}" class="${i?"":"active"}">${f[1]}</button>`).join("");
function renderH(f){
 const list=B.map((b,i)=>({b,i,s:st(i)})).filter(o=>f==="todos"||(f==="actual"&&o.s==="cur")||(f==="acreditados"&&o.s==="done")||(f==="proximos"&&o.s==="next"));
 $("#accs").innerHTML=list.map(o=>`<div class="acc ${o.s==="cur"?"open":""}"><button class="acc-h" type="button" aria-expanded="${o.s==="cur"}"><span class="ic">${o.b[3]}</span><div><b>${o.b[1]}</b><small>${o.b[0]} bimestre · ${o.b[2]}</small></div><span class="chev">▾</span></button><div class="acc-b"><div class="in"><span class="tag ${o.s}">${stTxt[o.s]}</span><br>📅 ${o.b[2]}<br>💻 Modalidad en línea<br>🎥 ${live[o.s]}</div></div></div>`).join("");
}
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("#chips button").forEach(x=>x.classList.toggle("active",x===b));renderH(b.dataset.f);});
$("#accs").addEventListener("click",e=>{const h=e.target.closest(".acc-h");if(!h)return;const a=h.parentElement;a.classList.toggle("open");h.setAttribute("aria-expanded",a.classList.contains("open"));});
renderH("actual");

/* Plan */
$("#tl").innerHTML=B.map((b,i)=>(i===0?'<div class="sep">Certificados de formación</div>':i===5?'<div class="sep">Certificados de enfoque · Logística</div>':"")+`<div class="tl-i ${st(i)}"><small>${b[0]} bimestre · ${b[2]}</small><b>${b[1]}</b><span class="tag ${st(i)}">${stTxt[st(i)]}</span></div>`).join("");
function ring(){const r=$("#ringBar");r.style.strokeDashoffset=264;setTimeout(()=>{r.style.strokeDashoffset=264-264*pct/100;},60);
 let n=0;const t=setInterval(()=>{n=Math.min(pct,n+2);$("#ringPct").textContent=n+"%";if(n>=pct)clearInterval(t);},20);}

/* Resumen */
$("#sCur").textContent=B[CUR][1];$("#sDone").textContent=`${CUR} de ${B.length}`;
$("#sDate").textContent=new Date().toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"});
$("#qrBtn").addEventListener("click",()=>show("resumen"));

/* Patrón QR decorativo */
function drawQR(c){const x=c.getContext("2d"),N=25,s=c.width/N;let seed=204518;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
 x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#0F4C5C";
 const inF=(i,j)=>(i<8&&j<8)||(i>N-9&&j<8)||(i<8&&j>N-9);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!inF(i,j)&&rnd()>.52)x.fillRect(i*s,j*s,s+.3,s+.3);
 const f=(cx,cy)=>{x.fillStyle="#0F4C5C";x.fillRect(cx*s,cy*s,7*s,7*s);x.fillStyle="#fff";x.fillRect((cx+1)*s,(cy+1)*s,5*s,5*s);x.fillStyle="#0F4C5C";x.fillRect((cx+2)*s,(cy+2)*s,3*s,3*s);};
 f(0,0);f(N-7,0);f(0,N-7);}
drawQR($("#qrSmall"));
})();
