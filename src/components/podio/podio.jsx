import "./podio.css";

function podio({ ganador, puntuacion, onVolverInicio }) {
    return (
        <section className="podio">

            <span className="podio-etiqueta">
                RESULTADOS ELECTORALES
            </span>

          
            <img
                className="podio-imagen"
                src={ganador.image}
                alt={ganador.name}
            />

            <h3 className="podio-nombre">
                {ganador.name}
            </h3>

            <p className="podio-partido">
                {ganador.party}
            </p>

            <p className="podio-puntuacion">
                Puntuación: {puntuacion}
            </p>

            <button
                className="podio-boton"
                onClick={onVolverInicio}
            >
                VOLVER AL INICIO
            </button>

        </section>
    );
}

export default podio;