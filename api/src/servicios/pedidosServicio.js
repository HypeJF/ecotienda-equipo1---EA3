const pedidosRepo = require('../repositorios/pedidosRepositorio');

function listarPedidos() {
    return pedidosRepo.listar();
}

function crearPedido({ cliente, items, total, ahorroMensual }) {
    if (!cliente || typeof cliente !== 'string' || cliente.trim() === '') {
        const err = new Error('El nombre del cliente es obligatorio.');
        err.status = 400;
        throw err;
    }

    if (!Array.isArray(items) || items.length === 0) {
        const err = new Error('El carrito debe contener al menos un producto.');
        err.status = 400;
        throw err;
    }

    const totalCalculado = typeof total === 'number' && total > 0
        ? Math.round(total)
        : items.reduce((acc, item) => acc + (Number(item.precio) || 0), 0);

    const ahorroCalculado = typeof ahorroMensual === 'number'
        ? Math.round(ahorroMensual)
        : items.reduce((acc, item) => acc + (Number(item.ahorroPesos) || 0), 0);

    const mesesRetorno = ahorroCalculado > 0 ? Math.ceil(totalCalculado / ahorroCalculado) : 0;
    const detalle = items.map((i) => i.nombre).join(', ');
    const fecha = new Date().toISOString();

    return pedidosRepo.crear({
        cliente: cliente.trim(),
        fecha,
        total: totalCalculado,
        ahorroMensual: ahorroCalculado,
        mesesRetorno,
        detalle
    });
}

module.exports = {
    listarPedidos,
    crearPedido
};