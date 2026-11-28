'use client';

import { useState, useEffect } from 'react';
import { obtenerProductos, enviarPedido } from '@/lib/api';
import Encabezado from '@/components/Encabezado';
import Filtros from '@/components/Filtros';
import TarjetaProducto from '@/components/TarjetaProducto';
import Carrito from '@/components/Carrito';

export default function CatalogoPage() {
  const [productos, setProductos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [nombreCliente, setNombreCliente] = useState('');
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState('');
  const [mensajePedido, setMensajePedido] = useState({ tipo: '', texto: '' });

  useEffect(() => {
    async function cargarCatalogo() {
      try {
        setCargando(true);
        setErrorApi('');
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (error) {
        setErrorApi('Error de conexión: No se pudo contactar con el servidor de AhorraPlus (puerto 3001). Verifica que la API esté encendida.');
      } finally {
        setCargando(false);
      }
    }
    cargarCatalogo();
  }, []);

  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria = categoriaActiva === 'todas' || prod.categoria === categoriaActiva;
    const coincideBusqueda = prod.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
    setMensajePedido({ tipo: '', texto: '' });
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    setMensajePedido({ tipo: '', texto: '' });
  };

  const confirmarPedido = async () => {
    if (carrito.length === 0) return;

    if (!nombreCliente.trim()) {
      setMensajePedido({ tipo: 'warning', texto: 'Por favor ingresa tu nombre para registrar el pedido.' });
      return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio, 0);
    const ahorroMensual = carrito.reduce((acc, item) => acc + item.ahorroPesos, 0);

    try {
      const data = await enviarPedido({
        cliente: nombreCliente.trim(),
        items: carrito,
        total,
        ahorroMensual,
      });
      setMensajePedido({
        tipo: 'success',
        texto: `Pedido #${data.pedido.id} de ${data.pedido.cliente} registrado. Se paga solo en ${data.pedido.mesesRetorno} meses.`,
      });
      setCarrito([]);
      setNombreCliente('');
    } catch (error) {
      setMensajePedido({ tipo: 'danger', texto: error.message });
    }
  };

  return (
    <>
      <Encabezado
        titulo="Catálogo AhorraPlus"
        subtitulo="Calcula el ahorro real en kWh y pesos según la tarifa de 2026"
        rutaActiva="/catalogo"
        cantidadCarrito={carrito.length}
        mostrarCarrito={true}
      />

      <main>
        <Filtros
          categoriaActiva={categoriaActiva}
          alCambiarCategoria={setCategoriaActiva}
          busqueda={busqueda}
          alCambiarBusqueda={setBusqueda}
        />

        {errorApi && (
          <div className="alert alert-danger fw-bold" role="alert">
            {errorApi}
          </div>
        )}

        {cargando ? (
          <p className="text-center fs-5">Cargando catálogo desde el servidor...</p>
        ) : !errorApi && productosFiltrados.length === 0 ? (
          <p className="text-center text-muted">No se encontraron productos con ese filtro.</p>
        ) : (
          <div className="tarjetas">
            {productosFiltrados.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                alAgregar={agregarAlCarrito}
              />
            ))}
          </div>
        )}

        {/* Carrito Móvil (< 576px) */}
        <section className="d-block d-sm-none bg-white p-3 rounded border mt-4">
          <h3 className="fs-5 mb-3">Tu Carrito ({carrito.length})</h3>
          <Carrito
            items={carrito}
            nombreCliente={nombreCliente}
            alCambiarCliente={setNombreCliente}
            alConfirmarPedido={confirmarPedido}
            alVaciar={vaciarCarrito}
            mensajePedido={mensajePedido}
          />
        </section>

        {/* Offcanvas Carrito Escritorio */}
        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="carritoOffcanvas"
          aria-labelledby="carritoOffcanvasLabel"
          role="dialog"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title fw-bold" id="carritoOffcanvasLabel">
              Carrito de Ahorro ({carrito.length})
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
          </div>
          <div className="offcanvas-body">
            <Carrito
              items={carrito}
              nombreCliente={nombreCliente}
              alCambiarCliente={setNombreCliente}
              alConfirmarPedido={confirmarPedido}
              alVaciar={vaciarCarrito}
              mensajePedido={mensajePedido}
            />
          </div>
        </div>
      </main>
    </>
  );
}