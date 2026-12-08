import { useState, useRef } from "react";
import {
    calcularUmbralMinimoRMS,
    realizarMedicionAudio,
} from "../services/aplausometro.js";


function useAplausometro() {

    /* DESCRIPCIÓN:
    Conecta los servicios de audio con React.

    1. Estados y referencia: conserva la calibración, los niveles,
       el tiempo restante y los errores. La referencia impide
       ejecutar dos operaciones a la vez.
    2. Progreso: recibe las lecturas y el tiempo restante del servicio.
    3. Calibración: mide el ambiente y guarda el umbral calculado.
    4. Restablecimiento: borra la calibración y el resultado anterior.
    5. Medición: obtiene, guarda y devuelve la media del sonido filtrado.
       Si no hemos calibrado, utiliza umbral cero.
    6. Retorno: entrega los estados y las acciones al componente.

    Durante la preparación del micrófono, segundosRestantes es null.
    El servicio inicia la cuenta atrás cuando empieza a medir.
    Al terminar o fallar, se limpia el progreso y se libera el bloqueo.
    */

    // 1. Estados y referencia
    const [umbralMinimoRMS, setUmbralMinimoRMS] = useState(null);
    const [calibrando, setCalibrando] = useState(false);
    const [escuchando, setEscuchando] = useState(false);
    const [nivelMedioRMS, setNivelMedioRMS] = useState(null);
    const [error, setError] = useState(null);
    const [nivelActualRMS, setNivelActualRMS] = useState(0);
    const [segundosRestantes, setSegundosRestantes] = useState(null);

    const operacionEnCursoRef = useRef(false);

    // 2. Progreso de la calibración o de la medición
    function actualizarProgresoMedicion(datos) {
        setNivelActualRMS(datos.nivelActualRMS);
        setSegundosRestantes(datos.segundosRestantes);
    }

    // 3. Calibración
    async function calibrar(duracionSegundos, margenRuido) {
        if (operacionEnCursoRef.current) {
            return;
        }

        operacionEnCursoRef.current = true;

        setError(null);
        setNivelMedioRMS(null);
        setCalibrando(true);
        setNivelActualRMS(0);
        setSegundosRestantes(null);

        try {
            const umbralCalculado = await calcularUmbralMinimoRMS(
                duracionSegundos,
                margenRuido,
                actualizarProgresoMedicion
            );

            setUmbralMinimoRMS(umbralCalculado);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se ha podido calibrar el micrófono"
            );

        } finally {
            setCalibrando(false);
            setNivelActualRMS(0);
            setSegundosRestantes(null);
            operacionEnCursoRef.current = false;
        }
    }

    // 4. Restablecimiento: solo se permite si no hay una operación activa
    function restablecerCalibracion() {
        if (operacionEnCursoRef.current) {
            return;
        }

        setUmbralMinimoRMS(null);
        setNivelMedioRMS(null);
        setError(null);
    }

    // 5. Medición
    async function iniciar(duracionSegundos) {
        if (operacionEnCursoRef.current) {
            return;
        }

        operacionEnCursoRef.current = true;

        setNivelMedioRMS(null);
        setError(null);
        setEscuchando(true);
        setNivelActualRMS(0);
        setSegundosRestantes(null);

        try {
            const nivelMedioCalculado = await realizarMedicionAudio(
                duracionSegundos,
                umbralMinimoRMS ?? 0,
                actualizarProgresoMedicion
            );

            setNivelMedioRMS(nivelMedioCalculado);

            return nivelMedioCalculado;

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se ha podido realizar la medición"
            );

        } finally {
            setEscuchando(false);
            setNivelActualRMS(0);
            setSegundosRestantes(null);
            operacionEnCursoRef.current = false;
        }
    }

    // 6. Estados y acciones disponibles para el componente
    return {
        umbralMinimoRMS,
        calibrando,
        escuchando,
        nivelMedioRMS,
        error,
        nivelActualRMS,
        segundosRestantes,
        calibrar,
        iniciar,
        restablecerCalibracion,
    };
}


export { useAplausometro };