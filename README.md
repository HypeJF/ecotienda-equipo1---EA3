# AhorraPlus — Plataforma de Eficiencia Energética

Proyecto web full-stack para el cálculo de ahorro energético y compra de equipos eficientes frente a las tarifas eléctricas de 2026.

## Estructura del Repositorio

El proyecto está organizado en dos aplicaciones independientes ejecutadas con Node.js:

* **`api/`**: Backend monolítico desarrollado en Node.js con Express. Gestiona el catálogo de 31 productos, los cálculos energéticos y las peticiones de la tienda.
* **`front/`**: Frontend desarrollado en Next.js con React. Consume la API y renderiza la interfaz responsiva con filtros, buscador y carrito de compras.

---

## Requisitos Previos

* **Node.js** (v26 o superior) y **npm** instalados en el sistema operativo.
* No requiere Docker ni servicios externos adicionales.

---

## Instalación y Ejecución (Paso a Paso)

Debes abrir **dos terminales** independientes en la raíz del proyecto: una para el servidor backend y otra para el cliente frontend.

### 1. Crear y poblar la BD. Ejecutar el Backend (`api/`)

En la primera terminal, navega a la carpeta `api`, instala las dependencias y levanta el servidor:

* **crear-bd.js** es un script que crea y pobla la bd necesaria para que la pagina funcione bien.

```bash
cd api
npm install
npm run crear-bd
npm start

---

### 2. Ejecutar el Backend (`front/`)

En la segunda terminal se debe ejecutar el front, navega a la carpeta `front/`, instala las dependencias
y arranca el servidor


```bash
cd front
npm install
npm run dev

