const EMOJIS_DISPONIBLES = [
  '🏃', '💧', '📚', '🧘', '🥗', '😴', '💪', '🎵',
  '✍️', '🧹', '🐕', '🌿', '🏊', '🧠', '🎯', '🥦',
  '🚴', '🌅', '💊', '🎨', '🗣️', '🤸', '🛏️', '🍎'
];

const MENSAJES_MOTIVACION = [
  { texto: '¡Excelente! Sigue así', icono: '🔥' },
  { texto: '¡Hábito completado! Tu futuro yo te lo agradece', icono: '🌱' },
  { texto: '¡Genial! Los grandes logros nacen de pequeños pasos', icono: '✨' },
  { texto: '¡Imparable! La constancia es tu superpoder', icono: '💪' },
  { texto: '¡Bien hecho! Estás construyendo la mejor versión de ti', icono: '🏆' },
  { texto: '¡Un día más hacia tu mejor yo!', icono: '🌟' },
  { texto: '¡Fantástico! La disciplina vence al talento', icono: '🎯' }
];

const MENSAJES_RACHA = {
  7:  { texto: '¡Una semana seguida! ¡Eso es una racha de fuego!', icono: '🔥' },
  14: { texto: '¡Dos semanas sin parar! Eres increíble', icono: '🌟' },
  21: { texto: '¡21 días! Los expertos dicen que ya es un hábito real', icono: '🏅' },
  30: { texto: '¡Un mes entero! ¡Eres una leyenda!', icono: '👑' },
  60: { texto: '¡Dos meses de racha! Simplemente brutal', icono: '💎' },
  90: { texto: '¡90 días! Eres un maestro de los hábitos', icono: '🎖️' }
};

let elementoDisparador = null;
let manejadorFocusTrap = null;
let callbackAlCerrarModal = null;

// ─── TOASTS ────────────────────────────────────────────────────────────────

function mostrarMensaje(texto, tipo, icono) {
  const contenedor = document.getElementById('toast-contenedor');

  const toast = document.createElement('div');
  toast.className = 'toast tipo-' + tipo;
  toast.setAttribute('role', 'alert');

  if (icono) {
    const spanIcono = document.createElement('span');
    spanIcono.className = 'toast-icono';
    spanIcono.setAttribute('aria-hidden', 'true');
    spanIcono.textContent = icono;
    toast.appendChild(spanIcono);
  }

  const spanTexto = document.createElement('span');
  spanTexto.textContent = texto;
  toast.appendChild(spanTexto);

  toast.addEventListener('click', function () { eliminarToast(toast); });
  contenedor.appendChild(toast);
  setTimeout(function () { eliminarToast(toast); }, 4000);
}

function eliminarToast(toast) {
  if (!toast.parentNode) return;
  toast.classList.add('saliendo');
  setTimeout(function () {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 300);
}

// ─── MODAL ─────────────────────────────────────────────────────────────────

function abrirModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.removeAttribute('hidden');

  if (manejadorFocusTrap) {
    overlay.removeEventListener('keydown', manejadorFocusTrap);
  }

  manejadorFocusTrap = function (e) {
    if (e.key === 'Escape') {
      cerrarModal();
      return;
    }
    if (e.key !== 'Tab') return;

    const focusables = overlay.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
    );
    if (focusables.length === 0) return;

    const primero = focusables[0];
    const ultimo = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      }
    } else {
      if (document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    }
  };

  overlay.addEventListener('keydown', manejadorFocusTrap);
}

function cerrarModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.setAttribute('hidden', '');

  if (manejadorFocusTrap) {
    overlay.removeEventListener('keydown', manejadorFocusTrap);
    manejadorFocusTrap = null;
  }

  limpiarModal();

  if (elementoDisparador) {
    elementoDisparador.focus();
    elementoDisparador = null;
  }

  if (callbackAlCerrarModal) {
    callbackAlCerrarModal();
    callbackAlCerrarModal = null;
  }
}

function limpiarModal() {
  const cuerpo = document.getElementById('modal-cuerpo');
  const pie = document.getElementById('modal-pie');
  const titulo = document.getElementById('modal-titulo');
  while (cuerpo.firstChild) cuerpo.removeChild(cuerpo.firstChild);
  while (pie.firstChild) pie.removeChild(pie.firstChild);
  titulo.textContent = '';
}

// ─── MODAL: CREAR HÁBITO ───────────────────────────────────────────────────

function abrirModalCrearHabito(alCancelar) {
  callbackAlCerrarModal = typeof alCancelar === 'function' ? alCancelar : null;
  elementoDisparador = document.activeElement;
  limpiarModal();

  document.getElementById('modal-titulo').textContent = 'Nuevo hábito';

  const cuerpo = document.getElementById('modal-cuerpo');
  const pie = document.getElementById('modal-pie');

  const form = document.createElement('form');
  form.className = 'form-habito';
  form.noValidate = true;

  // Campo nombre
  const grupoNombre = document.createElement('div');
  grupoNombre.className = 'campo-grupo';

  const labelNombre = document.createElement('label');
  labelNombre.className = 'campo-label';
  labelNombre.htmlFor = 'input-nombre-habito';
  labelNombre.textContent = 'Nombre del hábito';

  const inputNombre = document.createElement('input');
  inputNombre.type = 'text';
  inputNombre.id = 'input-nombre-habito';
  inputNombre.className = 'campo-input';
  inputNombre.maxLength = 60;
  inputNombre.placeholder = 'Ej: Meditar 10 minutos';
  inputNombre.autocomplete = 'off';

  const contador = document.createElement('span');
  contador.className = 'campo-contador';
  contador.textContent = '0/60 caracteres';

  inputNombre.addEventListener('input', function () {
    contador.textContent = inputNombre.value.length + '/60 caracteres';
    inputNombre.classList.remove('error');
    errorNombre.textContent = '';
  });

  const errorNombre = document.createElement('span');
  errorNombre.className = 'campo-error';
  errorNombre.setAttribute('role', 'alert');

  grupoNombre.appendChild(labelNombre);
  grupoNombre.appendChild(inputNombre);
  grupoNombre.appendChild(contador);
  grupoNombre.appendChild(errorNombre);

  // Campo descripción
  const grupoDesc = document.createElement('div');
  grupoDesc.className = 'campo-grupo';

  const labelDesc = document.createElement('label');
  labelDesc.className = 'campo-label';
  labelDesc.htmlFor = 'input-desc-habito';
  labelDesc.textContent = 'Descripción (opcional)';

  const inputDesc = document.createElement('textarea');
  inputDesc.id = 'input-desc-habito';
  inputDesc.className = 'campo-input campo-textarea';
  inputDesc.maxLength = 120;
  inputDesc.placeholder = 'Ej: Cada mañana antes de desayunar, 10 minutos';
  inputDesc.rows = 2;
  inputDesc.autocomplete = 'off';

  const contadorDesc = document.createElement('span');
  contadorDesc.className = 'campo-contador';
  contadorDesc.textContent = '0/120 caracteres';

  inputDesc.addEventListener('input', function () {
    contadorDesc.textContent = inputDesc.value.length + '/120 caracteres';
  });

  grupoDesc.appendChild(labelDesc);
  grupoDesc.appendChild(inputDesc);
  grupoDesc.appendChild(contadorDesc);

  // Selector emoji
  const grupoEmoji = document.createElement('div');
  grupoEmoji.className = 'campo-grupo';

  const labelEmoji = document.createElement('span');
  labelEmoji.className = 'emoji-selector-label';
  labelEmoji.textContent = 'Elige un icono';

  const rejilla = document.createElement('div');
  rejilla.className = 'rejilla-emojis';

  let emojiSeleccionado = EMOJIS_DISPONIBLES[0];

  EMOJIS_DISPONIBLES.forEach(function (emoji, idx) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = idx === 0 ? 'emoji-opcion seleccionado' : 'emoji-opcion';
    btn.textContent = emoji;
    btn.setAttribute('aria-label', 'Icono ' + emoji);

    btn.addEventListener('click', function () {
      emojiSeleccionado = emoji;
      const todos = rejilla.querySelectorAll('.emoji-opcion');
      for (let i = 0; i < todos.length; i++) {
        todos[i].classList.remove('seleccionado');
      }
      btn.classList.add('seleccionado');
    });

    rejilla.appendChild(btn);
  });

  grupoEmoji.appendChild(labelEmoji);
  grupoEmoji.appendChild(rejilla);

  form.appendChild(grupoNombre);
  form.appendChild(grupoDesc);
  form.appendChild(grupoEmoji);

  // Botones dentro del form para que submit funcione siempre
  const filaBotones = document.createElement('div');
  filaBotones.className = 'modal-pie';

  const btnCancelar = document.createElement('button');
  btnCancelar.type = 'button';
  btnCancelar.className = 'btn btn-fantasma';
  btnCancelar.textContent = 'Cancelar';
  btnCancelar.addEventListener('click', cerrarModal);

  const btnGuardar = document.createElement('button');
  btnGuardar.type = 'submit';
  btnGuardar.className = 'btn btn-primario';
  btnGuardar.textContent = 'Crear hábito';

  filaBotones.appendChild(btnCancelar);
  filaBotones.appendChild(btnGuardar);
  form.appendChild(filaBotones);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nombre = inputNombre.value.trim();
    if (!nombre) {
      inputNombre.classList.add('error');
      errorNombre.textContent = 'El nombre no puede estar vacío.';
      inputNombre.focus();
      return;
    }
    const descripcion = inputDesc.value.trim();
    crearHabito(nombre, descripcion, emojiSeleccionado);
    callbackAlCerrarModal = null;
    cerrarModal();
    renderizarListaHabitos();
    mostrarMensaje('Hábito "' + nombre + '" creado', 'exito', '🌱');
  });

  cuerpo.appendChild(form);

  abrirModal();
  inputNombre.focus();
}

// ─── MODAL: EDITAR HÁBITO ──────────────────────────────────────────────────

function abrirModalEditar(id) {
  elementoDisparador = document.activeElement;
  const habito = obtenerHabito(id);
  if (!habito) return;

  limpiarModal();
  document.getElementById('modal-titulo').textContent = 'Editar hábito';

  const cuerpo = document.getElementById('modal-cuerpo');

  const form = document.createElement('form');
  form.className = 'form-habito';
  form.noValidate = true;

  // Campo nombre
  const grupoNombre = document.createElement('div');
  grupoNombre.className = 'campo-grupo';

  const labelNombre = document.createElement('label');
  labelNombre.className = 'campo-label';
  labelNombre.htmlFor = 'input-nombre-editar';
  labelNombre.textContent = 'Nombre del hábito';

  const inputNombre = document.createElement('input');
  inputNombre.type = 'text';
  inputNombre.id = 'input-nombre-editar';
  inputNombre.className = 'campo-input';
  inputNombre.maxLength = 60;
  inputNombre.value = habito.nombre;
  inputNombre.autocomplete = 'off';

  const contador = document.createElement('span');
  contador.className = 'campo-contador';
  contador.textContent = habito.nombre.length + '/60 caracteres';

  inputNombre.addEventListener('input', function () {
    contador.textContent = inputNombre.value.length + '/60 caracteres';
    inputNombre.classList.remove('error');
    errorNombre.textContent = '';
  });

  const errorNombre = document.createElement('span');
  errorNombre.className = 'campo-error';
  errorNombre.setAttribute('role', 'alert');

  grupoNombre.appendChild(labelNombre);
  grupoNombre.appendChild(inputNombre);
  grupoNombre.appendChild(contador);
  grupoNombre.appendChild(errorNombre);

  // Campo descripción
  const grupoDesc = document.createElement('div');
  grupoDesc.className = 'campo-grupo';

  const labelDesc = document.createElement('label');
  labelDesc.className = 'campo-label';
  labelDesc.htmlFor = 'input-desc-editar';
  labelDesc.textContent = 'Descripción (opcional)';

  const inputDesc = document.createElement('textarea');
  inputDesc.id = 'input-desc-editar';
  inputDesc.className = 'campo-input campo-textarea';
  inputDesc.maxLength = 120;
  inputDesc.rows = 2;
  inputDesc.value = habito.descripcion;
  inputDesc.autocomplete = 'off';

  const contadorDesc = document.createElement('span');
  contadorDesc.className = 'campo-contador';
  contadorDesc.textContent = habito.descripcion.length + '/120 caracteres';

  inputDesc.addEventListener('input', function () {
    contadorDesc.textContent = inputDesc.value.length + '/120 caracteres';
  });

  grupoDesc.appendChild(labelDesc);
  grupoDesc.appendChild(inputDesc);
  grupoDesc.appendChild(contadorDesc);

  // Selector emoji
  const grupoEmoji = document.createElement('div');
  grupoEmoji.className = 'campo-grupo';

  const labelEmoji = document.createElement('span');
  labelEmoji.className = 'emoji-selector-label';
  labelEmoji.textContent = 'Elige un icono';

  const rejilla = document.createElement('div');
  rejilla.className = 'rejilla-emojis';

  let emojiSeleccionado = habito.emoji;

  EMOJIS_DISPONIBLES.forEach(function (emoji, idx) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = emoji === habito.emoji ? 'emoji-opcion seleccionado' : 'emoji-opcion';
    btn.textContent = emoji;
    btn.setAttribute('aria-label', 'Icono ' + emoji);

    btn.addEventListener('click', function () {
      emojiSeleccionado = emoji;
      const todos = rejilla.querySelectorAll('.emoji-opcion');
      for (let i = 0; i < todos.length; i++) {
        todos[i].classList.remove('seleccionado');
      }
      btn.classList.add('seleccionado');
    });

    rejilla.appendChild(btn);
  });

  grupoEmoji.appendChild(labelEmoji);
  grupoEmoji.appendChild(rejilla);

  form.appendChild(grupoNombre);
  form.appendChild(grupoDesc);
  form.appendChild(grupoEmoji);

  // Botones
  const filaBotones = document.createElement('div');
  filaBotones.className = 'modal-pie';

  const btnCancelar = document.createElement('button');
  btnCancelar.type = 'button';
  btnCancelar.className = 'btn btn-fantasma';
  btnCancelar.textContent = 'Cancelar';
  btnCancelar.addEventListener('click', cerrarModal);

  const btnGuardar = document.createElement('button');
  btnGuardar.type = 'submit';
  btnGuardar.className = 'btn btn-primario';
  btnGuardar.textContent = 'Guardar cambios';

  filaBotones.appendChild(btnCancelar);
  filaBotones.appendChild(btnGuardar);
  form.appendChild(filaBotones);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nombre = inputNombre.value.trim();
    if (!nombre) {
      inputNombre.classList.add('error');
      errorNombre.textContent = 'El nombre no puede estar vacío.';
      inputNombre.focus();
      return;
    }
    const descripcion = inputDesc.value.trim();
    editarHabito(id, nombre, descripcion, emojiSeleccionado);
    cerrarModal();
    renderizarListaHabitos();
    mostrarMensaje('Hábito "' + nombre + '" actualizado', 'exito', '✓');
  });

  cuerpo.appendChild(form);

  abrirModal();
  inputNombre.focus();
}

// ─── MODAL: ELIMINAR HÁBITO ────────────────────────────────────────────────

function abrirModalEliminar(id) {
  elementoDisparador = document.activeElement;
  const habito = obtenerHabito(id);
  if (!habito) return;

  limpiarModal();
  document.getElementById('modal-titulo').textContent = 'Eliminar hábito';

  const cuerpo = document.getElementById('modal-cuerpo');
  const pie = document.getElementById('modal-pie');

  const p = document.createElement('p');
  p.className = 'confirmacion-texto';

  const linea1 = document.createTextNode('¿Seguro que quieres eliminar ');
  const strong = document.createElement('strong');
  strong.className = 'confirmacion-habito';
  strong.textContent = habito.emoji + ' ' + habito.nombre;
  const linea2 = document.createTextNode('? Se perderá todo su historial.');

  p.appendChild(linea1);
  p.appendChild(strong);
  p.appendChild(linea2);
  cuerpo.appendChild(p);

  const btnCancelar = document.createElement('button');
  btnCancelar.type = 'button';
  btnCancelar.className = 'btn btn-fantasma';
  btnCancelar.textContent = 'Cancelar';
  btnCancelar.addEventListener('click', cerrarModal);

  const btnEliminar = document.createElement('button');
  btnEliminar.type = 'button';
  btnEliminar.className = 'btn btn-peligro';
  btnEliminar.textContent = 'Sí, eliminar';
  btnEliminar.addEventListener('click', function () {
    eliminarHabito(id);
    cerrarModal();
    renderizarListaHabitos();
    mostrarMensaje('Hábito eliminado', 'info', '🗑️');
  });

  pie.appendChild(btnCancelar);
  pie.appendChild(btnEliminar);

  abrirModal();
  btnCancelar.focus();
}

// ─── MODAL: PROGRESO ───────────────────────────────────────────────────────

function abrirModalProgreso(id) {
  elementoDisparador = document.activeElement;
  const habito = obtenerHabito(id);
  if (!habito) return;

  limpiarModal();
  document.getElementById('modal-titulo').textContent = 'Progreso del hábito';

  const cuerpo = document.getElementById('modal-cuerpo');

  // Encabezado
  const encabezado = document.createElement('div');
  encabezado.className = 'progreso-encabezado';

  const spanEmoji = document.createElement('span');
  spanEmoji.className = 'progreso-emoji';
  spanEmoji.setAttribute('aria-hidden', 'true');
  spanEmoji.textContent = habito.emoji;

  const info = document.createElement('div');
  info.className = 'progreso-info';

  const nombre = document.createElement('h3');
  nombre.className = 'progreso-nombre';
  nombre.textContent = habito.nombre;

  info.appendChild(nombre);
  encabezado.appendChild(spanEmoji);
  encabezado.appendChild(info);
  cuerpo.appendChild(encabezado);

  // Cajas de racha
  const rachas = document.createElement('div');
  rachas.className = 'progreso-rachas';
  rachas.appendChild(crearCajaRacha(habito.rachaActual, '🔥 Racha actual'));
  rachas.appendChild(crearCajaRacha(habito.rachaMasLarga, '🏆 Mejor racha'));
  rachas.appendChild(crearCajaRacha(habito.historial.length, '📅 Días totales'));
  cuerpo.appendChild(rachas);

  // Toggle semanal / mensual
  const toggle = document.createElement('div');
  toggle.className = 'progreso-toggle';

  const btnSemanal = document.createElement('button');
  btnSemanal.type = 'button';
  btnSemanal.className = 'btn-toggle activo';
  btnSemanal.textContent = 'Últimos 7 días';

  const btnMensual = document.createElement('button');
  btnMensual.type = 'button';
  btnMensual.className = 'btn-toggle';
  btnMensual.textContent = 'Últimos 30 días';

  const contenedorGrid = document.createElement('div');
  contenedorGrid.appendChild(construirVistaProgreso(id, 'semanal'));

  btnSemanal.addEventListener('click', function () {
    btnSemanal.classList.add('activo');
    btnMensual.classList.remove('activo');
    while (contenedorGrid.firstChild) contenedorGrid.removeChild(contenedorGrid.firstChild);
    contenedorGrid.appendChild(construirVistaProgreso(id, 'semanal'));
  });

  btnMensual.addEventListener('click', function () {
    btnMensual.classList.add('activo');
    btnSemanal.classList.remove('activo');
    while (contenedorGrid.firstChild) contenedorGrid.removeChild(contenedorGrid.firstChild);
    contenedorGrid.appendChild(construirVistaProgreso(id, 'mensual'));
  });

  toggle.appendChild(btnSemanal);
  toggle.appendChild(btnMensual);
  cuerpo.appendChild(toggle);
  cuerpo.appendChild(contenedorGrid);

  // Leyenda
  const leyenda = document.createElement('div');
  leyenda.className = 'progreso-leyenda';
  leyenda.appendChild(crearItemLeyenda('completado', 'Completado'));
  leyenda.appendChild(crearItemLeyenda('pendiente', 'Pendiente'));
  cuerpo.appendChild(leyenda);

  abrirModal();
}

function crearCajaRacha(numero, label) {
  const caja = document.createElement('div');
  caja.className = 'racha-caja';

  const num = document.createElement('span');
  num.className = 'racha-caja__numero';
  num.textContent = numero;

  const lbl = document.createElement('span');
  lbl.className = 'racha-caja__label';
  lbl.textContent = label;

  caja.appendChild(num);
  caja.appendChild(lbl);
  return caja;
}

function crearItemLeyenda(tipo, texto) {
  const item = document.createElement('div');
  item.className = 'leyenda-item';

  const caja = document.createElement('div');
  caja.className = 'leyenda-caja ' + tipo;

  const span = document.createElement('span');
  span.textContent = texto;

  item.appendChild(caja);
  item.appendChild(span);
  return item;
}

// ─── COMPLETAR HÁBITO ─────────────────────────────────────────────────────

function manejarCompletarHabito(id, estaCompletado) {
  if (estaCompletado) {
    desmarcarCompletado(id);
    mostrarMensaje('Hábito desmarcado', 'info', '↩️');
  } else {
    marcarCompletado(id);
    const habito = obtenerHabito(id);
    const racha = habito ? habito.rachaActual : 0;

    if (MENSAJES_RACHA[racha]) {
      const msg = MENSAJES_RACHA[racha];
      mostrarMensaje(msg.texto, 'logro', msg.icono);
    } else {
      const idx = Math.floor(Math.random() * MENSAJES_MOTIVACION.length);
      const msg = MENSAJES_MOTIVACION[idx];
      mostrarMensaje(msg.texto, 'motivacion', msg.icono);
    }
  }
  renderizarListaHabitos();
}

// ─── TARJETA DE HÁBITO ────────────────────────────────────────────────────

function crearTarjetaHabito(habito) {
  const article = document.createElement('article');
  article.className = habito.completadoHoy ? 'habito-tarjeta completado' : 'habito-tarjeta';
  article.setAttribute('role', 'listitem');

  // Encabezado: emoji + nombre + botón eliminar
  const encabezado = document.createElement('div');
  encabezado.className = 'habito-encabezado';

  const identidad = document.createElement('div');
  identidad.className = 'habito-identidad';

  const spanEmoji = document.createElement('span');
  spanEmoji.className = 'habito-emoji';
  spanEmoji.setAttribute('aria-hidden', 'true');
  spanEmoji.textContent = habito.emoji;

  const h2Nombre = document.createElement('h2');
  h2Nombre.className = 'habito-nombre';
  h2Nombre.textContent = habito.nombre;

  identidad.appendChild(spanEmoji);

  const textoIdentidad = document.createElement('div');
  textoIdentidad.className = 'habito-texto';
  textoIdentidad.appendChild(h2Nombre);

  if (habito.descripcion) {
    const pDesc = document.createElement('p');
    pDesc.className = 'habito-descripcion';
    pDesc.textContent = habito.descripcion;
    textoIdentidad.appendChild(pDesc);
  }

  identidad.appendChild(textoIdentidad);

  const botonesAccion = document.createElement('div');
  botonesAccion.className = 'habito-botones-accion';

  const btnEditar = document.createElement('button');
  btnEditar.type = 'button';
  btnEditar.className = 'btn-accion';
  btnEditar.setAttribute('aria-label', 'Editar ' + habito.nombre);
  btnEditar.setAttribute('title', 'Editar hábito');
  btnEditar.textContent = '✎';
  btnEditar.addEventListener('click', function (e) {
    e.preventDefault();
    abrirModalEditar(habito.id);
  });

  const btnEliminar = document.createElement('button');
  btnEliminar.type = 'button';
  btnEliminar.className = 'btn-accion btn-eliminar';
  btnEliminar.setAttribute('aria-label', 'Eliminar ' + habito.nombre);
  btnEliminar.setAttribute('title', 'Eliminar hábito');
  btnEliminar.textContent = '✕';
  btnEliminar.addEventListener('click', function (e) {
    e.preventDefault();
    abrirModalEliminar(habito.id);
  });

  botonesAccion.appendChild(btnEditar);
  botonesAccion.appendChild(btnEliminar);

  encabezado.appendChild(identidad);
  encabezado.appendChild(botonesAccion);

  // Cuerpo: botón completar + info racha
  const cuerpo = document.createElement('div');
  cuerpo.className = 'habito-cuerpo';

  const btnCompletar = document.createElement('button');
  btnCompletar.type = 'button';
  btnCompletar.className = 'btn-completar';
  btnCompletar.setAttribute('aria-pressed', habito.completadoHoy ? 'true' : 'false');
  btnCompletar.setAttribute('aria-label', habito.completadoHoy ? 'Desmarcar ' + habito.nombre : 'Completar ' + habito.nombre);

  const iconoCheck = document.createElement('span');
  iconoCheck.setAttribute('aria-hidden', 'true');
  iconoCheck.textContent = habito.completadoHoy ? '✓' : '○';

  const textoBtn = document.createElement('span');
  textoBtn.textContent = habito.completadoHoy ? 'Completado' : 'Marcar hecho';

  btnCompletar.appendChild(iconoCheck);
  btnCompletar.appendChild(textoBtn);

  const idCopia = habito.id;
  const completadoCopia = habito.completadoHoy;
  btnCompletar.addEventListener('click', function (e) {
    e.preventDefault();
    manejarCompletarHabito(idCopia, completadoCopia);
  });

  const rachaInfo = document.createElement('div');
  rachaInfo.className = 'racha-info';

  const rachaActualEl = document.createElement('span');
  rachaActualEl.className = 'racha-actual';
  rachaActualEl.textContent = '🔥 ' + habito.rachaActual + (habito.rachaActual !== 1 ? ' días' : ' día');

  const rachaMasLargaEl = document.createElement('span');
  rachaMasLargaEl.className = 'racha-maxima';
  rachaMasLargaEl.textContent = 'Mejor: ' + habito.rachaMasLarga;

  rachaInfo.appendChild(rachaActualEl);
  rachaInfo.appendChild(rachaMasLargaEl);

  cuerpo.appendChild(btnCompletar);
  cuerpo.appendChild(rachaInfo);

  // Pie: barra progreso semanal + ver historial
  const pie = document.createElement('div');
  pie.className = 'habito-pie';

  const resultSemana = calcularPorcentajeSemana(habito.historial);

  const labelBarra = document.createElement('div');
  labelBarra.className = 'progreso-semana-label';

  const labelIzq = document.createElement('span');
  labelIzq.textContent = 'Esta semana';

  const labelDer = document.createElement('span');
  labelDer.textContent = resultSemana.completados + '/7 días';

  labelBarra.appendChild(labelIzq);
  labelBarra.appendChild(labelDer);

  const barra = construirBarraProgreso(resultSemana.completados, 7);

  const btnProgreso = document.createElement('button');
  btnProgreso.type = 'button';
  btnProgreso.className = 'btn-ver-progreso';
  btnProgreso.textContent = 'Ver historial completo →';
  btnProgreso.addEventListener('click', function (e) {
    e.preventDefault();
    abrirModalProgreso(habito.id);
  });

  pie.appendChild(labelBarra);
  pie.appendChild(barra);
  pie.appendChild(btnProgreso);

  article.appendChild(encabezado);
  article.appendChild(cuerpo);
  article.appendChild(pie);

  return article;
}

// ─── RENDERIZADO ──────────────────────────────────────────────────────────

function renderizarListaHabitos() {
  const lista = document.getElementById('lista-habitos');
  const estadoVacio = document.getElementById('estado-vacio');

  while (lista.firstChild) lista.removeChild(lista.firstChild);

  const habitos = obtenerHabitos();

  if (habitos.length === 0) {
    estadoVacio.removeAttribute('hidden');
    estadoVacio.setAttribute('aria-hidden', 'false');
  } else {
    estadoVacio.setAttribute('hidden', '');
    estadoVacio.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < habitos.length; i++) {
      lista.appendChild(crearTarjetaHabito(habitos[i]));
    }
  }

  actualizarContadorHoy();
}

function actualizarContadorHoy() {
  const habitos = obtenerHabitos();
  const total = habitos.length;
  let completados = 0;
  for (let i = 0; i < habitos.length; i++) {
    if (habitos[i].completadoHoy) completados++;
  }
  const el = document.getElementById('contador-hoy');
  if (total === 0) {
    el.textContent = 'Crea tu primer hábito';
  } else if (completados === total) {
    el.textContent = '¡' + total + ' de ' + total + ' completados hoy! 🎉';
  } else {
    el.textContent = completados + ' de ' + total + ' hábitos completados hoy';
  }
}

// ─── INICIALIZACIÓN ───────────────────────────────────────────────────────

function inicializarUI() {
  document.getElementById('btn-nuevo-habito').addEventListener('click', function (e) {
    e.preventDefault();
    abrirModalCrearHabito();
  });

  document.getElementById('btn-nuevo-habito-vacio').addEventListener('click', function (e) {
    e.preventDefault();
    const btn = document.getElementById('btn-nuevo-habito-vacio');
    btn.disabled = true;
    abrirModalCrearHabito(function () {
      btn.disabled = false;
    });
  });

  document.getElementById('btn-cerrar-modal').addEventListener('click', function (e) {
    e.preventDefault();
    cerrarModal();
  });

  document.getElementById('modal-overlay').addEventListener('click', function (e) {
    if (e.target === document.getElementById('modal-overlay')) {
      cerrarModal();
    }
  });

  renderizarListaHabitos();
}
