const express = require('express');
const pedidosServicio = require('../servicios/pedidosServicio');

const router = express.Router();

// GET /api/pedidos
router.get('/', (req, res) => {
    const pedidos = pedidosServicio.listarPedidos();
    res.status(200).json(pedidos);
});

// POST /api/pedidos
router.post('/', (req, res) => {
    try {
        const pedido = pedidosServicio.crearPedido(req.body);
        res.status(201).json({
            mensaje: 'Pedido registrado con éxito en SQLite',
            pedido
        });
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

module.exports = router;