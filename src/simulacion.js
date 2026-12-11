const Recepcion = require("./Recepcion.js");
const RegistroClinico = require("./RegistroClinico.js");
const Editor = require("./Editor.js");
const llegadas = require("./llegadas.js");
const historialesPrevios = require("./datos.js");

const DURACION = 20;

const aMinutos = (hora) => {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};

const aHora = (minutos) => `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

for (const { mascota, ...atencion } of historialesPrevios) {
    registro.registrarAtencion(mascota.split(" ")[0], atencion);
}

const pendientes = llegadas.map((llegada) => ({ ...llegada, minuto: aMinutos(llegada.hora) }));
const atenciones = [];

let reloj = pendientes[0].minuto;
let siguienteLlegada = 0;

console.log("MOTOR PATITAS v0.2 · Simulación del sábado\n");

while (siguienteLlegada < pendientes.length || recepcion.hayEspera()) {
    while (siguienteLlegada < pendientes.length && pendientes[siguienteLlegada].minuto <= reloj) {
        recepcion.registrarLlegada(pendientes[siguienteLlegada]);
        siguienteLlegada++;
    }

    if (!recepcion.hayEspera()) {
        reloj = pendientes[siguienteLlegada].minuto;
        continue;
    }

    const turno = recepcion.llamarSiguiente();
    const atencion = { fecha: `Sáb ${aHora(reloj)}`, motivo: turno.motivo, tipo: turno.tipo };

    if (turno.mascota === "Max") {
        editor.agregar("Simón", atencion);
        console.log(`Error: la atención de Max (${atencion.motivo}) quedó en el historial de Simón.`);
        editor.deshacer();
        console.log("Corrección: deshacer la última acción.");
        editor.agregar("Max", atencion);
        console.log("Registrada en el historial de Max.\n");
    } else {
        editor.agregar(turno.mascota, atencion);
    }

    atenciones.push({ ...turno, inicio: reloj, espera: reloj - turno.minuto });
    reloj += DURACION;
}

console.log("REPORTE DE ATENCIÓN · un consultorio, 20 minutos por atención\n");
console.log("Orden | Mascota | Tipo     | Llegada | Atención | Espera");

atenciones.forEach((atencion, i) => {
    console.log(
        `${String(i + 1).padEnd(5)} | ${atencion.mascota.padEnd(7)} | ${atencion.tipo.padEnd(8)} | ${atencion.hora.padEnd(7)} | ${aHora(atencion.inicio).padEnd(8)} | ${atencion.espera} min`
    );
});

const acumulado = { Urgencia: { suma: 0, cantidad: 0 }, General: { suma: 0, cantidad: 0 } };

for (const { tipo, espera } of atenciones) {
    acumulado[tipo].suma += espera;
    acumulado[tipo].cantidad++;
}

const promedio = ({ suma, cantidad }) => (cantidad === 0 ? 0 : suma / cantidad).toFixed(2);

console.log(`\nEspera promedio de urgencias: ${promedio(acumulado.Urgencia)} min`);
console.log(`Espera promedio de generales: ${promedio(acumulado.General)} min`);

console.log("\nHISTORIALES ACTUALIZADOS");

let registradasHoy = 0;

for (const { mascota } of atenciones) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(`\n=== ${mascota} · atenciones: ${historial.obtenerTamanio()} ===`);
    historial.recorrer(({ fecha, motivo }) => {
        console.log(`${fecha} | ${motivo}`);
        if (fecha.startsWith("Sáb")) {
            registradasHoy++;
        }
    });
}

console.log(`\nAtenciones del sábado registradas: ${registradasHoy} de ${atenciones.length}`);
console.log(`Historial de Simón sin la atención de Max: ${registro.obtenerHistorial("Simón").obtenerTamanio() === 1}`);

console.log("\nPrueba de seguridad: llamar al siguiente con la sala vacía");
console.log("Resultado:", recepcion.llamarSiguiente());