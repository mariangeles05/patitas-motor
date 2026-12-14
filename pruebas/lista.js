const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const { verificar, crearLista } = require("./ayudas.js");

let lista = crearLista([]);
lista.agregarAlFinal("A");
verificar("1. Final en lista vacía", lista, ["A"]);
console.log("      cabeza y cola son el mismo nodo:", lista.cabeza === lista.cola);

lista = crearLista(["A"]);
lista.agregarAlFinal("B");
verificar("2. Final en lista con un nodo", lista, ["A", "B"]);

lista = crearLista(["A", "B", "C"]);
lista.agregarAlFinal("D");
verificar("3. Final en lista con varios nodos", lista, ["A", "B", "C", "D"]);

lista = crearLista([]);
lista.agregarAlInicio("A");
verificar("4. Inicio en lista vacía", lista, ["A"]);
console.log("      cabeza y cola son el mismo nodo:", lista.cabeza === lista.cola);

lista = crearLista(["B"]);
lista.agregarAlInicio("A");
verificar("5. Inicio en lista con un nodo", lista, ["A", "B"]);

lista = crearLista(["B", "C", "D"]);
lista.agregarAlInicio("A");
verificar("6. Inicio en lista con varios nodos", lista, ["A", "B", "C", "D"]);

console.log("estaVacia() en lista nueva:", new ListaEnlazada().estaVacia());
console.log("estaVacia() con 4 nodos:", lista.estaVacia());