import './globals.css';

export const metadata = {
  title: 'AhorraPlus | Tu alternativa económica',
  description: 'Catálogo de productos eficientes para ahorrar energía en 2026',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {/* Bootstrap 5 CSS */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
        {/* Bootstrap Icons */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body className="container py-3">
        
        {children}

        {/* Pie de página compartido en todas las vistas */}
        <footer className="pie text-center mt-5 border-top pt-3">
          <p>IU Digital de Antioquia · 2026-2</p>
        </footer>

        {/* Bootstrap 5 JS para componentes interactivos */}
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          defer
        ></script>
      </body>
    </html>
  );
}