// Datos de ejemplo. Aquí se conectará el backend.
const ASIG=['Programación','Matemática Discreta','Base de Datos','Redes'];
let db={yo:null,
 users:[
 {id:1,nombre:'Ana Pérez',correo:'ana@ejemplo.com',clave:'demo1234',carrera:'Ciencias Informáticas',anio:'3.º',contacto:'ana@ejemplo.com',asig:{'Programación':'ofrece','Redes':'necesita'}},
 {id:2,nombre:'Luis Gómez',correo:'luis@ejemplo.com',clave:'demo1234',carrera:'Ciencias Informáticas',anio:'4.º',contacto:'luis@ejemplo.com',asig:{'Base de Datos':'ofrece','Programación':'ofrece'}}],
 sol:[{id:1,de:2,para:1,asig:'Programación',tema:'Recursividad',msg:'¿Podemos repasar?',fecha:'29/12/2026',estado:'Pendiente'}]};
try{db=JSON.parse(sessionStorage.ce)||db}catch{}
const guardar=()=>{try{sessionStorage.ce=JSON.stringify(db)}catch{}};
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const U=id=>db.users.find(u=>u.id===+id), yo=()=>U(db.yo);
let aviso='', pestana='Recibidas';
const ir=(h,m='')=>{aviso=m;location.hash===h?pintar():location.hash=h};
const campo=(id,t,tipo='text',val='',extra='required')=>`<label for="${id}">${t}</label><input id="${id}" name="${id}" type="${tipo}" value="${esc(val)}" ${extra}><div class="error" id="e-${id}"></div>`;
const select=(id,t,ops,sel='')=>`<label for="${id}">${t}</label><select id="${id}" name="${id}">${ops.map(([v,n])=>`<option value="${v}" ${v===sel?'selected':''}>${n}</option>`).join('')}</select>`;
const form=(id,titulo,cuerpo,boton,pie='')=>`<form id="${id}" class="card estrecho" novalidate><h1>${titulo}</h1>${cuerpo}<p class="fila"><button class="btn">${boton}</button>${pie}</p></form>`;
const tags=u=>Object.entries(u.asig).map(([a,t])=>`<p><span class="tag ${t}">${t==='ofrece'?'Ofrezco ayuda':'Necesito ayuda'}</span> ${a}</p>`).join('')||'<p class="ayuda">Aún no hay asignaturas. Agrégalas al editar tu perfil.</p>';

const vistas={
inicio:()=>yo()?`<h1>Hola, ${esc(yo().nombre)}</h1><div class="rejilla">${[['buscar','Buscar compañeros'],['solicitudes','Solicitudes'],['perfil','Mi perfil']].map(([h,t])=>`<a class="btn" href="#${h}">${t}</a>`).join('')}</div><h2>Solicitudes pendientes: ${db.sol.filter(s=>s.para===db.yo&&s.estado==='Pendiente').length}</h2>`
:`<h1>Conectamos estudiantes para compartir ayuda académica</h1><p class="fila"><a class="btn" href="#registro">Encontrar ayuda</a><a class="btn sec" href="#registro">Ofrecer ayuda</a></p><h2>Cómo funciona</h2><div class="rejilla">${['Crea tu perfil','Busca por asignatura','Solicita tutoría'].map((t,i)=>`<div class="card"><h3>${i+1}. ${t}</h3></div>`).join('')}</div>`,
registro:()=>form('registro','Crear cuenta','<p class="ayuda">Todos los campos son obligatorios. La contraseña debe tener al menos 8 caracteres.</p>'+campo('nombre','Nombre')+campo('correo','Correo electrónico','email')+campo('clave','Contraseña','password'),'Registrarme','<a href="#login">Ya tengo una cuenta</a>'),
login:()=>form('login','Iniciar sesión',campo('correo','Correo electrónico','email')+campo('clave','Contraseña','password'),'Entrar','<a href="#registro">Crear cuenta</a>'),
perfil:id=>{const u=U(id||db.yo),mio=u.id===db.yo,
 acept=db.sol.some(s=>s.estado==='Aceptada'&&[s.de,s.para].includes(u.id)&&[s.de,s.para].includes(db.yo));
 return `<div class="card"><h1>${esc(u.nombre)}</h1><p>${esc(u.carrera)||'Carrera sin indicar'}, año: ${esc(u.anio)||'sin indicar'}</p><p>Contacto: ${mio||acept?esc(u.contacto):'visible al aceptarse una solicitud'}</p></div><div class="card"><h2>Asignaturas</h2>${tags(u)}</div>${mio?'<a class="btn" href="#editar">Editar perfil</a>':Object.values(u.asig).includes('ofrece')?`<a class="btn" href="#solicitar/${u.id}">Solicitar tutoría</a>`:''}`},
editar:()=>{const u=yo();return form('editar','Editar perfil',campo('nombre','Nombre','text',u.nombre)+campo('carrera','Carrera','text',u.carrera)+campo('anio','Año académico','text',u.anio)+campo('contacto','Datos de contacto','text',u.contacto)+ASIG.map((a,i)=>select('a'+i,a,[['','No seleccionada'],['necesita','Necesito ayuda'],['ofrece','Ofrezco ayuda']],u.asig[a])).join(''),'Guardar perfil','<a href="#perfil">Cancelar</a>')},
buscar:()=>`<h1>Buscar compañeros</h1>${select('filtro','Asignatura',[['','Selecciona una asignatura'],...ASIG.map(a=>[a,a])])}<div id="res" class="rejilla" style="margin-top:24px"></div>`,
solicitar:id=>{const u=U(id);return form('solicitar','Solicitar tutoría',`<p>Para: <strong>${esc(u.nombre)}</strong></p>`+select('asig','Asignatura',Object.keys(u.asig).filter(a=>u.asig[a]==='ofrece').map(a=>[a,a]))+campo('tema','Tema que necesitas comprender')+'<label for="msg">Mensaje</label><textarea id="msg" name="msg" rows="4"></textarea><input type="hidden" name="para" value="'+u.id+'">','Enviar solicitud',`<a class="btn sec" href="#perfil/${u.id}">Cancelar</a>`)},
solicitudes:()=>{const rec=pestana==='Recibidas',l=db.sol.filter(s=>(rec?s.para:s.de)===db.yo);
 return `<h1>Solicitudes</h1><p class="fila">${['Recibidas','Enviadas'].map(p=>`<button class="btn ${p===pestana?'':'sec'}" data-tab="${p}" aria-pressed="${p===pestana}">${p}</button>`).join('')}</p>`+(l.map(s=>{const o=U(rec?s.de:s.para);return `<div class="card"><h3>${esc(o.nombre)}</h3><p>${s.asig}: ${esc(s.tema)}<br>${esc(s.msg)}<br><span class="ayuda">${s.fecha}</span></p><span class="tag ${s.estado}">${s.estado}</span><p class="fila">${rec&&s.estado==='Pendiente'?`<button class="btn" data-id="${s.id}" data-estado="Aceptada">Aceptar</button><button class="btn sec" data-id="${s.id}" data-estado="Rechazada">Rechazar</button>`:''}${s.estado==='Aceptada'?`<a href="#perfil/${o.id}">Consultar contacto</a>${!rec&&!s.nota?`<a href="#valorar/${s.id}">Valorar la ayuda (opcional)</a>`:''}`:''}</p></div>`}).join('')||'<p>No hay solicitudes aquí. Puedes <a href="#buscar">buscar compañeros</a>.</p>')},
valorar:id=>form('valorar','Valorar la ayuda',select('nota','Puntuación',['5','4','3','2','1'].map(n=>[n,n+' de 5']))+'<label for="com">Comentario (opcional)</label><textarea id="com" name="com"></textarea><input type="hidden" name="sid" value="'+(+id)+'">','Guardar valoración','<a href="#solicitudes">Omitir</a>')
};

function pintar(){
 let [v,id]=(location.hash.slice(1)||'inicio').split('/');
 if(!vistas[v])v='inicio';
 if(!yo()&&!['inicio','registro','login'].includes(v))v='login';
 const items=yo()?[['inicio','Inicio'],['buscar','Buscar compañeros'],['solicitudes','Solicitudes'],['perfil','Mi perfil']]:[['login','Iniciar sesión'],['registro','Crear cuenta']];
 $('#nav').innerHTML=items.map(([h,t])=>`<a href="#${h}" ${h===v?'aria-current="page"':''}>${t}</a>`).join('')+(yo()?'<button id="salir">Cerrar sesión</button>':'');
 $('#nav').classList.remove('abierto');$('#menu').setAttribute('aria-expanded',false);
 $('#app').innerHTML=vistas[v](id);$('#alerta').textContent=aviso;aviso='';
}
addEventListener('hashchange',pintar);
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='menu')b.setAttribute('aria-expanded',$('#nav').classList.toggle('abierto'));
 if(b.id==='salir'){db.yo=null;guardar();ir('#inicio','Sesión cerrada.')}
 if(b.dataset.tab){pestana=b.dataset.tab;pintar()}
 if(b.dataset.estado){db.sol.find(s=>s.id===+b.dataset.id).estado=b.dataset.estado;guardar();aviso='Solicitud '+b.dataset.estado.toLowerCase()+'.';pintar()}
});
addEventListener('change',e=>{if(e.target.id!=='filtro')return;const a=e.target.value,res=$('#res');
 if(!a){res.innerHTML='';return}
 res.innerHTML='<p>Buscando…</p>';
 setTimeout(()=>res.innerHTML=db.users.filter(u=>u.id!==db.yo&&u.asig[a]==='ofrece').map(u=>`<div class="card"><h3>${esc(u.nombre)}</h3><p>${esc(u.carrera)} ${esc(u.anio)}<br>${a}</p><p><span class="tag ofrece">Ofrece ayuda</span></p><a class="btn" href="#perfil/${u.id}">Consultar perfil</a></div>`).join('')||'<p>Nadie ofrece ayuda en esta asignatura todavía. Prueba con otra.</p>',300);
});
addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));let ok=true;
 const error=(c,m)=>{ok=false;$('#e-'+c).textContent=m;f.elements[c].setAttribute('aria-invalid',true)};
 f.querySelectorAll('.error').forEach(x=>x.textContent='');f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 f.querySelectorAll('[required]').forEach(i=>{if(!i.value.trim())error(i.name,'Completa este campo.')});
 if(d.correo&&!/^\S+@\S+\.\S+$/.test(d.correo))error('correo','Escribe un correo válido.');
 if(f.id==='registro'){if(d.clave&&d.clave.length<8)error('clave','Usa al menos 8 caracteres.');
  if(db.users.some(u=>u.correo===d.correo.toLowerCase()))error('correo','Este correo ya está registrado.')}
 if(!ok)return;
 const b=f.querySelector('button');b.disabled=true;b.textContent='Procesando…';
 setTimeout(()=>{
  if(f.id==='registro'){const id=Date.now();db.users.push({id,...d,correo:d.correo.toLowerCase(),carrera:'',anio:'',contacto:d.correo,asig:{}});db.yo=id;guardar();ir('#editar','Cuenta creada. Completa tu perfil.')}
  if(f.id==='login'){const u=db.users.find(u=>u.correo===d.correo.toLowerCase()&&u.clave===d.clave);
   if(!u){b.disabled=false;b.textContent='Entrar';$('#alerta').textContent='Correo o contraseña incorrectos.';return}
   db.yo=u.id;guardar();ir('#inicio')}
  if(f.id==='editar'){const u=yo();['nombre','carrera','anio','contacto'].forEach(k=>u[k]=d[k]);u.asig={};ASIG.forEach((a,i)=>{if(d['a'+i])u.asig[a]=d['a'+i]});guardar();ir('#perfil','Perfil guardado.')}
  if(f.id==='solicitar'){db.sol.push({id:Date.now(),de:db.yo,para:+d.para,asig:d.asig,tema:d.tema,msg:d.msg,fecha:new Date().toLocaleDateString('es'),estado:'Pendiente'});pestana='Enviadas';guardar();ir('#solicitudes','Solicitud registrada. Puedes consultarla en Solicitudes.')}
  if(f.id==='valorar'){const s=db.sol.find(s=>s.id===+d.sid);s.nota=d.nota;s.comentario=d.com;guardar();ir('#solicitudes','Valoración guardada.')}
 },400);
});
pintar();
