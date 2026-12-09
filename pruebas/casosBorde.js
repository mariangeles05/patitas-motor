const { verificar, crearLista } = require("./ayudas.js");

const es = (valor) => (dato) => dato === valor;

let lista = crearLista([]);
let resultado = lista.eliminar(es("A"));
verificar(`1. Eliminar en lista vacía (devuelve ${resultado})`, lista, []);

lista = crearLista(["A"]);
resultado = lista.eliminar(es("A"));
verificar(`2. Eliminar el único nodo (devuelve ${resultado})`, lista, []);

lista = crearLista(["A", "B", "C"]);
resultado = lista.eliminar(es("A"));
verificar(`3. Eliminar la cabeza (devuelve ${resultado})`, lista, ["B", "C"]);

lista = crearLista(["A", "B", "C"]);
resultado = lista.eliminar(es("C"));
verificar(`4. Eliminar la cola (devuelve ${resultado})`, lista, ["A", "B"]);
console.log("      la nueva cola apunta a null:", lista.cola.siguiente === null);

lista = crearLista(["A", "B", "C"]);
resultado = lista.eliminar(es("Z"));
verificar(`5. Eliminar algo que no existe (devuelve ${resultado})`, lista, ["A", "B", "C"]);

lista = crearLista(["A", "B", "C"]);
resultado = lista.insertarDespuesDe(es("C"), "D");
verificar(`6. Insertar después de la cola (devuelve ${resultado})`, lista, ["A", "B", "C", "D"]);

lista = crearLista(["A", "B", "C"]);
resultado = lista.eliminar(es("B"));
verificar(`7. Eliminar un nodo intermedio (devuelve ${resultado})`, lista, ["A", "C"]);

lista = crearLista(["A", "C"]);
resultado = lista.insertarDespuesDe(es("A"), "B");
verificar(`8. Insertar en medio (devuelve ${resultado})`, lista, ["A", "B", "C"]);

console.log("9. buscar('B'):", lista.buscar(es("B")), "| buscar('Z'):", lista.buscar(es("Z")));