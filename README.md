# AhorraPlus — Plataforma Web de Eficiencia Energética

Aplicación web full-stack cliente-servidor para calcular el ahorro energético y económico de equipos eficientes frente a las tarifas eléctricas de 2026 ($950 COP/kWh). Incluye catálogo filtrable de 31 productos en 5 categorías, carrito de compras responsivo, panel de administración y persistencia en SQLite.

---

## 1. Requisitos del Sistema

- **Node.js v22.5.0 o superior** (obligatorio para el módulo nativo `node:sqlite`) y **npm**.
- Ejecución directa en local (sin contenedores Docker).
- Dos terminales abiertas de forma simultánea (una para el backend y otra para el frontend).

---

## 2. Estructura del Proyecto

```text
├── api/                         # Backend (Node.js + Express + SQLite en capas)
│   ├── datos/tienda.db          # Base de datos SQLite autogenerada (ignorada en Git)
│   ├── src/
│   │   ├── repositorios/        # Capa de acceso a datos y consultas SQL (bd.js, productosRepositorio.js, pedidosRepositorio.js)
│   │   ├── servicios/           # Lógica de negocio, fórmulas de ahorro y validaciones (productosServicio.js, pedidosServicio.js)
│   │   └── rutas/               # Controladores HTTP REST (productosRutas.js, pedidosRutas.js)
│   ├── crear-bd.js              # Script DDL/DML para crear tablas y poblar los 31 productos
│   ├── index.js                 # Servidor Express en puerto 3001
│   ├── pruebas.http             # Colección de pruebas REST Client (200, 201, 400, 404)
│   └── package.json
│
├── front/                       # Frontend (Next.js 16.4.6 + React 19.3.0 + Bootstrap 5)
│   ├── public/                  # Imágenes de productos (/img/), fondos y tipografías
│   ├── src/
│   │   ├── app/                 # Vistas: / (Inicio), /catalogo, /admin, /nosotros, /contacto
│   │   ├── components/          # Encabezado, TarjetaProducto, Filtros y Carrito
│   │   └── lib/api.js           # Cliente HTTP centralizado (fetch async/await)
│   ├── next.config.mjs          # Configurado con exportación estática (output: "export")
│   └── package.json
│
├── .gitignore                   # Excluye node_modules/, .next/, out/, *.db y api/datos/
└── README.md
```

---

## 3. Instalación y Ejecución Paso a Paso

### Terminal 1: Backend (`api/`)

```bash
cd api
npm install
npm run crear-bd
npm start
```

- `npm run crear-bd` genera `api/datos/tienda.db` con las tablas `productos` y `pedidos` e inserta los 31 productos iniciales. Si deseas reiniciar la base de datos desde cero, vuelve a ejecutar este comando.
- `npm start` levanta la API en `http://localhost:3001`.

### Terminal 2: Frontend (`front/`)

```bash
cd front
npm install
npm run dev
```

- Abre `http://localhost:3000` en el navegador.
- Para generar la exportación estática de producción (carpeta `front/out/`):

```bash
npm run build
```

---

## 4. Modelo de Datos y Fórmulas de Ahorro

- **Tabla `productos`:** `id`, `nombre`, `precio`, `categoria` (`iluminacion`, `electrodomesticos`, `solar`, `domotica`, `cocina`), `wattsAntes`, `wattsDespues`, `horasDia`, `descripcion`, `imagen`.
- **Tabla `pedidos`:** `id`, `cliente`, `fecha` (ISO 8601), `total`, `ahorroMensual`, `mesesRetorno`, `detalle`.
- **Cálculo mensual (30 días, tarifa $950 COP/kWh):**
  - `ahorroKwh = ((wattsAntes - wattsDespues) * horasDia * 30) / 1000`
  - `ahorroPesos = ahorroKwh * 950`
  - `mesesRetorno = Math.ceil(total / ahorroMensual)`

---

## 5. Endpoints de la API (`http://localhost:3001`)

- `GET /` — Estado del servidor y tarifa vigente (`200`).
- `GET /api/productos` — Lista productos con ahorro calculado; admite `?categoria=` y `?busqueda=` (`200`).
- `GET /api/productos/:id` — Detalle de un producto por ID (`200` o `404`).
- `POST /api/productos` — Crea un producto tras validar campos (`201` o `400`).
- `PUT /api/productos/:id` — Actualiza un producto existente (`200`, `400` o `404`).
- `DELETE /api/productos/:id` — Elimina un producto (`200` o `404`).
- `GET /api/pedidos` — Lista pedidos registrados en SQLite (`200`).
- `POST /api/pedidos` — Registra una compra del carrito (`201` o `400`).
- `POST /api/contacto` — Procesa el formulario de contacto (`201` o `400`).

---

## 6. Pruebas y Seguridad

- **Pruebas de API:** Abrir `api/pruebas.http` en VS Code con la extensión **REST Client** y ejecutar cada bloque `###` (incluye casos exitosos y respuestas `400` y `404`).
- **Seguridad de dependencias:** Next.js está fijado en la versión exacta `16.4.6` (sin `^`), posterior al parche crítico `16.4.1`, sin uso de Server Actions ni `use cache`. Tanto `api/` como `front/` fueron verificados con `npm audit` reportando **0 vulnerabilidades críticas o altas**.