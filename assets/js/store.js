const STORAGE_KEY = 'tresHabitos_data';

function obtenerFechaHoy() {
  const hoy = new Date();
  const y = hoy.getFullYear();
  const m = String(hoy.getMonth() + 1).padStart(2, '0');
  const d = String(hoy.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function cargarDatos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { lastResetDate: '', habits: [] };
  }
  try {
    return JSON.parse(raw);
  } catch {
    return { lastResetDate: '', habits: [] };
  }
}

function guardarDatos(datos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
}

function obtenerHabitos() {
  return cargarDatos().habits;
}

function obtenerHabito(id) {
  return cargarDatos().habits.find(h => h.id === id) || null;
}

function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function crearHabito(nombre, descripcion, emoji) {
  const datos = cargarDatos();
  const nuevoHabito = {
    id: generarId(),
    nombre: nombre.trim(),
    descripcion: descripcion.trim(),
    emoji: emoji,
    creadoEn: new Date().toISOString(),
    completadoHoy: false,
    rachaActual: 0,
    rachaMasLarga: 0,
    historial: []
  };
  datos.habits.push(nuevoHabito);
  guardarDatos(datos);
  return nuevoHabito;
}

function editarHabito(id, nombre, descripcion, emoji) {
  const datos = cargarDatos();
  const habito = datos.habits.find(h => h.id === id);
  if (!habito) return;
  habito.nombre = nombre.trim();
  habito.descripcion = descripcion.trim();
  habito.emoji = emoji;
  guardarDatos(datos);
}

function eliminarHabito(id) {
  const datos = cargarDatos();
  datos.habits = datos.habits.filter(h => h.id !== id);
  guardarDatos(datos);
}

function marcarCompletado(id) {
  const datos = cargarDatos();
  const habito = datos.habits.find(h => h.id === id);
  if (!habito) return;

  const hoy = obtenerFechaHoy();
  if (!habito.historial.includes(hoy)) {
    habito.historial.push(hoy);
    habito.historial.sort();
  }
  habito.completadoHoy = true;
  habito.rachaActual = calcularRachaActual(habito.historial);
  habito.rachaMasLarga = calcularRachaMasLarga(habito.historial);

  guardarDatos(datos);
}

function desmarcarCompletado(id) {
  const datos = cargarDatos();
  const habito = datos.habits.find(h => h.id === id);
  if (!habito) return;

  const hoy = obtenerFechaHoy();
  habito.historial = habito.historial.filter(f => f !== hoy);
  habito.completadoHoy = false;
  habito.rachaActual = calcularRachaActual(habito.historial);
  habito.rachaMasLarga = calcularRachaMasLarga(habito.historial);

  guardarDatos(datos);
}

function ejecutarResetDiario() {
  const hoy = obtenerFechaHoy();
  const datos = cargarDatos();

  if (datos.lastResetDate === hoy) return;

  datos.habits.forEach(habito => {
    habito.completadoHoy = false;
  });
  datos.lastResetDate = hoy;
  guardarDatos(datos);
}
