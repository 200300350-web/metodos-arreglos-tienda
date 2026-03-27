// app.js
import { 
    obtenerProductosEconomicos, 
    ordenarProductosPorNombre, 
    extraerNombres, 
    calcularInversionTotal 
} from './tienda.js';

const iniciarApp = () => {
    console.log("--- 🏪 Procesando Datos de la Tienda ---\n");

    // Paso 1: Filtrar
    const productosBaratos = obtenerProductosEconomicos();
    console.log("1. Productos menores a $100 (filter):");
    console.table(productosBaratos); // console.table se ve increíble con arreglos de objetos

    // Paso 2: Ordenar
    const productosOrdenados = ordenarProductosPorNombre(productosBaratos);
    console.log("\n2. Productos ordenados alfabéticamente (sort):");
    console.table(productosOrdenados);

    // Paso 3: Mapear
    const soloNombres = extraerNombres(productosOrdenados);
    console.log("\n3. Lista solo con nombres (map):");
    console.log(soloNombres);

    // Paso 4: Reduce (El extra)
    const costoTotal = calcularInversionTotal(productosBaratos);
    console.log(`\n4. Costo total de llevar todos estos productos (reduce): $${costoTotal}`);
};

iniciarApp();