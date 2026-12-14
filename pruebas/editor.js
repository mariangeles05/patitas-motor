const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Editor = require("../src/dominio/Editor.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

const nombres = (datos) => `[${datos.map((dato) => dato.motivo || `${dato.tipo} ${dato.atencion.motivo}`).join(", ")}]`;

const mostrar = (paso, esperado) => {
    const historial = registro.obtenerHistorial("Lola").aArreglo().map((dato) => dato.motivo);
    const ok = JSON.stringify(historial) === JSON.stringify(esperado);
    console.log(
        `${ok ? "OK   " : "FALLA"} ${paso.padEnd(12)} | historial: [${historial.join(", ")}] | deshacer: ${nombres(editor.pilaDeshacer.aArreglo())} | rehacer: ${nombres(editor.pilaRehacer.aArreglo())}`
    );
};

console.log("Deshacer con la pila vacía:", editor.deshacer());
console.log("Rehacer con la pila vacía:", editor.rehacer());
console.log("Las pilas se leen desde el tope (izquierda)\n");

editor.agregar("Lola", A);
mostrar("1. agregar A", ["A"]);

editor.agregar("Lola", B);
mostrar("2. agregar B", ["A", "B"]);

editor.eliminar("Lola", (dato) => dato.motivo === "A");
mostrar("3. eliminar A", ["B"]);

editor.deshacer();
mostrar("4. deshacer", ["A", "B"]);

editor.deshacer();
mostrar("5. deshacer", ["A"]);

editor.rehacer();
mostrar("6. rehacer", ["A", "B"]);

editor.agregar("Lola", C);
mostrar("7. agregar C", ["A", "B", "C"]);

const resultado = editor.rehacer();
mostrar("8. rehacer", ["A", "B", "C"]);
console.log("\nEl último rehacer no hace nada, devuelve:", resultado);