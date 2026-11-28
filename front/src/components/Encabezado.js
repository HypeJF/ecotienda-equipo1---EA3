import Link from 'next/link';

export default function Encabezado({ titulo, subtitulo, rutaActiva, cantidadCarrito = 0, mostrarCarrito = false }) {
  return (
    <header className="encabezado d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
      <div className="mb-3 mb-md-0">
        <h1 className="mb-1">{titulo}</h1>
        <p className="mb-0">{subtitulo}</p>
      </div>
      <nav className="menu d-flex align-items-center gap-3 flex-wrap">
        <Link href="/" className={rutaActiva === '/' ? 'activo' : ''}>Inicio</Link>
        <Link href="/catalogo" className={rutaActiva === '/catalogo' ? 'activo' : ''}>Catálogo</Link>
        <Link href="/admin" className={rutaActiva === '/admin' ? 'activo' : ''}>Admin</Link>
        <Link href="/nosotros" className={rutaActiva === '/nosotros' ? 'activo' : ''}>Nosotros</Link>
        <Link href="/contacto" className={rutaActiva === '/contacto' ? 'activo' : ''}>Contacto</Link>
        {mostrarCarrito && (
          <button
            className="btn btn-light fw-bold rounded-pill d-none d-sm-inline-flex align-items-center gap-2"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#carritoOffcanvas"
            aria-controls="carritoOffcanvas"
          >
            <i className="bi bi-cart3"></i> Carrito ({cantidadCarrito})
          </button>
        )}
      </nav>
    </header>
  );
}