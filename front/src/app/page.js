import Link from 'next/link';
import Encabezado from '@/components/Encabezado';

export default function HomePage() {
  return (
    <>
    <Encabezado
  titulo="AhorraPlus"
  subtitulo="Tu alternativa económica para consumir energía eficientemente"
  rutaActiva="/"
/>
      <header className="encabezado d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div className="mb-3 mb-md-0">
          <h1 className="mb-1">AhorraPlus</h1>
          <p className="mb-0">Tu alternativa económica para consumir energía eficientemente</p>
        </div>
        <nav className="menu d-flex align-items-center gap-3">
          <Link href="/" className="activo">Inicio</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
      </header>

      <main>
        <section id="intro">
          <h2>¿Por qué ahorrar energía en 2026?</h2>
          <p>
            El costo de la electricidad continúa impactando el presupuesto de los hogares colombianos.
            En enero de 2026 la tarifa promedio rondaba los <strong>$890 COP/kWh</strong>, subió a{' '}
            <strong>$920 COP/kWh</strong> en agosto y alcanza los <strong>$950 COP/kWh</strong> en noviembre de 2026.
          </p>
          <p>
            Reemplazar electrodomésticos antiguos y bombillos incandescentes por tecnología LED, motores Inverter y
            soluciones solares reduce hasta un <strong>60%</strong> el consumo mensual, logrando que la inversión
            se pague sola en pocos meses.
          </p>
          <div className="text-center mt-3">
            <Link href="/catalogo" className="btn btn-primary btn-lg">
              Explorar catálogo y calcular ahorro
            </Link>
          </div>
        </section>

        <section id="zona-tarjetas">
          <h2>Soluciones Destacadas</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <img src="/img/1-bombillo.jpg" alt="Bombillo LED 9W" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Iluminación</span>
              <h3>Bombillo LED 9W</h3>
              <p>Reemplaza al tradicional de 60W. Vida útil de 25,000 horas.</p>
              <p className="ahorro">Ahorra 7.7 kWh / mes</p>
              <p className="precio">$8.500</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>

            <article className="tarjeta">
              <img src="/img/8-nevera.jpg" alt="Nevera Inverter 300L" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Electrodomésticos</span>
              <h3>Nevera Inverter 300L</h3>
              <p>Compresor Digital Inverter que ajusta la velocidad según la demanda.</p>
              <p className="ahorro">Ahorra 180.0 kWh / mes</p>
              <p className="precio">$1.850.000</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>

            <article className="tarjeta">
              <img src="/img/16-panel.jpg" alt="Panel Solar 150W" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Energía solar</span>
              <h3>Panel Solar 150W</h3>
              <p>Ideal para iniciar tu sistema aislado. Genera energía limpia sin factura.</p>
              <p className="ahorro">Ahorra 27.0 kWh / mes</p>
              <p className="precio">$320.000</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>

            <article className="tarjeta">
              <img src="/img/22-enchufe.jpg" alt="Enchufe Inteligente WiFi" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Domótica</span>
              <h3>Enchufe Inteligente WiFi</h3>
              <p>Corta el paso de energía evitando el consumo fantasma en reposo.</p>
              <p className="ahorro">Ahorra 8.3 kWh / mes</p>
              <p className="precio">$45.000</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>

            <article className="tarjeta">
              <img src="/img/27-estufa.jpg" alt="Estufa de Inducción" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Cocina Eficiente</span>
              <h3>Estufa de Inducción</h3>
              <p>Calienta por magnetismo directo al recipiente. Mucho más rápida y segura.</p>
              <p className="ahorro">Ahorra 36.0 kWh / mes</p>
              <p className="precio">$180.000</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>

            <article className="tarjeta">
              <img src="/img/20-calentador.jpg" alt="Calentador de Agua Solar" style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} />
              <span className="categoria">Energía solar</span>
              <h3>Calentador de Agua Solar</h3>
              <p>Aprovecha la radiación térmica del sol para abastecer a toda la familia.</p>
              <p className="ahorro">Ahorra 120.0 kWh / mes</p>
              <p className="precio">$1.850.000</p>
              <Link href="/catalogo" className="btn btn-primary">Ver en catálogo</Link>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}