import { useState } from "react";
import { configuracionAplausometro } from "../../config/configuracionAplausometro.js";
import { useAplausometro } from "../../hooks/useAplausometro.js";
import { Temporizador } from "../Temporizador/Temporizador.jsx";
import { Medidor } from "../Medidor/Medidor.jsx";
import "./Aplausometro.css";


function Aplausometro() {

    /* DESCRIPCIÓN:
    Conserva los ajustes y muestra la interfaz del aplausómetro.

    1. Configuración: guarda la duración de escucha y el margen elegido.
    2. Hook: obtiene los estados y las acciones de la herramienta.
    3. Mensajes: prepara el estado, los errores y el resultado.
    4. Inicio: pide confirmación si no hay calibración.
       Cancelar cierra el aviso sin iniciar ninguna operación.
    5. Interfaz: destaca el estado, el medidor y el resultado.
       Agrupa los botones y coloca los parámetros debajo.
       Las instrucciones permanecen visibles.
    */

    // 1. Configuración
    const [duracionEscuchaSegundos, setDuracionEscuchaSegundos] = useState(
        configuracionAplausometro.duracionEscuchaSegundos
    );

    const [margenRuido, setMargenRuido] = useState(
        configuracionAplausometro.margenRuido
    );

    // 2. Hook
    const {
        umbralMinimoRMS,
        calibrando,
        escuchando,
        nivelMedioRMS,
        error,
        segundosRestantes,
        nivelActualRMS,
        calibrar,
        iniciar,
        restablecerCalibracion,
    } = useAplausometro();

    const ocupado = calibrando || escuchando;

    // 3. Mensajes
    let mensajeEstado = "Sin calibrar";
    let mensajeError = "";
    let mensajeResultado = "—";

    if (umbralMinimoRMS !== null) {
        mensajeEstado = "Calibrado";
    }

    if (ocupado) {
        if (segundosRestantes === null) {
            mensajeEstado = "Preparando el micrófono...";
        } else if (calibrando) {
            mensajeEstado = "Calibrando ruido de fondo...";
        } else {
            mensajeEstado = "Midiendo aplausos...";
        }
    }

    if (error) {
        mensajeError = error;
    }

    if (nivelMedioRMS !== null) {
        mensajeResultado = nivelMedioRMS.toFixed(4);
    }

    // 4. Inicio
    async function gestionarInicio() {
        if (ocupado) {
            return;
        }

        if (umbralMinimoRMS === null) {
            const iniciarSinCalibrar = window.confirm(
                "El micrófono no está calibrado.\n\n" +
                "¿Quieres iniciar la medición sin calibrar?"
            );

            if (!iniciarSinCalibrar) {
                return;
            }
        }

        await iniciar(duracionEscuchaSegundos);
    }

    // 5. Interfaz
    return (
        <section className="aplausometro">
            <header className="aplausometro__cabecera">
                <h2>Aplausómetro</h2>
                <p>Calibra el ambiente y mide los aplausos.</p>
            </header>

            <div className="aplausometro__columnas">
                <div className="aplausometro__panel">

                    {/* Estado y tiempo de la operación */}
                    <div
                        className={
                            `aplausometro__estado ${ocupado
                                ? "aplausometro__estado--activo"
                                : ""
                            }`
                        }
                        role="status"
                    >
                        {mensajeEstado}
                    </div>

                    <div className="aplausometro__temporizador">
                        <Temporizador
                            segundosRestantes={segundosRestantes}
                        />
                    </div>

                    <div className="aplausometro__medidor">
                        <Medidor nivelActualRMS={nivelActualRMS} />
                    </div>

                    {/* Resultado independiente del nivel en directo */}
                    <div
                        className="aplausometro__resultado"
                        aria-live="polite"
                    >
                        <h3>Resultado final</h3>

                        <p className="aplausometro__valor">
                            {mensajeResultado}
                        </p>

                        <p className="aplausometro__unidad">
                            {nivelMedioRMS === null
                                ? "Todavía no hay una medición"
                                : "RMS medio filtrado"}
                        </p>
                    </div>

                    {/* Botones juntos y descripción junto a cada acción */}
                    <div className="aplausometro__acciones">
                        <div className="aplausometro__accion">
                            <button
                                type="button"
                                className="aplausometro__boton-secundario"
                                aria-describedby="ayuda-calibracion"
                                onClick={() => {
                                    calibrar(
                                        configuracionAplausometro
                                            .duracionCalibracionSegundos,
                                        margenRuido
                                    );
                                }}
                                disabled={ocupado}
                            >
                                Calibrar
                            </button>

                            <p
                                id="ayuda-calibracion"
                                className="aplausometro__ayuda"
                            >
                                Mide el ruido ambiente durante{" "}
                                {configuracionAplausometro
                                    .duracionCalibracionSegundos}
                                {" "}segundos, sin aplausos.
                            </p>
                        </div>

                        <div className="aplausometro__accion">
                            <button
                                type="button"
                                className="aplausometro__boton-principal"
                                aria-describedby="ayuda-inicio"
                                onClick={gestionarInicio}
                                disabled={ocupado}
                            >
                                Iniciar
                            </button>

                            <p
                                id="ayuda-inicio"
                                className="aplausometro__ayuda"
                            >
                                Comienza la medición con la duración elegida.
                            </p>
                        </div>
                    </div>

                    {/* Parámetros juntos, debajo de los botones */}
                    <div className="aplausometro__parametros">
                        <div>
                            <label htmlFor="duracion-aplausos">
                                Duración de los aplausos
                            </label>

                            <input
                                id="duracion-aplausos"
                                type="number"
                                min="1"
                                step="1"
                                aria-describedby="ayuda-duracion"
                                value={
                                    Number.isNaN(duracionEscuchaSegundos)
                                        ? ""
                                        : duracionEscuchaSegundos
                                }
                                disabled={ocupado}
                                onChange={(evento) => {
                                    setDuracionEscuchaSegundos(
                                        evento.target.valueAsNumber
                                    );
                                }}
                            />

                            <p
                                id="ayuda-duracion"
                                className="aplausometro__ayuda"
                            >
                                Segundos de medición. Mínimo 1.
                                No cambia el tiempo de calibración.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="margen-ruido">
                                Margen de ruido
                            </label>

                            <input
                                id="margen-ruido"
                                type="number"
                                min="1"
                                step="0.25"
                                aria-describedby="ayuda-margen"
                                value={
                                    Number.isNaN(margenRuido)
                                        ? ""
                                        : margenRuido
                                }
                                disabled={ocupado}
                                onChange={(evento) => {
                                    setMargenRuido(
                                        evento.target.valueAsNumber
                                    );
                                    restablecerCalibracion();
                                }}
                            />

                            <p
                                id="ayuda-margen"
                                className="aplausometro__ayuda"
                            >
                                1 mantiene el umbral; 1,25 lo eleva un 25 %.
                                Al cambiarlo, vuelve a calibrar.
                            </p>
                        </div>
                    </div>

                    {mensajeError && (
                        <p className="aplausometro__error" role="alert">
                            {mensajeError}
                        </p>
                    )}
                </div>

                <aside className="aplausometro__instrucciones">
                    <h3>Cómo utilizarlo</h3>

                    <ol>
                        <li>
                            <strong>Calibra el ambiente.</strong>
                            <p>
                                Mantén el ruido habitual del lugar y evita
                                aplausos durante la calibración.
                            </p>
                        </li>

                        <li>
                            <strong>Ajusta la medición.</strong>
                            <p>
                                Elige la duración y el margen de ruido.
                                Si cambias el margen, vuelve a calibrar.
                            </p>
                        </li>

                        <li>
                            <strong>Inicia y aplaude.</strong>
                            <p>
                                Espera al mensaje «Midiendo aplausos...».
                                La aguja muestra el nivel en directo y la
                                medición termina automáticamente.
                            </p>
                        </li>
                    </ol>

                    <div className="aplausometro__explicacion">
                        <h3>Qué significa el resultado</h3>
                        <p>
                            Es la media del nivel de sonido filtrado en RMS,
                            no en decibelios. Un número mayor indica más
                            nivel registrado durante la medición.
                        </p>
                    </div>

                    <p className="aplausometro__nota">
                        Para comparar resultados, mantén el mismo micrófono,
                        posición, duración y calibración. Las voces, la
                        música y otros sonidos también influyen.
                    </p>
                </aside>
            </div>
        </section>
    );
}


export { Aplausometro };