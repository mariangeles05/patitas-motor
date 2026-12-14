const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/dominio/catalogo.js");

listarCatalogo(catalogo);

console.log("\nCatálogo original");
console.log("contarServicios:", contarServicios(catalogo), "(esperado 9)");
console.log("profundidad:", profundidad(catalogo), "(esperado 3)");

const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen de fondo de ojo", precio: 95000 }],
    subcategorias: [],
});

console.log("\nCon Oftalmología dentro de Especializada (sin cambiar el código)");
console.log("contarServicios:", contarServicios(catalogo), "(esperado 10)");
console.log("profundidad:", profundidad(catalogo), "(esperado 4)");
listarCatalogo(catalogo.subcategorias[0]);