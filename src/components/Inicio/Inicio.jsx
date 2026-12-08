import "./Inicio.css";

function Inicio({ onVerCandidatos, onEmpezar }) {
    return (
        <section className="inicio">

            {/* AVISO PUBLICITARIO */}

            <div className="aviso-electoral">
                <span className="aviso-etiqueta">
                    ¡ATENCIÓN!
                </span>

                ¿Sin trabajo? ¡Al menos puedes votar!
            </div>

            {/* TARJETAS PRINCIPALES */}

            <div className="accesos-electorales">

                <button
                    type="button"
                    className="tarjeta-inicio tarjeta-candidatos"
                    onClick={onVerCandidatos}
                >
                    <span className="tarjeta-etiqueta">
                        ¿NO SABES A QUIÉN VOTAR?
                    </span>

                    <span className="tarjeta-icono">🏛️</span>

                    <span className="tarjeta-titulo">
                        ¡CONOCE A LOS CANDIDATOS!
                    </span>

                    <span className="tarjeta-descripcion">
                        Grandes promesas. Cero garantías.
                        Resultados cuestionables.
                    </span>

                    <span className="boton-electoral">
                        ¡INFÓRMATE AHORA!
                    </span>
                </button>

                <button
                    type="button"
                    className="tarjeta-inicio tarjeta-votacion"
                    onClick={onEmpezar}
                >
                    <span className="tarjeta-etiqueta">
                        ¡OFERTA DEMOCRÁTICA!
                    </span>

                    <span className="tarjeta-icono">🗳️</span>

                    <span className="tarjeta-titulo">
                        ¡VOTA POR TU PRESIDENTE!
                    </span>

                    <span className="tarjeta-descripcion">
                        Sin experiencia previa.
                        Sin compromiso de permanencia.
                    </span>

                    <span className="boton-electoral boton-votar">
                        ¡VOTA YA!
                    </span>
                </button>

            </div>

            {/* MARQUESINA DE NOTICIAS */}

            <div className="late-news">

                <span className="late-news-titulo">
                    ● ÚLTIMA HORA
                </span>

                <div className="late-news-contenedor">
                    <div className="late-news-texto">
                        ★ EL DESEMPLEO COTIZA AL ALZA
                        ★ LOS CANDIDATOS PROMETEN MÁS CAFÉ Y MENOS BUGS
                        ★ EL MERCADO LABORAL NO SE PRONUNCIA
                        ★ LAS PROMESAS ELECTORALES SIGUEN SIN FINANCIACIÓN
                    </div>
                </div>

            </div>

            {/* TELEVISIÓN */}

            <section className="retransmision">

                <div className="pantalla-directo">

                    <span className="indicador-directo">
                        ● EN DIRECTO
                    </span>

                    <div className="imagen-directo">
                        RETRANSMISIÓN ELECTORAL
                    </div>

                    <div className="rotulo-localizacion">
                        CONGRESO DE LOS PARADOS TV
                    </div>

                </div>

            </section>

            {/* PIE DE PÁGINA */}

            <footer className="pie-electoral">
                PUBLICIDAD ELECTORAL · 2026
                <br />
                Los resultados pueden variar. El empleo no está garantizado.
            </footer>

        </section>
    );
}

export default Inicio;