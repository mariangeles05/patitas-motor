const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

const pesos = (valor) => "$" + valor.toLocaleString("es-CO");

const contarServicios = (categoria) => {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
};

const listarCatalogo = (categoria, nivel = 0) => {
    console.log(`${"  ".repeat(nivel)}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(`${"  ".repeat(nivel + 1)}- ${servicio.nombre}: ${pesos(servicio.precio)}`);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
};

const profundidad = (categoria) => {
    let masProfunda = 0;

    for (const subcategoria of categoria.subcategorias) {
        masProfunda = Math.max(masProfunda, profundidad(subcategoria));
    }

    return 1 + masProfunda;
};

const buscarServicio = (categoria, nombre) => {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
};

const rutaDeServicio = (categoria, nombre) => {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);
        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
};

const buscarCategoria = (categoria, nombre) => {
    if (categoria.nombre === nombre) {
        return categoria;
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrada = buscarCategoria(subcategoria, nombre);
        if (encontrada !== null) {
            return encontrada;
        }
    }

    return null;
};

const sumarServicios = (categoria) => {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
};

const precioPaquete = (categoria) => {
    return sumarServicios(categoria) * 0.9;
};

const serviciosEnRango = (categoria, min, max) => {
    const encontrados = categoria.servicios.filter((servicio) => servicio.precio >= min && servicio.precio <= max);

    for (const subcategoria of categoria.subcategorias) {
        encontrados.push(...serviciosEnRango(subcategoria, min, max));
    }

    return encontrados;
};
module.exports = {
  catalogo,
  pesos,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  buscarCategoria,
  sumarServicios,
  precioPaquete,
  serviciosEnRango,
};