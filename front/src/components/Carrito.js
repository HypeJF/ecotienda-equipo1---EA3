export default function Carrito({
  items,
  nombreCliente,
  alCambiarCliente,
  alConfirmarPedido,
  alVaciar,
  mensajePedido,
}) {
  const pesos = (valor) => '$' + Math.round(valor).toLocaleString('es-CO');
  const total = items.reduce((acc, item) => acc + item.precio, 0);
  const ahorroMensual = items.reduce((acc, item) => acc + item.ahorroPesos, 0);
  const mesesRetorno = ahorroMensual > 0 ? Math.ceil(total / ahorroMensual) : 0;

  return (
    <>
      {items.length === 0 ? (
        <p className="text-muted">El carrito está vacío.</p>
      ) : (
        <>
          <ul className="list-unstyled mb-3">
            {items.map((item, idx) => (
              <li key={idx} className="mb-2 pb-2 border-bottom">
                <div className="d-flex justify-content-between">
                  <span style={{ fontSize: '0.9em' }}>{item.nombre}</span>
                  <strong style={{ fontSize: '0.9em' }}>{pesos(item.precio)}</strong>
                </div>
              </li>
            ))}
          </ul>
          <p className="fw-bold fs-5 mb-1">Total: {pesos(total)}</p>
          <p className="text-success fw-bold mb-3">
            Ahorra {pesos(ahorroMensual)} al mes: se paga en {mesesRetorno} meses.
          </p>

          <div className="mb-3">
            <label className="form-label fw-bold small mb-1">Nombre del cliente *</label>
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Ej. José Manuel Lopera"
              value={nombreCliente}
              onChange={(e) => alCambiarCliente(e.target.value)}
            />
          </div>

          <div className="d-flex gap-2">
            <button onClick={alConfirmarPedido} className="btn btn-primary btn-sm flex-grow-1">
              Confirmar pedido
            </button>
            <button onClick={alVaciar} className="btn btn-outline-danger btn-sm">
              Vaciar
            </button>
          </div>
        </>
      )}

      {mensajePedido.texto && (
        <div className={`alert alert-${mensajePedido.tipo} mt-3 mb-0 py-2 small`}>
          {mensajePedido.texto}
        </div>
      )}
    </>
  );
}