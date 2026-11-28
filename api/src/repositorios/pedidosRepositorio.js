const db = require('./bd');

function listar() {
    return db.prepare('SELECT * FROM pedidos ORDER BY id DESC').all();
}

function crear({ cliente, fecha, total, ahorroMensual, mesesRetorno, detalle }) {
    const stmt = db.prepare(`
        INSERT INTO pedidos (cliente, fecha, total, ahorroMensual, mesesRetorno, detalle)
        VALUES (?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(cliente, fecha, total, ahorroMensual, mesesRetorno, detalle);
    return {
        id: Number(info.lastInsertRowid),
        cliente,
        fecha,
        total,
        ahorroMensual,
        mesesRetorno,
        detalle
    };
}

module.exports = {
    listar,
    crear
};