const Nodo = require("./Nodo.js");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }

    desapilar() {
        if (this.tope === null) {
            return null;
        }

        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;
        return dato;
    }

    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    aArreglo() {
        const datos = [];
        let actual = this.tope;
        while (actual !== null) {
            datos.push(actual.dato);
            actual = actual.siguiente;
        }
        return datos;
    }
}

module.exports = Pila;