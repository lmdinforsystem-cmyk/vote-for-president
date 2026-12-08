import { useState } from "react";
import TarjetaCandidato from "../TarjetaCandidato/TarjetaCandidato";
import Propuesta from "../Propuesta/Propuesta";
import "./ListaCandidatos.css";

export default function ListaCandidatos({ candidatos }) {
  // Candidato elegido (null = se ve la lista)
  const [seleccionado, setSeleccionado] = useState(null);

  // Al pulsar una foto: guardamos el candidato y subimos arriba
  function verPropuesta(candidato) {
    setSeleccionado(candidato);
    window.scrollTo(0, 0);
  }

  if (candidatos.length === 0) {
    return <p className="lista-vacia">No hay candidatos todavía.</p>;
  }

  // Si hay un candidato elegido, mostramos su página de propuesta
  if (seleccionado) {
    return (
      <section className="lista-candidatos">
        <button className="lista-volver" onClick={() => setSeleccionado(null)}>
          ← Volver a los candidatos
        </button>
        <Propuesta candidato={seleccionado} />
      </section>
    );
  }

  // Si no, mostramos la lista
  return (
    <section className="lista-candidatos">
      <h2 className="lista-titulo">
        Candidatos a la presidencia ({candidatos.length})
      </h2>

      <div className="lista-grid">
        {candidatos.map((candidato) => (
          <TarjetaCandidato
            key={candidato.id}
            candidato={candidato}
            onClick={() => verPropuesta(candidato)}
          />
        ))}
      </div>
    </section>
  );
}