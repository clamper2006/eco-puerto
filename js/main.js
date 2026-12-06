(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],WA='584244581469';
$('#y').textContent=new Date().getFullYear();
// Preparaciones
const P=[
['Abdomen completo / hígado / vesícula','Ayuno estricto de 6 a 8 horas',{Comida:'Cena ligera la noche previa, sin lácteos, grasas ni gaseosas.',Agua:'Solo pequeños sorbos, para medicamentos indispensables.'},'Ecografía de abdomen'],
['Pélvica / ginecológica / próstata','Vejiga llena de agua',{Agua:'Toma de 4 a 6 vasos (aprox. 1 litro) una hora antes del estudio y no orines hasta terminar la evaluación.'},'Ecografía de próstata'],
['Renal y vías urinarias','Ayuno de 4 horas + vejiga llena',{Comida:'Ayuno de 4 horas.',Agua:'Toma de 3 a 4 vasos de agua 45 minutos antes de la cita para llenar bien la vejiga.'},'Ecografía renal y vías urinarias'],
['Mamas','Sin ayuno',{Piel:'Sin talcos, desodorante ni cremas en el área de mamas y axilas.',Traer:'Mamografías o ecografías previas, si las tienes.'},'Ecografía de partes blandas'],
['Tiroides y cuello','Sin ayuno',{Ropa:'Sin collares, cadenas ni prendas en el cuello.',Traer:'Resultados de laboratorio tiroideo (TSH, T4), si dispones de ellos.'},'Ecografía de partes blandas'],
['Doppler arterial y venoso','Sin ayuno',{Ropa:'Cómoda y fácil de retirar o arremangar.',Medicinas:'No suspendas tus medicamentos antihipertensivos habituales.'},'Doppler arterial y venoso'],
['Articular (hombro, rodilla)','Sin ayuno',{Ropa:'Que permita descubrir con facilidad la articulación afectada.',Traer:'Radiografías o resonancias previas, si las posees.'},'Ecografía musculoesquelética']];
const tabs=$('.tabs'),panel=$('.panel'),btns=[];
const show=i=>{const[t,k,d,s]=P[i];btns.forEach((b,j)=>b.setAttribute('aria-selected',j===i));
panel.style.animation='none';panel.offsetWidth;panel.style.animation='';
panel.innerHTML=`<h3>${t}</h3><span class="key">${k}</span><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p class="note">¿Tomas medicamentos recetados, eres diabético o el paciente es un niño? Consulta con recepción antes de ayunar.</p><button class="btn pri" data-s="${s}">Agendar este estudio</button>`};
P.forEach((p,i)=>{const b=document.createElement('button');b.className='tab';b.role='tab';b.textContent=p[0];b.onclick=()=>show(i);tabs.append(b);btns.push(b)});show(0);
$('#q').oninput=e=>{const v=e.target.value.toLowerCase();P.forEach((p,i)=>btns[i].hidden=!(p[0]+p[1]+Object.values(p[2]).join()).toLowerCase().includes(v))};
// Selección de estudio -> formulario
const sel=$('select[name=s]'),seen=new Set();
$$('[data-s]').forEach(b=>{const s=b.dataset.s;if(!seen.has(s)&&!b.closest('.panel')){seen.add(s);sel.add(new Option(s,s))}});
['Consulta de medicina interna','Consulta de pediatría','Otra especialidad médica'].forEach(s=>sel.add(new Option(s,s)));
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;sel.value=b.dataset.s;$('#cita').scrollIntoView()});
const go=t=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$('#f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),o=f.get('o');go(`Hola ECOpuerto, quiero solicitar una cita.\n\nPaciente: ${f.get('n')}\nTeléfono: ${f.get('t')}\nEstudio: ${f.get('s')}\nHorario: ${f.get('h')}${o?`\nObservación: ${o}`:''}`)};
$('#bizbtn').onclick=e=>{e.preventDefault();go('Hola ECOpuerto, quiero información sobre planes de salud ocupacional para mi empresa.')};
// Reveal, contador, spotlight, progreso
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('on');io.unobserve(x.target);const n=$('[data-n]',x.target);if(n){const m=+n.dataset.n,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1400);n.textContent='+'+Math.round(m*(1-Math.pow(1-k,3)));k<1&&requestAnimationFrame(f)})(t0)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
$$('.card').forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
const pg=$('.pg'),fab=$('.fab');let tk=0;addEventListener('scroll',()=>{tk||requestAnimationFrame(()=>{const h=document.documentElement,y=scrollY;pg.style.transform=`scaleX(${y/(h.scrollHeight-innerHeight)||0})`;fab.classList.toggle('on',y>700);tk=0});tk=1},{passive:true});
// Ecografía animada (canvas, no depende de las animaciones del sistema)
const c=$('#us'),x=c.getContext('2d'),W=560,H=440,ox=280,oy=14,R=410,A=.64,sp=document.createElement('canvas');sp.width=W;sp.height=H;
{const s=sp.getContext('2d'),im=s.createImageData(W,H),d=im.data;
for(let y=0;y<H;y++)for(let i=0;i<W;i++){const dx=i-ox,dy=y-oy,r=Math.hypot(dx,dy),a=Math.atan2(dx,dy);if(r>R||Math.abs(a)>A||r<8)continue;
const t=.4+.22*Math.sin(r/21+Math.sin(a*7)*2)+.16*Math.sin(r/8-a*10),v=(Math.pow(Math.random(),1.7)*.95+t*.55)*(.3+.7*(1-r/R))*255,k=(y*W+i)*4;d[k]=v*.5;d[k+1]=v*.84;d[k+2]=v;d[k+3]=255}s.putImageData(im,0,0)}
const sec=new Path2D();sec.moveTo(ox,oy);sec.arc(ox,oy,R,Math.PI/2-A,Math.PI/2+A);sec.closePath();
let live=true,last=0;new IntersectionObserver(([e])=>{live=e.isIntersecting;live&&requestAnimationFrame(draw)}).observe(c);
function blob(px,py,r,c1,t){const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,c1);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
function draw(ts){if(!live||document.hidden)return;requestAnimationFrame(draw);if(ts-last<33)return;last=ts;const t=ts/1000;
x.fillStyle='#06202f';x.fillRect(0,0,W,H);x.drawImage(sp,0,0);
x.save();x.clip(sec);x.globalCompositeOperation='lighter';
const p=.75+.25*Math.sin(t*6);blob(ox-70,oy+170,34*p,'rgba(6,182,212,.75)');blob(ox+60,oy+245,30*(1.1-p*.25),'rgba(251,146,60,.7)');blob(ox-10,oy+300,24*p,'rgba(56,189,248,.55)');
x.translate(ox,oy);x.rotate(-A*Math.sin(t*.8));const g=x.createLinearGradient(0,0,0,R);g.addColorStop(0,'rgba(186,230,253,.55)');g.addColorStop(1,'rgba(186,230,253,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-46,R);x.lineTo(46,R);x.fill();x.restore();
x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.stroke(sec);
x.fillStyle='rgba(186,230,253,.8)';x.font='12px sans-serif';[1,2,3,4].forEach(n=>{x.fillText(n*3+' cm',W-52,oy+n*R/4.2)})}
requestAnimationFrame(draw);
})();
