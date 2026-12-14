const Nodo = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevo;
        } else {
            this.cola.siguiente = nuevo;
        }

        this.cola = nuevo;
        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        if (this.cola === null) {
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;

    }
    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;

                if (actual === this.cola) {
                    this.cola = nuevo;
                }

                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }
    tamanioRecursivo() {
        const contar = (nodo) => {
            if (nodo === null) {
                return 0;
            }
            return 1 + contar(nodo.siguiente);
        };

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        const sumar = (nodo) => {
            if (nodo === null) {
                return 0;
            }
            return nodo.dato.costo + sumar(nodo.siguiente);
        };

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        const buscarDesde = (nodo) => {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }
            return buscarDesde(nodo.siguiente);
        };

        return buscarDesde(this.cabeza);
    }

    imprimirAlReves(formato = (dato) => dato) {
        const imprimirDesde = (nodo) => {
            if (nodo === null) {
                return;
            }
            imprimirDesde(nodo.siguiente);
            console.log(formato(nodo.dato));
        };

        imprimirDesde(this.cabeza);
    }
}

module.exports = ListaEnlazada;