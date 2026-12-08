import { useState } from "react";
import "./TarjetaCandidato.css";

//saca las iniciales
function obtenerIniciales(nombre) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join("")
    .toUpperCase();
}

//Props: candidato, destacado y onClick (opcional)
export default function TarjetaCandidato({ candidato, destacado = false, onClick }) {
  const [fotoFallida, setFotoFallida] = useState(null);
  const mostrarFoto = candidato.foto && fotoFallida !== candidato.foto;

  return (
    <article
      className={`tarjeta-candidato ${destacado ? "destacado" : ""} ${onClick ? "clicable" : ""}`}
      style={{ "--color-candidato": candidato.color }}
      onClick={onClick}
    >
      {mostrarFoto ? (
        <img
          className="tarjeta-foto"
          src={candidato.foto}
          alt={candidato.nombre}
          onError={() => setFotoFallida(candidato.foto)}
        />
      ) : (
        <div className="tarjeta-iniciales">{obtenerIniciales(candidato.nombre)}</div>
      )}

      <h3 className="tarjeta-nombre">{candidato.nombre}</h3>
      <p className="tarjeta-partido">{candidato.partido}</p>
    </article>
  );
}