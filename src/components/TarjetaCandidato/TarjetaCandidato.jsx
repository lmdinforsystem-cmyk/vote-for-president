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

//Props: candidato y destacado
export default function TarjetaCandidato({ candidato, destacado = false }) {
// Guarda la ruta de la foto que falló al cargar

const [fotoFallida, setFotoFallida] = useState(null);


//Mostramos foto solo si existe y no ha fallado
const mostrarFoto = candidato.foto && fotoFallida !== candidato.foto;

return (
    <article
    className={`tarjeta-candidato ${destacado ? "destacado" : ""}`}
    style={{ "--color-candidato": candidato.color}}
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
