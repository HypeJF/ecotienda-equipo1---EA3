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