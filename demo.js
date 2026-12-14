const {
    catalogo,
    pesos,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    buscarCategoria,
    precioPaquete,
} = require("./src/dominio/catalogo.js");
const { simularManana, imprimirReporte, imprimirHistoriales } = require("./src/simulacion.js");

const seccion = (numero, titulo) => console.log(`\n========== ${numero}. ${titulo} ==========`);

console.log("MOTOR PATITAS v1.0 · Demostración");

seccion(1, "Catálogo de servicios");
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)} | Niveles: ${profundidad(catalogo)}`);

seccion(2, "Simulación de la mañana con urgencias");
const { registro, editor, atenciones, correccion } = simularManana();
imprimirReporte(atenciones);

seccion(3, "Corrección con deshacer y rehacer");
correccion.forEach((linea) => console.log(linea));
const nala = registro.obtenerHistorial("Nala");
editor.deshacer();
console.log(`\nDeshacer quita la última atención de Nala: ${nala.obtenerTamanio()} atenciones`);
editor.rehacer();
console.log(`Rehacer la vuelve a registrar: ${nala.obtenerTamanio()} atención`);

seccion(4, "Historiales finales");
imprimirHistoriales(registro, atenciones);

seccion(5, "Búsqueda de un servicio, ruta y paquete");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const categoria = buscarCategoria(catalogo, ruta[1]);
console.log(`Servicio: ${servicio.nombre} ${pesos(servicio.precio)}`);
console.log(`Ruta: ${ruta.join(" › ")}`);
console.log(`Paquete de ${categoria.nombre}: ${pesos(precioPaquete(categoria))} (10 % de descuento)`);