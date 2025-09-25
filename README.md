# Práctica de Recursividad - Aplicación de Escritorio

## Descripción
Aplicación de escritorio desarrollada en **JavaScript** con **Electron** que implementa 5 ejercicios de recursividad con programación orientada a objetos, validación de entradas y interfaz gráfica moderna.

## Ejercicios Implementados

### 1. **Factorial**
- Calcula el factorial de un número ≥ 0 usando recursividad
- Muestra el proceso paso a paso del cálculo
- Validación de números enteros no negativos

### 2. **Serie de Fibonacci**
- Genera la serie de Fibonacci usando recursividad con memoización
- Visualización interactiva de la serie
- Optimizado para evitar recálculos innecesarios

### 3. **MCD (Máximo Común Divisor)**
- Implementa el algoritmo de Euclides recursivo
- Muestra el proceso completo del algoritmo
- Funciona con números enteros positivos y negativos

### 4. **Cambio de Monedas**
- Calcula el cambio óptimo con el mínimo número de monedas
- Denominaciones: 100, 50, 20, 10, 5, 1 peso y 50, 20, 1 centavo
- Algoritmo greedy para optimización

### 5. **Torres de Hanói**
- Resuelve el puzzle clásico recursivamente
- Muestra todos los movimientos necesarios
- Calcula el número mínimo de movimientos teórico

### 6. **Resolver Laberinto (Nivel Avanzado)**
- Genera laberintos aleatorios de diferentes tamaños y dificultades
- Implementa algoritmo de backtracking recursivo para encontrar la salida
- Visualiza el proceso de exploración y el camino final
- Muestra estadísticas detalladas del proceso de resolución

### 7. **Conjetura de Collatz (Nivel Avanzado)**
- Explora la famosa conjetura matemática 3n+1
- Genera secuencias recursivas hasta llegar a 1
- Analiza estadísticas: longitud, número máximo, posición del máximo
- Compara múltiples secuencias y encuentra patrones

## Características Técnicas

### Programación Orientada a Objetos
- **ValidadorNumerico**: Clase para validaciones de entrada
- **CalculadorFactorial**: Maneja el cálculo del factorial
- **GeneradorFibonacci**: Genera series de Fibonacci optimizadas
- **CalculadorMCD**: Implementa el algoritmo de Euclides
- **CalculadorCambioMonedas**: Calcula cambio óptimo
- **ResolvedorTorresHanoi**: Resuelve el puzzle recursivamente
- **ResolvedorLaberinto**: Implementa backtracking para laberintos
- **GeneradorCollatz**: Analiza secuencias de la conjetura 3n+1
- **ControladorAplicacion**: Maneja la interfaz y navegación

### Validaciones y Manejo de Excepciones
- Validación de números decimales y enteros
- Manejo de valores nulos, undefined y vacíos
- Verificación de rangos mínimos y máximos
- Mensajes de error descriptivos
- Validación en tiempo real de entradas

### Interfaz de Usuario
- Diseño moderno con gradientes y efectos visuales
- Navegación lateral con iconos Font Awesome
- Animaciones suaves y feedback visual
- Responsive design para diferentes tamaños de pantalla
- Temas de color profesionales

## Requisitos del Sistema

- **Node.js** 16 o superior
- **npm** (incluido con Node.js)
- Sistema operativo: Windows, macOS, Linux

## Instalación y Ejecución

### Paso 1: Instalar Electron
```powershell
npm install
```

### Paso 2: Ejecutar la aplicación
```powershell
npm start
```

### Modo de desarrollo (con DevTools)
```powershell
npm run dev
```

### Compilar para distribución
```powershell
npm run build
```

## Estructura del Proyecto
```
PracticaRecursividad/
├── main.js                 # Proceso principal de Electron
├── index.html             # Interfaz principal
├── package.json           # Configuración y dependencias
├── js/
│   ├── recursividad.js    # Clases de lógica recursiva (OOP)
│   └── app.js            # Controlador de la aplicación
├── styles/
│   └── main.css          # Estilos CSS modernos
└── README.md             # Este archivo
```

## Uso de la Aplicación

1. **Navegación**: Usa el menú lateral o las tarjetas en la página de inicio
2. **Entrada de datos**: Los campos validan automáticamente el formato numérico
3. **Cálculos**: Presiona los botones o usa Enter para ejecutar
4. **Resultados**: Se muestran con el proceso paso a paso
5. **Menú de aplicación**: Accede a funciones adicionales desde la barra de menú

## Ejemplos de Uso

### Factorial
- Entrada: `5`
- Resultado: `5! = 120`
- Proceso: Muestra `5 * 4 * 3 * 2 * 1 = 120`

### Fibonacci
- Entrada: `10` números
- Resultado: Serie `0, 1, 1, 2, 3, 5, 8, 13, 21, 34`

### MCD
- Entrada: `48, 18`
- Resultado: `MCD(48, 18) = 6`
- Proceso: Algoritmo de Euclides paso a paso

### Cambio de Monedas
- Costo: `$73.26`, Pagado: `$100.00`
- Cambio: `$26.74`
- Distribución: 1×$20, 1×$5, 1×$1, 1×50¢, 1×20¢, 4×1¢

### Torres de Hanói
- Discos: `3`
- Movimientos: `7 pasos`
- Lista completa de movimientos de A→B→C

## Validaciones Implementadas

- **Números enteros**: Solo acepta valores enteros válidos
- **Números decimales**: Valida formato decimal correcto
- **Rangos**: Verifica mínimos y máximos según el ejercicio
- **Campos requeridos**: Impide cálculos con campos vacíos
- **Valores negativos**: Maneja según las reglas de cada ejercicio

## Tecnologías Utilizadas

- **Electron**: Framework para aplicaciones de escritorio
- **JavaScript ES6+**: Programación orientada a objetos
- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox/Grid
- **Font Awesome**: Iconografía profesional

## Arquitectura del Código

### Separación de Responsabilidades
- **Lógica de negocio**: Clases en `recursividad.js`
- **Control de UI**: Clase `ControladorAplicacion` en `app.js`
- **Presentación**: HTML semántico y CSS modular

### Patrones de Diseño
- **Singleton**: Una instancia del controlador principal
- **Factory Method**: Validadores especializados
- **Observer**: Event listeners para interacciones
- **Strategy**: Diferentes algoritmos recursivos

## Convenciones de Nomenclatura

- **Clases**: PascalCase (`CalculadorFactorial`)
- **Métodos**: camelCase (`calcularFactorial`)
- **Variables**: camelCase (`numeroValidado`)
- **Constantes**: UPPER_SNAKE_CASE (`DENOMINACIONES`)
- **Elementos HTML**: camelCase con prefijo (`txtNumeroFactorial`, `btnCalcular`)

## Manejo de Errores

- **Try-Catch**: Captura todas las excepciones
- **Validación temprana**: Verifica entradas antes del procesamiento
- **Mensajes descriptivos**: Explica claramente qué salió mal
- **Recuperación elegante**: La aplicación continúa funcionando tras errores

## Optimizaciones

- **Memoización**: Fibonacci usa caché para evitar recálculos
- **Algoritmo Greedy**: Cambio de monedas usa el método más eficiente
- **Lazy Loading**: Carga componentes bajo demanda
- **Debouncing**: Evita múltiples cálculos simultáneos