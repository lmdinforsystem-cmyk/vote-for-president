// Permite esperar el tiempo indicado sin bloquear la página.
function esperarMS(milisegundos) {
    return new Promise((resolver) => {
        setTimeout(resolver, milisegundos);
    });
}

export { esperarMS };