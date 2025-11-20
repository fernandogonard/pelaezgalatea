# 🗺️ Mapeo de Rutas y Estructura del Proyecto

## Rutas Principales

### Inicio y Servicios
| Ruta | Componente | Archivo | SEO |
|------|-----------|---------|-----|
| `/` | Home | `pages/Home.jsx` | Meta tags + Schema LocalBusiness |
| `/servicios` | Services | `pages/Services.jsx` | Listado de servicios |
| `/servicios/:slug` | ServiceDetail | `pages/ServiceDetail.jsx` | Schema MedicalService |

### Casos y Información
| Ruta | Componente | Archivo | Características |
|------|-----------|---------|-----------------|
| `/antes-despues` | BeforeAfter | `pages/BeforeAfter.jsx` | Galería completa |
| `/sobre-mi` | About | `pages/About.jsx` | Información profesional |
| `/contacto` | Contact | `pages/Contact.jsx` | Mapa embed + formulario |

### Reservas y Landing Pages
| Ruta | Componente | Archivo | Uso |
|------|-----------|---------|-----|
| `/turnos` | Booking | `pages/Booking.jsx` | Opciones de reserva |
| `/:citySlug` | CityLanding | `pages/CityLanding.jsx` | SEO local por ciudad |

---

## Slugs de Ciudades

```
mar-del-plata  → /mar-del-plata
tandil         → /tandil
necochea       → /necochea
miramar        → /miramar
pinamar        → /pinamar
carilo         → /carilo
batan          → /batan
```

---

## Slugs de Servicios

```
odontologia-general      → /servicios/odontologia-general
limpieza-profilaxis      → /servicios/limpieza-profilaxis
estetica-dental          → /servicios/estetica-dental
ortodoncia               → /servicios/ortodoncia
implantes-dentales       → /servicios/implantes-dentales
blanqueamiento           → /servicios/blanqueamiento
urgencias-odontologicas  → /servicios/urgencias-odontologicas
odontopediatria          → /servicios/odontopediatria
rehabilitacion-oral      → /servicios/rehabilitacion-oral
```

---

## Estructura de Archivos

### Componentes (`src/components/`)

```
Navbar.jsx
├── Logo
├── Menu principal
├── Botón "Reservar Turno"
└── Responsive design

Footer.jsx
├── Información de contacto
├── Horarios
├── Redes sociales
└── Copyright

WhatsAppButton.jsx
├── Botón flotante
├── Enlace directo a WhatsApp
└── Mensaje predefinido

Gallery.jsx
├── Grid de casos
├── Lightbox modal
├── Navegación (prev/next)
└── Indicador de posición

ServiceCard.jsx
├── Icono de servicio
├── Título y descripción
└── Link al detalle

SEOHead.jsx
├── Meta tags dinámicos
├── Canonical URL
└── Schema JSON-LD
```

### Páginas (`src/pages/`)

```
Home.jsx
├── Hero section
├── Why us section
├── Service grid
└── CTA section

Services.jsx
├── Header
└── Service grid

ServiceDetail.jsx
├── Header con icono
├── Descripción larga
├── Galería de casos
└── CTA

BeforeAfter.jsx
├── Header
└── Gallery completa

About.jsx
├── Header
├── Contenido de texto
├── Sidebar con CTA
└── Información profesional

Contact.jsx
├── Información de contacto
├── Mapa embed
└── Formulario de contacto

Booking.jsx
├── Opciones de reserva
│   ├── Teléfono
│   ├── WhatsApp
│   └── Presencial
└── Información importante

CityLanding.jsx
├── Header dinámico
├── Introducción
├── Service grid
└── CTA específica de ciudad
```

### Datos (`src/data/`)

```
services.js
├── Array con 9 servicios
├── Propiedades: id, name, slug, description, icon, color
└── Función: getServiceBySlug()

beforeAfterCases.js
├── Array con 6 casos
├── Propiedades: id, service, title, before/after images
└── Función: getCasesByService()

cities.js
├── Array con 7 ciudades
├── Propiedades: id, name, slug, description
└── Función: getCityBySlug()
```

### Estilos (`src/styles/`)

```
global.css
├── Variables CSS (colores, sombras, etc.)
├── Reset global
└── Estilos base

components/
├── Navbar.module.css
├── Footer.module.css
├── WhatsAppButton.module.css
├── Gallery.module.css
└── ServiceCard.module.css

pages/
├── Home.module.css
├── Services.module.css
├── ServiceDetail.module.css
├── BeforeAfter.module.css
├── About.module.css
├── Contact.module.css
├── Booking.module.css
└── CityLanding.module.css
```

---

## Flujo de Datos

### Datos de Servicios
```
services.js
    ↓
Home.jsx (grid de 9 servicios)
Services.jsx (grid completo)
ServiceDetail.jsx (detalle individual)
CityLanding.jsx (grid 6 servicios)
```

### Datos de Casos
```
beforeAfterCases.js
    ↓
BeforeAfter.jsx (galería completa)
ServiceDetail.jsx (casos filtrados por servicio)
Gallery.jsx (componente reutilizable)
```

### Datos de Ciudades
```
cities.js
    ↓
CityLanding.jsx (página dinámica por slug)
Router (/:citySlug)
```

---

## Componentes Reutilizables

### Gallery
- Props: `cases` (array de casos)
- Renderiza: Grid + Lightbox
- Usado en: BeforeAfter, ServiceDetail

### ServiceCard
- Props: `service` (objeto servicio)
- Renderiza: Tarjeta con icono y CTA
- Usado en: Home, Services, CityLanding

### WhatsAppButton
- Props: Ninguna
- Renderiza: Botón flotante
- Usado en: Home, ServiceDetail, CityLanding

---

## Meta Tags Dinámicos

### Por Página
```
Home
├── title: "Odontóloga Pelaez Galatea | Mar del Plata"
├── description: "Servicios odontológicos integrales..."
└── schema: LocalBusiness

ServiceDetail
├── title: Dinámico (nombre del servicio)
├── description: Dinámico (descripción del servicio)
└── schema: MedicalService

CityLanding
├── title: Dinámico (ciudad)
├── description: Dinámico (descripción ciudad)
└── schema: LocalBusiness + serviceArea
```

---

## Recursos Externos

### Imágenes
- Ubicación: `/public/images/cases/`
- Formato esperado: `case{id}-before.jpg` y `case{id}-after.jpg`
- Estado actual: Placeholders

### Favicon
- Ubicación: `/public/favicon.ico`
- Recomendación: Diente o dentista

### Google Maps
- Embed en Contact.jsx
- URL dinámica (puede actualizarse)

---

## Notas Técnicas

### CSS Modules
- Evita conflictos de nombres
- Único por componente/página
- Imports: `import styles from '../styles/components/Navbar.module.css'`

### React Router
- SPA (Single Page Application)
- Rutas configuradas en App.jsx
- No requiere refresh

### React Helmet
- SEO dinámico
- Cambios de meta tags sin refresh
- Propios en cada página con `<Helmet>`

### Responsive Design
- Breakpoint móvil: 768px
- Breakpoint tablet: 968px
- Mobile-first approach

---

## Performance

### Lazy Loading
- Imágenes: `loading="lazy"`
- Componentes: React Router lazy (puede agregarse)

### Optimizaciones
- CSS Modules (no duplica CSS)
- Vite (bundling rápido)
- React 19 (mejor performance)

---

**Documento generado: 20 de noviembre de 2025**
