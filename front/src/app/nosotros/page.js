import Link from 'next/link';
import Encabezado from '@/components/Encabezado';

export default function NosotrosPage() {
  return (
    <>
    <Encabezado
  titulo="Sobre Nosotros"
  subtitulo="Conoce al equipo detrás de AhorraPlus."
  rutaActiva="/nosotros"
/>
      <header className="encabezado d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div className="mb-3 mb-md-0">
          <h1 className="mb-1">Sobre Nosotros</h1>
          <p className="mb-0">Conoce al equipo detrás de AhorraPlus.</p>
        </div>
        <nav className="menu d-flex align-items-center gap-3">
          <Link href="/">Inicio</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/nosotros" className="activo">Nosotros</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
      </header>

      <main>
        <section>
          <h2>Nuestro Equipo</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <h3>José Manuel Lopera Ríos</h3>
              <p><strong>Rol:</strong> Desarrollador Web Backend y Base de Datos</p>
              <p>Encargado de la lógica del servidor, front, estilos, diseño de página, integración y arquitectura del proyecto.</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}