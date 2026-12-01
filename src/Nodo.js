
class Nodo {
    constructor(dato){
        this.dato = dato;
        this.siguientes = null;

    }
}

class attention {
    constructor(fecha, motivo, veterinario, costo){
        this.fecha = fecha;
        this.motivo = motivo;
        this.veterinario = veterinario;
        this.costo = costo;
    }
}

module.exports = attention; 