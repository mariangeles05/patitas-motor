const Cola = require("../src/estructuras/Cola.js");

const N = 100000;
const turno = (i) => ({ mascota: `M${i}`, tutor: `T${i}`, horaLlegada: i, motivo: "Consulta" });

const cola = new Cola();
console.time("Cola: encolar 100.000");
for (let i = 0; i < N; i++) {
    cola.encolar(turno(i));
}
console.timeEnd("Cola: encolar 100.000");

console.time("Cola: desencolar 100.000");
while (!cola.estaVacia()) {
    cola.desencolar();
}
console.timeEnd("Cola: desencolar 100.000");

const arreglo = [];
console.time("Arreglo: push 100.000");
for (let i = 0; i < N; i++) {
    arreglo.push(turno(i));
}
console.timeEnd("Arreglo: push 100.000");

console.time("Arreglo: shift 100.000");
while (arreglo.length > 0) {
    arreglo.shift();
}
console.timeEnd("Arreglo: shift 100.000");