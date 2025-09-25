// ============================================================================
// CLASES PARA EJERCICIOS DE RECURSIVIDAD - recursividad.js
// ============================================================================
// Este archivo contiene todas las clases que implementan los algoritmos
// recursivos usando Programación Orientada a Objetos (POO).
// 
// Estructura:
// 1. ValidadorNumerico - Validaciones centralizadas
// 2. CalculadorFactorial - Ejercicio 1: Factorial
// 3. GeneradorFibonacci - Ejercicio 2: Fibonacci
// 4. CalculadorMCD - Ejercicio 3: Máximo Común Divisor
// 5. CalculadorCambioMonedas - Ejercicio 4: Cambio de monedas
// 6. ResolvedorTorresHanoi - Ejercicio 5: Torres de Hanói
// 7. ResolvedorLaberinto - Ejercicio 6: Laberinto con backtracking
// 8. GeneradorCollatz - Ejercicio 7: Conjetura de Collatz
// ============================================================================

// ============================================================================
// CLASE BASE PARA VALIDACIONES NUMÉRICAS
// ============================================================================
// Esta clase centraliza todas las validaciones de entrada para evitar
// código duplicado y asegurar consistencia en el manejo de errores
class ValidadorNumerico {
    // --------------------------------------------------------------------------
    // VALIDACIÓN DE NÚMEROS DECIMALES
    // --------------------------------------------------------------------------
    /**
     * Valida que un valor sea un número decimal válido
     * @param {*} valor - El valor a validar (puede ser string, number, etc.)
     * @param {string} nombre - Nombre del campo para mensajes de error descriptivos
     * @returns {number} - El número validado y convertido
     * @throws {Error} - Si la validación falla con mensaje específico
     */
    static validarDecimal(valor, nombre = "valor") {
        // Verificar que el valor no esté vacío o sea null/undefined
        if (valor === null || valor === undefined || valor === "") {
            throw new Error(`${nombre} es requerido`);
        }
        
        // Intentar convertir a número
        const numero = Number(valor);
        // Verificar que sea un número válido y finito (no NaN, no Infinity)
        if (isNaN(numero) || !isFinite(numero)) {
            throw new Error(`${nombre} debe ser un número válido`);
        }
        
        return numero;
    }

    // --------------------------------------------------------------------------
    // VALIDACIÓN DE NÚMEROS ENTEROS CON RANGOS
    // --------------------------------------------------------------------------
    /**
     * Valida que un valor sea un número entero válido dentro de un rango
     * @param {*} valor - El valor a validar
     * @param {string} nombre - Nombre del campo para mensajes de error
     * @param {number} minimo - Valor mínimo permitido (opcional)
     * @param {number} maximo - Valor máximo permitido (opcional)
     * @returns {number} - El entero validado
     * @throws {Error} - Si la validación falla
     */
    static validarEntero(valor, nombre = "valor", minimo = null, maximo = null) {
        // Primero validar que sea un número válido
        const numero = this.validarDecimal(valor, nombre);
        
        // Verificar que sea un entero (sin decimales)
        if (!Number.isInteger(numero)) {
            throw new Error(`${nombre} debe ser un número entero`);
        }
        
        // Verificar rango mínimo si se especifica
        if (minimo !== null && numero < minimo) {
            throw new Error(`${nombre} debe ser mayor o igual a ${minimo}`);
        }
        
        // Verificar rango máximo si se especifica  
        if (maximo !== null && numero > maximo) {
            throw new Error(`${nombre} debe ser menor o igual a ${maximo}`);
        }
        
        return numero;
    }

    // --------------------------------------------------------------------------
    // VALIDACIÓN DE NÚMEROS POSITIVOS
    // --------------------------------------------------------------------------
    /**
     * Valida que un valor sea positivo o cero
     * @param {number} valor - El valor a validar (debe ser number ya validado)
     * @param {string} nombre - Nombre del campo para mensajes de error
     * @returns {number} - El número validado
     * @throws {Error} - Si el valor es negativo
     */
    static validarPositivo(valor, nombre = "valor") {
        // Verificar que no sea negativo
        if (valor < 0) {
            throw new Error(`${nombre} debe ser mayor o igual a cero`);
        }
        return valor;
    }
}

// ============================================================================
// EJERCICIO 1: FACTORIAL RECURSIVO
// ============================================================================
// Implementa el cálculo del factorial usando recursividad pura
// Formula: n! = n * (n-1)! donde 0! = 1! = 1
class CalculadorFactorial {
    // --------------------------------------------------------------------------
    // CÁLCULO FACTORIAL RECURSIVO
    // --------------------------------------------------------------------------
    /**
     * Calcula el factorial de un número usando recursividad pura
     * Formula matemática: n! = n * (n-1)! con casos base 0! = 1! = 1
     * @param {number} n - Número para calcular factorial (debe ser >= 0)
     * @returns {number} - El factorial de n
     * @throws {Error} - Si n es inválido (negativo o no entero)
     */
    static calcularFactorial(n) {
        // Validar que sea un entero no negativo
        const numero = ValidadorNumerico.validarEntero(n, "número");
        ValidadorNumerico.validarPositivo(numero, "número");
        
        // CASO BASE: 0! = 1 y 1! = 1 (detiene la recursión)
        if (numero === 0 || numero === 1) {
            return 1;
        }
        
        // CASO RECURSIVO: n! = n * (n-1)!
        // La función se llama a sí misma con un valor menor
        return numero * this.calcularFactorial(numero - 1);
    }

    // --------------------------------------------------------------------------
    // GENERADOR DE TRAZA DEL PROCESO RECURSIVO
    // --------------------------------------------------------------------------
    /**
     * Genera la traza completa del cálculo factorial para fines educativos
     * Muestra cada llamada recursiva y su resultado paso a paso
     * @param {number} n - Número para calcular factorial
     * @returns {string[]} - Array con los pasos del proceso recursivo
     */
    static generarProceso(n) {
        const pasos = []; // Array para almacenar cada paso
        
        // Función interna que genera la traza mientras calcula
        function factorialConPasos(num, nivel = 0) {
            // Indentación para mostrar el nivel de recursión visualmente
            const indentacion = "  ".repeat(nivel);
            
            // CASO BASE: mostrar que 0! = 1 o 1! = 1
            if (num === 0 || num === 1) {
                pasos.push(`${indentacion}factorial(${num}) = 1`);
                return 1;
            }
            
            // ANTES de la llamada recursiva: mostrar la descomposición
            pasos.push(`${indentacion}factorial(${num}) = ${num} * factorial(${num - 1})`);
            
            // Llamada recursiva con mayor nivel de indentación
            const resultado = factorialConPasos(num - 1, nivel + 1);
            
            // DESPUÉS de la llamada recursiva: mostrar el cálculo final
            pasos.push(`${indentacion}factorial(${num}) = ${num} * ${resultado} = ${num * resultado}`);
            
            return num * resultado;
        }
        
        // Iniciar la traza desde n
        factorialConPasos(n);
        return pasos;
    }
}

// ============================================================================
// EJERCICIO 2: FIBONACCI RECURSIVO CON MEMOIZACIÓN
// ============================================================================
// Implementa la serie de Fibonacci usando recursividad optimizada
// Formula: F(n) = F(n-1) + F(n-2) donde F(0) = 0, F(1) = 1
// Usa memoización para evitar recálculos y mejorar el rendimiento
class GeneradorFibonacci {
    // --------------------------------------------------------------------------
    // CÁLCULO FIBONACCI RECURSIVO OPTIMIZADO
    // --------------------------------------------------------------------------
    /**
     * Calcula el n-ésimo número de Fibonacci usando recursividad con memoización
     * La memoización evita recalcular valores ya computados, mejorando drasticamente
     * el rendimiento de O(2^n) a O(n)
     * @param {number} n - Posición en la serie Fibonacci (0, 1, 2, 3, ...)
     * @param {Map} memo - Mapa para memoización (cache de resultados)
     * @returns {number} - El n-ésimo número de Fibonacci
     */
    static fibonacci(n, memo = new Map()) {
        // Validar que sea un entero no negativo
        const numero = ValidadorNumerico.validarEntero(n, "posición");
        ValidadorNumerico.validarPositivo(numero, "posición");
        
        // CASOS BASE: F(0) = 0, F(1) = 1 (detienen la recursión)
        if (numero <= 1) {
            return numero;
        }
        
        // OPTIMIZACIÓN: Verificar si ya calculamos este valor (memoización)
        if (memo.has(numero)) {
            return memo.get(numero); // Devolver valor guardado en cache
        }
        
        // CASO RECURSIVO: F(n) = F(n-1) + F(n-2)
        // Calcular ambos valores recursivamente
        const resultado = this.fibonacci(numero - 1, memo) + this.fibonacci(numero - 2, memo);
        
        // GUARDAR EN CACHE: almacenar resultado para futuros usos
        memo.set(numero, resultado);
        
        return resultado;
    }

    // --------------------------------------------------------------------------
    // GENERACIÓN DE SERIE COMPLETA
    // --------------------------------------------------------------------------
    /**
     * Genera una serie completa de n números Fibonacci
     * Útil para mostrar la secuencia completa de manera eficiente
     * @param {number} cantidad - Cantidad de números a generar (limitado a 50 por rendimiento)
     * @returns {number[]} - Array con la serie Fibonacci completa
     */
    static generarSerie(cantidad) {
        const cantidadValidada = ValidadorNumerico.validarEntero(cantidad, "cantidad", 1, 50);
        const serie = [];
        const memo = new Map(); // Memoización compartida para toda la serie
        
        // Generar cada número de la serie usando la función optimizada
        for (let i = 0; i < cantidadValidada; i++) {
            serie.push(this.fibonacci(i, memo));
        }
        
        return serie;
    }

    // --------------------------------------------------------------------------
    // GENERACIÓN CON TRAZADO EDUCATIVO
    // --------------------------------------------------------------------------
    /**
     * Genera la serie Fibonacci hasta una posición con trazado completo
     * Muestra paso a paso cómo se construye cada número para fines educativos
     * @param {number} hasta - Posición límite para generar la secuencia
     * @returns {string} - Trazado completo con explicación paso a paso
     */
    static fibonacciConTrazado(hasta) {
        let trazado = "=== GENERACIÓN FIBONACCI CON RECURSIÓN ===\n";
        trazado += `📊 Calculando serie hasta la posición ${hasta}:\n\n`;
        
        // Usar memoización compartida para toda la secuencia
        const memo = new Map();
        const secuencia = [];
        
        // Generar cada posición de la serie
        for (let i = 0; i <= hasta; i++) {
            const valor = this.fibonacci(i, memo);
            secuencia.push(valor);
            
            // Mostrar explicación según el caso
            if (i === 0) {
                trazado += `🔢 F(0) = 0 (caso base definido)\n`;
            } else if (i === 1) {
                trazado += `🔢 F(1) = 1 (caso base definido)\n`;
            } else {
                trazado += `🧮 F(${i}) = F(${i-1}) + F(${i-2}) = ${secuencia[i-1]} + ${secuencia[i-2]} = ${valor}\n`;
            }
        }
        
        // Mostrar resultado final
        trazado += `\n📋 Serie completa: [${secuencia.join(', ')}]\n`;
        trazado += `✅ Total de números generados: ${secuencia.length}`;
        
        return trazado;
    }
}

// ============================================================================
// EJERCICIO 3: MÁXIMO COMÚN DIVISOR (ALGORITMO DE EUCLIDES)
// ============================================================================
// Implementa el algoritmo de Euclides para encontrar el MCD usando recursividad
// Principio: MCD(a,b) = MCD(b, a mod b) hasta que b = 0
// Es uno de los algoritmos más antiguos conocidos (300 a.C.)
class CalculadorMCD {
    // --------------------------------------------------------------------------
    // CÁLCULO MCD RECURSIVO (ALGORITMO DE EUCLIDES)
    // --------------------------------------------------------------------------
    /**
     * Calcula el Máximo Común Divisor usando el algoritmo de Euclides recursivo
     * Este algoritmo es muy eficiente: O(log(min(a,b)))
     * Principio: MCD(a,b) = MCD(b, a mod b) hasta que b = 0
     * @param {number} a - Primer número entero
     * @param {number} b - Segundo número entero
     * @returns {number} - Máximo común divisor de a y b
     */
    static calcularMCD(a, b) {
        // Validar que sean números enteros
        const numeroA = ValidadorNumerico.validarEntero(a, "primer número");
        const numeroB = ValidadorNumerico.validarEntero(b, "segundo número");
        
        // Trabajar con valores absolutos (el MCD es siempre positivo)
        const absA = Math.abs(numeroA);
        const absB = Math.abs(numeroB);
        
        // CASO BASE: cuando b = 0, el MCD es a
        // Esto significa que a es divisible exactamente por el último resto no nulo
        if (absB === 0) {
            return absA;
        }
        
        // CASO RECURSIVO: MCD(a,b) = MCD(b, a mod b)
        // Aplicamos la propiedad fundamental del algoritmo de Euclides
        // El resto se convierte en el nuevo dividendo, y el divisor en el nuevo resto
        return this.calcularMCD(absB, absA % absB);
    }

    // --------------------------------------------------------------------------
    // GENERADOR DE PROCESO EDUCATIVO
    // --------------------------------------------------------------------------
    /**
     * Genera el proceso completo del algoritmo de Euclides paso a paso
     * Muestra cada división y resto para entender cómo funciona el algoritmo
     * @param {number} a - Primer número entero
     * @param {number} b - Segundo número entero
     * @returns {string[]} - Array con cada paso del algoritmo explicado
     */
    static generarProceso(a, b) {
        const pasos = []; // Array para almacenar cada paso del proceso
        const absA = Math.abs(a);
        const absB = Math.abs(b);
        
        // Función interna que genera la traza del algoritmo
        function mcdConPasos(x, y) {
            // CASO BASE: cuando y = 0, hemos encontrado el MCD
            if (y === 0) {
                pasos.push(`🎯 MCD(${x}, ${y}) = ${x} (caso base: el divisor es 0)`);
                return x;
            }
            
            // CASO RECURSIVO: aplicar fórmula de Euclides
            const residuo = x % y;
            pasos.push(`🔄 MCD(${x}, ${y}) = MCD(${y}, ${x} mod ${y}) = MCD(${y}, ${residuo})`);
            
            // Continuar con la recursión
            return mcdConPasos(y, residuo);
        }
        
        // Iniciar el proceso
        pasos.push(`📊 Calculando MCD(${absA}, ${absB}) usando el algoritmo de Euclides:`);
        mcdConPasos(absA, absB);
        
        return pasos;
    }
}

// ============================================================================
// EJERCICIO 4: CAMBIO DE MONEDAS (ALGORITMO CODICIOSO)
// ============================================================================
// Implementa el problema del cambio de monedas usando un algoritmo codicioso
// Encuentra la menor cantidad de monedas para dar un cambio específico
// Usa denominaciones reales del peso mexicano para mayor realismo
class CalculadorCambioMonedas {
    // --------------------------------------------------------------------------
    // CONFIGURACIÓN DE DENOMINACIONES MONETARIAS
    // --------------------------------------------------------------------------
    // Todas las denominaciones en centavos para evitar errores de punto flotante
    // JavaScript tiene problemas de precisión con decimales, por eso usamos enteros
    static denominaciones = [10000, 5000, 2000, 1000, 500, 100, 50, 20, 1]; // En centavos
    
    // Nombres legibles para mostrar al usuario
    static nombresMonedas = [
        "100 pesos",    // 10000 centavos
        "50 pesos",     // 5000 centavos
        "20 pesos",     // 2000 centavos
        "10 pesos",     // 1000 centavos
        "5 pesos",      // 500 centavos
        "1 peso",       // 100 centavos
        "50 centavos",  // 50 centavos
        "20 centavos",  // 20 centavos
        "1 centavo"     // 1 centavo
    ];

    // --------------------------------------------------------------------------
    // CALCULADORA PRINCIPAL DE CAMBIO
    // --------------------------------------------------------------------------
    /**
     * Calcula el cambio óptimo usando algoritmo codicioso (greedy)
     * El algoritmo codicioso toma la mayor denominación posible en cada paso
     * Garantiza la solución óptima para el sistema monetario mexicano
     * @param {number} costo - Costo del producto en pesos
     * @param {number} pagado - Dinero pagado por el cliente en pesos
     * @returns {Object} - Objeto detallado con el cambio y distribución de monedas
     */
    static calcularCambio(costo, pagado) {
        // Validar que las entradas sean números válidos y positivos
        const costoValidado = ValidadorNumerico.validarDecimal(costo, "costo del producto");
        const pagadoValidado = ValidadorNumerico.validarDecimal(pagado, "dinero pagado");
        
        ValidadorNumerico.validarPositivo(costoValidado, "costo del producto");
        ValidadorNumerico.validarPositivo(pagadoValidado, "dinero pagado");
        
        // Verificar que se haya pagado suficiente dinero
        if (pagadoValidado < costoValidado) {
            throw new Error("💰 Error: El dinero pagado debe ser mayor o igual al costo del producto");
        }
        
        // Calcular el cambio y convertir a centavos (para evitar errores de flotantes)
        const cambioEnPesos = pagadoValidado - costoValidado;
        const cambioEnCentavos = Math.round(cambioEnPesos * 100);
        
        // Caso especial: no hay cambio que dar
        if (cambioEnCentavos === 0) {
            return {
                cambio: 0,
                monedas: this.nombresMonedas.map(nombre => ({ denominacion: nombre, cantidad: 0 })),
                totalMonedas: 0
            };
        }
        
        // Aplicar el algoritmo recursivo para distribuir las monedas
        return this.distribuirMonedas(cambioEnCentavos);
    }

    // --------------------------------------------------------------------------
    // ALGORITMO RECURSIVO PARA DISTRIBUCIÓN DE MONEDAS
    // --------------------------------------------------------------------------
    /**
     * Distribuye el cambio usando recursividad pura con algoritmo codicioso
     * Implementa recursividad: procesa una denominación y llama recursivamente para el resto
     * Este enfoque demuestra cómo un problema iterativo se puede resolver recursivamente
     * @param {number} cantidadCentavos - Cantidad total a cambiar en centavos
     * @returns {Object} - Distribución detallada de monedas y estadísticas
     */
    static distribuirMonedas(cantidadCentavos) {
        // Estructura del resultado con toda la información necesaria
        const resultado = {
            cambio: cantidadCentavos / 100, // Cambio total en pesos
            monedas: [],                     // Array con cada denominación y cantidad
            totalMonedas: 0                  // Contador total de monedas físicas
        };
        
        // Función recursiva interna para procesar denominaciones
        const procesarDenominacion = (restante, indice) => {
            // CASO BASE: hemos procesado todas las denominaciones
            if (indice >= this.denominaciones.length) {
                return; // Terminar recursión
            }
            
            const denominacion = this.denominaciones[indice];
            
            // Calcular cuántas monedas de esta denominación podemos usar
            const cantidad = Math.floor(restante / denominacion);
            
            // Agregar esta denominación al resultado (aunque sea 0)
            resultado.monedas.push({
                denominacion: this.nombresMonedas[indice],
                cantidad: cantidad
            });
            
            // Actualizar contador total
            resultado.totalMonedas += cantidad;
            
            // CASO RECURSIVO: procesar la siguiente denominación con el resto
            const nuevoRestante = restante % denominacion;
            procesarDenominacion(nuevoRestante, indice + 1);
        };
        
        // Iniciar la recursión desde la primera denominación
        procesarDenominacion(cantidadCentavos, 0);
        
        return resultado;
    }

    // --------------------------------------------------------------------------
    // VERSIÓN RECURSIVA AVANZADA CON TRAZADO EDUCATIVO
    // --------------------------------------------------------------------------
    /**
     * Versión recursiva con trazado paso a paso para fines educativos
     * Muestra cómo la recursión procesa cada denominación
     * @param {number} cantidadCentavos - Cantidad a cambiar en centavos
     * @returns {Object} - Resultado con trazado del proceso recursivo
     */
    static distribuirMonedasConTrazado(cantidadCentavos) {
        const pasos = [];
        const monedas = [];
        let totalMonedas = 0;
        
        // Función recursiva con trazado
        function procesarConPasos(restante, indice, nivel = 0) {
            const indentacion = "  ".repeat(nivel);
            
            // CASO BASE: fin de denominaciones
            if (indice >= CalculadorCambioMonedas.denominaciones.length) {
                pasos.push(`${indentacion}✅ Recursión completada - todas las denominaciones procesadas`);
                return;
            }
            
            const denominacion = CalculadorCambioMonedas.denominaciones[indice];
            const nombreMoneda = CalculadorCambioMonedas.nombresMonedas[indice];
            
            // Calcular cantidad de monedas para esta denominación
            const cantidad = Math.floor(restante / denominacion);
            const nuevoRestante = restante % denominacion;
            
            // Registrar el paso
            pasos.push(`${indentacion}🪙 Procesando ${nombreMoneda} (${denominacion}¢):`);
            pasos.push(`${indentacion}   Restante: ${restante}¢ ÷ ${denominacion}¢ = ${cantidad} monedas`);
            pasos.push(`${indentacion}   Nuevo restante: ${restante}¢ % ${denominacion}¢ = ${nuevoRestante}¢`);
            
            // Agregar al resultado
            monedas.push({
                denominacion: nombreMoneda,
                cantidad: cantidad
            });
            totalMonedas += cantidad;
            
            // CASO RECURSIVO: continuar con la siguiente denominación
            if (nuevoRestante > 0 && indice + 1 < CalculadorCambioMonedas.denominaciones.length) {
                pasos.push(`${indentacion}🔄 Llamada recursiva para el restante ${nuevoRestante}¢`);
            }
            
            procesarConPasos(nuevoRestante, indice + 1, nivel + 1);
        }
        
        pasos.push(`📊 Iniciando distribución recursiva de ${cantidadCentavos}¢:`);
        procesarConPasos(cantidadCentavos, 0);
        
        return {
            cambio: cantidadCentavos / 100,
            monedas: monedas,
            totalMonedas: totalMonedas,
            trazado: pasos
        };
    }

    // --------------------------------------------------------------------------
    // MÉTODO PÚBLICO PARA GENERAR PROCESO EDUCATIVO
    // --------------------------------------------------------------------------
    /**
     * Genera el proceso completo del cambio de monedas con explicación paso a paso
     * Útil para mostrar cómo funciona la recursividad en este problema
     * @param {number} costo - Costo del producto en pesos
     * @param {number} pagado - Dinero pagado en pesos
     * @returns {string[]} - Array con los pasos del proceso recursivo
     */
    static generarProceso(costo, pagado) {
        // Validar y calcular cambio
        const costoValidado = ValidadorNumerico.validarDecimal(costo, "costo del producto");
        const pagadoValidado = ValidadorNumerico.validarDecimal(pagado, "dinero pagado");
        
        if (pagadoValidado < costoValidado) {
            throw new Error("💰 Error: El dinero pagado debe ser mayor o igual al costo");
        }
        
        const cambioEnPesos = pagadoValidado - costoValidado;
        const cambioEnCentavos = Math.round(cambioEnPesos * 100);
        
        if (cambioEnCentavos === 0) {
            return ["✅ No hay cambio que devolver - pago exacto"];
        }
        
        // Generar el trazado recursivo
        const resultado = this.distribuirMonedasConTrazado(cambioEnCentavos);
        
        // Agregar resumen al final
        const resumen = [
            "",
            "📋 RESUMEN DEL CAMBIO RECURSIVO:",
            `💰 Cambio total: $${resultado.cambio.toFixed(2)}`,
            `🪙 Total de monedas físicas: ${resultado.totalMonedas}`,
            "",
            "📦 Distribución final:"
        ];
        
        resultado.monedas.forEach(moneda => {
            if (moneda.cantidad > 0) {
                resumen.push(`   ${moneda.cantidad} × ${moneda.denominacion}`);
            }
        });
        
        return [...resultado.trazado, ...resumen];
    }
}

// Clase para el ejercicio de Torres de Hanói
class ResolvedorTorresHanoi {
    /**
     * Resuelve las Torres de Hanói y genera la lista de movimientos
     * @param {number} numDiscos - Número de discos
     * @param {string} origen - Torre origen (por defecto 'A')
     * @param {string} destino - Torre destino (por defecto 'C')
     * @param {string} auxiliar - Torre auxiliar (por defecto 'B')
     * @returns {Object} - Objeto con movimientos y estadísticas
     */
    static resolver(numDiscos, origen = 'A', destino = 'C', auxiliar = 'B') {
        // Validar entrada
        const discos = ValidadorNumerico.validarEntero(numDiscos, "número de discos", 1, 10);
        
        const movimientos = [];
        
        // Función recursiva para resolver las torres
        function moverTorres(n, desde, hacia, aux) {
            if (n === 1) {
                // Caso base: mover un solo disco
                movimientos.push({
                    disco: 1,
                    desde: desde,
                    hacia: hacia,
                    descripcion: `Mover disco ${n} de ${desde} a ${hacia}`
                });
                return;
            }
            
            // Paso 1: Mover n-1 discos de origen a auxiliar
            moverTorres(n - 1, desde, aux, hacia);
            
            // Paso 2: Mover el disco más grande de origen a destino
            movimientos.push({
                disco: n,
                desde: desde,
                hacia: hacia,
                descripcion: `Mover disco ${n} de ${desde} a ${hacia}`
            });
            
            // Paso 3: Mover n-1 discos de auxiliar a destino
            moverTorres(n - 1, aux, hacia, desde);
        }
        
        moverTorres(discos, origen, destino, auxiliar);
        
        return {
            numDiscos: discos,
            movimientos: movimientos,
            totalMovimientos: movimientos.length,
            movimientosMinimos: Math.pow(2, discos) - 1
        };
    }

    /**
     * Genera explicación del algoritmo
     * @param {number} numDiscos - Número de discos
     * @returns {string[]} - Explicación paso a paso
     */
    static generarExplicacion(numDiscos) {
        const explicacion = [
            `=== Torres de Hanói con ${numDiscos} disco(s) ===`,
            "",
            "Reglas:",
            "1. Solo se puede mover un disco a la vez",
            "2. Un disco grande no puede estar sobre uno más pequeño", 
            "3. Solo se puede mover el disco superior de cada torre",
            "",
            "Algoritmo recursivo:",
            "1. Mover n-1 discos a la torre auxiliar",
            "2. Mover el disco más grande a la torre destino",
            "3. Mover los n-1 discos de la auxiliar al destino",
            "",
            `Número mínimo de movimientos: ${Math.pow(2, numDiscos) - 1}`,
            ""
        ];
        
        return explicacion;
    }
}

// Clase para el ejercicio del Laberinto con Backtracking
class ResolvedorLaberinto {
    /**
     * Genera un laberinto aleatorio
     * @param {number} tamaño - Tamaño del laberinto (NxN)
     * @param {number} porcentajeObstaculos - Porcentaje de obstáculos (0-100)
     * @returns {Object} - Laberinto generado con matriz y posiciones
     */
    static generarLaberinto(tamaño, porcentajeObstaculos) {
        const tamañoValidado = ValidadorNumerico.validarEntero(tamaño, "tamaño", 3, 15);
        const porcentajeValidado = ValidadorNumerico.validarEntero(porcentajeObstaculos, "porcentaje", 0, 70);
        
        // Crear matriz vacía
        const matriz = Array(tamañoValidado).fill(null).map(() => Array(tamañoValidado).fill(0));
        
        // Definir posiciones fijas
        const inicio = { fila: 0, columna: 0 };
        const fin = { fila: tamañoValidado - 1, columna: tamañoValidado - 1 };
        
        // Marcar inicio y fin
        matriz[inicio.fila][inicio.columna] = 'S'; // Start
        matriz[fin.fila][fin.columna] = 'E'; // End
        
        // Generar obstáculos aleatorios
        const totalCeldas = tamañoValidado * tamañoValidado - 2; // Excluyendo inicio y fin
        const numObstaculos = Math.floor((totalCeldas * porcentajeValidado) / 100);
        let obstaculosColocados = 0;
        
        while (obstaculosColocados < numObstaculos) {
            const fila = Math.floor(Math.random() * tamañoValidado);
            const columna = Math.floor(Math.random() * tamañoValidado);
            
            // No colocar obstáculos en inicio, fin, o donde ya hay uno
            if (matriz[fila][columna] === 0) {
                matriz[fila][columna] = 1; // Obstáculo
                obstaculosColocados++;
            }
        }
        
        return {
            matriz,
            tamaño: tamañoValidado,
            inicio,
            fin,
            obstaculos: obstaculosColocados
        };
    }

    /**
     * Resuelve el laberinto usando backtracking recursivo
     * @param {Object} laberinto - Laberinto generado
     * @returns {Object} - Resultado con camino y estadísticas
     */
    static resolverLaberinto(laberinto) {
        const { matriz, tamaño, inicio, fin } = laberinto;
        
        // Crear matrices para el camino y visitados
        const camino = Array(tamaño).fill(null).map(() => Array(tamaño).fill(false));
        const visitados = Array(tamaño).fill(null).map(() => Array(tamaño).fill(false));
        const secuenciaCamino = [];
        const celdasVisitadas = [];
        
        // Variables para estadísticas
        let pasos = 0;
        let backtrackings = 0;
        
        /**
         * Función recursiva de backtracking
         * @param {number} fila - Fila actual
         * @param {number} columna - Columna actual
         * @returns {boolean} - True si encontró solución
         */
        function backtrack(fila, columna) {
            pasos++;
            
            // Verificar límites y obstáculos
            if (fila < 0 || fila >= tamaño || columna < 0 || columna >= tamaño) {
                return false;
            }
            
            if (matriz[fila][columna] === 1 || visitados[fila][columna]) {
                return false;
            }
            
            // Marcar como visitado
            visitados[fila][columna] = true;
            celdasVisitadas.push({ fila, columna });
            camino[fila][columna] = true;
            secuenciaCamino.push({ fila, columna, accion: 'avanzar' });
            
            // ¿Llegamos al destino?
            if (fila === fin.fila && columna === fin.columna) {
                return true;
            }
            
            // Explorar las 4 direcciones (arriba, derecha, abajo, izquierda)
            const direcciones = [
                { df: -1, dc: 0, nombre: 'arriba' },
                { df: 0, dc: 1, nombre: 'derecha' },
                { df: 1, dc: 0, nombre: 'abajo' },
                { df: 0, dc: -1, nombre: 'izquierda' }
            ];
            
            for (const dir of direcciones) {
                const nuevaFila = fila + dir.df;
                const nuevaColumna = columna + dir.dc;
                
                if (backtrack(nuevaFila, nuevaColumna)) {
                    return true; // Encontró solución
                }
            }
            
            // Backtracking: deshacer el movimiento
            camino[fila][columna] = false;
            secuenciaCamino.push({ fila, columna, accion: 'retroceder' });
            backtrackings++;
            
            return false;
        }
        
        // Iniciar la búsqueda
        const solucionEncontrada = backtrack(inicio.fila, inicio.columna);
        
        return {
            solucionEncontrada,
            camino,
            visitados,
            secuenciaCamino,
            celdasVisitadas,
            estadisticas: {
                pasos,
                backtrackings,
                celdasExploradas: celdasVisitadas.length,
                longitudCamino: solucionEncontrada ? secuenciaCamino.filter(s => s.accion === 'avanzar').length : 0
            }
        };
    }
}

// Clase para el ejercicio de la Conjetura de Collatz
class GeneradorCollatz {
    /**
     * Genera la secuencia de Collatz para un número usando recursividad
     * @param {number} n - Número inicial
     * @param {Array} secuencia - Array para almacenar la secuencia (uso interno)
     * @returns {Array} - Secuencia completa hasta llegar a 1
     */
    static generarSecuencia(n, secuencia = []) {
        // Validar entrada
        const numero = ValidadorNumerico.validarEntero(n, "número inicial", 1, 100000);
        
        // Agregar el número actual a la secuencia
        secuencia.push(numero);
        
        // Caso base: llegamos a 1
        if (numero === 1) {
            return secuencia;
        }
        
        // Aplicar las reglas de Collatz recursivamente
        if (numero % 2 === 0) {
            // Si es par: n/2
            return this.generarSecuencia(Math.floor(numero / 2), secuencia);
        } else {
            // Si es impar: 3n + 1
            return this.generarSecuencia(3 * numero + 1, secuencia);
        }
    }

    /**
     * Analiza estadísticas de una secuencia de Collatz
     * @param {number} numeroInicial - Número inicial
     * @returns {Object} - Estadísticas detalladas
     */
    static analizarSecuencia(numeroInicial) {
        const secuencia = this.generarSecuencia(numeroInicial);
        
        const estadisticas = {
            numeroInicial,
            secuencia,
            longitudSecuencia: secuencia.length,
            numeroMaximo: Math.max(...secuencia),
            numerosParesCount: secuencia.filter(n => n % 2 === 0).length,
            numerosImparesCount: secuencia.filter(n => n % 2 !== 0).length,
            pasosPorOperacion: {
                divisiones: 0,
                multiplicaciones: 0
            }
        };
        
        // Analizar operaciones
        for (let i = 0; i < secuencia.length - 1; i++) {
            const actual = secuencia[i];
            const siguiente = secuencia[i + 1];
            
            if (actual % 2 === 0) {
                estadisticas.pasosPorOperacion.divisiones++;
            } else {
                estadisticas.pasosPorOperacion.multiplicaciones++;
            }
        }
        
        // Calcular posición del máximo
        estadisticas.posicionMaximo = secuencia.indexOf(estadisticas.numeroMaximo) + 1;
        
        // Tiempo de vuelo (pasos hasta llegar a 1)
        estadisticas.tiempoVuelo = estadisticas.longitudSecuencia - 1;
        
        // Altura máxima alcanzada
        estadisticas.alturaMaxima = estadisticas.numeroMaximo;
        
        return estadisticas;
    }

    /**
     * Compara múltiples números y sus secuencias de Collatz
     * @param {Array} numeros - Array de números a comparar
     * @returns {Object} - Comparación detallada
     */
    static compararSecuencias(numeros) {
        const analisis = numeros.map(n => this.analizarSecuencia(n));
        
        const comparacion = {
            analisisIndividuales: analisis,
            estadisticasGlobales: {
                secuenciaMasLarga: null,
                numeroConMayorMaximo: null,
                promedioLongitud: 0,
                promedioMaximo: 0
            }
        };
        
        // Encontrar estadísticas globales
        let maxLongitud = 0;
        let maxAltura = 0;
        let sumaLongitudes = 0;
        let sumaMaximos = 0;
        
        for (const analisis of analisis) {
            sumaLongitudes += analisis.longitudSecuencia;
            sumaMaximos += analisis.numeroMaximo;
            
            if (analisis.longitudSecuencia > maxLongitud) {
                maxLongitud = analisis.longitudSecuencia;
                comparacion.estadisticasGlobales.secuenciaMasLarga = analisis;
            }
            
            if (analisis.numeroMaximo > maxAltura) {
                maxAltura = analisis.numeroMaximo;
                comparacion.estadisticasGlobales.numeroConMayorMaximo = analisis;
            }
        }
        
        comparacion.estadisticasGlobales.promedioLongitud = Math.round(sumaLongitudes / analisis.length);
        comparacion.estadisticasGlobales.promedioMaximo = Math.round(sumaMaximos / analisis.length);
        
        return comparacion;
    }

    /**
     * Genera una explicación del algoritmo de Collatz
     * @param {number} numero - Número de ejemplo
     * @returns {Array} - Explicación paso a paso
     */
    static generarExplicacion(numero) {
        const explicacion = [
            `=== Conjetura de Collatz para n=${numero} ===`,
            "",
            "La Conjetura de Collatz (también conocida como 3n+1) establece:",
            "",
            "Reglas:",
            "• Si n es par → n/2",
            "• Si n es impar → 3n+1", 
            "• Continúa hasta llegar a 1",
            "",
            "La conjetura dice que TODOS los números positivos",
            "eventualmente llegan a 1, pero aún no se ha demostrado.",
            "",
            "Datos curiosos:",
            "• Propuesta por Lothar Collatz en 1937",
            "• Verificada para números hasta 2^68",
            "• Considerado uno de los problemas no resueltos más famosos",
            ""
        ];
        
        return explicacion;
    }
}

// Exportar las clases para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ValidadorNumerico,
        CalculadorFactorial,
        GeneradorFibonacci,
        CalculadorMCD,
        CalculadorCambioMonedas,
        ResolvedorTorresHanoi,
        ResolvedorLaberinto,
        GeneradorCollatz
    };
}