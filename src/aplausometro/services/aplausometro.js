import {
    activarMicrofono,
    desactivarMicrofono,
    prepararSistemaAudio,
    cerrarSistemaAudio,
} from "../utils/sistemaAudio.js";

import { esperarMS } from "../utils/funcionesAux.js";


function calcularNivelRMS(muestrasAudio) {

    /* DESCRIPCIÓN:
    Calcula el nivel RMS de un fragmento de sonido.

    1. Preparación: cuenta las muestras y prepara el acumulador.
       Si no hay muestras, devuelve cero.
    2. Suma de cuadrados: eleva cada muestra al cuadrado para
       evitar que los valores positivos y negativos se cancelen.
    3. RMS: calcula la media de los cuadrados y su raíz cuadrada.

    El resultado no está en decibelios ni es una puntuación.
    */

    // 1. Preparación
    const cantidadMuestras = muestrasAudio.length;
    let sumaCuadradosOnda = 0;

    if (cantidadMuestras === 0) {
        return 0;
    }

    // 2. Suma de cuadrados
    for (const muestra of muestrasAudio) {
        sumaCuadradosOnda += muestra * muestra;
    }

    // 3. RMS
    const nivelRMS = Math.sqrt(sumaCuadradosOnda / cantidadMuestras);

    return nivelRMS;
}


function filtrarRuidoFondo(nivelRMS, umbralMinimoRMS) {

    // Descuenta el umbral a la lectura y evita resultados negativos.
    const nivelFiltradoRMS = nivelRMS - umbralMinimoRMS;

    if (nivelFiltradoRMS < 0) {
        return 0;
    }

    return nivelFiltradoRMS;
}


async function medirNivelMedioRMS(analizadorAudio, muestrasAudio, duracionSegundos, umbralMinimoRMS = 0, actualizarProgresoMedicion) {

    /* DESCRIPCIÓN:
    Recoge lecturas durante el tiempo indicado y devuelve su media filtrada.

    1. Preparación: establece la duración y prepara los acumuladores.
    2. Medición: calcula el RMS, aplica el umbral y acumula el resultado.
       Cuenta también las lecturas que quedan en cero.
       Espera 100 milisegundos entre lecturas.
    3. Resultado: devuelve la media de los niveles filtrados.

    Con umbral cero, devuelve la media sin filtrar.
    */

    // 1. Preparación
    const duracionMilisegundos = duracionSegundos * 1000;
    const tiempoInicio = performance.now();

    let tiempoTranscurrido = performance.now() - tiempoInicio;
    let sumaNivelesFiltradosRMS = 0;
    let cantidadMediciones = 0;

    // 2. Medición
    while (tiempoTranscurrido < duracionMilisegundos) {
        analizadorAudio.getFloatTimeDomainData(muestrasAudio);

        const nivelRMS = calcularNivelRMS(muestrasAudio);

        const nivelFiltradoRMS = filtrarRuidoFondo(
            nivelRMS,
            umbralMinimoRMS
        );

        sumaNivelesFiltradosRMS += nivelFiltradoRMS;
        cantidadMediciones++;

        const segundosRestantes = Math.max(0, Math.ceil((duracionMilisegundos - tiempoTranscurrido) / 1000));

        actualizarProgresoMedicion?.({
            nivelActualRMS: nivelFiltradoRMS,
            segundosRestantes,
        });

        await esperarMS(100);

        tiempoTranscurrido = performance.now() - tiempoInicio;
    }

    // 3. Resultado
    if (cantidadMediciones === 0) {
        return 0;
    }

    const nivelMedioRMS = sumaNivelesFiltradosRMS / cantidadMediciones;

    return nivelMedioRMS;
}


async function realizarMedicionAudio(duracionSegundos, umbralMinimoRMS = 0, actualizarProgresoMedicion) {

    /* DESCRIPCIÓN:
    Organiza una medición completa.

    1. Validación: comprueba la duración y el umbral.
    2. Medición: abre el micrófono, prepara el sistema y obtiene la media.
    3. Cierre: libera los recursos tanto si funciona como si falla.
    */

    // 1. Validación
    if (!Number.isFinite(duracionSegundos) || duracionSegundos < 1) {
        throw new Error("La duración debe ser de al menos 1 segundo");
    }

    if (!Number.isFinite(umbralMinimoRMS) || umbralMinimoRMS < 0) {
        throw new Error("El umbral debe ser un número igual o mayor que cero");
    }

    let microfono = null;
    let herramientasAudio = null;

    try {
        // 2. Medición
        microfono = await activarMicrofono();

        herramientasAudio = await prepararSistemaAudio(microfono);

        const nivelMedioRMS = await medirNivelMedioRMS(
            herramientasAudio.analizadorAudio,
            herramientasAudio.muestrasAudio,
            duracionSegundos,
            umbralMinimoRMS,
            actualizarProgresoMedicion
        );

        return nivelMedioRMS;

    } finally {
        // 3. Cierre
        desactivarMicrofono(microfono);

        if (herramientasAudio) {
            await cerrarSistemaAudio(herramientasAudio.sistemaAudio);
        }
    }
}


async function calcularUmbralMinimoRMS(duracionSegundos, margenRuido, actualizarProgresoMedicion) {

    /* DESCRIPCIÓN:
    Mide el ambiente sin filtrar y calcula el umbral mínimo.
    Multiplica el ruido medio por margenRuido, un factor que elegimos
    para dejar margen ante sonidos algo más altos que esa referencia.
    */

    if (!Number.isFinite(margenRuido) || margenRuido < 1) {
        throw new Error(
            "El margen de ruido debe ser un número igual o mayor que uno"
        );
    }

    const ruidoFondoRMS = await realizarMedicionAudio(duracionSegundos, 0, actualizarProgresoMedicion);

    const umbralMinimoRMS = ruidoFondoRMS * margenRuido;

    return umbralMinimoRMS;
}


export {
    realizarMedicionAudio,
    calcularUmbralMinimoRMS,
};