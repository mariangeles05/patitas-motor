const RegistroClinico = require("./dominio/RegistroClinico.js");
const atenciones = require("./datos.js");

const pesos = (valor) => "$" + valor.toLocaleString("es-CO");

const registro = new RegistroClinico();

for (const { mascota, ...atencion } of atenciones) {
    registro.registrarAtencion(mascota, atencion);
}

console.log("MOTOR PATITAS v0.1 · Reporte de historiales");

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    let total = 0;

    console.log(`\n=== ${mascota} ===`);

    historial.recorrer(({ fecha, motivo, veterinario, costo }) => {
        console.log(`${fecha} | ${motivo} | ${veterinario} | ${pesos(costo)}`);
        total += costo;
    });

    const vacunacion = historial.buscar((atencion) => atencion.motivo.toLowerCase().includes("vacunación"));

    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${pesos(total)}`);
    console.log(`Última vacunación: ${vacunacion ? vacunacion.fecha : "sin registro"}`);
}