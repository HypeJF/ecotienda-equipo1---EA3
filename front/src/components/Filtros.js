export default function Filtros({ categoriaActiva, alCambiarCategoria, busqueda, alCambiarBusqueda }) {
  const categorias = [
    { id: 'todas', label: 'Todas' },
    { id: 'iluminacion', label: 'Iluminación' },
    { id: 'electrodomesticos', label: 'Electrodomésticos' },
    { id: 'solar', label: 'Energía solar' },
    { id: 'domotica', label: 'Domótica' },
    { id: 'cocina', label: 'Cocina Eficiente' },
  ];

  return (
    <div className="mb-4">
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Buscar producto por nombre (ej. Nevera, Panel...)"
        value={busqueda}
        onChange={(e) => alCambiarBusqueda(e.target.value)}
      />
      <div className="filtros">
        {categorias.map(({ id, label }) => (
          <button
            key={id}
            className={`filtro ${categoriaActiva === id ? 'activo' : ''}`}
            onClick={() => alCambiarCategoria(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}