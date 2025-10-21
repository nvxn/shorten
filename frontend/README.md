
# Shorten – URL Shortener

**Convertí tus enlaces largos en una versión más corta y fácil de compartir.**

## 📝 Descripción

Shorten es un acortador de URLs minimalista y moderno construido con:

- **Next.js** y **TypeScript**
- **Tailwind CSS**
- **ShadCN UI**
- **Sonner** para notificaciones (toasts)

Permite al usuario:

- Ingresar una URL y generar una versión corta.
- Copiar la URL corta al portapapeles.
- Recibir feedback inmediato mediante loaders y notificaciones.

## ⚡ Características

- Validación de URLs estricta.
- Manejo de errores claros y consistentes.
- UI minimalista, centrada y responsiva.
- Notificaciones usando Sonner.
- Componente reutilizable `UrlForm`.
- API route `/api/shorten` optimizada.
- Loader visual al procesar URLs.

## ⚙️ Variables de entorno

Archivo `.env`:

```env
BACKEND_URL=https://tu-backend.com/shorten
```

> Asegurate de definir `BACKEND_URL` para que el API route funcione correctamente.

## 🚀 Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/nvxn/shorten.git
cd shorten
```

2. Instalar dependencias:

```bash
pnpm install
```

3. Configurar variables de entorno en `.env`:

```env
BACKEND_URL=https://tu-backend.com/shorten
```

4. Ejecutar el proyecto en desarrollo:

```bash
pnpm dev
```

El proyecto estará disponible en: [http://localhost:3000](http://localhost:3000)

## 🧩 Uso

1. Ingresa la URL que querés acortar en el formulario.  
2. Presioná **Acortar URL**.  
3. Recibí la URL corta y copiá al portapapeles con el botón correspondiente.  
4. (Opcional) Podés ver el historial de URLs generadas si integrás almacenamiento local.

## 🔧 API `/api/shorten`

- **Método:** `POST`
- **Request body:**

```json
{
  "url": "https://example.com/milarga-url"
}
```

- **Respuestas:**

**Éxito (200)**

```json
{
  "shortUrl": "https://short.ly/abcd1234"
}
```

**Error (400)**

```json
{
  "error": "URL no proporcionada o inválida"
}
```

**Error interno (500)**

```json
{
  "error": "Error interno del servidor"
}
```

## 🎨 Estilo y UI

- Tipografías: **Geist Sans** y **Geist Mono**
- Colores neutros con **Tailwind CSS**
- Notificaciones suaves con **Sonner**
- Loader visual para indicar procesamiento de URLs

## ⚖️ Licencia

Este proyecto es **Open Source** bajo licencia MIT.