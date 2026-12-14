const Cola = require("../src/estructuras/Cola.js");

const turnos = [
    { mascota: "Lola", tutor: "Ana Pérez", horaLlegada: "8:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Carlos Ruiz", horaLlegada: "8:05", motivo: "Consulta por cojera" },
    { mascota: "Mía", tutor: "Laura Gómez", horaLlegada: "8:10", motivo: "Control posquirúrgico" },
    { mascota: "Max", tutor: "Pedro Díaz", horaLlegada: "8:15", motivo: "Revisión de piel" },
    { mascota: "Nala", tutor: "Sofía Mejía", horaLlegada: "8:20", motivo: "Desparasitación" },
];

const cola = new Cola();

console.log("Cola nueva | vacía:", cola.estaVacia(), "| tamaño:", cola.tamanio());

for (const turno of turnos) {
    cola.encolar(turno);
}

console.log("Después de encolar 5 | tamaño:", cola.tamanio(), "| frente:", cola.verFrente().mascota);
console.log("verFrente no saca a nadie | tamaño:", cola.tamanio());

const orden = [];
while (!cola.estaVacia()) {
    const turno = cola.desencolar();
    orden.push(turno.mascota);
    console.log(`Atendido: ${turno.mascota} (${turno.horaLlegada}) | quedan: ${cola.tamanio()}`);
}

const llegada = turnos.map((turno) => turno.mascota);
console.log("Salen en el orden de llegada:", JSON.stringify(orden) === JSON.stringify(llegada));

console.log("Desencolar cola vacía:", cola.desencolar());
console.log("Estado válido | frente:", cola.frente, "| final:", cola.final, "| tamaño:", cola.tamanio());