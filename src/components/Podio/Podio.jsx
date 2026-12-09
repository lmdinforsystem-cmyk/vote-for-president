import TarjetaCandidato from "../TarjetaCandidato/TarjetaCandidato";
import "./Podio.css";

// Props: ganador (candidato), puntuacion (número) y onVolverInicio (función)
function Podio({ ganador, puntuacion, onVolverInicio }) {
  return (
    <section className="podio">
      <span className="podio-etiqueta">RESULTADOS ELECTORALES</span>

      {/* Foto o iniciales, nombre y partido */}
      <TarjetaCandidato candidato={ganador} destacado />

      <p className="podio-puntuacion">Puntuación: {puntuacion}</p>

      <button className="podio-boton" onClick={onVolverInicio}>
        VOLVER AL INICIO
      </button>
    </section>
  );
}

export default Podio;
