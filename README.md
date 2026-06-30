# JoshuaDev - Portafolio Profesional de Adalberto León

Este es el portafolio profesional de **Adalberto León (Joshua)**, diseñado y construido a mano como una vitrina digital premium para exhibir mis capacidades en ingeniería de software, automatizaciones de procesos y desarrollo Full Stack.

El sitio cuenta con una estética minimalista sobria inspirada en el diseño suizo (pizarra oscura mate, tipografías espaciadas y detalles en verde esmeralda plano), libre de clichés de Inteligencia Artificial.

---

## 🚀 Características del Proyecto

### 1. Sistema Multilingüe Completo (ES / EN)
* Implementado de manera nativa mediante un Contexto de React (`LanguageContext`) y diccionarios centralizados de traducción (`translations.ts`).
* El cambio de idioma es dinámico y no requiere recargas de página lentas, recordando la preferencia del usuario en su navegador (`localStorage`).

### 2. Diseño Minimalista de Doble Perfil (Hero)
* **Perfil de Negocios**: Presenta mis hitos clave (3+ años, localización híbrida en Barranquilla, estudios de ingeniería) de forma comprensible para clientes comerciales.
* **Perfil de Ingeniería**: Un bloque visual que simula el archivo `developer.json` en colores planos de editor de código, ideal para reclutadores técnicos.

### 3. Habilidades Técnicas Estructuradas (Senior Stack)
* Organizadas por especialidades (Backend, Frontend, Bases de Datos, Automatización y Herramientas).
* Clasificación de nivel en solo 3 categorías claras: *Expert*, *Advanced* e *Intermediate*, eliminando porcentajes de carga infantiles.

### 4. Seguridad de Frontend & Formularios
* **Desactivación de Herramientas de Desarrollador**: Script integrado mediante `next/script` que deshabilita el clic derecho (`contextmenu`), atajos de teclado para inspeccionar (`F12`, `Ctrl+Shift+I/J/C`) y la visualización de código fuente (`Ctrl+U`).
* **Protección Honeypot Antispam**: El formulario de contacto incluye un campo invisible que atrapa a los bots de spam y rechaza de forma silenciosa el correo.
* **Sanitización de Datos**: Limpieza automática de scripts XSS y tags HTML en las entradas del formulario antes del envío.
* **Formulario Real (Web3Forms)**: Envío directo del formulario a la API de Web3Forms para recibir los correos del portafolio al instante en `joshualion9@gmail.com`.

### 5. Optimización de Rendimiento y SEO
* precarga de fuentes de Google (`Outfit` y `Plus Jakarta Sans`) desde el servidor con el módulo `next/font/google` para evitar parpadeos visuales (FOUT).
* Metadatos dinámicos e indexación configurada para SEO (OpenGraph, keywords y robots).

---

## 🛠️ Tecnologías Utilizadas

* **Framework**: [Next.js](https://nextjs.org/) (React v19, App Router)
* **Estilizado**: Vanilla CSS puro y CSS Modules
* **Animaciones**: [Framer Motion](https://www.framer.com/motion/)
* **Iconografía**: [Lucide React](https://lucide.dev/)
* **API de Correo**: [Web3Forms API](https://web3forms.com/)
* **Compilador**: Turbopack

---

## 📦 Instalación y Desarrollo Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/JoshuaLeonK/portfolio.git
cd portfolio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar la clave de Web3Forms
Crea un archivo `.env.local` en la raíz del proyecto y agrega tu Access Key:
```env
NEXT_PUBLIC_WEB3FORMS_KEY=tu_access_key_aqui
```

### 4. Ejecutar el entorno de desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 5. Compilar para producción
```bash
npm run build
```
