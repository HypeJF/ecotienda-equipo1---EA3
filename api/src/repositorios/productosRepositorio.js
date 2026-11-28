const db = require('./bd');

function listar({ categoria, busqueda }) {
    let sql = 'SELECT * FROM productos WHERE 1=1';
    const params = [];

    if (categoria && categoria !== 'todas') {
        sql += ' AND categoria = ?';
        params.push(categoria);
    }

    if (busqueda && busqueda.trim() !== '') {
        sql += ' AND LOWER(nombre) LIKE ?';
        params.push(`%${busqueda.toLowerCase()}%`);
    }

    return db.prepare(sql).all(...params);
}

function obtenerPorId(id) {
    return db.prepare('SELECT * FROM productos WHERE id = ?').get(id);
}

function crear({ nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen }) {
    const stmt = db.prepare(`
        INSERT INTO productos (nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen);
    return obtenerPorId(Number(info.lastInsertRowid));
}

function actualizar(id, { nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen }) {
    const stmt = db.prepare(`
        UPDATE productos
        SET nombre = ?, precio = ?, categoria = ?, wattsAntes = ?, wattsDespues = ?, horasDia = ?, descripcion = ?, imagen = ?
        WHERE id = ?
    `);
    const info = stmt.run(nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion, imagen, id);
    if (info.changes === 0) return null;
    return obtenerPorId(id);
}

function eliminar(id) {
    const stmt = db.prepare('DELETE FROM productos WHERE id = ?');
    const info = stmt.run(id);
    return info.changes > 0;
}

module.exports = {
    listar,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};