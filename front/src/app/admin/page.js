'use client';

import { useState, useEffect } from 'react';
import { obtenerProductos, crearProducto, eliminarProducto } from '@/lib/api';
import Encabezado from '@/components/Encabezado';

export default function AdminPage() {
  const [productos, setProductos] = useState([]);
  const [errorApi, setErrorApi] = useState('');
  const [alertaForm, setAlertaForm] = useState({ tipo: '', texto: '' });
  const [formulario, setFormulario] = useState({
    nombre: '',
    precio: '',
    categoria: 'iluminacion',
    wattsAntes: '',
    wattsDespues: '',
    horasDia: '',
    descripcion: '',
    imagen: '/img/1-bombillo.jpg',
  });

  const cargarLista = async () => {
    try {
      setErrorApi('');
      const datos = await obtenerProductos();
      setProductos(datos);
    } catch (error) {
      setErrorApi('No se pudo conectar con la API para cargar los productos.');
    }
  };

  useEffect(() => {
    cargarLista();
  }, []);

  const manejarCambio = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const manejarCrear = async (e) => {
    e.preventDefault();
    setAlertaForm({ tipo: '', texto: '' });

    try {
      await crearProducto({
        nombre: formulario.nombre,
        precio: Number(formulario.precio),
        categoria: formulario.categoria,
        wattsAntes: Number(formulario.wattsAntes),
        wattsDespues: Number(formulario.wattsDespues),
        horasDia: Number(formulario.horasDia),
        descripcion: formulario.descripcion,
        imagen: formulario.imagen,
      });

      setAlertaForm({ tipo: 'success', texto: 'Producto creado correctamente en SQLite.' });
      setFormulario({
        nombre: '',
        precio: '',
        categoria: 'iluminacion',
        wattsAntes: '',
        wattsDespues: '',
        horasDia: '',
        descripcion: '',
        imagen: '/img/1-bombillo.jpg',
      });
      await cargarLista();
    } catch (error) {
      setAlertaForm({ tipo: 'danger', texto: error.message });
    }
  };

  const manejarBorrar = async (id, nombre) => {
    try {
      await eliminarProducto(id);
      setAlertaForm({ tipo: 'warning', texto: `Producto "${nombre}" eliminado.` });
      await cargarLista();
    } catch (error) {
      setAlertaForm({ tipo: 'danger', texto: error.message });
    }
  };

  return (
    <>
      <Encabezado
        titulo="Administración de Catálogo"
        subtitulo="Agrega nuevos equipos eficientes o elimina registros de la base de datos"
        rutaActiva="/admin"
      />

      <main>
        {errorApi && <div className="alert alert-danger">{errorApi}</div>}
        {alertaForm.texto && <div className={`alert alert-${alertaForm.tipo}`}>{alertaForm.texto}</div>}

        {/* Formulario POST para crear producto */}
        <section id="intro" className="mb-4">
          <h2>Crear Nuevo Producto</h2>
          <form onSubmit={manejarCrear} className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-bold">Nombre *</label>
              <input
                type="text"
                name="nombre"
                className="form-control"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Precio (COP) *</label>
              <input
                type="number"
                name="precio"
                className="form-control"
                value={formulario.precio}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Categoría *</label>
              <select
                name="categoria"
                className="form-control"
                value={formulario.categoria}
                onChange={manejarCambio}
              >
                <option value="iluminacion">Iluminación</option>
                <option value="electrodomesticos">Electrodomésticos</option>
                <option value="solar">Energía solar</option>
                <option value="domotica">Domótica</option>
                <option value="cocina">Cocina Eficiente</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Watts Antes *</label>
              <input
                type="number"
                step="0.1"
                name="wattsAntes"
                className="form-control"
                value={formulario.wattsAntes}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Watts Después *</label>
              <input
                type="number"
                step="0.1"
                name="wattsDespues"
                className="form-control"
                value={formulario.wattsDespues}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Horas de uso/día *</label>
              <input
                type="number"
                step="0.1"
                name="horasDia"
                className="form-control"
                value={formulario.horasDia}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">Ruta de imagen</label>
              <input
                type="text"
                name="imagen"
                className="form-control"
                value={formulario.imagen}
                onChange={manejarCambio}
              />
            </div>

            <div className="col-12">
              <label className="form-label fw-bold">Descripción *</label>
              <input
                type="text"
                name="descripcion"
                className="form-control"
                value={formulario.descripcion}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-primary">
                Guardar Producto
              </button>
            </div>
          </form>
        </section>

        {/* Tabla DELETE para listar y borrar productos */}
        <section className="bg-white p-3 rounded border">
          <h2 className="mb-3">Productos Registrados ({productos.length})</h2>
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Ahorro/mes</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {productos.map(({ id, nombre, categoria, precio, ahorroKwh }) => (
                  <tr key={id}>
                    <td>{id}</td>
                    <td>{nombre}</td>
                    <td>{categoria}</td>
                    <td>${Math.round(precio).toLocaleString('es-CO')}</td>
                    <td className="text-success fw-bold">{ahorroKwh} kWh</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => manejarBorrar(id, nombre)}
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}