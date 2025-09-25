// Archivo de prueba para verificar la implementación recursiva
// del cambio de monedas

// Cargar las clases (simulando el entorno del navegador)
const fs = require('fs');
const path = require('path');

// Leer el archivo de recursividad
const recursividadCode = fs.readFileSync(path.join(__dirname, 'js', 'recursividad.js'), 'utf8');

// Evaluar el código (cuidado: solo para pruebas)
eval(recursividadCode);

console.log("🧪 PRUEBAS DEL CAMBIO DE MONEDAS RECURSIVO\n");

try {
    // Prueba 1: Cambio simple
    console.log("📊 PRUEBA 1: Cambio de $127.50");
    const resultado1 = CalculadorCambioMonedas.calcularCambio(22.50, 150);
    console.log("Cambio:", resultado1.cambio);
    console.log("Total monedas:", resultado1.totalMonedas);
    console.log("Distribución:");
    resultado1.monedas.forEach(moneda => {
        if (moneda.cantidad > 0) {
            console.log(`  ${moneda.cantidad} × ${moneda.denominacion}`);
        }
    });
    console.log("\n" + "=".repeat(50) + "\n");

    // Prueba 2: Con trazado recursivo
    console.log("📊 PRUEBA 2: Proceso recursivo detallado");
    const proceso = CalculadorCambioMonedas.generarProceso(22.50, 150);
    proceso.forEach(paso => console.log(paso));

} catch (error) {
    console.error("❌ Error en la prueba:", error.message);
}