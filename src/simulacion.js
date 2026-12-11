const Recepcion = require("./Recepcion.js");
const llegadas = require("./llegadas.js");

const DURACION = 20;

const aMinutos = (hora) => {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};

const aHora = (minutos) => `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;

const recepcion = new Recepcion();
const pendientes = llegadas.map((llegada) => ({ ...llegada, minuto: aMinutos(llegada.hora) }));
const atenciones = [];

let reloj = pendientes[0].minuto;
let siguienteLlegada = 0;

while (siguienteLlegada < pendientes.length || recepcion.hayEspera()) {
    while (siguienteLlegada < pendientes.length && pendientes[siguienteLlegada].minuto <= reloj) {
        recepcion.registrarLlegada(pendientes[siguienteLlegada]);
        siguienteLlegada++;
    }

    const turno = recepcion.llamarSiguiente();

    if (turno === null) {
        reloj = pendientes[siguienteLlegada].minuto;
        continue;
    }

    atenciones.push({ ...turno, inicio: reloj, espera: reloj - turno.minuto });
    reloj += DURACION;
}

console.log("REPORTE DE LA MAÑANA · un consultorio, 20 minutos por atención\n");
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