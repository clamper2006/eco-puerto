(()=>{
const $=(s,r=document)=>r.querySelector(s),WA='584244581469';
$('#y').textContent=new Date().getFullYear();
const P=[
['Abdomen completo','Ayuno de 6 a 8 horas',{Comida:'Cena ligera la noche previa, sin lácteos, grasas ni gaseosas.',Agua:'Solo pequeños sorbos, para medicamentos indispensables.'},'Ecografía de abdomen'],
['Pélvica, ginecológica y próstata','Vejiga llena',{Agua:'Toma de 4 a 6 vasos (aprox. 1 litro) una hora antes y no orines hasta terminar el estudio.'},'Ecografía de próstata'],
['Renal y vías urinarias','Ayuno de 4 horas y vejiga llena',{Comida:'Ayuno de 4 horas.',Agua:'Toma de 3 a 4 vasos de agua 45 minutos antes de la cita.'},'Ecografía de abdomen'],
['Mamas','Sin ayuno',{Piel:'Sin talcos, desodorante ni cremas en mamas y axilas.',Traer:'Mamografías o ecografías previas, si las tienes.'},'Ecografía de partes blandas'],
['Tiroides y cuello','Sin ayuno',{Ropa:'Sin collares, cadenas ni prendas en el cuello.',Traer:'Laboratorio tiroideo (TSH, T4), si lo tienes.'},'Ecografía de partes blandas'],
['Doppler arterial y venoso','Sin ayuno',{Ropa:'Cómoda y fácil de retirar o arremangar.',Medicinas:'No suspendas tus antihipertensivos habituales.'},'Doppler arterial y venoso'],
['Articular (hombro, rodilla)','Sin ayuno',{Ropa:'Que deje descubierta con facilidad la articulación a evaluar.',Traer:'Radiografías o resonancias previas, si las tienes.'},'Ecografía musculoesquelética']];
const tabs=$('.tabs'),panel=$('.panel'),btns=[],sel=$('select[name=s]');
const show=i=>{const[t,k,d,s]=P[i];btns.forEach((b,j)=>b.setAttribute('aria-selected',j===i));
panel.innerHTML=`<h3>${t}</h3><span class="key">${k}</span><dl>${Object.entries(d).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
<p class="note">¿Tomas medicamentos recetados, eres diabético o el paciente es un niño? Consulta con recepción antes de ayunar.</p>
<a class="btn gold" href="#cita" data-s="${s}">Agendar este estudio</a>`};
P.forEach((p,i)=>{const b=document.createElement('button');b.className='tab';b.role='tab';b.textContent=p[0];b.onclick=()=>show(i);tabs.append(b);btns.push(b)});
show(0);
document.querySelectorAll('.svc').forEach(b=>{sel.add(new Option(b.dataset.s,b.dataset.s));
b.onclick=()=>{sel.value=b.dataset.s;$('#cita').scrollIntoView()}});
panel.onclick=e=>{const a=e.target.closest('[data-s]');if(a)sel.value=a.dataset.s};
const go=t=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$('#f').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),o=f.get('o');
go(`Hola ECOpuerto, quiero solicitar una cita.\n\nPaciente: ${f.get('n')}\nTeléfono: ${f.get('t')}\nEstudio: ${f.get('s')}\nHorario preferido: ${f.get('h')}${o?`\nObservaciones: ${o}`:''}`)};
$('#bizbtn').onclick=e=>{e.preventDefault();go('Hola ECOpuerto, quiero información sobre planes de salud ocupacional para mi empresa.')};
const hero=$('.hero');new IntersectionObserver(([x])=>hero.classList.toggle('paused',!x.isIntersecting)).observe(hero);
})();
