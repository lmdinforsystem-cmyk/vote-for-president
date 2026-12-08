import { useState } from "react";

import { useCandidatos } from "./hooks/useCandidatos";
import { useAplausometro } from "./aplausometro/hooks/useAplausometro.js";
import { configuracionAplausometro } from "./aplausometro/config/configuracionAplausometro.js";

import Header from "./components/Header/Header";
import Inicio from "./components/Inicio/Inicio";
import ListaCandidatos from "./components/ListaCandidatos/ListaCandidatos";
import Propuesta from "./components/Propuesta/Propuesta";
import { Aplausometro } from "./aplausometro/components/Aplausometro/Aplausometro.jsx";


export default function App() {

  // Datos de candidatos y navegación
  const { candidatos, cargando, error } = useCandidatos();

  const [vista, setVista] = useState("inicio");
  const [indice, setIndice] = useState(0);

  // Instancia y ajustes compartidos del aplausómetro
  const aplausometro = useAplausometro();

  const [duracionEscuchaSegundos, setDuracionEscuchaSegundos] = useState(
    configuracionAplausometro.duracionEscuchaSegundos
  );

  const [margenRuido, setMargenRuido] = useState(
    configuracionAplausometro.margenRuido
  );

  const ocupado = aplausometro.calibrando || aplausometro.escuchando;

  // Resultados RMS guardados por identificador de candidato
  const [resultados, setResultados] = useState({});

  async function votarCandidato(idCandidato) {
    if (ocupado || aplausometro.umbralMinimoRMS === null) {
      return;
    }

    const resultado = await aplausometro.iniciar(duracionEscuchaSegundos);

    if (resultado === undefined) {
      return;
    }

    setResultados((resultadosAnteriores) => {
      const nuevosResultados = {
        ...resultadosAnteriores,
      };

      nuevosResultados[idCandidato] = resultado;

      return nuevosResultados;
    });
  }

  // Pantalla del aplausómetro
  if (vista === "aplausometro") {
    return (
      <main>
        <button
          onClick={() => setVista("inicio")}
          disabled={ocupado}
        >
          Volver al inicio
        </button>

        <button
          onClick={() => setVista("propuesta")}
          disabled={ocupado || aplausometro.umbralMinimoRMS === null}
        >
          Empezar votaciones
        </button>
        
        <Aplausometro
          aplausometro={aplausometro}
          duracionEscuchaSegundos={duracionEscuchaSegundos}
          setDuracionEscuchaSegundos={setDuracionEscuchaSegundos}
          margenRuido={margenRuido}
          setMargenRuido={setMargenRuido}
        />
      </main>
    );
  }

  // Pantalla de inicio
  if (vista === "inicio") {
    return (
      <>
        <Header />

        <Inicio
          onVerCandidatos={() => setVista("lista")}
          onEmpezar={() => {
            setIndice(0);
            setVista("aplausometro");
          }}
        />

        <button onClick={() => setVista("aplausometro")}>
          Abrir aplausómetro
        </button>
      </>
    );
  }

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  // Pasa al siguiente candidato; al final vuelve al primero
  const siguiente = () => {
    if (ocupado || candidatos.length === 0) {
      return;
    }

    setIndice((indiceAnterior) => (
      (indiceAnterior + 1) % candidatos.length
    ));
  };

  return (
    <main>
      <nav
        style={{
          display: "flex",
          gap: "0.5rem",
          padding: "1rem",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setVista("inicio")}
          disabled={ocupado}
        >
          Inicio
        </button>

        <button
          onClick={() => setVista("lista")}
          disabled={ocupado}
        >
          Lista
        </button>

        <button
          onClick={() => setVista("propuesta")}
          disabled={ocupado}
        >
          Propuesta
        </button>

        <button
          onClick={() => setVista("aplausometro")}
          disabled={ocupado}
        >
          Aplausómetro
        </button>

        <button
          onClick={() => setVista("vacia")}
          disabled={ocupado}
        >
          Lista vacía
        </button>

        {vista === "propuesta" && candidatos.length > 0 && (
          <button
            onClick={siguiente}
            disabled={ocupado}
          >
            Siguiente ({indice + 1}/{candidatos.length})
          </button>
        )}
      </nav>

      {vista === "lista" && (
        <ListaCandidatos candidatos={candidatos} />
      )}

      {vista === "propuesta" && (
        candidatos[indice] ? (
          <Propuesta
            candidato={candidatos[indice]}
            aplausometro={aplausometro}
            resultado={resultados[candidatos[indice].id]}
            onVotar={votarCandidato}
          />
        ) : (
          <p>No hay candidatos disponibles.</p>
        )
      )}

      {vista === "vacia" && (
        <ListaCandidatos candidatos={[]} />
      )}
    </main>
  );
}