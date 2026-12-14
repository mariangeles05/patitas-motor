const Pila = require("../estructuras/Pila.js");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        let anterior = null;
        let encontrado = false;
        historial.recorrer((dato) => {
            if (encontrado) {
                return;
            }
            if (condicion(dato)) {
                encontrado = true;
            } else {
                anterior = dato;
            }
        });

        const atencion = historial.eliminar(condicion);

        if (atencion === null) {
            return null;
        }

        this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion, anterior });
        this.pilaRehacer = new Pila();
        return atencion;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();

        if (accion === null) {
            return null;
        }

        const historial = this.registro.obtenerHistorial(accion.mascota);

        if (accion.tipo === "agregar") {
            historial.eliminar((dato) => dato === accion.atencion);
        } else if (accion.anterior === null) {
            historial.agregarAlInicio(accion.atencion);
        } else {
            historial.insertarDespuesDe((dato) => dato === accion.anterior, accion.atencion);
        }

        this.pilaRehacer.apilar(accion);
        return accion;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();

        if (accion === null) {
            return null;
        }

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            this.registro.obtenerHistorial(accion.mascota).eliminar((dato) => dato === accion.atencion);
        }

        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}

module.exports = Editor;