// ============================================================================
// ARCHIVO PRINCIPAL DE ELECTRON - main.js
// ============================================================================
// Este archivo controla el proceso principal de Electron y maneja:
// - Creación de ventanas de la aplicación
// - Configuración del menú de la aplicación
// - Eventos del ciclo de vida de la aplicación

const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// ============================================================================
// CLASE PRINCIPAL DE LA APLICACIÓN
// ============================================================================
class RecursividadApp {
  constructor() {
    // Variable para mantener referencia a la ventana principal
    this.mainWindow = null;
    // Inicializar la configuración de la aplicación
    this.setupApp();
  }

  // --------------------------------------------------------------------------
  // CONFIGURACIÓN INICIAL DE LA APLICACIÓN
  // --------------------------------------------------------------------------
  setupApp() {
    // Cuando Electron esté listo, crear la ventana principal
    app.whenReady().then(() => this.createMainWindow());
    
    // Evento: Cuando todas las ventanas se cierran
    // En Windows y Linux, cerrar la aplicación completamente
    // En macOS (darwin), mantener la app en el dock
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    // Evento: Cuando se activa la app (solo en macOS)
    // Si no hay ventanas abiertas, crear una nueva
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        this.createMainWindow();
      }
    });
  }

  // --------------------------------------------------------------------------
  // CREACIÓN DE LA VENTANA PRINCIPAL
  // --------------------------------------------------------------------------
  createMainWindow() {
    // Crear la ventana principal con configuraciones específicas
    this.mainWindow = new BrowserWindow({
      // Dimensiones iniciales de la ventana
      width: 1200,
      height: 800,
      // Dimensiones mínimas permitidas
      minWidth: 800,
      minHeight: 600,
      // Configuraciones de seguridad y funcionalidad web
      webPreferences: {
        nodeIntegration: true,        // Permitir uso de Node.js en el renderer
        contextIsolation: false,      // Desactivar aislamiento de contexto
        enableRemoteModule: true      // Permitir módulo remoto (para compatibilidad)
      },
      // Icono de la aplicación (opcional)
      icon: path.join(__dirname, 'assets/icon.png'),
      // Título de la ventana
      title: 'Práctica de Recursividad'
    });

    // Cargar el archivo HTML principal de la aplicación
    this.mainWindow.loadFile('index.html');

    // Configurar el menú de la aplicación
    this.createMenu();

    // Si se pasa el argumento --dev, abrir las herramientas de desarrollador
    if (process.argv.includes('--dev')) {
      this.mainWindow.webContents.openDevTools();
    }
  }

  // --------------------------------------------------------------------------
  // CREACIÓN DEL MENÚ DE LA APLICACIÓN
  // --------------------------------------------------------------------------
  createMenu() {
    // Plantilla del menú con estructura jerárquica
    const template = [
      // --------------------------------------------------------------------------
      // MENÚ ARCHIVO
      // --------------------------------------------------------------------------
      {
        label: 'Archivo',
        submenu: [
          {
            label: 'Salir',
            // Atajo de teclado: Cmd+Q en Mac, Ctrl+Q en Windows/Linux
            accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
            click: () => {
              app.quit(); // Cerrar la aplicación completamente
            }
          }
        ]
      },
      // --------------------------------------------------------------------------
      // MENÚ EJERCICIOS - Navegación directa a cada ejercicio
      // --------------------------------------------------------------------------
      {
        label: 'Ejercicios',
        submenu: [
          // Cada elemento del menú envía un mensaje al renderer process
          // para navegar a la vista correspondiente
          {
            label: '1. Factorial',
            click: () => {
              // Enviar evento de navegación al proceso renderer
              this.mainWindow.webContents.send('navigate-to', 'factorial');
            }
          },
          {
            label: '2. Fibonacci',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'fibonacci');
            }
          },
          {
            label: '3. MCD',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'mcd');
            }
          },
          {
            label: '4. Cambio de Monedas',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'monedas');
            }
          },
          {
            label: '5. Torres de Hanói',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'hanoi');
            }
          },
          {
            label: '6. Resolver Laberinto',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'laberinto');
            }
          },
          {
            label: '7. Conjetura de Collatz',
            click: () => {
              this.mainWindow.webContents.send('navigate-to', 'collatz');
            }
          }
        ]
      },
      // --------------------------------------------------------------------------
      // MENÚ AYUDA
      // --------------------------------------------------------------------------
      {
        label: 'Ayuda',
        submenu: [
          {
            label: 'Acerca de',
            click: () => {
              // Mostrar diálogo de información de la aplicación
              this.mainWindow.webContents.send('show-about');
            }
          }
        ]
      }
    ];

    // Construir el menú a partir de la plantilla
    const menu = Menu.buildFromTemplate(template);
    // Establecer el menú como el menú principal de la aplicación
    Menu.setApplicationMenu(menu);
  }
}

// ============================================================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================================================
// Crear una nueva instancia de la aplicación cuando se ejecute este archivo
new RecursividadApp();