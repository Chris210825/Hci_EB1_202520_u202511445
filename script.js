/* ==========================================================================
   RED DE APRENDIZAJE — LÓGICA DE APLICACIÓN DESKTOP
   ========================================================================== */

const STORAGE_KEY = 'red_aprendizaje_state_v1';

// Estado inicial predeterminado
const defaultState = {
  selectedPropuestaS1: 'p1',
  selectedPropuestaS2: 'd1',
  fontClass: 'font-inter',
  sizeClass: 'size-normal',
  propuestasS1: [
    {
      id: 'p1',
      titulo: 'Gestión del Tiempo para Líderes Comunitarios',
      descripcion: 'Programa práctico para coordinar equipos vecinales y laborales sin sobrecarga.',
      requisitos: [
        'Tener al menos 1 equipo o grupo familiar/laboral a cargo',
        'Disponibilidad de 3 horas semanales',
        'Acceso básico a cuaderno digital o calendario'
      ],
      actividades: [
        {
          id: 'a1',
          nombre: 'Diagnóstico de carga horaria semanal',
          estado: 'Finalizado',
          notas: 'Matriz de prioridades completada por el grupo.',
          tareas: [
            { id: 't1', texto: 'Registrar bloques de responsabilidades diarias', hecha: true },
            { id: 't2', texto: 'Identificar 3 tareas delegables', hecha: true }
          ]
        },
        {
          id: 'a2',
          nombre: 'Implementación de bloques de enfoque de 45 min',
          estado: 'En proceso',
          notas: 'Aplicando técnica Pomodoro adaptada en horario matutino.',
          tareas: [
            { id: 't3', texto: 'Configurar recordatorios silenciosos', hecha: true },
            { id: 't4', texto: 'Evaluar cumplimiento al viernes', hecha: false }
          ]
        },
        {
          id: 'a3',
          nombre: 'Cierre y presentación de plan de delegación',
          estado: 'Iniciado',
          notas: '',
          tareas: [
            { id: 't5', texto: 'Redactar acuerdos de responsabilidad compartida', hecha: false }
          ]
        }
      ],
      iaRecomendacion: {
        cursos: [
          'Curso: Productividad Estratégica con Agenda Limitada (4 semanas)',
          'Micro-taller: Delegación Efectiva y Comunicación Asertiva (6 horas)'
        ],
        materiales: [
          'Plantilla imprimible: Matriz de Eisenhower para Coordinadores',
          'Guía PDF: Protocolo de reuniones de 15 minutos',
          'Checklist semanal de seguimiento de compromisos'
        ]
      }
    },
    {
      id: 'p2',
      titulo: 'Finanzas Familiares y Presupuesto Sostenible',
      descripcion: 'Herramientas de control de gastos, ahorro programado y prevención de sobreendeudamiento.',
      requisitos: [
        'Ser responsable de ingresos o gastos del hogar',
        'Conocimientos básicos de suma y porcentajes',
        'Compromiso de registro semanal durante 1 mes'
      ],
      actividades: [
        {
          id: 'a4',
          nombre: 'Inventario de ingresos y gastos fijos',
          estado: 'En proceso',
          notas: 'Falta incluir recibos de servicios trimestrales.',
          tareas: [
            { id: 't6', texto: 'Clasificar gastos esenciales vs. variables', hecha: true },
            { id: 't7', texto: 'Definir meta de fondo de emergencia', hecha: false }
          ]
        },
        {
          id: 'a5',
          nombre: 'Simulación de fondo de respaldo familiar',
          estado: 'Iniciado',
          notas: '',
          tareas: [
            { id: 't8', texto: 'Calcular aporte mensual del 10%', hecha: false }
          ]
        }
      ],
      iaRecomendacion: {
        cursos: [
          'Curso: Educación Financiera Práctica para Hogares (3 módulos)',
          'Taller: Gestión de Deudas y Planificación de Ahorro'
        ],
        materiales: [
          'Hoja de cálculo automatizada de flujo mensual',
          'Cartilla visual: Regla 50/30/20 aplicada a responsabilidades familiares'
        ]
      }
    },
    {
      id: 'p3',
      titulo: 'Mediación de Conflictos y Cuidado Emocional',
      descripcion: 'Estrategias de escucha activa y resolución pacífica en entornos de alta responsabilidad.',
      requisitos: [
        'Participar en espacios de atención, docencia o cuidado',
        'Disposición para ejercicios prácticos de rol'
      ],
      actividades: [
        {
          id: 'a6',
          nombre: 'Taller de escucha empática sin interrupción',
          estado: 'Finalizado',
          notas: 'Excelente participación en dinámica de parejas.',
          tareas: [
            { id: 't9', texto: 'Completar bitácora de emociones', hecha: true }
          ]
        }
      ],
      iaRecomendacion: {
        cursos: [
          'Diplomado Corto: Comunicación No Violenta en Equipos',
          'Seminario: Primeros Auxilios Psicológicos Comunitarios'
        ],
        materiales: [
          'Tarjetas de preguntas mediadoras para reuniones difíciles',
          'Manual de bolsillo: Técnicas de desescalada en 5 pasos'
        ]
      }
    }
  ],
  propuestasS2: [
    {
      id: 'd1',
      titulo: 'Alfabetización Digital Básica y Navegación Segura',
      descripcion: 'Capacitación paso a paso para personas con baja conectividad o poca familiaridad tecnológica, enfocada en trámites en línea, correo electrónico y prevención de fraudes digitales.',
      requisitos: [
        'Teléfono inteligente básico o computadora compartida',
        'No requiere experiencia previa en informática'
      ],
      resumenIA: 'En palabras simples: Aprenderás desde cero a usar el correo, hacer trámites por internet de forma segura y reconocer mensajes falsos o estafas, usando dispositivos sencillos y sin prisas.'
    },
    {
      id: 'd2',
      titulo: 'Lectura Accesible y Herramientas de Apoyo Visual',
      descripcion: 'Uso de lectores de pantalla, ajuste de contraste, magnificación tipográfica y comandos por voz para facilitar el estudio autónomo en personas con fatiga visual o barreras de lectura.',
      requisitos: [
        'Dispositivo con navegador web actualizado',
        'Auriculares opcionales para práctica de lectura auditiva'
      ],
      resumenIA: 'En palabras simples: Descubrirás cómo agrandar textos, cambiar tipos de letra más claros y hacer que tu dispositivo lea los documentos en voz alta para estudiar con mayor comodidad.'
    },
    {
      id: 'd3',
      titulo: 'Aprendizaje Offline con Recursos Descargables Ligeros',
      descripcion: 'Metodología diseñada para zonas con internet intermitente mediante paquetes educativos comprimidos, guías en texto plano y sincronización asíncrona.',
      requisitos: [
        'Conexión puntual de 10 minutos a la semana para descargar guías',
        'Almacenamiento libre mínimo de 50 MB'
      ],
      resumenIA: 'En palabras simples: Podrás descargar tus lecciones en pocos minutos cuando tengas señal y estudiar todo el contenido sin necesidad de estar conectado a internet.'
    }
  ],
  encuentro: {
    nombre: 'Encuentro Regional de Aprendizaje Colaborativo',
    fecha: '2026-12-18',
    hora: '10:00',
    ubicacion: 'Auditorio Central - Pabellón B'
  },
  participantes: [
    {
      id: 'part1',
      nombres: 'Lucía Paredes Villalobos',
      dni: '45891230',
      experiencia: '5 años como facilitadora rural en talleres de lectura comunitaria y alfabetización de adultos mayores.'
    },
    {
      id: 'part2',
      nombres: 'Carlos Alberto Huamán',
      dni: '71204985',
      experiencia: 'Técnico en soporte informático y voluntario en bibliotecas digitales con manejo de redes locales.'
    }
  ]
};

// Cargar estado desde localStorage
let appState = loadState();
let activeActivityModal = { propuestaId: null, actividadId: null };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(defaultState);
  } catch (e) {
    return structuredClone(defaultState);
  }
}

function saveState(feedbackText = 'Autoguardado actualizado') {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    const globalInd = document.getElementById('global-autosave-indicator');
    const modalInd = document.getElementById('modal-autosave-status');
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (globalInd) globalInd.innerHTML = `<span class="dot"></span> Guardado (${timeStr})`;
    if (modalInd) modalInd.textContent = `${feedbackText} · ${timeStr}`;
  } catch (e) {
    console.error('Error al guardar en localStorage:', e);
  }
}

/* ==========================================================================
   NAVEGACIÓN ENTRE SEGMENTOS
   ========================================================================== */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.segment-view').forEach(v => v.classList.remove('active'));

    btn.classList.add('active');
    const targetId = btn.dataset.segment;
    document.getElementById(targetId).classList.add('active');
  });
});

/* ==========================================================================
   SEGMENTO 1: PROPUESTAS, ACTIVIDADES, MINI VENTANA CON AUTOGUARDADO E IA
   ========================================================================== */
function renderSegmento1() {
  const listaPropuestasEl = document.getElementById('lista-propuestas-s1');
  const listaActividadesEl = document.getElementById('lista-actividades-s1');
  const countEl = document.getElementById('propuestas-count');
  const activeLabelEl = document.getElementById('propuesta-activa-label');
  const aiTargetEl = document.getElementById('ai-s1-target');

  countEl.textContent = `${appState.propuestasS1.length} propuestas`;
  listaPropuestasEl.innerHTML = '';

  const propuestaActual = appState.propuestasS1.find(p => p.id === appState.selectedPropuestaS1) || appState.propuestasS1[0];

  appState.propuestasS1.forEach((prop, index) => {
    const li = document.createElement('li');
    li.className = `list-item-card ${prop.id === propuestaActual.id ? 'selected' : ''}`;
    li.innerHTML = `
      <div class="item-title-row">
        <span class="item-title">${index + 1}. ${prop.titulo}</span>
      </div>
      <p style="font-size: 0.9rem;">${prop.descripcion}</p>
      <div class="req-box">
        <span class="req-box-title">Requisitos de la propuesta:</span>
        <ul class="req-list">
          ${prop.requisitos.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
    li.addEventListener('click', () => {
      appState.selectedPropuestaS1 = prop.id;
      saveState('Propuesta seleccionada');
      renderSegmento1();
    });
    listaPropuestasEl.appendChild(li);
  });

  // Renderizar actividades de la propuesta seleccionada
  activeLabelEl.textContent = propuestaActual.titulo.slice(0, 26) + '...';
  aiTargetEl.textContent = propuestaActual.titulo;
  listaActividadesEl.innerHTML = '';

  propuestaActual.actividades.forEach(act => {
    const hechas = act.tareas.filter(t => t.hecha).length;
    const li = document.createElement('li');
    li.className = 'activity-card';
    li.innerHTML = `
      <div class="activity-top">
        <strong class="item-title">${act.nombre}</strong>
        <span class="status-pill">${act.estado}</span>
      </div>
      <div style="font-size: 0.85rem;">Tareas completadas: <strong>${hechas} de ${act.tareas.length}</strong></div>
      <div class="activity-controls">
        <label style="font-size: 0.84rem; font-weight: 600;">
          Estado:
          <select class="status-select" data-act-id="${act.id}">
            <option value="Iniciado" ${act.estado === 'Iniciado' ? 'selected' : ''}>Iniciado</option>
            <option value="En proceso" ${act.estado === 'En proceso' ? 'selected' : ''}>En proceso</option>
            <option value="Finalizado" ${act.estado === 'Finalizado' ? 'selected' : ''}>Finalizado</option>
          </select>
        </label>
        <button class="btn-navy btn-open-tareas" data-act-id="${act.id}">
          Ver Tareas (${act.tareas.length})
        </button>
      </div>
    `;
    listaActividadesEl.appendChild(li);
  });

  // Eventos cambio de estado
  listaActividadesEl.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const actId = e.target.dataset.actId;
      const actObj = propuestaActual.actividades.find(a => a.id === actId);
      if (actObj) {
        actObj.estado = e.target.value;
        saveState(`Estado cambiado a ${actObj.estado}`);
        renderSegmento1();
      }
    });
  });

  // Eventos abrir mini ventana de tareas
  listaActividadesEl.querySelectorAll('.btn-open-tareas').forEach(btn => {
    btn.addEventListener('click', () => {
      abrirMiniVentanaTareas(propuestaActual.id, btn.dataset.actId);
    });
  });
}

// Mini ventana modal de tareas con autoguardado
function abrirMiniVentanaTareas(propuestaId, actividadId) {
  activeActivityModal = { propuestaId, actividadId };
  const prop = appState.propuestasS1.find(p => p.id === propuestaId);
  const act = prop.actividades.find(a => a.id === actividadId);

  document.getElementById('modal-tareas-title').textContent = `Tareas: ${act.nombre}`;
  document.getElementById('modal-tareas-subtitle').textContent = `Propuesta: ${prop.titulo} · Estado actual: ${act.estado}`;
  document.getElementById('textarea-notas-actividad').value = act.notas || '';

  renderListaTareasModal(act);
  document.getElementById('modal-tareas').classList.remove('hidden');
}

function renderListaTareasModal(act) {
  const ul = document.getElementById('lista-tareas-modal');
  ul.innerHTML = '';

  act.tareas.forEach(tarea => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${tarea.hecha ? 'checked' : ''} data-tarea-id="${tarea.id}" />
        <span class="${tarea.hecha ? 'task-completed' : ''}">${tarea.texto}</span>
      </div>
      <button class="btn-delete-task" data-del-id="${tarea.id}" title="Eliminar tarea">Eliminar</button>
    `;
    ul.appendChild(li);
  });

  // Autoguardado al marcar/desmarcar tarea
  ul.querySelectorAll('input[type="checkbox"]').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const tObj = act.tareas.find(t => t.id === e.target.dataset.tareaId);
      if (tObj) {
        tObj.hecha = e.target.checked;
        saveState('Tarea autoguardada');
        renderListaTareasModal(act);
        renderSegmento1();
      }
    });
  });

  // Autoguardado al eliminar tarea
  ul.querySelectorAll('.btn-delete-task').forEach(btn => {
    btn.addEventListener('click', () => {
      act.tareas = act.tareas.filter(t => t.id !== btn.dataset.delId);
      saveState('Tarea eliminada y autoguardada');
      renderListaTareasModal(act);
      renderSegmento1();
    });
  });
}

// Agregar nueva tarea con autoguardado
document.getElementById('btn-agregar-tarea').addEventListener('click', agregarNuevaTareaModal);
document.getElementById('input-nueva-tarea').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    agregarNuevaTareaModal();
  }
});

function agregarNuevaTareaModal() {
  const input = document.getElementById('input-nueva-tarea');
  const texto = input.value.trim();
  if (!texto) return;

  const prop = appState.propuestasS1.find(p => p.id === activeActivityModal.propuestaId);
  const act = prop.actividades.find(a => a.id === activeActivityModal.actividadId);

  act.tareas.push({
    id: 't_' + Date.now(),
    texto,
    hecha: false
  });
  input.value = '';
  saveState('Nueva tarea autoguardada');
  renderListaTareasModal(act);
  renderSegmento1();
}

// Autoguardado en tiempo real al escribir notas
document.getElementById('textarea-notas-actividad').addEventListener('input', (e) => {
  const prop = appState.propuestasS1.find(p => p.id === activeActivityModal.propuestaId);
  if (!prop) return;
  const act = prop.actividades.find(a => a.id === activeActivityModal.actividadId);
  if (!act) return;
  act.notas = e.target.value;
  saveState('Notas autoguardadas');
});

// IA Segmento 1: Cursos y materiales según propuesta
document.getElementById('btn-ai-cursos').addEventListener('click', () => {
  const prop = appState.propuestasS1.find(p => p.id === appState.selectedPropuestaS1);
  const output = document.getElementById('ai-s1-output');

  output.innerHTML = `<p><strong>Analizando requisitos de "${prop.titulo}"...</strong></p>`;

  setTimeout(() => {
    output.innerHTML = `
      <div class="ai-block">
        <h4>Cursos Recomendados por IA</h4>
        <ul>
          ${prop.iaRecomendacion.cursos.map(c => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      <div class="ai-block">
        <h4>Materiales de Apoyo Sugeridos</h4>
        <ul>
          ${prop.iaRecomendacion.materiales.map(m => `<li>${m}</li>`).join('')}
        </ul>
      </div>
    `;
  }, 300);
});

/* ==========================================================================
   SEGMENTO 2: PERSONAS CON CONDICIONES DIGITALES (IA TIPOGRAFÍA, TAMAÑO Y RESUMEN)
   ========================================================================== */
function renderSegmento2() {
  const listaEl = document.getElementById('lista-propuestas-s2');
  const targetEl = document.getElementById('ai-s2-target');
  const actual = appState.propuestasS2.find(p => p.id === appState.selectedPropuestaS2) || appState.propuestasS2[0];

  listaEl.innerHTML = '';
  appState.propuestasS2.forEach((prop, idx) => {
    const li = document.createElement('li');
    li.className = `list-item-card ${prop.id === actual.id ? 'selected' : ''}`;
    li.innerHTML = `
      <div class="item-title-row">
        <span class="item-title">${idx + 1}. ${prop.titulo}</span>
      </div>
      <p>${prop.descripcion}</p>
      <div class="req-box">
        <span class="req-box-title">Condiciones / Requisitos:</span>
        <ul class="req-list">
          ${prop.requisitos.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
    li.addEventListener('click', () => {
      appState.selectedPropuestaS2 = prop.id;
      saveState('Propuesta digital seleccionada');
      renderSegmento2();
    });
    listaEl.appendChild(li);
  });

  targetEl.textContent = actual.titulo;
}

function aplicarPreferenciasVisuales() {
  document.body.classList.remove('size-small', 'size-normal', 'size-large', 'size-xlarge');
  document.body.classList.remove('font-inter', 'font-atkinson', 'font-merriweather', 'font-mono');
  document.body.classList.add(appState.sizeClass, appState.fontClass);

  document.querySelectorAll('.size-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.size === appState.sizeClass);
  });
  document.querySelectorAll('.font-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.font === appState.fontClass);
  });

  const nombresFuente = {
    'font-inter': 'Inter',
    'font-atkinson': 'Atkinson Hyperlegible',
    'font-merriweather': 'Merriweather',
    'font-mono': 'Space Mono'
  };
  const nombresTamano = {
    'size-small': 'Compacto',
    'size-normal': 'Normal',
    'size-large': 'Grande',
    'size-xlarge': 'Máximo'
  };
  document.getElementById('a11y-status-badge').textContent =
    `Fuente: ${nombresFuente[appState.fontClass]} · Tamaño: ${nombresTamano[appState.sizeClass]}`;
}

document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    appState.sizeClass = btn.dataset.size;
    aplicarPreferenciasVisuales();
    saveState('Tamaño de letra ajustado');
  });
});

document.querySelectorAll('.font-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    appState.fontClass = btn.dataset.font;
    aplicarPreferenciasVisuales();
    saveState('Tipografía ajustada');
  });
});

document.getElementById('btn-ai-resumen-s2').addEventListener('click', () => {
  const actual = appState.propuestasS2.find(p => p.id === appState.selectedPropuestaS2);
  const out = document.getElementById('ai-s2-output');
  out.innerHTML = `<p><strong>Sintetizando "${actual.titulo}" con IA...</strong></p>`;

  setTimeout(() => {
    out.innerHTML = `
      <div class="ai-block">
        <h4>Resumen Adaptado · ${actual.titulo}</h4>
        <p>${actual.resumenIA}</p>
      </div>
      <div class="ai-block">
        <h4>Puntos clave para recordar</h4>
        <ul>
          ${actual.requisitos.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
  }, 250);
});

/* ==========================================================================
   SEGMENTO 3: ORGANIZADORES DE ENCUENTRO (ALERTA DE UBICACIÓN, ASISTENCIA E IA)
   ========================================================================== */
function renderSegmento3() {
  document.getElementById('disp-enc-nombre').textContent = appState.encuentro.nombre;
  document.getElementById('disp-enc-fecha').textContent = appState.encuentro.fecha;
  document.getElementById('disp-enc-hora').textContent = appState.encuentro.hora;
  document.getElementById('disp-enc-ubicacion').textContent = appState.encuentro.ubicacion;

  const listaPartEl = document.getElementById('lista-participantes-s3');
  document.getElementById('count-participantes').textContent = appState.participantes.length;
  listaPartEl.innerHTML = '';

  appState.participantes.forEach(p => {
    const li = document.createElement('li');
    li.className = 'list-item-card';
    li.innerHTML = `
      <div class="item-title-row">
        <span class="item-title">${p.nombres}</span>
        <span class="status-pill">DNI: ${p.dni}</span>
      </div>
      <p style="font-size: 0.9rem;"><strong>Experiencia:</strong> ${p.experiencia}</p>
    `;
    listaPartEl.appendChild(li);
  });
}

function abrirModalEncuentro() {
  document.getElementById('enc-nombre').value = appState.encuentro.nombre;
  document.getElementById('enc-fecha').value = appState.encuentro.fecha;
  document.getElementById('enc-hora').value = appState.encuentro.hora;
  document.getElementById('enc-ubicacion').value = appState.encuentro.ubicacion;
  document.getElementById('modal-encuentro').classList.remove('hidden');
}

document.getElementById('btn-abrir-crear-encuentro').addEventListener('click', abrirModalEncuentro);
document.getElementById('btn-editar-encuentro-inline').addEventListener('click', abrirModalEncuentro);

function dispararAlertaUbicacion(anterior, nueva) {
  const banner = document.getElementById('ubicacion-alert-container');
  const textEl = document.getElementById('ubicacion-alert-text');
  textEl.innerHTML = `La ubicación cambió de <strong>"${anterior}"</strong> a <strong>"${nueva}"</strong>. Notifica a los ${appState.participantes.length} asistentes.`;
  banner.classList.remove('hidden');
}

// Alerta inmediata cada vez que se modifica el campo ubicación
document.getElementById('enc-ubicacion').addEventListener('change', (e) => {
  const nuevaUbicacion = e.target.value.trim();
  const anteriorUbicacion = appState.encuentro.ubicacion;
  if (nuevaUbicacion && nuevaUbicacion !== anteriorUbicacion) {
    appState.encuentro.ubicacion = nuevaUbicacion;
    saveState('Ubicación actualizada');
    renderSegmento3();
    dispararAlertaUbicacion(anteriorUbicacion, nuevaUbicacion);
  }
});

document.getElementById('btn-guardar-encuentro').addEventListener('click', () => {
  const nombre = document.getElementById('enc-nombre').value.trim();
  const fecha = document.getElementById('enc-fecha').value;
  const hora = document.getElementById('enc-hora').value;
  const nuevaUbicacion = document.getElementById('enc-ubicacion').value.trim();
  const anteriorUbicacion = appState.encuentro.ubicacion;

  if (nombre) appState.encuentro.nombre = nombre;
  if (fecha) appState.encuentro.fecha = fecha;
  if (hora) appState.encuentro.hora = hora;

  if (nuevaUbicacion && nuevaUbicacion !== anteriorUbicacion) {
    appState.encuentro.ubicacion = nuevaUbicacion;
    dispararAlertaUbicacion(anteriorUbicacion, nuevaUbicacion);
  }

  saveState('Datos del encuentro guardados');
  renderSegmento3();
});

document.getElementById('btn-cerrar-alerta').addEventListener('click', () => {
  document.getElementById('ubicacion-alert-container').classList.add('hidden');
});

// Registro de asistencia en el modal
document.getElementById('form-asistencia').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombres = document.getElementById('part-nombres').value.trim();
  const dni = document.getElementById('part-dni').value.trim();
  const experiencia = document.getElementById('part-experiencia').value.trim();

  if (!nombres || !dni || !experiencia) return;

  appState.participantes.push({
    id: 'part_' + Date.now(),
    nombres,
    dni,
    experiencia
  });

  e.target.reset();
  saveState('Asistente registrado');
  renderSegmento3();
});

// IA Segmento 3: Resumen de experiencias y sugerencia de material
document.getElementById('btn-ai-participantes').addEventListener('click', () => {
  const out = document.getElementById('ai-s3-output');
  if (appState.participantes.length === 0) {
    out.innerHTML = `<p>No hay participantes registrados aún.</p>`;
    return;
  }

  out.innerHTML = `<p><strong>Procesando perfiles de ${appState.participantes.length} participantes con IA...</strong></p>`;

  setTimeout(() => {
    const resumenesHTML = appState.participantes.map(p => {
      const expLower = p.experiencia.toLowerCase();
      let perfilSintetico = 'Perfil práctico con experiencia aplicable al trabajo colaborativo.';
      if (expLower.includes('técnico') || expLower.includes('informático') || expLower.includes('redes') || expLower.includes('digital')) {
        perfilSintetico = 'Perfil técnico-digital: ideal para liderar demostraciones prácticas y soporte en sala.';
      } else if (expLower.includes('facilitadora') || expLower.includes('docente') || expLower.includes('talleres') || expLower.includes('lectura')) {
        perfilSintetico = 'Perfil pedagógico-comunitario: fortaleza en dinamización de grupos y mediación.';
      }
      return `<li><strong>${p.nombres} (DNI ${p.dni}):</strong> ${perfilSintetico} <em>(Base: ${p.experiencia})</em></li>`;
    }).join('');

    // Sugerencia dinámica de materiales según palabras clave de experiencia
    const todoTexto = appState.participantes.map(p => p.experiencia.toLowerCase()).join(' ');
    const materialesSugeridos = [
      `Guía impresa del encuentro "${appState.encuentro.nombre}" con agenda horaria`,
      'Tarjetas de identificación y hojas de ruta para mesas de trabajo mixtas'
    ];

    if (todoTexto.includes('informático') || todoTexto.includes('digital') || todoTexto.includes('redes')) {
      materialesSugeridos.push('Kit de demostración tecnológica (proyector, router local y guías de herramientas offline)');
    }
    if (todoTexto.includes('lectura') || todoTexto.includes('rural') || todoTexto.includes('comunitaria')) {
      materialesSugeridos.push('Cuadernillos de lectura fácil y rotafolios para dinámicas participativas sin pantalla');
    }

    out.innerHTML = `
      <div class="ai-block">
        <h4>Resumen IA de Experiencias por Participante</h4>
        <ul>${resumenesHTML}</ul>
      </div>
      <div class="ai-block">
        <h4>Material Didáctico Sugerido para el Encuentro</h4>
        <ul>
          ${materialesSugeridos.map(m => `<li>${m}</li>`).join('')}
        </ul>
      </div>
    `;
  }, 300);
});

/* ==========================================================================
   CIERRE GENERAL DE MODALES
   ========================================================================== */
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.dataset.close;
    document.getElementById(modalId).classList.add('hidden');
  });
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      backdrop.classList.add('hidden');
    }
  });
});

// Inicialización de la aplicación
aplicarPreferenciasVisuales();
renderSegmento1();
renderSegmento2();
renderSegmento3();