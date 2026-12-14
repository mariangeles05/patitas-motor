const {
    catalogo,
    pesos,
    buscarServicio,
    rutaDeServicio,
    buscarCategoria,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/catalogo.js");

const mostrarServicio = (servicio) => (servicio === null ? null : `${servicio.nombre} ${pesos(servicio.precio)}`);
const mostrarRuta = (ruta) => (ruta === null ? null : ruta.join(" › "));

console.log("buscarServicio");
console.log("  primer nivel, 'Rabia':", mostrarServicio(buscarServicio(catalogo, "Rabia")));
console.log("  más profundo, 'Dermatología':", mostrarServicio(buscarServicio(catalogo, "Dermatología")));
console.log("  no existe, 'Peluquería':", mostrarServicio(buscarServicio(catalogo, "Peluquería")));

console.log("\nrutaDeServicio");
console.log("  primer nivel, 'Rabia':", mostrarRuta(rutaDeServicio(catalogo, "Rabia")));
console.log("  más profundo, 'Gata':", mostrarRuta(rutaDeServicio(catalogo, "Gata")));
console.log("  no existe, 'Peluquería':", mostrarRuta(rutaDeServicio(catalogo, "Peluquería")));

console.log("\nprecioPaquete");
console.log("  primer nivel, 'Vacunas':", pesos(precioPaquete(buscarCategoria(catalogo, "Vacunas"))), "(130.000 - 10 %)");
console.log("  con subniveles, 'Cirugías':", pesos(precioPaquete(buscarCategoria(catalogo, "Cirugías"))), "(780.000 - 10 %)");
console.log("  más profunda, 'Especializada':", pesos(precioPaquete(buscarCategoria(catalogo, "Especializada"))), "(240.000 - 10 %)");
console.log("  categoría vacía:", pesos(precioPaquete({ nombre: "Vacía", servicios: [], subcategorias: [] })));
console.log("  categoría que no existe, 'Peluquería':", buscarCategoria(catalogo, "Peluquería"));

console.log("\nserviciosEnRango");
const rango = serviciosEnRango(catalogo, 80000, 150000);
console.log(`  80.000 a 150.000 (${rango.length}):`, rango.map(mostrarServicio).join(", "));
console.log("  solo primer nivel, 40.000 a 50.000:", serviciosEnRango(catalogo, 40000, 50000).map(mostrarServicio).join(", "));
console.log("  solo el más profundo, 340.000 a 360.000:", serviciosEnRango(catalogo, 340000, 360000).map(mostrarServicio).join(", "));
console.log("  ninguno, 1 a 100:", serviciosEnRango(catalogo, 1, 100));