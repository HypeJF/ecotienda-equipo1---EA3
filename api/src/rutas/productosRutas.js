const express = require('express');
const productosServicio = require('../servicios/productosServicio');

const router = express.Router();

// GET /api/productos (admite ?categoria= y ?busqueda=)
router.get('/', (req, res) => {
    const { categoria, busqueda } = req.query;
    const lista = productosServicio.listarProductos({ categoria, busqueda });
    res.status(200).json(lista);
});

// GET /api/productos/:id
router.get('/:id', (req, res) => {
    const producto = productosServicio.obtenerProductoPorId(req.params.id);
    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
});

// POST /api/productos
router.post('/', (req, res) => {
    try {
        const creado = productosServicio.crearProducto(req.body);
        res.status(201).json(creado);
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

// PUT /api/productos/:id
router.put('/:id', (req, res) => {
    try {
        const actualizado = productosServicio.actualizarProducto(req.params.id, req.body);
        res.status(200).json(actualizado);
    } catch (error) {
        res.status(error.status || 400).json({ error: error.message });
    }
});

// DELETE /api/productos/:id
router.delete('/:id', (req, res) => {
    try {
        productosServicio.eliminarProducto(req.params.id);
        res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(error.status || 404).json({ error: error.message });
    }
});

module.exports = router;