// tienda.js

// Arreglo de objetos (Catálogo de la tienda)
const productos = [
    { nombre: "Sartén de Hierro Fundido", precio: 120, categoria: "Batería" },
    { nombre: "Termómetro para Carne", precio: 25, categoria: "Utensilios" },
    { nombre: "Cuchillo de Chef Pro", precio: 150, categoria: "Cuchillería" },
    { nombre: "Tabla de Cortar de Bambú", precio: 40, categoria: "Utensilios" },
    { nombre: "Báscula Digital de Precisión", precio: 30, categoria: "Electrodomésticos" },
    { nombre: "Set de Cucharas Medidoras", precio: 15, categoria: "Utensilios" }
];

// 1. Usar filter() para productos que cuesten menos de $100
export const obtenerProductosEconomicos = () => {
    return productos.filter(producto => producto.precio < 100);
};

// 2. Usar sort() para ordenar alfabéticamente
export const ordenarProductosPorNombre = (listaProductos) => {
    // Usamos spread operator [...] para no mutar el arreglo original
    // localeCompare es la forma más segura de ordenar strings en JS
    return [...listaProductos].sort((a, b) => a.nombre.localeCompare(b.nombre));
};

// 3. Usar map() para extraer solo los nombres
export const extraerNombres = (listaProductos) => {
    return listaProductos.map(producto => producto.nombre);
};

// 4. (Opcional) Usar reduce() para saber el costo total de una lista de productos
export const calcularInversionTotal = (listaProductos) => {
    return listaProductos.reduce((total, producto) => total + producto.precio, 0);
};