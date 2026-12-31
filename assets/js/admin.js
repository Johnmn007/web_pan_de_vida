/* =============================================
   IDDP Pan de Vida — Lógica del panel de admin
   ============================================= */

const STORAGE_KEY = 'pdv_datos';

const DEFAULT_DATA = {
  avisos: [
    { id:'a1', tipo:'Evento',  titulo:'Culto especial de aniversario',   fecha:'2026-06-15', descripcion:'Acompáñanos a celebrar un año más de la fidelidad de Dios en nuestra iglesia. ¡Trae a tu familia!', destacado:true  },
    { id:'a2', tipo:'Aviso',   titulo:'Escuela bíblica para niños',       fecha:'2026-04-20', descripcion:'Inscripciones abiertas para la escuela bíblica dominical. Un espacio seguro y divertido para los más pequeños.', destacado:false },
    { id:'a3', tipo:'Oración', titulo:'Cadena de oración de la semana',   fecha:'2026-04-13', descripcion:'Nos unimos en oración por las familias de Manantay. Envíanos tu pedido de oración por WhatsApp.', destacado:false }
  ],
  actividades: [
    { id:'g1',  tipo:'foto', titulo:'Aniversario de la iglesia',    fecha:'2025-06-01', src:'assets/images/aniv.jpg'   },
    { id:'g2',  tipo:'foto', titulo:'Celebración congregacional',   fecha:'2025-06-01', src:'assets/images/aniv_1.jpg' },
    { id:'g3',  tipo:'foto', titulo:'Aniversario 25',               fecha:'2025-06-01', src:'assets/images/aniv2.jpg'  },
    { id:'g4',  tipo:'foto', titulo:'Alabanza y adoración',         fecha:'2025-06-01', src:'assets/images/aniv3.jpg'  },
    { id:'g5',  tipo:'foto', titulo:'Reunión de la congregación',   fecha:'2025-06-01', src:'assets/images/aniv4.jpg'  },
    { id:'g6',  tipo:'foto', titulo:'Familia en Cristo',            fecha:'2025-06-01', src:'assets/images/aniv5.jpg'  },
    { id:'g7',  tipo:'foto', titulo:'Familia Pan de Vida',          fecha:'2025-06-01', src:'assets/images/aniv6.jpg'  },
    { id:'g8',  tipo:'foto', titulo:'Celebración',                  fecha:'2025-06-01', src:'assets/images/aniv7.jpg'  },
    { id:'g9',  tipo:'foto', titulo:'Juntos en fe',                 fecha:'2025-06-01', src:'assets/images/aniv8.jpg'  },
    { id:'g10', tipo:'foto', titulo:'Comunidad',                    fecha:'2025-06-01', src:'assets/images/aniv9.jpg'  },
    { id:'g11', tipo:'foto', titulo:'Aniversario',                  fecha:'2025-06-01', src:'assets/images/aniv10.jpg' },
    { id:'n1',  tipo:'foto', titulo:'Ministerio de niños',          fecha:'2025-08-01', src:'assets/images/nin\u00f1os.jpg' },
    { id:'n2',  tipo:'foto', titulo:'Ministerio de niños',          fecha:'2025-08-01', src:'assets/images/ni\u00f13.jpg'   },
    { id:'n3',  tipo:'foto', titulo:'Ministerio de niños',          fecha:'2025-08-01', src:'assets/images/ni\u00f14.jpg'   },
    { id:'n4',  tipo:'foto', titulo:'Ministerio de niños',          fecha:'2025-08-01', src:'assets/images/no\u00f12.jpg'   }
  ],
  cumpleanos: [
    {id:'c1', mes:1,  dia:5,  nombre:'David Mendoza'},    {id:'c2', mes:1,  dia:12, nombre:'Rosa Quispe'},
    {id:'c3', mes:1,  dia:18, nombre:'Pedro Huamán'},     {id:'c4', mes:1,  dia:25, nombre:'Lucía Vargas'},
    {id:'c5', mes:2,  dia:2,  nombre:'Mateo Flores'},     {id:'c6', mes:2,  dia:14, nombre:'Elena Condori'},
    {id:'c7', mes:2,  dia:20, nombre:'José Ramos'},       {id:'c8', mes:2,  dia:28, nombre:'Carmen Salazar'},
    {id:'c9', mes:3,  dia:8,  nombre:'Samuel Rojas'},     {id:'c10',mes:3,  dia:15, nombre:'Islabel Torres'},
    {id:'c11',mes:3,  dia:22, nombre:'Andrés Medina'},    {id:'c12',mes:3,  dia:30, nombre:'Sofía Castillo'},
    {id:'c13',mes:4,  dia:3,  nombre:'Daniel Paredes'},   {id:'c14',mes:4,  dia:11, nombre:'Valeria Ríos'},
    {id:'c15',mes:4,  dia:19, nombre:'Gabriel Chávez'},   {id:'c16',mes:4,  dia:27, nombre:'Camila Ortega'},
    {id:'c17',mes:5,  dia:6,  nombre:'Lucas Silva'},      {id:'c18',mes:5,  dia:14, nombre:'Victoria Morales'},
    {id:'c19',mes:5,  dia:21, nombre:'Nicolás Guerrero'}, {id:'c20',mes:5,  dia:29, nombre:'Mariana Vega'},
    {id:'c21',mes:6,  dia:1,  nombre:'Sebastián Cruz'},   {id:'c22',mes:6,  dia:10, nombre:'Renata Delgado'},
    {id:'c23',mes:6,  dia:17, nombre:'Leonardo Herrera'}, {id:'c24',mes:6,  dia:24, nombre:'Valentina Núñez'},
    {id:'c25',mes:7,  dia:4,  nombre:'Alejandro Acosta'}, {id:'c26',mes:7,  dia:13, nombre:'Antonella Pineda'},
    {id:'c27',mes:7,  dia:20, nombre:'Diego Molina'},     {id:'c28',mes:7,  dia:27, nombre:'Isabella Soto'},
    {id:'c29',mes:8,  dia:7,  nombre:'Martín Cabrera'},   {id:'c30',mes:8,  dia:16, nombre:'Emilia Aguilar'},
    {id:'c31',mes:8,  dia:23, nombre:'Tomás Espinoza'},   {id:'c32',mes:8,  dia:31, nombre:'Paula Mendoza'},
    {id:'c33',mes:9,  dia:5,  nombre:'Felipe Contreras'}, {id:'c34',mes:9,  dia:12, nombre:'Natalia Farfán'},
    {id:'c35',mes:9,  dia:19, nombre:'Ignacio Bravo'},    {id:'c36',mes:9,  dia:26, nombre:'Juliana Rojas'},
    {id:'c37',mes:10, dia:9,  nombre:'Ricardo Villanueva'},{id:'c38',mes:10, dia:18, nombre:'Daniela Montoya'},
    {id:'c39',mes:10, dia:25, nombre:'Fernando Ocampo'},  {id:'c40',mes:10, dia:30, nombre:'Gabriela Paz'},
    {id:'c41',mes:11, dia:2,  nombre:'Mauricio León'},    {id:'c42',mes:11, dia:11, nombre:'Andrea Guzmán'},
    {id:'c43',mes:11, dia:19, nombre:'Víctor Campos'},    {id:'c44',mes:11, dia:28, nombre:'Beatriz Sandoval'},
    {id:'c45',mes:12, dia:6,  nombre:'Raúl Fuentes'},     {id:'c46',mes:12, dia:15, nombre:'Claudia Mejía'},
    {id:'c47',mes:12, dia:22, nombre:'Héctor Navarro'},   {id:'c48',mes:12, dia:31, nombre:'Patricia Rubio'}
  ],
  semanario: {
    semana: 'Semana actual',
    nota: 'Las responsabilidades se actualizan cada semana desde el panel de administración.',
    cultos: [
      { id:'v1', dia:'Martes',              hora:'7:30 PM', nombre:'Culto de oración',               dirigir:'Por asignar', predicar:'Por asignar', detalle:'' },
      { id:'v2', dia:'Jueves',              hora:'7:30 PM', nombre:'Culto familiar',                 dirigir:'Por asignar', predicar:'Por asignar', detalle:'' },
      { id:'v3', dia:'Sábado',              hora:'7:30 PM', nombre:'Culto de juvenil',               dirigir:'Por asignar', predicar:'Por asignar', detalle:'' },
      { id:'v4', dia:'Domingo',             hora:'7:30 PM', nombre:'Culto familiar y evangelístico', dirigir:'Por asignar', predicar:'Por asignar', detalle:'' },
      { id:'v5', dia:'Según se convoque',   hora:'7:30 PM', nombre:'Ayunos y vigilias',              dirigir:'Por asignar', predicar:'Por asignar', detalle:'Se programan según la agenda de la iglesia' }
    ],
    roles: [
      { id:'r1', cargo:'Escuela dominical',    personas:'Por asignar', detalle:'Clases de niños, jóvenes y adultos · Domingos 9:00 AM' },
      { id:'r4', cargo:'Alabanza y adoración', personas:'Por asignar', detalle:'Equipo de alabanza' },
      { id:'r5', cargo:'Oración',              personas:'Por asignar', detalle:'Intercesión por la congregación' }
    ],
    limpieza: [
      { id:'l1', dia:'Lunes',     personas:'Por asignar', detalle:'Santuario y escaleras' },
      { id:'l2', dia:'Martes',    personas:'Por asignar', detalle:'Salones de la escuela dominical' },
      { id:'l3', dia:'Miércoles', personas:'Por asignar', detalle:'Santuario y baños' },
      { id:'l4', dia:'Jueves',    personas:'Por asignar', detalle:'Patios y entradas' },
      { id:'l5', dia:'Viernes',   personas:'Por asignar', detalle:'Preparación para el culto' },
      { id:'l6', dia:'Sábado',    personas:'Por asignar', detalle:'Arreglo final del santuario' }
    ]
  }
};

// ── Utilidades ───────────────────────────────────────────────────────────────
const MESES      = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const ORDEN_DIAS = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];

function load() {
  let obj = null;
  try { obj = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch(e) {}
  if (!obj) obj = JSON.parse(JSON.stringify(DEFAULT_DATA));
  if (!Array.isArray(obj.avisos))       obj.avisos       = [];
  if (!Array.isArray(obj.actividades))  obj.actividades  = [];
  if (!Array.isArray(obj.cumpleanos))   obj.cumpleanos   = JSON.parse(JSON.stringify(DEFAULT_DATA.cumpleanos));
  if (!obj.semanario)                   obj.semanario    = JSON.parse(JSON.stringify(DEFAULT_DATA.semanario));
  if (!Array.isArray(obj.semanario.cultos)) obj.semanario.cultos = JSON.parse(JSON.stringify(DEFAULT_DATA.semanario.cultos));
  obj.semanario.cultos.forEach(c => { if (!c.hora) c.hora = '7:30 PM'; });
  normalizeActividades(obj.actividades);
  return obj;
}
function save()          { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function uid(p)          { return p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function fmtDate(iso)    { if (!iso) return ''; const d = new Date(iso + 'T00:00:00'); return isNaN(d) ? iso : d.toLocaleDateString('es-PE', { day:'numeric', month:'long', year:'numeric' }); }
function esc(s)          { return String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m])); }
function imageSrc(src)   { const s = String(src || '').trim(); return (!s || /^(https?:|data:|\/|assets\/)/i.test(s)) ? s : 'assets/images/' + s; }
function normalizeActividades(items) { (items || []).forEach(a => { if (a.tipo !== 'video') a.src = imageSrc(a.src); }); }
function toast(msg)      { const t = document.getElementById('toast'); t.textContent = msg; t.classList.remove('opacity-0'); clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.add('opacity-0'), 2200); }

let data = load();

// ── Tabs ─────────────────────────────────────────────────────────────────────
const tabAvisos    = document.getElementById('tabAvisos');
const tabAct       = document.getElementById('tabActividades');
const tabCumple    = document.getElementById('tabCumpleanos');
const tabSemanario = document.getElementById('tabSemanario');
const panelAvisos  = document.getElementById('panelAvisos');
const panelAct     = document.getElementById('panelActividades');
const panelCumple  = document.getElementById('panelCumpleanos');
const panelSemanario = document.getElementById('panelSemanario');

function showTab(which) {
  const a = which === 'avisos', c = which === 'cumpleanos', s = which === 'semanario';
  tabAvisos.classList.toggle('active', a);
  tabAct.classList.toggle('active', !a && !c && !s);
  tabCumple.classList.toggle('active', c);
  tabSemanario.classList.toggle('active', s);
  panelAvisos.classList.toggle('hidden', !a);
  panelAct.classList.toggle('hidden', a || c || s);
  panelCumple.classList.toggle('hidden', !c);
  panelSemanario.classList.toggle('hidden', !s);
}
tabAvisos.onclick    = () => showTab('avisos');
tabAct.onclick       = () => showTab('act');
tabCumple.onclick    = () => showTab('cumpleanos');
tabSemanario.onclick = () => showTab('semanario');

function focusEditForm(formId, fieldId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  form.classList.add('ring-2', 'ring-gold-400');
  setTimeout(() => form.classList.remove('ring-2', 'ring-gold-400'), 1400);
  const field = document.getElementById(fieldId);
  if (field) setTimeout(() => field.focus({ preventScroll: true }), 180);
}

// ── Avisos ───────────────────────────────────────────────────────────────────
function renderAvisos() {
  const list  = document.getElementById('avisosList');
  const items = (data.avisos || []).slice().sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  document.getElementById('avisosCount').textContent = items.length + ' aviso(s)';
  if (!items.length) { list.innerHTML = '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl">No hay avisos todavía.</p>'; return; }
  list.innerHTML = items.map(a => `
    <article class="bg-white border border-slate-200 rounded-2xl p-5 flex gap-4 items-start">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap mb-1">
          <span class="px-2.5 py-1 rounded-full bg-brand-50 text-brand-900 text-xs font-bold">${esc(a.tipo)}</span>
          ${a.destacado ? '<span class="px-2.5 py-1 rounded-full bg-gold-100 text-brand-900 text-xs font-bold">Destacado</span>' : ''}
          <span class="text-xs text-slate-500">${fmtDate(a.fecha)}</span>
        </div>
        <h3 class="font-serif text-lg font-bold text-brand-900">${esc(a.titulo)}</h3>
        <p class="text-slate-600 text-sm mt-1 leading-relaxed">${esc(a.descripcion)}</p>
      </div>
      <div class="flex gap-2 flex-shrink-0">
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editAviso('${a.id}')">Editar</button>
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delAviso('${a.id}')">Eliminar</button>
      </div>
    </article>`).join('');
}

document.getElementById('avisoForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('avisoId').value || uid('a');
  const item = { id, tipo: avisoTipo.value, titulo: avisoTitulo.value.trim(), fecha: avisoFecha.value, descripcion: avisoDesc.value.trim(), destacado: avisoDestacado.checked };
  const i    = data.avisos.findIndex(x => x.id === id);
  if (i >= 0) data.avisos[i] = item; else data.avisos.push(item);
  save(); renderAvisos(); e.target.reset(); avisoId.value = ''; toast('Aviso guardado');
});

window.editAviso = (id) => {
  const a = data.avisos.find(x => x.id === id); if (!a) return;
  document.getElementById('avisoId').value        = a.id;
  document.getElementById('avisoTipo').value      = a.tipo;
  document.getElementById('avisoTitulo').value    = a.titulo;
  document.getElementById('avisoFecha').value     = a.fecha;
  document.getElementById('avisoDesc').value      = a.descripcion;
  document.getElementById('avisoDestacado').checked = !!a.destacado;
  showTab('avisos'); focusEditForm('avisoForm', 'avisoTitulo');
};
window.delAviso = (id) => { if (!confirm('¿Eliminar este aviso?')) return; data.avisos = data.avisos.filter(x => x.id !== id); save(); renderAvisos(); toast('Aviso eliminado'); };
document.getElementById('avisoCancelar').onclick = () => { document.getElementById('avisoForm').reset(); document.getElementById('avisoId').value = ''; };

// ── Actividades / Galería ────────────────────────────────────────────────────
function ytThumb(url) {
  const m = (url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return m ? 'https://img.youtube.com/vi/' + m[1] + '/hqdefault.jpg' : '';
}

function renderAct() {
  const list  = document.getElementById('actList');
  const items = (data.actividades || []).slice().sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
  document.getElementById('actCount').textContent = items.length + ' elemento(s)';
  if (!items.length) { list.innerHTML = '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl col-span-2">No hay fotos ni videos todavía.</p>'; return; }
  list.innerHTML = items.map(a => {
    const isVideo = a.tipo === 'video';
    const thumb   = isVideo ? ytThumb(a.src) : imageSrc(a.src);
    const media   = thumb
      ? `<img src="${esc(thumb)}" alt="${esc(a.titulo)}" class="w-full h-40 object-cover bg-slate-100">`
      : `<div class="w-full h-40 bg-brand-900 text-white/70 flex items-center justify-center">Video</div>`;
    return `<article class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div class="relative">${media}${isVideo ? '<span class="absolute top-2 left-2 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">VIDEO</span>' : ''}</div>
      <div class="p-4">
        <p class="text-xs text-slate-500">${fmtDate(a.fecha)}</p>
        <h3 class="font-semibold text-brand-900 mt-1 leading-snug">${esc(a.titulo)}</h3>
        <p class="text-xs text-slate-400 mt-1 truncate" title="${esc(imageSrc(a.src))}">${esc(imageSrc(a.src))}</p>
        <div class="flex gap-2 mt-3">
          <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editAct('${a.id}')">Editar</button>
          <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delAct('${a.id}')">Eliminar</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

const actTipo = document.getElementById('actTipo');
function syncActType() {
  const isVideo = actTipo.value === 'video';
  document.getElementById('videoFields').classList.toggle('hidden', !isVideo);
  document.getElementById('fotoFields').classList.toggle('hidden', isVideo);
}
actTipo.addEventListener('change', syncActType);
syncActType();

let pendingImageData = '';
document.getElementById('actFile').addEventListener('change', (e) => {
  const f = e.target.files[0]; if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingImageData = reader.result;
    document.getElementById('actPreview').src = pendingImageData;
    document.getElementById('actPreviewWrap').classList.remove('hidden');
    if (!document.getElementById('actSrcManual').value) document.getElementById('actSrcManual').value = f.name;
  };
  reader.readAsDataURL(f);
});

document.getElementById('actForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('actId').value || uid('g');
  const tipo = actTipo.value;
  let src    = '';
  if (tipo === 'video') {
    src = document.getElementById('actVideoUrl').value.trim();
    if (!src) return alert('Pega la URL del video.');
  } else {
    const manual   = document.getElementById('actSrcManual').value.trim();
    src            = pendingImageData || imageSrc(manual);
    const existing = data.actividades.find(x => x.id === id);
    if (!src && existing) src = existing.src;
    if (!src) return alert('Selecciona una foto o escribe el nombre del archivo.');
  }
  const item = { id, tipo, titulo: document.getElementById('actTitulo').value.trim(), fecha: document.getElementById('actFecha').value, src };
  const i    = data.actividades.findIndex(x => x.id === id);
  if (i >= 0) data.actividades[i] = item; else data.actividades.push(item);
  save(); renderAct(); resetActForm(); toast('Guardado');
});

function resetActForm() {
  document.getElementById('actForm').reset();
  document.getElementById('actId').value = '';
  pendingImageData = '';
  document.getElementById('actPreviewWrap').classList.add('hidden');
  document.getElementById('actPreview').src = '';
  syncActType();
}
document.getElementById('actCancelar').onclick = resetActForm;

window.editAct = (id) => {
  const a = data.actividades.find(x => x.id === id); if (!a) return;
  document.getElementById('actId').value    = a.id;
  document.getElementById('actTipo').value  = a.tipo;
  document.getElementById('actTitulo').value = a.titulo;
  document.getElementById('actFecha').value = a.fecha;
  syncActType();
  if (a.tipo === 'video') {
    document.getElementById('actVideoUrl').value = a.src;
  } else {
    const src = imageSrc(a.src);
    document.getElementById('actSrcManual').value = src.startsWith('data:') ? '' : src;
    if (src) { document.getElementById('actPreview').src = src; document.getElementById('actPreviewWrap').classList.remove('hidden'); }
    pendingImageData = src.startsWith('data:') ? src : '';
  }
  showTab('act'); focusEditForm('actForm', 'actTitulo');
};
window.delAct = (id) => { if (!confirm('¿Eliminar este elemento?')) return; data.actividades = data.actividades.filter(x => x.id !== id); save(); renderAct(); toast('Eliminado'); };

// ── Export / Import / Reset ───────────────────────────────────────────────────
document.getElementById('btnExport').onclick = () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = 'datos.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('datos.json descargado · reemplaza assets/data/datos.json');
};

document.getElementById('importFile').addEventListener('change', (e) => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const obj = JSON.parse(r.result);
      if (!Array.isArray(obj.avisos) || !Array.isArray(obj.actividades)) throw new Error('Formato inválido');
      if (!Array.isArray(obj.cumpleanos)) obj.cumpleanos = JSON.parse(JSON.stringify(DEFAULT_DATA.cumpleanos));
      if (!obj.semanario)                 obj.semanario  = JSON.parse(JSON.stringify(DEFAULT_DATA.semanario));
      if (!Array.isArray(obj.semanario.cultos)) obj.semanario.cultos = JSON.parse(JSON.stringify(DEFAULT_DATA.semanario.cultos));
      obj.semanario.cultos.forEach(c => { if (!c.hora) c.hora = '7:30 PM'; });
      normalizeActividades(obj.actividades);
      data = obj; save();
      renderAvisos(); renderAct(); renderCumple(); renderSemanario();
      toast('Datos importados');
    } catch(err) { alert('No se pudo importar: ' + err.message); }
  };
  r.readAsText(f); e.target.value = '';
});

document.getElementById('btnReset').onclick = () => {
  if (!confirm('Esto borrará los cambios locales y restaurará los datos de ejemplo. ¿Continuar?')) return;
  data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  save();
  renderAvisos(); renderAct(); renderCumple(); renderSemanario();
  resetActForm(); resetCumpleForm(); resetSemanarioForms();
  toast('Datos restablecidos');
};

// ── Cumpleaños ────────────────────────────────────────────────────────────────
function resetCumpleForm() { document.getElementById('cumpleForm').reset(); document.getElementById('cumpleId').value = ''; }

function renderCumple() {
  const list  = document.getElementById('cumpleList');
  const items = (data.cumpleanos || []).slice().sort((a, b) => Number(a.mes) - Number(b.mes) || Number(a.dia) - Number(b.dia) || String(a.nombre).localeCompare(String(b.nombre)));
  document.getElementById('cumpleCount').textContent = items.length + ' miembro(s)';
  if (!items.length) { list.innerHTML = '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl col-span-2">No hay cumpleaños registrados.</p>'; return; }
  list.innerHTML = items.map(c => `
    <article class="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
      <span class="w-11 h-11 rounded-xl bg-gold-100 text-brand-900 font-serif font-bold flex items-center justify-center flex-shrink-0">${String(c.dia).padStart(2,'0')}</span>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-brand-900 truncate">${esc(c.nombre)}</p>
        <p class="text-xs text-slate-500">${MESES[Number(c.mes) - 1] || ''}</p>
      </div>
      <div class="flex gap-2 flex-shrink-0">
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editCumple('${esc(c.id)}')">Editar</button>
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delCumple('${esc(c.id)}')">Eliminar</button>
      </div>
    </article>`).join('');
}

document.getElementById('cumpleForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('cumpleId').value || uid('c');
  const item = { id, mes: Number(document.getElementById('cumpleMes').value), dia: Number(document.getElementById('cumpleDia').value), nombre: document.getElementById('cumpleNombre').value.trim() };
  if (!item.nombre || item.mes < 1 || item.mes > 12 || item.dia < 1 || item.dia > 31) return;
  const i = data.cumpleanos.findIndex(x => x.id === id);
  if (i >= 0) data.cumpleanos[i] = item; else data.cumpleanos.push(item);
  save(); renderCumple(); resetCumpleForm(); toast('Cumpleaños guardado');
});
document.getElementById('cumpleCancelar').onclick = resetCumpleForm;

window.editCumple = (id) => {
  const c = data.cumpleanos.find(x => x.id === id); if (!c) return;
  document.getElementById('cumpleId').value     = c.id;
  document.getElementById('cumpleNombre').value = c.nombre;
  document.getElementById('cumpleMes').value    = String(c.mes);
  document.getElementById('cumpleDia').value    = String(c.dia);
  showTab('cumpleanos'); focusEditForm('cumpleForm', 'cumpleNombre');
};
window.delCumple = (id) => { if (!confirm('¿Eliminar este cumpleaños?')) return; data.cumpleanos = data.cumpleanos.filter(x => x.id !== id); save(); renderCumple(); toast('Cumpleaños eliminado'); };

// ── Semanario ─────────────────────────────────────────────────────────────────
function resetSemanarioForms() {
  document.getElementById('semanaInfoForm').reset();
  document.getElementById('cultoForm').reset();   document.getElementById('cultoId').value    = '';
  document.getElementById('rolForm').reset();     document.getElementById('rolId').value      = '';
  document.getElementById('limpiezaForm').reset();document.getElementById('limpiezaId').value = '';
}

function renderSemanario() {
  const sem = data.semanario;
  document.getElementById('semanaTitulo').value    = sem.semana || '';
  document.getElementById('semanaNotaAdmin').value = sem.nota   || '';

  // Cultos
  const cultos = (sem.cultos || []).slice();
  document.getElementById('cultosCount').textContent = cultos.length + ' culto(s)';
  document.getElementById('cultosList').innerHTML = cultos.length ? cultos.map(c => `
    <article class="bg-white border border-slate-200 rounded-2xl p-4">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-xs font-bold uppercase tracking-wider text-brand-700">${esc(c.dia)}${c.hora ? ' · ' + esc(c.hora) : ''}</p>
          <p class="font-serif text-lg font-bold text-brand-900">${esc(c.nombre)}</p>
          <p class="text-sm text-slate-700 mt-2"><span class="font-semibold text-brand-800">Dirige:</span> ${esc(c.dirigir || 'Por asignar')}</p>
          <p class="text-sm text-slate-700"><span class="font-semibold text-brand-800">Predica:</span> ${esc(c.predicar || 'Por asignar')}</p>
          ${c.detalle ? `<p class="text-xs text-slate-500 mt-1">${esc(c.detalle)}</p>` : ''}
        </div>
        <div class="flex gap-2 flex-shrink-0">
          <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editCulto('${esc(c.id)}')">Editar</button>
          <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delCulto('${esc(c.id)}')">Eliminar</button>
        </div>
      </div>
    </article>`).join('') : '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl">No hay cultos registrados.</p>';

  // Roles
  const roles = (sem.roles || []).slice();
  document.getElementById('rolesCount').textContent = roles.length + ' cargo(s)';
  document.getElementById('rolesList').innerHTML = roles.length ? roles.map(r => `
    <article class="bg-white border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
      <div class="flex-1 min-w-0">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-700">${esc(r.cargo)}</p>
        <p class="font-semibold text-brand-900 mt-0.5">${esc(r.personas)}</p>
        ${r.detalle ? `<p class="text-xs text-slate-500 mt-0.5">${esc(r.detalle)}</p>` : ''}
      </div>
      <div class="flex gap-2 flex-shrink-0">
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editRol('${esc(r.id)}')">Editar</button>
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delRol('${esc(r.id)}')">Eliminar</button>
      </div>
    </article>`).join('') : '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl">No hay responsabilidades registradas.</p>';

  // Limpieza
  const limp = (sem.limpieza || []).slice().sort((a, b) => ORDEN_DIAS.indexOf(a.dia) - ORDEN_DIAS.indexOf(b.dia));
  document.getElementById('limpiezaCount').textContent = limp.length + ' día(s)';
  document.getElementById('limpiezaList').innerHTML = limp.length ? limp.map(l => `
    <article class="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3">
      <span class="px-3 py-1.5 rounded-lg bg-brand-50 text-brand-900 text-sm font-bold min-w-[6rem] text-center">${esc(l.dia)}</span>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-brand-900">${esc(l.personas)}</p>
        ${l.detalle ? `<p class="text-xs text-slate-500 mt-0.5">${esc(l.detalle)}</p>` : ''}
      </div>
      <div class="flex gap-2 flex-shrink-0">
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-50" onclick="editLimpieza('${esc(l.id)}')">Editar</button>
        <button class="px-3 py-2 text-sm font-semibold rounded-lg border border-red-200 text-red-700 hover:bg-red-50" onclick="delLimpieza('${esc(l.id)}')">Eliminar</button>
      </div>
    </article>`).join('') : '<p class="text-slate-500 py-8 text-center bg-white border border-slate-200 rounded-2xl">No hay días de limpieza asignados.</p>';
}

document.getElementById('semanaInfoForm').addEventListener('submit', e => {
  e.preventDefault();
  data.semanario.semana = document.getElementById('semanaTitulo').value.trim();
  data.semanario.nota   = document.getElementById('semanaNotaAdmin').value.trim();
  save(); toast('Encabezado guardado');
});

document.getElementById('cultoForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('cultoId').value || uid('v');
  const item = {
    id,
    dia:     document.getElementById('cultoDia').value.trim(),
    hora:    document.getElementById('cultoHora').value.trim() || '7:30 PM',
    nombre:  document.getElementById('cultoNombre').value.trim(),
    dirigir: document.getElementById('cultoDirigir').value.trim(),
    predicar:document.getElementById('cultoPredicar').value.trim(),
    detalle: document.getElementById('cultoDetalle').value.trim()
  };
  if (!item.dia || !item.nombre || !item.dirigir || !item.predicar) return;
  const i = data.semanario.cultos.findIndex(x => x.id === id);
  if (i >= 0) data.semanario.cultos[i] = item; else data.semanario.cultos.push(item);
  save(); renderSemanario(); document.getElementById('cultoForm').reset(); document.getElementById('cultoId').value = ''; toast('Culto guardado');
});
document.getElementById('cultoCancelar').onclick = () => { document.getElementById('cultoForm').reset(); document.getElementById('cultoId').value = ''; };

window.editCulto = (id) => {
  const c = data.semanario.cultos.find(x => x.id === id); if (!c) return;
  document.getElementById('cultoId').value      = c.id;
  document.getElementById('cultoDia').value     = c.dia;
  document.getElementById('cultoNombre').value  = c.nombre;
  document.getElementById('cultoHora').value    = c.hora || '7:30 PM';
  document.getElementById('cultoDirigir').value = c.dirigir  || '';
  document.getElementById('cultoPredicar').value= c.predicar || '';
  document.getElementById('cultoDetalle').value = c.detalle  || '';
  showTab('semanario'); focusEditForm('cultoForm', 'cultoDia');
};
window.delCulto = (id) => { if (!confirm('¿Eliminar este culto o reunión?')) return; data.semanario.cultos = data.semanario.cultos.filter(x => x.id !== id); save(); renderSemanario(); toast('Culto eliminado'); };

document.getElementById('rolForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('rolId').value || uid('r');
  const item = { id, cargo: document.getElementById('rolCargo').value.trim(), personas: document.getElementById('rolPersonas').value.trim(), detalle: document.getElementById('rolDetalle').value.trim() };
  if (!item.cargo || !item.personas) return;
  const i = data.semanario.roles.findIndex(x => x.id === id);
  if (i >= 0) data.semanario.roles[i] = item; else data.semanario.roles.push(item);
  save(); renderSemanario(); document.getElementById('rolForm').reset(); document.getElementById('rolId').value = ''; toast('Responsabilidad guardada');
});
document.getElementById('rolCancelar').onclick = () => { document.getElementById('rolForm').reset(); document.getElementById('rolId').value = ''; };

window.editRol = (id) => {
  const r = data.semanario.roles.find(x => x.id === id); if (!r) return;
  document.getElementById('rolId').value      = r.id;
  document.getElementById('rolCargo').value   = r.cargo;
  document.getElementById('rolPersonas').value= r.personas;
  document.getElementById('rolDetalle').value = r.detalle || '';
  showTab('semanario'); focusEditForm('rolForm', 'rolCargo');
};
window.delRol = (id) => { if (!confirm('¿Eliminar esta responsabilidad?')) return; data.semanario.roles = data.semanario.roles.filter(x => x.id !== id); save(); renderSemanario(); toast('Responsabilidad eliminada'); };

document.getElementById('limpiezaForm').addEventListener('submit', e => {
  e.preventDefault();
  const id   = document.getElementById('limpiezaId').value || uid('l');
  const item = { id, dia: document.getElementById('limpiezaDia').value, personas: document.getElementById('limpiezaPersonas').value.trim(), detalle: document.getElementById('limpiezaDetalle').value.trim() };
  if (!item.personas) return;
  const i = data.semanario.limpieza.findIndex(x => x.id === id);
  if (i >= 0) data.semanario.limpieza[i] = item; else data.semanario.limpieza.push(item);
  save(); renderSemanario(); document.getElementById('limpiezaForm').reset(); document.getElementById('limpiezaId').value = ''; toast('Limpieza guardada');
});
document.getElementById('limpiezaCancelar').onclick = () => { document.getElementById('limpiezaForm').reset(); document.getElementById('limpiezaId').value = ''; };

window.editLimpieza = (id) => {
  const l = data.semanario.limpieza.find(x => x.id === id); if (!l) return;
  document.getElementById('limpiezaId').value      = l.id;
  document.getElementById('limpiezaDia').value     = l.dia;
  document.getElementById('limpiezaPersonas').value= l.personas;
  document.getElementById('limpiezaDetalle').value = l.detalle || '';
  showTab('semanario'); focusEditForm('limpiezaForm', 'limpiezaPersonas');
};
window.delLimpieza = (id) => { if (!confirm('¿Eliminar este día de limpieza?')) return; data.semanario.limpieza = data.semanario.limpieza.filter(x => x.id !== id); save(); renderSemanario(); toast('Limpieza eliminada'); };

// ── Init ──────────────────────────────────────────────────────────────────────
renderAvisos(); renderAct(); renderCumple(); renderSemanario();
