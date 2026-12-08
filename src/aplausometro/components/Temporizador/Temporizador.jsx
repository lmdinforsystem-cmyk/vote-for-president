function Temporizador({ segundosRestantes }) {

    // Muestra el tiempo recibido; no lleva un reloj independiente.
    return (
        <p>
            {segundosRestantes === null
                ? "—"
                : `${segundosRestantes} segundos restantes`}
        </p>
    );
}

export { Temporizador };