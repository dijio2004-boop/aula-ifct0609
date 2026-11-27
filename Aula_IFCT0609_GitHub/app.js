const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let state={};try{state=JSON.parse(localStorage.getItem('ifct0609-v1')||'{}')}catch{}state.ex||={};state.notes||={};state.answers||={};const save=()=>{try{localStorage.setItem('ifct0609-v1',JSON.stringify(state))}catch{alert('No se ha podido guardar el progreso en este navegador. Exporta una copia.')}};const routes=[['inicio','Inicio'],['modulos','Módulos del curso'],['aprender','Aprender paso a paso'],['ejercicios','Ejercicios y progreso'],['test','Test de repaso'],['soluciones','Soluciones del test'],['materiales','Materiales del aula'],['refuerzo','Empieza desde cero']];let resources;
let resourcesFailed=false;const done=()=>Object.values(state.ex).filter(v=>v==='sin ayuda').length;const heading=(k,t,d)=>`<div class="kicker">${k}</div><h1>${t}</h1><p class="desc">${d}</p>`;const resourceSections=[
  ['Manuales e infografías', r=>r.type!=='video' && !isPractice(r)],
  ['Prácticas y repaso', r=>r.type!=='video' && isPractice(r)],
  ['Vídeos de clase', r=>r.type==='video']
];
function isPractice(resource){
  return /ejercicio|práctica|actividad|actividades|anexo|inventario|contador|test|ejemplos/i.test(resource.name);
}
function resourceUnit(resource){
  return resource.unit || (/primer_dia/i.test(resource.name) ? 'Inicio' : 'UF1286');
}
const moduleCards=()=>`<div class="grid">${modules.map((m,i)=>`<article class="card"><div class="number">0${i+1} / ${m.id}</div><h3>${m.title}</h3><p>${m.hours} horas · ${i?m.units.length+' unidades formativas':'Módulo sin desglose en UF'}</p><span class="tag">${i===1?'Fundamentos disponibles':'Ruta y práctica inicial'}</span><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><a href="#modulos/${i}">Explorar módulo <span style="float:right">→</span></a></article>`).join('')}</div>`;
function render(){const [route='inicio',sub]=(location.hash.slice(1)||'inicio').split('/');$('#nav').innerHTML=routes.map(([id,t],i)=>`<a href="#${id}" class="${route===id?'active':''}"><small>${String(i+1).padStart(2,'0')}</small>${t}</a>`).join('');let html='';
if(route==='inicio')html=`<div class="kicker">Aula de programación · Bienvenido, bienvenida</div><section class="hero"><div class="hero-copy"><span class="tag">IFCT0609 · 590 HORAS</span><h1>De los primeros pasos<br>a tus propios programas.</h1><p class="desc">Comprende la lógica, practica con C y Python y aprende a construir soluciones para sistemas informáticos.</p><div class="hero-actions"><a class="button primary" href="#aprender">Empezar a aprender →</a><a class="button" href="#refuerzo">Empiezo desde cero</a></div></div><div class="hero-art" aria-label="Ejemplo de un programa que muestra un saludo"><div class="terminal"><div class="dots">● ● ● <span style="letter-spacing:0;font-size:10px;float:right">primer_programa.py</span></div><b># Todo empieza con una idea</b><br>nombre = "Ana"<br>print(f"Hola, {nombre}")<br><br><span style="color:#93bba7">› Hola, Ana</span><br>▌</div></div></section><div class="stats"><div><b>3</b><span>módulos formativos</span></div><div><b>6</b><span>unidades formativas</span></div><div><b>2</b><span>lenguajes para practicar</span></div></div><div class="section-head"><h2>Tu recorrido por el curso</h2><span class="muted">510 h de formación + 80 h de prácticas</span></div>${moduleCards()}<div class="two"><article class="card"><span class="kicker">Tu siguiente paso</span><h2>Piensa. Escribe. Comprueba.</h2><p>Empieza por las entradas y salidas de un problema. Después escribe el pseudocódigo y comprueba tu solución con datos conocidos.</p><a href="#aprender/pseudocodigo">Abrir la primera lección →</a></article><article class="card"><span class="kicker">Tu progreso personal</span><h2>${done()} de ${exercises.length} prácticas sin ayuda</h2><div class="progress"><div style="width:${done()/exercises.length*100}%"></div></div><p>Se guarda en este navegador. No se envía al docente.</p><a href="#ejercicios">Continuar practicando →</a></article></div>`;
else if(route==='modulos'){html=heading('Plan del curso','Un recorrido con sentido.','Consulta los módulos y conecta cada práctica con su finalidad.');if(sub===undefined)html+=moduleCards()+`<div class="notice lesson">MP0274 · Prácticas profesionales no laborales: 80 horas. Total del certificado: 590 horas. Los materiales de esta aula son apoyo didáctico; el docente concreta la evaluación.</div>`;else{const m=modules[Number(sub)]||modules[0];html+=`<a href="#modulos">← Todos los módulos</a><h2>${m.id} · ${m.title}</h2>${m.units.map(u=>`<article class="card lesson"><span class="tag">${u[1]} horas</span><h3>${u[0]}</h3><p>${u[2]}</p>${m===modules[0]
  ? '<a href="#materiales/mf0490_3">Ver materiales del módulo →</a>'
  : `<a href="#materiales/${u[0].split(' ')[0].toLowerCase()}">Ver materiales y vídeos →</a>${u[0].startsWith('UF1286 ')?'<br><a href="#aprender">Abrir lecciones disponibles →</a>':''}`}</article>`).join('')}<article class="card lesson"><h3>Primera actividad de aplicación</h3><p>${m.practice}</p><p>Entrega una propuesta, criterios de comprobación y una breve explicación de tus decisiones.</p></article>`}}
else if(route==='aprender'){html=heading('Fundamentos · UF1286','Aprende paso a paso.','Lee, predice la salida, ejecuta en tu equipo y modifica una sola cosa cada vez.');if(!sub)html+=`<div class="grid">${lessons.map((l,i)=>`<article class="card"><span class="number">LECCIÓN 0${i+1}</span><h3>${l[1]}</h3><p>${l[2]}</p><a href="#aprender/${l[0]}">Abrir lección →</a></article>`).join('')}</div>`;else{const l=lessons.find(l=>l[0]===sub)||lessons[0];html+=`<a href="#aprender">← Todas las lecciones</a><article class="card lesson"><h2>${l[1]}</h2><p>${l[2]}</p><ol>${l[3].map(x=>`<li>${x}</li>`).join('')}</ol><pre><code>${esc(l[4])}</code></pre><button id="copy">Copiar código</button><div class="notice lesson">${l[5]}</div><h3>Antes de continuar</h3><p>Explica con tus palabras qué dato cambia, qué salida esperas y qué prueba confirma el resultado. El código se ejecuta en tu equipo, no en esta página.</p><a class="button primary" href="#ejercicios">Ponerlo en práctica →</a></article>`;setTimeout(()=>{$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(l[4]);$('#copy').textContent='Código copiado'}catch{$('#copy').textContent='Selecciona el código para copiarlo'}}},0)}}
else if(route==='ejercicios'){html=heading('Práctica personal','Comprueba lo que sabes.','Estas 12 prácticas guiadas complementan las 30 actividades del cuaderno original. Marca el estado después de probar tu programa.');html+=`<article class="card lesson"><h2>Prácticas de UF1286 en C</h2><p><a href="materiales/Punteros_C_ejercicios_alumnado_UF1286.pdf" target="_blank" rel="noopener noreferrer">10 ejercicios de punteros →</a></p><p><a href="materiales/Arrays_15_ejercicios_alumnado_UF1286.pdf" target="_blank" rel="noopener noreferrer">15 ejercicios de arrays, cadenas y estructuras →</a></p><p>Enunciados del alumnado. Consulta también las infografías en <a href="#materiales">Materiales del aula</a>.</p></article><div class="card"><b>${done()} / ${exercises.length} resueltas sin ayuda</b><div class="progress"><div style="width:${done()/exercises.length*100}%"></div></div><p class="muted">Guardado local en este navegador y dispositivo. Exporta una copia para conservarlo o entregarlo al docente.</p><button id="export">Exportar progreso</button></div>${exercises.map((e,i)=>`<article class="card exercise"><div class="exercise-head"><h3>${String(i+1).padStart(2,'0')} · ${e[0]}</h3><select aria-label="Estado de ${esc(e[0])}" data-status="${i}">${['pendiente','con ayuda','sin ayuda'].map(v=>`<option ${state.ex[i]===v?'selected':''}>${v}</option>`).join('')}</select></div><p>${e[1]}</p><details><summary>Pista y comprobaciones</summary><p>${e[2]}</p></details><label for="note${i}">Tus pruebas, dudas y errores corregidos</label><textarea id="note${i}" data-note="${i}" placeholder="Entrada · Resultado esperado · Resultado obtenido">${esc(state.notes[i]||'')}</textarea></article>`).join('')}`;setTimeout(()=>{document.querySelectorAll('[data-status]').forEach(el=>el.onchange=()=>{state.ex[el.dataset.status]=el.value;save();render()});document.querySelectorAll('[data-note]').forEach(el=>el.oninput=()=>{state.notes[el.dataset.note]=el.value;save()});$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({curso:'IFCT0609',fecha:new Date().toISOString(),ejercicios:exercises.map((e,i)=>({titulo:e[0],estado:state.ex[i]||'pendiente',notas:state.notes[i]||''})),test:state.score??null},null,2)],{type:'application/json'}));a.download='progreso-ifct0609.json';a.click();URL.revokeObjectURL(a.href)}},0)}
else if(route==='test'){html=heading('Autoevaluación · 30 preguntas','Haz una pausa y comprueba.','Repaso de fundamentos, servicios y componentes. Una respuesta por pregunta. No es un examen oficial ni tiene límite de tiempo.');html+=`<article class="card lesson"><h2>Repaso específico de UF1286</h2><p><a class="button" href="materiales/Test_repaso_UF1286_alumnado_30_preguntas.pdf" target="_blank" rel="noopener noreferrer">Abrir test de UF1286 · 30 preguntas ↗</a></p><p><a class="button" href="materiales/Test_manual_complementario_UF1286.pdf" target="_blank" rel="noopener noreferrer">Abrir test del manual complementario · 30 preguntas ↗</a></p><p>Cuestionarios en PDF sin respuestas.</p></article><div class="notice">Las soluciones del test general interactivo están en una página separada. Tus respuestas se guardan en este navegador.</div><form id="quiz">${quiz.map((q,i)=>`<fieldset class="card question" style="min-width:0"><legend>${i+1}. ${q[0]}</legend>${q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}" ${Number(state.answers[i])===j&&state.answers[i]!==undefined?'checked':''}>${'ABCD'[j]}. ${o}</label>`).join('')}</fieldset>`).join('')}<button class="primary" type="submit">Corregir test</button> <button type="button" id="resetQuiz">Reiniciar respuestas</button></form><div id="score" role="status" class="lesson">${state.score!==undefined?`Último resultado: ${state.score} / 30. <a href="#soluciones">Consultar soluciones razonadas →</a>`:''}</div>`;setTimeout(()=>{$('#quiz').onchange=e=>{state.answers[e.target.name.slice(1)]=Number(e.target.value);save()};$('#quiz').onsubmit=e=>{e.preventDefault();const missing=quiz.filter((q,i)=>state.answers[i]===undefined).length;if(missing){$('#score').textContent=`Faltan ${missing} preguntas por responder.`;$('#score').scrollIntoView({behavior:'smooth'});return}state.score=quiz.filter((q,i)=>state.answers[i]===q[2]).length;save();$('#score').innerHTML=`<div class="notice">Resultado: <b>${state.score} / 30</b> (${(state.score/3).toFixed(1)} / 10). <a href="#soluciones">Ver soluciones razonadas →</a></div>`;$('#score').scrollIntoView({behavior:'smooth'})};$('#resetQuiz').onclick=()=>{state.answers={};delete state.score;save();render()}},0)}
else if(route==='soluciones'){html=heading('Solucionario separado','Comprende cada respuesta.','Consulta esta sección después de realizar el test. No contiene las soluciones del cuaderno de ejercicios.');html+=`<a class="button" href="#test">Volver al test</a>${quiz.map((q,i)=>`<article class="card question ${state.answers[i]===undefined?'':state.answers[i]===q[2]?'correct':'incorrect'}"><h3>${i+1}. ${q[0]}</h3><p><b>${'ABCD'[q[2]]}. ${q[1][q[2]]}</b></p><p>${q[3]}</p>${state.answers[i]!==undefined?`<small>Tu respuesta: ${'ABCD'[state.answers[i]]} · ${state.answers[i]===q[2]?'Correcta':'Revisar'}</small>`:''}</article>`).join('')}`;}
else if(route==='materiales'){
  const code=sub?.toUpperCase();
  const moduleIndex=modules.findIndex(m=>m.id===code || m.units.some(u=>u[0].split(' ')[0]===code));
  const selectedModule=modules[moduleIndex];
  const selectedUnit=selectedModule?.units.find(u=>u[0].split(' ')[0]===code);
  const videoOnly=sub==='videos';
  if(selectedModule){
    html=heading(selectedModule.id,selectedUnit?.[0]||selectedModule.title,'Consulta los recursos disponibles.');
    html+=`<div class="lesson"><a class="button" href="#modulos/${moduleIndex}">← Volver al módulo</a></div>`;
  }else{
    html=heading('Consulta y repaso',videoOnly?'Vídeos del aula':'Materiales del aula','Consulta los recursos del curso o navega por módulos y unidades.');
  }
  html+=`<div class="lesson"><a class="button" href="#modulos">Módulos del curso</a> <a class="button" href="#materiales">Todos los materiales</a> <a class="button" href="#materiales/videos">Todos los vídeos</a></div>
    <div class="toolbar"><input class="search" id="search" aria-label="Buscar materiales" placeholder="Buscar manual, práctica o vídeo…"></div><div id="resourceList" aria-live="polite"></div>`;
}
else if(route==='refuerzo'){html=heading('Sin conocimientos previos','Aquí también empiezas tú.','No necesitas saberlo todo para empezar. Avanza en pasos pequeños y comprueba uno cada vez.');html+=`<div class="notice">Ruta recomendada del cuaderno: ejercicio 25 → 1–5 → 7A. Después, decisiones, un bucle y acumuladores.</div><div class="two"><article class="card"><h2>Tu primera sesión</h2><ol><li>Lee el problema de la compra sin descuento.</li><li>Separa precio y cantidad como entradas.</li><li>Calcula 25 × 4 en papel.</li><li>Escribe el pseudocódigo.</li><li>Traduce el ejemplo y ejecútalo.</li><li>Cambia la cantidad a 1 y comprueba 25.</li></ol><a class="button primary" href="#aprender/pseudocodigo">Abrir el primer paso →</a></article><article class="card"><h2>Si aparece un error</h2><p>Lee el mensaje completo. Comprueba la línea indicada y la anterior. Revisa comillas, paréntesis, nombres y sangría. Cambia una sola cosa y vuelve a probar.</p><p>Cuando pidas ayuda, muestra el código, la entrada, lo que esperabas y lo que ocurrió.</p></article></div><h2>Palabras que te van a ayudar</h2><div class="grid">${[['Variable','Un nombre que permite guardar o referirse a un dato.'],['Entrada y salida','Los datos que recibe el programa y los resultados que comunica.'],['Condición','Una pregunta cuyo resultado es verdadero o falso.'],['Bucle','Una estructura que repite instrucciones según una condición o un recorrido.'],['Función','Una tarea con nombre que puede recibir datos y devolver un resultado.'],['Prueba','Un caso que compara un resultado esperado con el obtenido.']].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><div class="notice lesson">Ampliación para quien avanza más rápido: añade validación, casos límite y funciones. Explica tu razonamiento a un compañero sin resolverle la actividad.</div>`}
else html=heading('Aula IFCT0609','Página no encontrada','Utiliza el menú para continuar.');$('#app').innerHTML=html;
if(route==='materiales'){
  const search=$('#search');
  showResources(sub,search.value||'');
  search.oninput=()=>showResources(sub,search.value);
}
}
function resourceCard(r){
  const video=r.type==='video';
  const label=video?'Vídeo':/\.docx$/i.test(r.name)?'Word':/\.zip$/i.test(r.name)?'Ejemplos ZIP':/Infograf/i.test(r.name)?'Infografía':'PDF';
  const extra=video?`<p>${esc([r.author,r.duration].filter(Boolean).join(' · '))}</p><p>${esc(r.description||'')}</p>`:'';
  return `<article class="card resource"><div><span class="tag">${label} · ${esc(resourceUnit(r))}</span><h3>${esc(r.name.replace(/_/g,' ').replace(/\.(pdf|docx|zip|png)$/i,''))}</h3>${extra}</div><a class="button" target="_blank" rel="noopener noreferrer" href="${esc(r.url)}">${video?'Ver vídeo':'Abrir material'} ↗</a></article>`;
}
function showResources(sub, query){
  const list=$('#resourceList');
  if(resourcesFailed){
    list.textContent='No se han podido cargar los recursos.';
    return;
  }
  if(!resources){
    list.textContent='Cargando recursos…';
    return;
  }
  const code=sub?.toUpperCase();
  const scoped=modules.some(m=>m.id===code || m.units.some(u=>u[0].split(' ')[0]===code));
  const available=resources.filter(r=>scoped ? resourceUnit(r)===code : sub==='videos' ? r.type==='video' : true);
  const term=query.trim().toLocaleLowerCase('es');
  const found=available.filter(r=>[r.name.replace(/_/g,' '),r.name,r.description,r.author,resourceUnit(r)]
    .filter(Boolean).join(' ').toLocaleLowerCase('es').includes(term));
  if(!found.length){
    list.textContent=available.length?'No hay materiales que coincidan con la búsqueda.':'Todavía no hay recursos publicados en este apartado.';
    return;
  }
  list.innerHTML=resourceSections.map(([title,matches])=>{
    const cards=found.filter(matches).map(resourceCard).join('');
    return cards?`<section class="lesson"><h2>${title}</h2>${cards}</section>`:'';
  }).join('');
}
window.onhashchange=()=>{render();window.scrollTo(0,0)};$('#project').onclick=()=>{document.body.classList.toggle('projector');$('#project').textContent=document.body.classList.contains('projector')?'Salir del modo proyector':'Modo proyector'};fetch('resources.json')
  .then(response=>{
    if(!response.ok) throw new Error('Error al cargar el catálogo');
    return response.json();
  })
  .then(catalog=>{resources=catalog;})
  .catch(()=>{resourcesFailed=true;})
  .finally(()=>{
    const [route,sub]=location.hash.slice(1).split('/');
    if(route==='materiales') showResources(sub,$('#search').value||'');
  });
render();



