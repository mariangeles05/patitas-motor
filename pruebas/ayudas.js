const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const contarNodos = (lista) => {
    let cantidad = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
        cantidad++;
        actual = actual.siguiente;
    }
    return cantidad;
};

const verificar = (nombre, lista, esperado) => {
    const datos = lista.aArreglo();
    const cabeza = lista.cabeza === null ? null : lista.cabeza.dato;
    const cola = lista.cola === null ? null : lista.cola.dato;
    const ok =
        JSON.stringify(datos) === JSON.stringify(esperado) &&
        cabeza === (esperado[0] ?? null) &&
        cola === (esperado[esperado.length - 1] ?? null) &&
        lista.obtenerTamanio() === esperado.length &&
        contarNodos(lista) === lista.obtenerTamanio() &&
        (lista.cola === null || lista.cola.siguiente === null);

    console.log(`${ok ? "OK   " : "FALLA"} ${nombre} | datos: [${datos}] | cabeza: ${cabeza} | cola: ${cola} | tamanio: ${lista.obtenerTamanio()}`);
};

const crearLista = (datos) => {
    const lista = new ListaEnlazada();
    datos.forEach((dato) => lista.agregarAlFinal(dato));
    return lista;
};

module.exports = { verificar, crearLista };