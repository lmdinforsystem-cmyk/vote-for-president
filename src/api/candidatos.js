const API_URL = "http://localhost:3001";

async function pedirJSON(ruta, opciones) {
  const respuesta = await fetch(`${API_URL}${ruta}`, opciones);
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al pedir ${ruta}`);
  }
  return respuesta.json();
}

export function obtenerCandidatos() {
  return pedirJSON("/candidatos");
}

export function obtenerCandidato(id) {
  return pedirJSON(`/candidatos/${id}`);
}

export function guardarResultado({ eleccionId, candidatoId, puntos }) {
  return pedirJSON("/resultados", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eleccionId,
      candidatoId,
      puntos,
      fecha: new Date().toISOString(),
    }),
  });
}

export function obtenerRanking(eleccionId) {
  const filtro = encodeURIComponent(eleccionId);
  return pedirJSON(`/resultados?eleccionId=${filtro}&_sort=puntos&_order=desc`);
}