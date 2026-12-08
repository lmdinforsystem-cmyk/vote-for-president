<p align="center">
  <img src="public/favicon.svg" alt="Logo del Aplausómetro" width="80" />
</p>

<h1 align="center">Aplausómetro: La elección del presidente</h1>

Aplicación web en React para elegir, en tono de humor, al presidente de la clase.

Cada compañero se presenta como candidato con su partido, su eslogan y su propuesta. Durante la votación, la app muestra a cada candidato y **escucha por el micrófono los aplausos del público**: cuanto más fuerte aplaude la sala, más puntos recibe. Al final se muestra el podio con el ganador.

## Cómo funciona

1. Se muestran todos los candidatos. Al pulsar una foto se ve su propuesta.
2. La app mide unos segundos el ruido de la sala para que solo cuenten los aplausos.
3. Cada candidato se presenta en pantalla y el público aplaude durante una cuenta atrás.
4. La puntuación de cada uno se guarda en la API.
5. Cuando han pasado todos, se proclama al nuevo presidente.

## Tecnologías

- **React + Vite**
- **json-server**: API REST propia con los datos de los candidatos y los resultados (`db.json`)
- **Web Audio API**: para escuchar y medir los aplausos con el micrófono
- **localStorage**: guarda la partida en curso, la configuración y el historial de ganadores

## Instalación

```bash
git clone https://github.com/lmdinforsystem-cmyk/vote-for-president.git
cd vote-for-president
npm install
```

## Ejecución

Hacen falta dos terminales:

```bash
npm run api   # API en http://localhost:3001
npm run dev   # App en http://localhost:5173
```

El navegador pedirá permiso para usar el micrófono.

## Equipo

- Leticia Medina
- Cecilia Ramos
- Jon Mikel Arias

---

Proyecto grupal del bootcamp, diciembre de 2026.