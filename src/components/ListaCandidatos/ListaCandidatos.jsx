import TarjetaCandidato from "../TarjetaCandidato/TarjetaCandidato";
import "./ListaCandidatos.css";

//Muestra los candidatos en la cuadricula 
export default function ListaCandidatos({ candidatos }) {
    //si no hay candidatos avisamos
    if (candidatos.length === 0) {
        return <p className="lista-vacia">No hay candidatos todavia.</p>
    }

    return (
        <section className="lista-candidatos">
            <h2 className="lista-titulo">
                Candidatos a la presidencia ({candidatos.length})
            </h2>

            <div className="lista-grid">
                {candidatos.map((candidato) => (
                    //key:identifica cada elemento de la lista
                    <TarjetaCandidato key={candidato.id} candidato={candidato} />
                ))}
            </div>
        </section>
    );
}