
import { useState } from "react";
import { useCandidatos } from "./hooks/useCandidatos";

import Header from "./components/Header/Header";
import Inicio from "./components/Inicio/Inicio";
import ListaCandidatos from "./components/ListaCandidatos/ListaCandidatos";
import Propuesta from "./components/Propuesta/Propuesta";

export default function App() {
  const { candidatos, cargando, error } = useCandidatos();
  const [vista, setVista] = useState("inicio");
  const [indice, setIndice] = useState(0);


  //  Pantalla de inicio
  if (vista === "inicio") {
    return (
      <>
        <Header />
        <Inicio
          onVerCandidatos={() => setVista("lista")}
          onEmpezar={() => setVista("propuesta")}
        />
      </>
    );
  }


  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  // Pasa al siguiente candidato; al final vuelve al primero
  const siguiente = () => setIndice((indice + 1) % candidatos.length);

  return (
    <main>
      {/* Botones para cambiar de vista */}
      <nav style={{ display: "flex", gap: "0.5rem", padding: "1rem", flexWrap: "wrap" }}>
        <button onClick={() => setVista("lista")}>Lista</button>
        <button onClick={() => setVista("propuesta")}>Propuesta</button>
        <button onClick={() => setVista("vacia")}>Lista vacía</button>
        {vista === "propuesta" && (
          <button onClick={siguiente}>
            Siguiente ({indice + 1}/{candidatos.length})
          </button>
        )}
      </nav>

      {vista === "lista" && <ListaCandidatos candidatos={candidatos} />}
      {vista === "propuesta" && <Propuesta candidato={candidatos[indice]} />}
      {vista === "vacia" && <ListaCandidatos candidatos={[]} />}
    </main>
  );
}




