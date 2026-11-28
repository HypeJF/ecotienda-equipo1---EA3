const productosRepo = require('../repositorios/productosRepositorio');

const TARIFA = 950;
const DIAS_MES = 30;
const CATEGORIAS_VALIDAS = ['iluminacion', 'electrodomesticos', 'solar', 'domotica', 'cocina'];

function calcularAhorro(producto) {
    const ahorroKwh = ((producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES) / 1000;
    const ahorroPesos = Math.round(ahorroKwh * TARIFA);

    return {
        ...producto,
        ahorroKwh: Number(ahorroKwh.toFixed(1)),
        ahorroPesos
    };
}

function validarDatosProducto(datos) {
    const { nombre, precio, categoria, wattsAntes, wattsDespues, horasDia, descripcion } = datos;

    if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 2) {
        return 'El nombre del producto es obligatorio (mínimo 2 caracteres).';
    }
    if (typeof precio !== 'number' || precio <= 0) {
        return 'El precio debe ser un número mayor a 0.';
    }
    if (!CATEGORIAS_VALIDAS.includes(categoria)) {
        return `Categoría inválida. Debe ser una de: ${CATEGORIAS_VALIDAS.join(', ')}.`;
    }
    if (typeof wattsAntes !== 'number' || wattsAntes < 0 || typeof wattsDespues !== 'number' || wattsDespues < 0) {
        return 'Los valores de wattsAntes y wattsDespues deben ser números positivos o cero.';
    }
    if (typeof horasDia !== 'number' || horasDia <= 0 || horasDia > 24) {
        return 'horasDia debe ser un número entre 0.1 y 24.';
    }
    if (!descripcion || typeof descripcion !== 'string' || descripcion.trim() === '') {
        return 'La descripción es obligatoria.';
    }
    return null;
}

function listarProductos(filtros) {
    const filas = productosRepo.listar(filtros);
    return filas.map(calcularAhorro);
}

function obtenerProductoPorId(id) {
    const idNum = Number(id);
    if (Number.isNaN(idNum)) return null;

    const producto = productosRepo.obtenerPorId(idNum);
    if (!producto) return null;

    return calcularAhorro(producto);
}

function crearProducto(datos) {
    const error = validarDatosProducto(datos);
    if (error) {
        const err = new Error(error);
        err.status = 400;
        throw err;
    }

    const nuevo = productosRepo.crear({
        nombre: datos.nombre.trim(),
        precio: Math.round(datos.precio),
        categoria: datos.categoria,
        wattsAntes: datos.wattsAntes,
        wattsDespues: datos.wattsDespues,
        horasDia: datos.horasDia,
        descripcion: datos.descripcion.trim(),
        imagen: datos.imagen && datos.imagen.trim() !== '' ? datos.imagen.trim() : '/img/1-bombillo.jpg'
    });

    return calcularAhorro(nuevo);
}

function actualizarProducto(id, datos) {
    const idNum = Number(id);
    if (Number.isNaN(idNum)) {
        const err = new Error('ID de producto inválido.');
        err.status = 400;
        throw err;
    }

    const existente = productosRepo.obtenerPorId(idNum);
    if (!existente) {
        const err = new Error('Producto no encontrado.');
        err.status = 404;
        throw err;
    }

    const combinado = {
        nombre: datos.nombre ?? existente.nombre,
        precio: datos.precio ?? existente.precio,
        categoria: datos.categoria ?? existente.categoria,
        wattsAntes: datos.wattsAntes ?? existente.wattsAntes,
        wattsDespues: datos.wattsDespues ?? existente.wattsDespues,
        horasDia: datos.horasDia ?? existente.horasDia,
        descripcion: datos.descripcion ?? existente.descripcion,
        imagen: datos.imagen ?? existente.imagen
    };

    const error = validarDatosProducto(combinado);
    if (error) {
        const err = new Error(error);
        err.status = 400;
        throw err;
    }

    const actualizado = productosRepo.actualizar(idNum, combinado);
    return calcularAhorro(actualizado);
}

function eliminarProducto(id) {
    const idNum = Number(id);
    if (Number.isNaN(idNum)) {
        const err = new Error('ID de producto inválido.');
        err.status = 400;
        throw err;
    }

    const eliminado = productosRepo.eliminar(idNum);
    if (!eliminado) {
        const err = new Error('Producto no encontrado.');
        err.status = 404;
        throw err;
    }
    return true;
}

module.exports = {
    TARIFA,
    listarProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};