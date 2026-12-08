import { Medidor } from "../../aplausometro/components/Medidor/Medidor.jsx";
import { Temporizador } from "../../aplausometro/components/Temporizador/Temporizador.jsx";

function VotacionCandidato({
    idCandidato,
    aplausometro,
    resultado,
    onVotar
}) {
    const {
        calibrando,
        escuchando,
        umbralMinimoRMS,
        nivelActualRMS,
        segundosRestantes,
        error
    } = aplausometro;

    const ocupado = calibrando || escuchando;
    const sinCalibrar = umbralMinimoRMS === null;

    return (
        <div className="votacion-candidato">
            {sinCalibrar && (
                <p>Calibra el micrófono antes de votar.</p>
            )}

            {escuchando && (
                <>
                    <p role="status">
                        {segundosRestantes === null
                            ? "Preparando el micrófono..."
                            : "Midiendo aplausos..."}
                    </p>

                    <Medidor nivelActualRMS={nivelActualRMS} />

                    <Temporizador
                        segundosRestantes={segundosRestantes}
                    />
                </>
            )}

            <button
                type="button"
                disabled={ocupado || sinCalibrar}
                onClick={() => onVotar(idCandidato)}
            >
                {escuchando
                    ? "Midiendo..."
                    : resultado === undefined
                        ? "Votar candidato"
                        : "Repetir votación"}
            </button>

            <p aria-live="polite">
                {resultado === undefined
                    ? "Este candidato todavía no tiene resultado"
                    : `Resultado: ${resultado.toFixed(4)} RMS`}
            </p>

            {error && <p role="alert">{error}</p>}
        </div>
    );
}


export { VotacionCandidato };