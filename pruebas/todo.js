const Nodo = require("../src/estructuras/Nodo.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const Cola = require("../src/estructuras/Cola.js");
const Pila = require("../src/estructuras/Pila.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Recepcion = require("../src/dominio/Recepcion.js");
const Editor = require("../src/dominio/Editor.js");
const { catalogo, contarServicios, rutaDeServicio } = require("../src/dominio/catalogo.js");

const probar = (nombre, condicion) => console.log(`${condicion ? "OK   " : "FALLA"} ${nombre}`);

probar("Nodo: guarda el dato y siguiente empieza en null", new Nodo("A").dato === "A" && new Nodo("A").siguiente === null);

const lista = new ListaEnlazada();
["A", "B"].forEach((dato) => lista.agregarAlFinal(dato));
probar("ListaEnlazada: agrega en orden", lista.aArreglo().join() === "A,B");
lista.eliminar((dato) => dato === "B");
probar("ListaEnlazada (borde): eliminar la cola deja cola.siguiente en null", lista.cola.dato === "A" && lista.cola.siguiente === null);
probar("ListaEnlazada (borde): eliminar en lista vacía devuelve null", new ListaEnlazada().eliminar(() => true) === null);

const cola = new Cola();
["Lola", "Toby"].forEach((mascota) => cola.encolar(mascota));
probar("Cola: sale el primero que llegó", cola.desencolar() === "Lola");
probar("Cola (borde): desencolar vacía devuelve null", new Cola().desencolar() === null);

const pila = new Pila();
["A", "B"].forEach((dato) => pila.apilar(dato));
probar("Pila: sale el último que entró", pila.desapilar() === "B");
probar("Pila (borde): desapilar vacía devuelve null", new Pila().desapilar() === null);

const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { motivo: "Vacunación" });
probar("RegistroClinico: crea el historial", registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
probar("RegistroClinico (borde): mascota sin historial devuelve null", registro.obtenerHistorial("Nadie") === null);

const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
probar("Recepcion: la urgencia va primero", recepcion.llamarSiguiente().mascota === "Luna");
recepcion.llamarSiguiente();
probar("Recepcion (borde): sala vacía devuelve null", recepcion.llamarSiguiente() === null);

const editor = new Editor(new RegistroClinico());
editor.agregar("Lola", "A");
editor.deshacer();
editor.rehacer();
probar("Editor: deshacer y rehacer", editor.registro.obtenerHistorial("Lola").aArreglo().join() === "A");
editor.deshacer();
editor.agregar("Lola", "B");
probar("Editor (borde): rehacer después de una acción nueva no hace nada", editor.rehacer() === null);

probar("Catálogo: contarServicios = 9", contarServicios(catalogo) === 9);
probar("Catálogo (borde): servicio inexistente devuelve null", rutaDeServicio(catalogo, "Peluquería") === null);