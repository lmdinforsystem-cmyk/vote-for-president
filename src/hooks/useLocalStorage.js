import { useState, useEffect } from "react";

export function useLocalStorage(clave, valorInicial) {
    const [valor, setValor] = useState(() => {
        try {
            const valorGuardado = localStorage.getItem(clave);

            return valorGuardado !== null
                ? JSON.parse(valorGuardado)
                : valorInicial;
        } catch (error) {
            console.error("Error al recuperar los datos:", error);
            return valorInicial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (error) {
            console.error("Error al guardar los datos:", error);
        }
    }, [clave, valor]);

    return [valor, setValor];
}