export default function TarjetaProducto({ producto, alAgregar }) {
  const { nombre, categoria, descripcion, ahorroKwh, precio, ahorroPesos, imagen } = producto;

  const nombresCategorias = {
    iluminacion: 'Iluminación',
    electrodomesticos: 'Electrodomésticos',
    solar: 'Energía solar',
    domotica: 'Domótica',
    cocina: 'Cocina Eficiente',
  };

  const pesos = (valor) => '$' + Math.round(valor).toLocaleString('es-CO');

  return (
    <article className="tarjeta d-flex flex-column h-100">
      <img
        src={imagen}
        alt={nombre}
        style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }}
      />
      <span className="categoria">{nombresCategorias[categoria] || categoria}</span>
      <h3 className="fs-5">{nombre}</h3>
      <p style={{ fontSize: '0.9em', color: '#555', minHeight: '48px' }}>{descripcion}</p>
      <p className="mb-1">
        Ahorra <span className="ahorro text-success fw-bold">{ahorroKwh} kWh</span> al mes.
      </p>
      <p className="precio fw-bold fs-4 mb-1">{pesos(precio)}</p>
      <p className="mb-3 text-muted" style={{ fontSize: '0.85em' }}>
        Ahorro en pesos: <span className="ahorro">{pesos(ahorroPesos)}</span>
      </p>
      <button
        className="btn btn-primary btn-sm w-100 mt-auto"
        onClick={() => alAgregar(producto)}
      >
        Agregar al carrito
      </button>
    </article>
  );
}