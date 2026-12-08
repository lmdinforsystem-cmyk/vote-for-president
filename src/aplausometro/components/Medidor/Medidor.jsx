function Medidor({ nivelActualRMS }) {

    /* DESCRIPCIÓN:
    Representa el nivel recibido mediante una aguja.

    1. Escala: convierte el RMS en un ángulo de 0 a 180 grados.
       La referencia visual no limita el resultado de la medición.
    2. Arco: muestra cinco franjas, de menor a mayor nivel.
    3. Aguja: gira alrededor del centro según el nivel recibido.
    */

    // 1. Escala visual
    const referenciaVisualRMS = 0.15;

    const proporcion = Math.min(
        1,
        Math.max(0, nivelActualRMS / referenciaVisualRMS)
    );

    const angulo = proporcion * 180;

    // 2. Franjas del arco
    const colores = [
        "#dc2626",
        "#f97316",
        "#facc15",
        "#65a30d",
        "#166534",
    ];

    return (
        <svg
            viewBox="0 0 320 200"
            width="100%"
            style={{ maxWidth: "440px" }}
            role="img"
            aria-label={`Nivel actual: ${nivelActualRMS.toFixed(4)} RMS`}
        >
            {colores.map((color, indice) => (
                <path
                    key={color}
                    d="M 40 160 A 120 120 0 0 1 280 160"
                    pathLength="100"
                    fill="none"
                    stroke={color}
                    strokeWidth="28"
                    strokeDasharray="20 80"
                    strokeDashoffset={-indice * 20}
                />
            ))}

            {/* 3. Aguja */}
            <g
                style={{
                    transform: `rotate(${angulo}deg)`,
                    transformOrigin: "160px 160px",
                    transition: "transform 100ms linear",
                }}
            >
                <path
                    d="M 45 160 L 160 154 L 160 166 Z"
                    fill="#17243b"
                />
            </g>

            <circle cx="160" cy="160" r="10" fill="#17243b" />

            <text x="25" y="195" fill="#526078" fontSize="13">
                Menor
            </text>

            <text
                x="295"
                y="195"
                textAnchor="end"
                fill="#526078"
                fontSize="13"
            >
                Mayor
            </text>
        </svg>
    );
}

export { Medidor };