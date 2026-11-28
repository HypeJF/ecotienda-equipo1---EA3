'use client';

import { useState } from 'react';
import Link from 'next/link';
import Encabezado from '@/components/Encabezado';

export default function ContactoPage() {
  const [formulario, setFormulario] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    asunto: 'Asesoría de ahorro',
    mensaje: '',
  });
  const [estado, setEstado] = useState({ tipo: '', texto: '' });

  const manejarCambio = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setEstado({ tipo: '', texto: '' });

    try {
      const res = await fetch('http://localhost:3001/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formulario),
      });
      const data = await res.json();

      if (res.ok) {
        setEstado({ tipo: 'success', texto: '¡Mensaje enviado! Nuestro equipo te responderá pronto.' });
        setFormulario({ nombre: '', correo: '', telefono: '', asunto: 'Asesoría de ahorro', mensaje: '' });
      } else {
        setEstado({ tipo: 'danger', texto: data.error || 'Ocurrió un error al enviar.' });
      }
    } catch (error) {
      setEstado({ tipo: 'danger', texto: 'No se pudo conectar con el servidor API.' });
    }
  };

  return (
    <>
    <Encabezado
  titulo="Contacto"
  subtitulo="Solicita asesoría personalizada para reducir tu factura de energía"
  rutaActiva="/contacto"
/>
      <header className="encabezado d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div className="mb-3 mb-md-0">
          <h1 className="mb-1">Contacto</h1>
          <p className="mb-0">Solicita asesoría personalizada para reducir tu factura de energía</p>
        </div>
        <nav className="menu d-flex align-items-center gap-3">
          <Link href="/">Inicio</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/contacto" className="activo">Contacto</Link>
        </nav>
      </header>

      <main>
        <section id="intro" className="mx-auto" style={{ maxWidth: '650px' }}>
          <h2>Envíanos tu consulta</h2>

          {estado.texto && (
            <div className={`alert alert-${estado.tipo}`} role="alert">
              {estado.texto}
            </div>
          )}

          <form onSubmit={manejarEnvio}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-bold">Nombre completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className="form-control"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="correo" className="form-label fw-bold">Correo electrónico *</label>
              <input
                type="email"
                id="correo"
                name="correo"
                className="form-control"
                value={formulario.correo}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="telefono" className="form-label fw-bold">Teléfono</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                className="form-control"
                value={formulario.telefono}
                onChange={manejarCambio}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="asunto" className="form-label fw-bold">Motivo de consulta</label>
              <select
                id="asunto"
                name="asunto"
                className="form-control"
                value={formulario.asunto}
                onChange={manejarCambio}
              >
                <option value="Asesoría de ahorro">Asesoría de ahorro energético</option>
                <option value="Cotización solar">Cotización de paneles solares</option>
                <option value="Soporte pedido">Soporte sobre un pedido</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="mensaje" className="form-label fw-bold">Mensaje *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="4"
                className="form-control"
                value={formulario.mensaje}
                onChange={manejarCambio}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">Enviar mensaje</button>
          </form>
        </section>
      </main>
    </>
  );
}