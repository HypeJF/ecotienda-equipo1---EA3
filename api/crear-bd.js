const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// 1. Asegurar que exista la carpeta api/datos
const dirDatos = path.join(__dirname, 'datos');
if (!fs.existsSync(dirDatos)) {
    fs.mkdirSync(dirDatos, { recursive: true });
}

// 2. Conectar/crear el archivo api/datos/tienda.db
const dbPath = path.join(dirDatos, 'tienda.db');
const db = new DatabaseSync(dbPath);

// 3. Crear las tablas (reiniciando si ya existían para evitar duplicados al correr el script)
db.exec(`
    DROP TABLE IF EXISTS productos;
    DROP TABLE IF EXISTS pedidos;

    CREATE TABLE productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        precio INTEGER NOT NULL,
        categoria TEXT NOT NULL,
        wattsAntes REAL NOT NULL,
        wattsDespues REAL NOT NULL,
        horasDia REAL NOT NULL,
        descripcion TEXT NOT NULL,
        imagen TEXT NOT NULL
    );

    CREATE TABLE pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente TEXT NOT NULL,
        fecha TEXT NOT NULL,
        total INTEGER NOT NULL,
        ahorroMensual INTEGER NOT NULL,
        mesesRetorno INTEGER NOT NULL,
        detalle TEXT NOT NULL
    );
`);

// 4. Catálogo completo de 31 productos (5 categorías)
const productos = [
    // --- ILUMINACIÓN ---
    { nombre: "Bombillo LED 9W", precio: 8500, categoria: "iluminacion", wattsAntes: 60, wattsDespues: 9, horasDia: 5, descripcion: "Reemplaza al tradicional de 60W. Vida útil de 25,000 horas.", imagen: "/img/1-bombillo.jpg" },
    { nombre: "Panel LED Plafón 18W", precio: 22000, categoria: "iluminacion", wattsAntes: 100, wattsDespues: 18, horasDia: 6, descripcion: "Luz blanca de incrustar. Excelente distribución térmica.", imagen: "/img/2-panel.jpg" },
    { nombre: "Reflector LED 50W Exterior", precio: 45000, categoria: "iluminacion", wattsAntes: 300, wattsDespues: 50, horasDia: 8, descripcion: "Protección IP66 contra agua. Reemplaza reflectores de 300W.", imagen: "/img/3-reflector.jpg" },
    { nombre: "Cinta LED 5 Metros 12V", precio: 35000, categoria: "iluminacion", wattsAntes: 40, wattsDespues: 12, horasDia: 4, descripcion: "Iluminación decorativa de bajísimo consumo. Incluye adaptador.", imagen: "/img/4-cinta.jpg" },
    { nombre: "Tubo LED 18W T8", precio: 15000, categoria: "iluminacion", wattsAntes: 40, wattsDespues: 18, horasDia: 8, descripcion: "Reemplazo directo para tubos fluorescentes de 40W.", imagen: "/img/5-tubo.jpg" },
    { nombre: "Bombillo Inteligente WiFi", precio: 32000, categoria: "iluminacion", wattsAntes: 60, wattsDespues: 10, horasDia: 4, descripcion: "Control por app o voz (Alexa/Google). Apágalo desde el celular.", imagen: "/img/6-bombillo-wifi.jpg" },
    { nombre: "Lámpara de Escritorio LED", precio: 55000, categoria: "iluminacion", wattsAntes: 40, wattsDespues: 5, horasDia: 3, descripcion: "Batería recargable, no necesita estar conectada todo el día.", imagen: "/img/7-lampara.jpg" },

    // --- ELECTRODOMÉSTICOS ---
    { nombre: "Nevera Inverter 300L", precio: 1850000, categoria: "electrodomesticos", wattsAntes: 400, wattsDespues: 150, horasDia: 24, descripcion: "Compresor Digital Inverter que ajusta la velocidad.", imagen: "/img/8-nevera.jpg" },
    { nombre: "Lavadora Carga Frontal", precio: 2100000, categoria: "electrodomesticos", wattsAntes: 500, wattsDespues: 150, horasDia: 2, descripcion: "Motor Inverter Direct Drive. Usa menos agua y energía.", imagen: "/img/9-lavadora.jpg" },
    { nombre: "Aire Acondicionado Inverter", precio: 1650000, categoria: "electrodomesticos", wattsAntes: 1500, wattsDespues: 600, horasDia: 6, descripcion: "Mantiene la temperatura estable sin picos de consumo.", imagen: "/img/10-aire.jpg" },
    { nombre: "Televisor Smart Eco 50\"", precio: 1450000, categoria: "electrodomesticos", wattsAntes: 180, wattsDespues: 60, horasDia: 5, descripcion: "Modo de ahorro automático y pantalla de bajo consumo.", imagen: "/img/11-tv.jpg" },
    { nombre: "Ventilador Motor DC", precio: 220000, categoria: "electrodomesticos", wattsAntes: 90, wattsDespues: 30, horasDia: 8, descripcion: "Motor de corriente continua. Consume 60% menos.", imagen: "/img/12-ventilador.jpg" },
    { nombre: "Horno Microondas Inverter", precio: 480000, categoria: "electrodomesticos", wattsAntes: 1200, wattsDespues: 800, horasDia: 0.5, descripcion: "Calienta de manera constante sin picos altos de energía.", imagen: "/img/13-microondas.jpg" },
    { nombre: "Freidora de Aire", precio: 350000, categoria: "electrodomesticos", wattsAntes: 1500, wattsDespues: 1000, horasDia: 1, descripcion: "Resistencia optimizada, alcanza la temperatura más rápido.", imagen: "/img/14-freidora.jpg" },
    { nombre: "Licuadora Bajo Consumo", precio: 190000, categoria: "electrodomesticos", wattsAntes: 600, wattsDespues: 350, horasDia: 0.2, descripcion: "Motor optimizado para triturar hielo en segundos.", imagen: "/img/15-licuadora.jpg" },

    // --- ENERGÍA SOLAR ---
    { nombre: "Panel Solar 150W", precio: 320000, categoria: "solar", wattsAntes: 150, wattsDespues: 0, horasDia: 6, descripcion: "Ideal para iniciar tu sistema aislado. Genera energía limpia.", imagen: "/img/16-panel.jpg" },
    { nombre: "Reflector Solar 100W", precio: 125000, categoria: "solar", wattsAntes: 100, wattsDespues: 0, horasDia: 8, descripcion: "Cero consumo eléctrico. Batería de litio integrada.", imagen: "/img/17-reflector-solar.jpg" },
    { nombre: "Kit Iluminación Portátil", precio: 180000, categoria: "solar", wattsAntes: 60, wattsDespues: 0, horasDia: 5, descripcion: "Incluye mini panel, batería y 3 bombillos LED.", imagen: "/img/18-kit.jpg" },
    { nombre: "Powerbank Solar", precio: 95000, categoria: "solar", wattsAntes: 15, wattsDespues: 0, horasDia: 3, descripcion: "Carga tu celular gratis con la luz del sol.", imagen: "/img/19-powerbank.jpg" },
    { nombre: "Calentador de Agua Solar", precio: 1850000, categoria: "solar", wattsAntes: 4000, wattsDespues: 0, horasDia: 1, descripcion: "Aprovecha el calor del sol para toda la familia.", imagen: "/img/20-calentador.jpg" },
    { nombre: "Ventilador Solar", precio: 250000, categoria: "solar", wattsAntes: 60, wattsDespues: 0, horasDia: 8, descripcion: "Se carga de día con su propio panel y funciona de noche.", imagen: "/img/21-ventilador-solar.jpg" },

    // --- DOMÓTICA ---
    { nombre: "Enchufe Inteligente WiFi", precio: 45000, categoria: "domotica", wattsAntes: 25, wattsDespues: 2, horasDia: 12, descripcion: "Corta el paso de energía evitando el consumo fantasma.", imagen: "/img/22-enchufe.jpg" },
    { nombre: "Sensor de Movimiento", precio: 35000, categoria: "domotica", wattsAntes: 60, wattsDespues: 0.5, horasDia: 4, descripcion: "Enciende y apaga las luces solo si hay alguien.", imagen: "/img/23-sensor.jpg" },
    { nombre: "Regleta Smart", precio: 95000, categoria: "domotica", wattsAntes: 40, wattsDespues: 3, horasDia: 10, descripcion: "Programa horarios de apagado para tu centro de TV.", imagen: "/img/24-regleta.jpg" },
    { nombre: "Monitor de Consumo", precio: 120000, categoria: "domotica", wattsAntes: 10, wattsDespues: 1, horasDia: 24, descripcion: "Mide en tiempo real cuánta energía gastas.", imagen: "/img/25-monitor.jpg" },
    { nombre: "Interruptor Táctil WiFi", precio: 65000, categoria: "domotica", wattsAntes: 40, wattsDespues: 1, horasDia: 6, descripcion: "Automatiza la iluminación desde el celular.", imagen: "/img/26-interruptor.jpg" },

    // --- COCINA EFICIENTE ---
    { nombre: "Estufa de Inducción", precio: 180000, categoria: "cocina", wattsAntes: 2000, wattsDespues: 1200, horasDia: 1.5, descripcion: "Calienta por magnetismo. Mucho más rápida y eficiente.", imagen: "/img/27-estufa.jpg" },
    { nombre: "Olla Multiusos", precio: 250000, categoria: "cocina", wattsAntes: 1000, wattsDespues: 600, horasDia: 1, descripcion: "Cocina a presión en la mitad del tiempo, sellando el calor.", imagen: "/img/28-olla.jpg" },
    { nombre: "Hervidor de Agua Rápido", precio: 85000, categoria: "cocina", wattsAntes: 1500, wattsDespues: 1200, horasDia: 0.2, descripcion: "Hierve en 2 minutos y se apaga automáticamente.", imagen: "/img/29-hervidor.jpg" },
    { nombre: "Lavavajillas Eco", precio: 1600000, categoria: "cocina", wattsAntes: 1800, wattsDespues: 900, horasDia: 1, descripcion: "Gasta menos agua y calienta eficientemente en ciclos cortos.", imagen: "/img/30-lavavajillas.jpg" },
    { nombre: "Extractor Inverter", precio: 420000, categoria: "cocina", wattsAntes: 250, wattsDespues: 100, horasDia: 1, descripcion: "Motor de bajo consumo que usa un 50% menos de energía.", imagen: "/img/31-extractor.jpg" }
];

// 5. Insertar productos usando Prepared Statements (como en JDBC)
const insertar = db.prepare(`
    INSERT INTO productos (nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const p of productos) {
    insertar.run(p.nombre, p.precio, p.categoria, p.wattsAntes, p.wattsDespues, p.horasDia, p.descripcion, p.imagen);
}

console.log(`Base de datos creada en ${dbPath} con ${productos.length} productos.`);
db.close();