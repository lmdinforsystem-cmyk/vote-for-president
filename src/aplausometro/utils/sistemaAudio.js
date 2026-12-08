async function activarMicrofono() {

    /* DESCRIPCIÓN:
    Solicita permiso para utilizar el micrófono.
    Devuelve la conexión para recibir audio y apagarlo después.
    */

    const microfono = await navigator.mediaDevices.getUserMedia({
        audio: true,
    });

    return microfono;
}


function desactivarMicrofono(microfono) {

    /* DESCRIPCIÓN:
    Apaga las pistas del micrófono.
    Si no hay conexión, termina sin hacer nada.
    */

    if (!microfono) {
        return;
    }

    const pistasMicrofono = microfono.getTracks();

    for (const pista of pistasMicrofono) {
        pista.stop();
    }
}


async function prepararSistemaAudio(microfono) {

    /* DESCRIPCIÓN:
    Prepara las herramientas para leer el sonido como números.

    1. Sistema: crea el sistema de audio e intenta activarlo.
    2. Entrada: incorpora la conexión del micrófono al sistema.
    3. Analizador: prepara la herramienta para consultar la onda.
    4. Conexión: lleva el sonido de la entrada al analizador.
    5. Muestras: reserva un array de 2048 posiciones para las lecturas.
    6. Error: si falla la preparación, cierra el sistema y comunica el error.

    Si funciona, devuelve las herramientas y deja el sistema abierto
    para poder medir.
    */

    // 1. Sistema
    const sistemaAudio = new AudioContext();

    try {
        await sistemaAudio.resume();

        // 2. Entrada
        const entradaAudio = sistemaAudio.createMediaStreamSource(microfono);

        // 3. Analizador
        const analizadorAudio = sistemaAudio.createAnalyser();
        analizadorAudio.fftSize = 2048;

        // 4. Conexión
        entradaAudio.connect(analizadorAudio);

        // 5. Muestras
        const muestrasAudio = new Float32Array(analizadorAudio.fftSize);

        return { sistemaAudio, entradaAudio, analizadorAudio, muestrasAudio };

    } catch (error) {
        // 6. Error
        await cerrarSistemaAudio(sistemaAudio);
        throw error;
    }
}


async function cerrarSistemaAudio(sistemaAudio) {

    // Cierra el sistema si existe y todavía no está cerrado.
    if (!sistemaAudio || sistemaAudio.state === "closed") {
        return;
    }

    await sistemaAudio.close();
}


export {
    activarMicrofono,
    desactivarMicrofono,
    prepararSistemaAudio,
    cerrarSistemaAudio,
};