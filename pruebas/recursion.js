const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const atenciones = require("../src/datos.js");

const registro = new RegistroClinico();
for (const { mascota, ...atencion } of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

const costoIterativo = (lista) => {
    let total = 0;
    lista.recorrer((dato) => {
        total += dato.costo;
    });
    return total;
};

const esVacunacion = (dato) => dato.motivo.includes("Vacunación");

console.log("Recursiva vs iterativa");

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const tamanio = historial.tamanioRecursivo() === historial.obtenerTamanio();
    const costo = historial.costoTotalRecursivo() === costoIterativo(historial);
    const buscar = historial.buscarRecursivo(esVacunacion) === historial.buscar(esVacunacion);
    console.log(
        `${tamanio && costo && buscar ? "OK   " : "FALLA"} ${mascota} | tamaño ${historial.tamanioRecursivo()} | costo ${historial.costoTotalRecursivo()} | vacunación ${historial.buscarRecursivo(esVacunacion)?.fecha ?? null}`
    );
}

console.log("\nHistorial de Toby al revés (de la más reciente a la más antigua)");
registro.obtenerHistorial("Toby (perro)").imprimirAlReves(({ fecha, motivo }) => `${fecha} | ${motivo}`);

console.log("\nLista con 100.000 atenciones generadas");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    grande.agregarAlFinal({ fecha: `día ${i}`, motivo: "Control", costo: 1000 });
}

console.log("obtenerTamanio():", grande.obtenerTamanio());
console.log("costo iterativo:", costoIterativo(grande));

try {
    console.log("tamanioRecursivo():", grande.tamanioRecursivo());
} catch (error) {
    console.log(`tamanioRecursivo() falló: ${error.name}: ${error.message}`);
}