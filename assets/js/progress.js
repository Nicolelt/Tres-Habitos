function obtenerUltimosDias(n) {
  const dias = [];
  const hoy = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const fecha = new Date(hoy);
    fecha.setDate(hoy.getDate() - i);
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const d = String(fecha.getDate()).padStart(2, '0');
    dias.push(`${y}-${m}-${d}`);
  }
  return dias;
}

function calcularPorcentajeSemana(historial) {
  const ultimosSieteDias = obtenerUltimosDias(7);
  const historialSet = new Set(historial);
  const completados = ultimosSieteDias.filter(f => historialSet.has(f)).length;
  return {
    completados: completados,
    total: 7,
    porcentaje: Math.round((completados / 7) * 100)
  };
}

function construirBarraProgreso(completados, total) {
  const porcentaje = total > 0 ? Math.round((completados / total) * 100) : 0;

  const contenedor = document.createElement('div');
  contenedor.className = 'barra-progreso';
  contenedor.setAttribute('role', 'progressbar');
  contenedor.setAttribute('aria-valuenow', porcentaje);
  contenedor.setAttribute('aria-valuemin', '0');
  contenedor.setAttribute('aria-valuemax', '100');
  contenedor.setAttribute('aria-label', `${porcentaje}% completado esta semana`);

  const relleno = document.createElement('div');
  relleno.className = 'barra-relleno';
  relleno.style.width = `${porcentaje}%`;

  contenedor.appendChild(relleno);
  return contenedor;
}

function construirVistaProgreso(habitId, modo) {
  const habito = obtenerHabito(habitId);
  if (!habito) return document.createElement('div');

  const n = modo === 'mensual' ? 30 : 7;
  const dias = obtenerUltimosDias(n);
  const historialSet = new Set(habito.historial);
  const hoy = obtenerFechaHoy();

  const grid = document.createElement('div');
  grid.className = 'progreso-grid' + (modo === 'mensual' ? ' mensual' : '');

  dias.forEach(fecha => {
    const celda = document.createElement('div');
    celda.className = 'dia-celda';
    celda.dataset.fecha = fecha;

    if (historialSet.has(fecha)) {
      celda.classList.add('completado');
    }
    if (fecha === hoy) {
      celda.classList.add('hoy');
    }

    const numero = document.createElement('span');
    numero.className = 'dia-numero';
    numero.textContent = fecha.slice(8);
    celda.appendChild(numero);

    grid.appendChild(celda);
  });

  return grid;
}
