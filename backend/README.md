# 📘 Proyecto: URL Shortener API

Servicio backend minimalista y escalable para acortar URLs,
desarrollado con **Node.js**, **TypeScript**, **Express.js**, y
**MongoDB**.\
Incluye validación de URLs, limitación de peticiones, control de
errores, y conexión con la base de datos.

------------------------------------------------------------------------

## 🚀 Características principales

-   ✂️ Acortamiento de URLs únicas mediante `nanoid`
-   🔁 Redirección automática a la URL original
-   🧠 Validación de formato de URL con `validator`
-   🧱 Persistencia en MongoDB con `mongoose`
-   🚦 Protección anti-abuso con `express-rate-limit`
-   ⚙️ Configuración dinámica mediante variables de entorno (`dotenv` +
    `zod`)
-   🧩 Arquitectura modular, orientada a clases

------------------------------------------------------------------------

## ⚙️ Instalación

``` bash
# 1. Clonar el repositorio
git clone https://github.com/nvxn/shorten-api.git

# 2. Instalar dependencias
pnpm install

# 3. Configurar variables de entorno
cp .env.example .env

# 4. Ejecutar en modo desarrollo
pnpm dev
```

------------------------------------------------------------------------

## 🌍 Variables de entorno (.env)
- `PORT` Puerto en el que corre el servidor.
- `WEB` URL base pública del proyecto (por ejemplo, `https://short.ly`).
- `MONGO_DB_CONNECTION` Cadena de conexión a MongoDB.
- `RATE_LIMIT_WINDOW_MS` Ventana de tiempo del rate limiter (ms).
- `RATE_LIMIT_MAX` Máximo de requests por IP en esa ventana.

------------------------------------------------------------------------

## 📡 Endpoints principales

### 🔹 `GET /health-check`

Verifica que el servidor esté activo.\
**Respuesta:** `{ "message": "Ok" }`

------------------------------------------------------------------------

### 🔹 `POST /`

Crea una URL acortada.

**Body:**

``` json
{ "url": "https://example.com" }
```

**Respuesta exitosa (201):**

``` json
{ "shortUrl": "https://short.ly/abc123" }
```

**Errores posibles:** - 400 → URL inválida o sin protocolo - 500 → No se
pudo generar clave única

------------------------------------------------------------------------

### 🔹 `GET /:key`

Redirige a la URL original asociada a la clave.\
**Ejemplo:** `/abc123` → `https://example.com`

**Errores posibles:** - 404 → URL no encontrada

------------------------------------------------------------------------

## 🧠 Lógica del flujo

1.  El usuario envía una URL vía `POST /`
2.  Se valida el formato con `validator.isURL`
3.  Si ya existe, se devuelve su `shortUrl`
4.  Si no, se genera una clave única con `nanoid`
5.  Se guarda en MongoDB (`key`, `url`)
6.  Al acceder con `GET /:key`, se busca y redirige

------------------------------------------------------------------------

## 🧱 Rate Limiting

El middleware `express-rate-limit` previene abusos:

``` ts
windowMs: 60 * 1000, // 1 minuto
max: 100,            // Máx. 100 requests por IP
```

Si se excede, devuelve:\
`{ "error": "Too many requests, please try again later." }`

------------------------------------------------------------------------

## 🧪 Scripts disponibles

- `pnpm run dev`     Ejecuta con ts-node-dev en modo desarrollo
- `pnpm run build`   Compila el proyecto a JavaScript
- `pnpm start`       Ejecuta el build resultante
------------------------------------------------------------------------

## 🧤 Buenas prácticas implementadas

-   Validación estricta de entorno (`zod`)
-   Control de errores centralizado (`errorHandler`)
-   Separación por capas (controladores, rutas, middlewares, utilidades)
-   Safe shutdown del servidor (`SIGINT` / `SIGTERM`)
-   Evita duplicar URLs con comprobación previa en DB

------------------------------------------------------------------------

## 📘 Autor

**Nahuel Gómez**\
Desarrollador Full Stack --- [nahuelgomez.dev](https://nahuelgomez.dev)

------------------------------------------------------------------------
