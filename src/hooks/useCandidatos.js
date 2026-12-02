import { useState, useEffect } from "react";
import { obtenerCandidatos } from "../api/candidatos";

export function useCandidatos() {
  const [candidatos, setCandidatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelado = false;

    obtenerCandidatos()
      .then((datos) => {
        if (!cancelado) setCandidatos(datos);
      })
      .catch(() => {
        if (!cancelado) setError("No se pudo conectar con la API. ¿Está encendida con npm run api?");
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  return { candidatos, cargando, error };
}