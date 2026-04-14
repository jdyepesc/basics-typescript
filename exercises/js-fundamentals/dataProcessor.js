/**
 * Ejercicios de JS: Dominio de ES6+ (Async, Promesas, Closures)
 * Este script contiene tres módulos de ejemplo para practicar conceptos clave de JS moderno.
 */

// --- EJERCICIO 1: MANEJO ASÍNCRONO CON PROMESA.ALL (Paralelismo) ---
/**
 * Simula la obtención de datos de diferentes APIs.
 * Usa Promise.all para manejar múltiples llamadas asíncronas de forma paralela y garantizar que todas completen
 * para que la función pueda retornar el resultado consolidado.
 * @param {string[]} endpoints - Array de endpoints simulados.
 * @returns {Promise<string[]>} - Una promesa que resuelve con un array de resultados.
 */
function fetchAllDataParallel(endpoints) {
    console.log("--- EJERCICIO 1: FETCH ASÍNCRONO ---");

    // Mapeamos cada endpoint a una promesa simulada.
    const promises = endpoints.map(endpoint => {
        // Simula una llamada de red con un retraso aleatorio.
        return new Promise(resolve => {
            const delay = Math.floor(Math.random() * 1500) + 500;
            console.log(`[Simulando] Solicitando ${endpoint} con retraso de ${delay}ms...`);
            setTimeout(() => {
                resolve(`Datos obtenidos de ${endpoint}`);
            }, delay);
        });
    });

    console.log("Todas las solicitudes han sido lanzadas. Esperando a que se completen en paralelo...");
    return Promise.all(promises);
}

// --- EJERCICIO 2: UTILIDAD CON CLOSURES (Mantenimiento de Estado) ---
/**
 * Crea un contador de eventos privado que solo puede ser incrementado
 * mediante la función retornada. Esto usa una closure para encapsular el estado.
 * @returns {(increment: number) => number} - La función que incrementa y retorna el valor.
 */
function crearContadorDeEventos() {
    let contadorPrivado = 0; // El estado encapsulado en la closure

    return function incrementar(increment = 1) {
        contadorPrivado += increment;
        return contadorPrivado;
    };
}

// --- EJERCICIO 3: MANIPULACIÓN AVANZADA DE ARRAYS (Async Reduce) ---
/**
 * Procesador de inventario. Utiliza array methods para calcular el stock total
 * y luego un procesamiento asíncrono.
 * @param {Array<{item: string, stock: number, isActive: boolean}>} items - Lista de objetos de inventario.
 * @returns {Promise<{totalItems: number, totalStock: number}>} - Promesa que resuelve con el resumen del inventario.
 */
async function procesarInventarioAsync(items) {
    console.log("\n--- EJERCICIO 3: ARRAYS Y ASYNC (REDUCE) ---");

    // 1. FILTRAR y MAPEAR (Sincrónico)
    const itemsActivos = items.filter(item => item.isActive).map(item => ({
        ...item,
        stockInfo: `SKU-${item.item.replace(/\s/g, '-')}` // Simula la generación de un ID de inventario
    }));

    // 2. REDUCIR (Sincrónico)
    const totalItems = itemsActivos.reduce((acc, current) => acc + 1, 0);
    const totalStock = itemsActivos.reduce((acc, current) => acc + current.stock, 0);

    // 3. SIMULACIÓN ASÍNCRONA (Manejo final)
    await new Promise(resolve => setTimeout(resolve, 500)); // Pausa simulada

    return {
        totalItems: totalItems,
        totalStock: totalStock
    };
}

// --- FUNCIÓN MAIN DE EJECUCIÓN ---
async function runExercises() {
    console.log("===========================================================");
    console.log("🚀 EJECUCIÓN DE EJERCICIOS DE JS FUNDAMENTALES");
    console.log("===========================================================\n");

    // 1. Ejecutar Ejercicio 1: Promesas
    const endpoints = ["users/api/v1", "products/api/v2", "orders/api/v3"];
    try {
        const results = await fetchAllDataParallel(endpoints);
        console.log("\n✅ EJERCICIO 1 COMPLETO: Todos los datos se obtuvieron con éxito:");
        results.forEach(r => console.log(`- ${r}`));
    } catch (error) {
        console.error("\n❌ EJERCICIO 1 FALLIDO:", error);
    }

    console.log("\n===========================================================");

    // 2. Ejecutar Ejercicio 2: Closures
    console.log("🧠 EJERCICIO 2: UTILIDAD DE CLOSURES (Contador de Eventos)");
    const contador = crearContadorDeEventos();
    console.log(`1er evento: ${contador(1)}`);
    console.log(`2do evento: ${contador(5)}`); // Incrementamos 5
    console.log(`3er evento: ${contador(2)}`); // El estado sigue siendo 7
    console.log("✅ EJERCICIO 2 COMPLETO: El estado de 'contadorPrivado' se mantuvo encapsulado.");

    console.log("\n===========================================================");

    // 3. Ejecutar Ejercicio 3: Arrays y Async/Await
    const inventario = [
        { item: "Laptop X1", stock: 15, isActive: true },
        { item: "Mousepad G", stock: 50, isActive: true },
        { item: "Monitor 4K", stock: 0, isActive: false }, // Desactivado
        { item: "Webcam Ultra", stock: 22, isActive: true }
    ];
    try {
        const resumen = await procesarInventarioAsync(inventario);
        console.log("\n✅ EJERCICIO 3 COMPLETO: Resumen de Inventario:");
        console.log(`   Total de Ítems Activos: ${resumen.totalItems}`);
        console.log(`   Total de Stock: ${resumen.totalStock}`);
    } catch (error) {
        console.error("\n❌ EJERCICIO 3 FALLIDO:", error);
    }
}

// Ejecución principal
runExercises();