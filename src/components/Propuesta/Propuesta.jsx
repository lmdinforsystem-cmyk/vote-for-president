import TarjetaCandidato from "../TarjetaCandidato/TarjetaCandidato";
import "./Propuesta.css";
 
//Presenta a un candidato y su propuesta  en grande 
export default function Propuesta({ candidato }) {
    return (
        <section
        className="propuesta"
        style={{ "--color-candidato": candidato.color }}
        >

            <p className="propuesta-aviso">Se presenta a la presidencia...</p>

            <TarjetaCandidato candidato={candidato} destacado/>

            <p className="propuesta-eslogan">{candidato.eslogan}</p>

            <blockquote className="propuesta-texto">
                "{candidato.propuesta}"
            </blockquote>
        </section>
    );
}
