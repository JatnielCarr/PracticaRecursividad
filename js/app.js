/**
 * Controlador principal de la aplicación
 * Maneja la navegación y la interacción con la UI
 */

class ControladorAplicacion {
    constructor() {
        this.vistaActual = 'inicio';
        this.inicializar();
    }

    inicializar() {
        this.configurarNavegacion();
        this.configurarEventosEjercicios();
        this.mostrarVista('inicio');
    }

    /**
     * Configura la navegación lateral y las tarjetas de ejercicios
     */
    configurarNavegacion() {
        // Navegación lateral
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const ejercicio = item.dataset.exercise;
                this.navegarA(ejercicio);
            });
        });

        // Tarjetas de ejercicios en la vista de inicio
        document.querySelectorAll('.exercise-card').forEach(card => {
            card.addEventListener('click', () => {
                const ejercicio = card.dataset.exercise;
                this.navegarA(ejercicio);
            });
        });
    }

    /**
     * Configura los event listeners para todos los ejercicios
     */
    configurarEventosEjercicios() {
        // Ejercicio 1: Factorial
        const btnFactorial = document.getElementById('btnCalcularFactorial');
        if (btnFactorial) {
            btnFactorial.addEventListener('click', () => this.ejecutarFactorial());
        }

        // Ejercicio 2: Fibonacci
        const btnFibonacci = document.getElementById('btnCalcularFibonacci');
        if (btnFibonacci) {
            btnFibonacci.addEventListener('click', () => this.ejecutarFibonacci());
        }

        // Ejercicio 3: MCD
        const btnMCD = document.getElementById('btnCalcularMCD');
        if (btnMCD) {
            btnMCD.addEventListener('click', () => this.ejecutarMCD());
        }

        // Ejercicio 4: Cambio de Monedas
        const btnCambio = document.getElementById('btnCalcularCambio');
        if (btnCambio) {
            btnCambio.addEventListener('click', () => this.ejecutarCambioMonedas());
        }

        // Ejercicio 5: Torres de Hanói
        const btnHanoi = document.getElementById('btnResolverHanoi');
        if (btnHanoi) {
            btnHanoi.addEventListener('click', () => this.ejecutarTorresHanoi());
        }

        // Ejercicio 6: Laberinto
        const btnGenerarLaberinto = document.getElementById('btnGenerarLaberinto');
        const btnResolverLaberinto = document.getElementById('btnResolverLaberinto');
        if (btnGenerarLaberinto) {
            btnGenerarLaberinto.addEventListener('click', () => this.generarLaberinto());
        }
        if (btnResolverLaberinto) {
            btnResolverLaberinto.addEventListener('click', () => this.resolverLaberinto());
        }

        // Ejercicio 7: Collatz
        const btnCollatz = document.getElementById('btnCalcularCollatz');
        const btnCompararCollatz = document.getElementById('btnCompararCollatz');
        if (btnCollatz) {
            btnCollatz.addEventListener('click', () => this.ejecutarCollatz());
        }
        if (btnCompararCollatz) {
            btnCompararCollatz.addEventListener('click', () => this.compararCollatz());
        }

        // Configurar eventos de Enter en los inputs
        this.configurarEventosEnter();
    }

    /**
     * Configura eventos de tecla Enter para ejecutar cálculos
     */
    configurarEventosEnter() {
        const inputs = {
            'txtNumeroFactorial': () => this.ejecutarFactorial(),
            'txtNumeroFibonacci': () => this.ejecutarFibonacci(),
            'txtNumero1MCD': () => this.ejecutarMCD(),
            'txtNumero2MCD': () => this.ejecutarMCD(),
            'txtCostoProducto': () => this.ejecutarCambioMonedas(),
            'txtDineroPagado': () => this.ejecutarCambioMonedas(),
            'txtNumeroDiscos': () => this.ejecutarTorresHanoi(),
            'txtNumeroCollatz': () => this.ejecutarCollatz()
        };

        Object.keys(inputs).forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        inputs[inputId]();
                    }
                });
            }
        });
    }

    /**
     * Navega a una vista específica
     * @param {string} vista - Nombre de la vista a mostrar
     */
    navegarA(vista) {
        this.mostrarVista(vista);
        this.actualizarNavegacionActiva(vista);
        this.vistaActual = vista;
    }

    /**
     * Muestra una vista específica y oculta las demás
     * @param {string} vista - Nombre de la vista a mostrar
     */
    mostrarVista(vista) {
        // Ocultar todas las vistas
        document.querySelectorAll('.exercise-view').forEach(view => {
            view.classList.remove('active');
        });

        // Mostrar la vista seleccionada
        const vistaElemento = document.getElementById(vista);
        if (vistaElemento) {
            vistaElemento.classList.add('active');
        }
    }

    /**
     * Actualiza el estado activo en la navegación
     * @param {string} vista - Vista actualmente activa
     */
    actualizarNavegacionActiva(vista) {
        // Remover clase active de todos los items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        // Agregar clase active al item seleccionado
        const itemActivo = document.querySelector(`[data-exercise="${vista}"]`);
        if (itemActivo) {
            itemActivo.classList.add('active');
        }
    }

    /**
     * Ejecuta el cálculo del factorial
     */
    ejecutarFactorial() {
        try {
            const input = document.getElementById('txtNumeroFactorial');
            const resultado = document.getElementById('resultadoFactorial');
            
            if (!input.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese un número');
                return;
            }

            const numero = Number(input.value);
            const factorial = CalculadorFactorial.calcularFactorial(numero);
            const proceso = CalculadorFactorial.generarProceso(numero);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Resultado</h3>
                    <p><strong>${numero}! = ${factorial.toLocaleString()}</strong></p>
                </div>
                <div class="proceso-recursivo">
                    <h4>Proceso recursivo:</h4>
                    ${proceso.map(paso => `<div>${paso}</div>`).join('')}
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoFactorial'), error.message);
        }
    }

    /**
     * Ejecuta la generación de la serie Fibonacci
     */
    ejecutarFibonacci() {
        try {
            const input = document.getElementById('txtNumeroFibonacci');
            const resultado = document.getElementById('resultadoFibonacci');
            
            if (!input.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese la cantidad de números');
                return;
            }

            const cantidad = Number(input.value);
            const serie = GeneradorFibonacci.generarSerie(cantidad);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Serie de Fibonacci</h3>
                    <p><strong>Primeros ${cantidad} números:</strong></p>
                </div>
                <div class="serie-fibonacci">
                    ${serie.map((num, index) => 
                        `<div class="numero-fibonacci" title="F(${index}) = ${num}">${num}</div>`
                    ).join('')}
                </div>
                <div class="proceso-recursivo">
                    <h4>Información:</h4>
                    <p>• Cada número es la suma de los dos anteriores</p>
                    <p>• F(0) = 0, F(1) = 1</p>
                    <p>• F(n) = F(n-1) + F(n-2) para n > 1</p>
                    <p>• Se utiliza memoización para optimizar el cálculo</p>
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoFibonacci'), error.message);
        }
    }

    /**
     * Ejecuta el cálculo del MCD
     */
    ejecutarMCD() {
        try {
            const input1 = document.getElementById('txtNumero1MCD');
            const input2 = document.getElementById('txtNumero2MCD');
            const resultado = document.getElementById('resultadoMCD');
            
            if (!input1.value.trim() || !input2.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese ambos números');
                return;
            }

            const numero1 = Number(input1.value);
            const numero2 = Number(input2.value);
            const mcd = CalculadorMCD.calcularMCD(numero1, numero2);
            const proceso = CalculadorMCD.generarProceso(numero1, numero2);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Resultado</h3>
                    <p><strong>MCD(${numero1}, ${numero2}) = ${mcd}</strong></p>
                </div>
                <div class="proceso-recursivo">
                    <h4>Algoritmo de Euclides:</h4>
                    ${proceso.map(paso => `<div>${paso}</div>`).join('')}
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoMCD'), error.message);
        }
    }

    /**
     * Ejecuta el cálculo de cambio de monedas
     */
    ejecutarCambioMonedas() {
        try {
            const inputCosto = document.getElementById('txtCostoProducto');
            const inputPagado = document.getElementById('txtDineroPagado');
            const resultado = document.getElementById('resultadoMonedas');
            
            if (!inputCosto.value.trim() || !inputPagado.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese el costo y el dinero pagado');
                return;
            }

            const costo = Number(inputCosto.value);
            const pagado = Number(inputPagado.value);
            const cambio = CalculadorCambioMonedas.calcularCambio(costo, pagado);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Cambio Calculado</h3>
                    <p><strong>Cambio total: $${cambio.cambio.toFixed(2)}</strong></p>
                    <p>Total de monedas: ${cambio.totalMonedas}</p>
                </div>
                <div class="proceso-recursivo">
                    <h4>Distribución de monedas (mínimo número de piezas):</h4>
                    ${cambio.monedas.map(moneda => `
                        <div class="moneda-item">
                            <span class="moneda-denominacion">${moneda.denominacion}</span>
                            <span class="moneda-cantidad">${moneda.cantidad}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoMonedas'), error.message);
        }
    }

    /**
     * Ejecuta la resolución de las Torres de Hanói
     */
    ejecutarTorresHanoi() {
        try {
            const input = document.getElementById('txtNumeroDiscos');
            const resultado = document.getElementById('resultadoHanoi');
            
            if (!input.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese el número de discos');
                return;
            }

            const numDiscos = Number(input.value);
            const solucion = ResolvedorTorresHanoi.resolver(numDiscos);
            const explicacion = ResolvedorTorresHanoi.generarExplicacion(numDiscos);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Torres de Hanói Resueltas</h3>
                    <p><strong>Discos: ${solucion.numDiscos}</strong></p>
                    <p><strong>Total de movimientos: ${solucion.totalMovimientos}</strong></p>
                    <p>Movimientos mínimos teóricos: ${solucion.movimientosMinimos}</p>
                </div>
                <div class="proceso-recursivo">
                    ${explicacion.map(linea => `<div>${linea}</div>`).join('')}
                </div>
                <div class="proceso-recursivo">
                    <h4>Secuencia de movimientos:</h4>
                    ${solucion.movimientos.map((mov, index) => `
                        <div class="movimiento-hanoi">
                            <span class="paso-numero">${index + 1}</span>
                            <span>${mov.descripcion}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoHanoi'), error.message);
        }
    }

    /**
     * Genera un laberinto aleatorio
     */
    generarLaberinto() {
        try {
            const selectTamaño = document.getElementById('selectTamanoLaberinto');
            const selectDificultad = document.getElementById('selectDificultadLaberinto');
            const btnResolver = document.getElementById('btnResolverLaberinto');
            const resultado = document.getElementById('resultadoLaberinto');
            
            const tamaño = Number(selectTamaño.value);
            const dificultad = Number(selectDificultad.value);
            
            this.laberintoActual = ResolvedorLaberinto.generarLaberinto(tamaño, dificultad);
            
            const html = this.renderizarLaberinto(this.laberintoActual);
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
            // Habilitar botón de resolver
            btnResolver.disabled = false;
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoLaberinto'), error.message);
        }
    }

    /**
     * Resuelve el laberinto usando backtracking
     */
    async resolverLaberinto() {
        if (!this.laberintoActual) {
            this.mostrarError(document.getElementById('resultadoLaberinto'), 'Primero genera un laberinto');
            return;
        }

        try {
            const btnResolver = document.getElementById('btnResolverLaberinto');
            btnResolver.disabled = true;
            btnResolver.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Resolviendo...';
            
            const solucion = ResolvedorLaberinto.resolverLaberinto(this.laberintoActual);
            
            let html = `
                <div class="resultado-${solucion.solucionEncontrada ? 'exitoso' : 'error'}">
                    <h3><i class="fas fa-${solucion.solucionEncontrada ? 'check-circle' : 'times-circle'}"></i> 
                    ${solucion.solucionEncontrada ? 'Laberinto Resuelto' : 'Sin Solución'}</h3>
                </div>
            `;
            
            if (solucion.solucionEncontrada) {
                html += this.renderizarLaberintoConSolucion(this.laberintoActual, solucion);
                html += `
                    <div class="estadisticas-collatz">
                        <div class="stat-item">
                            <div class="stat-label">Pasos Totales</div>
                            <div class="stat-value">${solucion.estadisticas.pasos}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Backtrackings</div>
                            <div class="stat-value">${solucion.estadisticas.backtrackings}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Celdas Exploradas</div>
                            <div class="stat-value">${solucion.estadisticas.celdasExploradas}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Longitud Camino</div>
                            <div class="stat-value">${solucion.estadisticas.longitudCamino}</div>
                        </div>
                    </div>
                `;
            } else {
                html += this.renderizarLaberinto(this.laberintoActual);
                html += `
                    <div class="proceso-recursivo">
                        <h4>Análisis:</h4>
                        <p>• No existe camino entre inicio y destino</p>
                        <p>• Celdas exploradas: ${solucion.estadisticas.celdasExploradas}</p>
                        <p>• Pasos realizados: ${solucion.estadisticas.pasos}</p>
                        <p>• Backtrackings: ${solucion.estadisticas.backtrackings}</p>
                    </div>
                `;
            }
            
            document.getElementById('resultadoLaberinto').innerHTML = html;
            
            // Restaurar botón
            btnResolver.disabled = false;
            btnResolver.innerHTML = '<i class="fas fa-play"></i> Resolver con Backtracking';
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoLaberinto'), error.message);
        }
    }

    /**
     * Renderiza el laberinto como HTML
     */
    renderizarLaberinto(laberinto) {
        const { matriz, tamaño, inicio, fin } = laberinto;
        
        let html = `
            <div class="laberinto-container">
                <div class="laberinto-grid" style="grid-template-columns: repeat(${tamaño}, 25px);">
        `;
        
        for (let fila = 0; fila < tamaño; fila++) {
            for (let col = 0; col < tamaño; col++) {
                const valor = matriz[fila][col];
                let clase = 'celda-laberinto ';
                let contenido = '';
                
                if (valor === 'S') {
                    clase += 'celda-inicio';
                    contenido = 'S';
                } else if (valor === 'E') {
                    clase += 'celda-fin';
                    contenido = 'E';
                } else if (valor === 1) {
                    clase += 'celda-obstaculo';
                    contenido = '█';
                } else {
                    clase += 'celda-libre';
                }
                
                html += `<div class="${clase}">${contenido}</div>`;
            }
        }
        
        html += `
                </div>
                <div style="text-align: center; margin-top: 10px;">
                    <strong>S</strong> = Inicio | <strong>E</strong> = Salida | <strong>█</strong> = Obstáculo
                </div>
            </div>
        `;
        
        return html;
    }

    /**
     * Renderiza el laberinto con la solución
     */
    renderizarLaberintoConSolucion(laberinto, solucion) {
        const { matriz, tamaño } = laberinto;
        const { camino, visitados } = solucion;
        
        let html = `
            <div class="laberinto-container">
                <div class="laberinto-grid" style="grid-template-columns: repeat(${tamaño}, 25px);">
        `;
        
        for (let fila = 0; fila < tamaño; fila++) {
            for (let col = 0; col < tamaño; col++) {
                const valor = matriz[fila][col];
                let clase = 'celda-laberinto ';
                let contenido = '';
                
                if (valor === 'S') {
                    clase += 'celda-inicio';
                    contenido = 'S';
                } else if (valor === 'E') {
                    clase += 'celda-fin';
                    contenido = 'E';
                } else if (valor === 1) {
                    clase += 'celda-obstaculo';
                    contenido = '█';
                } else if (camino[fila][col]) {
                    clase += 'celda-camino';
                    contenido = '●';
                } else if (visitados[fila][col]) {
                    clase += 'celda-visitada';
                    contenido = '·';
                } else {
                    clase += 'celda-libre';
                }
                
                html += `<div class="${clase}">${contenido}</div>`;
            }
        }
        
        html += `
                </div>
                <div style="text-align: center; margin-top: 10px;">
                    <strong>●</strong> = Camino solución | <strong>·</strong> = Explorado | 
                    <strong>S</strong> = Inicio | <strong>E</strong> = Salida
                </div>
            </div>
        `;
        
        return html;
    }

    /**
     * Ejecuta el cálculo de la secuencia de Collatz
     */
    ejecutarCollatz() {
        try {
            const input = document.getElementById('txtNumeroCollatz');
            const resultado = document.getElementById('resultadoCollatz');
            const mostrarPasos = document.getElementById('chkMostrarPasos').checked;
            
            if (!input.value.trim()) {
                this.mostrarError(resultado, 'Por favor, ingrese un número inicial');
                return;
            }

            const numero = Number(input.value);
            const analisis = GeneradorCollatz.analizarSecuencia(numero);
            const explicacion = GeneradorCollatz.generarExplicacion(numero);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-check-circle"></i> Secuencia de Collatz</h3>
                    <p><strong>Número inicial: ${analisis.numeroInicial}</strong></p>
                </div>
                
                <div class="estadisticas-collatz">
                    <div class="stat-item">
                        <div class="stat-label">Longitud</div>
                        <div class="stat-value">${analisis.longitudSecuencia}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Máximo</div>
                        <div class="stat-value">${analisis.numeroMaximo.toLocaleString()}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Números Pares</div>
                        <div class="stat-value">${analisis.numerosParesCount}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Números Impares</div>
                        <div class="stat-value">${analisis.numerosImparesCount}</div>
                    </div>
                </div>
            `;
            
            if (mostrarPasos && analisis.secuencia.length <= 200) {
                html += `
                    <div class="proceso-recursivo">
                        <h4>Secuencia completa:</h4>
                        <div class="secuencia-collatz">
                            ${analisis.secuencia.map((num, index) => 
                                `<div class="numero-collatz ${num === analisis.numeroMaximo ? 'maximo' : ''}" 
                                     title="Paso ${index + 1}: ${num}${num === analisis.numeroMaximo ? ' (máximo)' : ''}">
                                    ${num.toLocaleString()}
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                `;
            } else if (analisis.secuencia.length > 200) {
                html += `
                    <div class="proceso-recursivo">
                        <h4>Secuencia (primeros y últimos números):</h4>
                        <div class="secuencia-collatz">
                            ${analisis.secuencia.slice(0, 20).map(num => 
                                `<div class="numero-collatz">${num.toLocaleString()}</div>`
                            ).join('')}
                            <div class="numero-collatz" style="background: #95a5a6;">...</div>
                            ${analisis.secuencia.slice(-10).map(num => 
                                `<div class="numero-collatz">${num.toLocaleString()}</div>`
                            ).join('')}
                        </div>
                        <p style="text-align: center; margin-top: 10px;">
                            Secuencia muy larga (${analisis.longitudSecuencia} números). 
                            Use números menores para ver la secuencia completa.
                        </p>
                    </div>
                `;
            }
            
            html += `
                <div class="proceso-recursivo">
                    ${explicacion.map(linea => `<div>${linea}</div>`).join('')}
                </div>
            `;
            
            resultado.innerHTML = html;
            resultado.classList.add('loading');
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoCollatz'), error.message);
        }
    }

    /**
     * Compara múltiples secuencias de Collatz
     */
    compararCollatz() {
        try {
            // Generar números aleatorios para comparar
            const numeros = Array.from({length: 6}, () => Math.floor(Math.random() * 100) + 1);
            const comparacion = GeneradorCollatz.compararSecuencias(numeros);
            
            let html = `
                <div class="resultado-exitoso">
                    <h3><i class="fas fa-chart-bar"></i> Comparación de Secuencias</h3>
                    <p>Números analizados: ${numeros.join(', ')}</p>
                </div>
                
                <div class="estadisticas-collatz">
                    <div class="stat-item">
                        <div class="stat-label">Promedio Longitud</div>
                        <div class="stat-value">${comparacion.estadisticasGlobales.promedioLongitud}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Promedio Máximo</div>
                        <div class="stat-value">${comparacion.estadisticasGlobales.promedioMaximo.toLocaleString()}</div>
                    </div>
                </div>
                
                <div class="comparacion-collatz">
                    ${comparacion.analisisIndividuales.map(analisis => `
                        <div class="item-comparacion">
                            <div class="numero-inicial">${analisis.numeroInicial}</div>
                            <div><strong>Longitud:</strong> ${analisis.longitudSecuencia}</div>
                            <div><strong>Máximo:</strong> ${analisis.numeroMaximo.toLocaleString()}</div>
                            <div><strong>Pos. Máx.:</strong> ${analisis.posicionMaximo}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="proceso-recursivo">
                    <h4>Récords en esta comparación:</h4>
                    <p><strong>Secuencia más larga:</strong> ${comparacion.estadisticasGlobales.secuenciaMasLarga.numeroInicial} 
                       (${comparacion.estadisticasGlobales.secuenciaMasLarga.longitudSecuencia} pasos)</p>
                    <p><strong>Número más alto:</strong> ${comparacion.estadisticasGlobales.numeroConMayorMaximo.numeroMaximo.toLocaleString()} 
                       (desde ${comparacion.estadisticasGlobales.numeroConMayorMaximo.numeroInicial})</p>
                </div>
            `;
            
            document.getElementById('resultadoCollatz').innerHTML = html;
            
        } catch (error) {
            this.mostrarError(document.getElementById('resultadoCollatz'), error.message);
        }
    }

    /**
     * Muestra un mensaje de error en el contenedor de resultados
     * @param {HTMLElement} contenedor - Elemento donde mostrar el error
     * @param {string} mensaje - Mensaje de error a mostrar
     */
    mostrarError(contenedor, mensaje) {
        contenedor.innerHTML = `
            <div class="resultado-error">
                <h3><i class="fas fa-exclamation-triangle"></i> Error</h3>
                <p>${mensaje}</p>
            </div>
        `;
        contenedor.classList.add('loading');
    }
}

// Inicializar la aplicación cuando se carga el DOM
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ControladorAplicacion();
});

// Manejar eventos de Electron si está disponible
if (typeof require !== 'undefined') {
    try {
        const { ipcRenderer } = require('electron');
        
        // Escuchar eventos de navegación desde el menú de Electron
        ipcRenderer.on('navigate-to', (event, exercise) => {
            if (window.app) {
                window.app.navegarA(exercise);
            }
        });
        
        // Mostrar diálogo "Acerca de"
        ipcRenderer.on('show-about', () => {
            alert('Práctica de Recursividad v1.0\n\nEjercicios implementados:\n1. Factorial\n2. Fibonacci\n3. MCD\n4. Cambio de Monedas\n5. Torres de Hanói\n\nDesarrollado con JavaScript y Electron');
        });
    } catch (e) {
        console.log('Running in browser mode (not Electron)');
    }
}