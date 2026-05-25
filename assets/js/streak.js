function fechaADias(fechaStr) {
  const [y, m, d] = fechaStr.split('-').map(Number);
  return Math.floor(new Date(y, m - 1, d).getTime() / 86400000);
}

function diferenciaEnDias(fechaA, fechaB) {
  return Math.abs(fechaADias(fechaA) - fechaADias(fechaB));
}

function calcularRachaActual(historial) {
  if (!historial || historial.length === 0) return 0;

  const ordenado = [...historial].sort().reverse();
  const hoy = obtenerFechaHoy();

  // La racha actual solo cuenta si el último día es hoy o ayer
  const primerDia = ordenado[0];
  const difConHoy = diferenciaEnDias(primerDia, hoy);
  if (difConHoy > 1) return 0;

  let racha = 1;
  for (let i = 1; i < ordenado.length; i++) {
    const dif = diferenciaEnDias(ordenado[i - 1], ordenado[i]);
    if (dif === 1) {
      racha++;
    } else {
      break;
    }
  }
  return racha;
}

function calcularRachaMasLarga(historial) {
  if (!historial || historial.length === 0) return 0;

  const ordenado = [...historial].sort();
  let maxRacha = 1;
  let rachaActual = 1;

  for (let i = 1; i < ordenado.length; i++) {
    const dif = diferenciaEnDias(ordenado[i - 1], ordenado[i]);
    if (dif === 1) {
      rachaActual++;
      if (rachaActual > maxRacha) maxRacha = rachaActual;
    } else {
      rachaActual = 1;
    }
  }
  return maxRacha;
}
