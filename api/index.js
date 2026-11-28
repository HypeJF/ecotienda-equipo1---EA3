const express = require('express');
const cors = require('cors');

const productosRutas = require('./src/rutas/productosRutas');
const pedidosRutas = require('./src/rutas/pedidosRutas');
const { TARIFA } = require('./src/servicios/productosServicio');

const app = express();
const PORT = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Almacenamiento temporal para mensajes de contacto
const mensajesContacto = [];

// Ruta raíz de verificación
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API de AhorraPlus organizada en capas funcionando',
        tarifa: TARIFA
    });
});

// Rutas modulares
app.use('/api/productos', productosRutas);
app.use('/api/pedidos', pedidosRutas);

// Formulario de contacto
app.post('/api/contacto', (req, res) => {
    const { nombre, correo, telefono, asunto, mensaje } = req.body;

    if (!nombre || !correo || !mensaje) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const nuevoMensaje = {
        id: mensajesContacto.length + 1,
        nombre,
        correo,
        telefono,
        asunto,
        mensaje,
        fecha: new Date().toISOString()
    };

    mensajesContacto.push(nuevoMensaje);
    res.status(201).json({ mensaje: 'Mensaje recibido correctamente', datos: nuevoMensaje });
});

app.listen(PORT, () => {
    console.log(`Servidor AhorraPlus (en capas) corriendo en http://localhost:${PORT}`);
});