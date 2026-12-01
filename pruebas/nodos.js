const attention = require("../src/Nodo.js");

const attention1 = new attention("02/02", "Vacunación", "Dr. Rios", 85000);
const attention2 = new attention("15/03", "Control de peso", "Dra. Gómez", 40000);
const attention3 = new attention("20/05", "Limpieza dental ", "Dr. Rios", 150000);

attention1.siguientes = attention2;
attention2.siguientes = attention3;
attention3.siguientes = null;

console.log("Lista de atenciones:",attention1);

