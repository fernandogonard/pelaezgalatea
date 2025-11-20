# 🦷 Sitio Web - Odontóloga Pelaez Galatea

Sitio web profesional para la Dra. Pelaez Galatea, ubicada en Rodríguez Peña 1502, Mar del Plata.

## 🎯 Características Principales

✅ **Arquitectura moderna con React + Vite**

- Framework: React 19 con JSX
- Routing: React Router con navegación SPA
- Estilos: CSS Modules para componentes y páginas
- SEO: React Helmet Async para meta tags dinámicas

✅ **Galería Interactiva Antes/Después**

- Efecto visual antes/después con clip-path
- Lightbox modal con navegación
- Transiciones suaves
- Responsive design

✅ **SEO Local Optimizado**

- Schema JSON-LD (LocalBusiness, Dentist)
- Meta tags dinámicos por página
- URLs semánticas
- Imágenes con alt text
- Landing pages por ciudad

✅ **Páginas y Secciones**

- **Home**: Presentación y servicios destacados
- **Servicios**: Catálogo completo de servicios (9 categorías)
- **Detalle de Servicio**: Páginas individuales por especialidad
- **Casos Antes/Después**: Galería interactiva
- **Sobre Mí**: Información profesional
- **Contacto**: Ubicación, horarios y formulario
- **Reservar Turno**: Opciones de contacto y reserva
- **Landings SEO**: Mar del Plata, Tandil, Necochea, Miramar, Pinamar, Cariló, Batán

✅ **Componentes Reutilizables**

- Navbar con menú fijo
- Footer con información de contacto
- Botón flotante de WhatsApp
- Galería con lightbox
- Tarjetas de servicios
- SEO Head para meta tags

✅ **Datos Estructurados**

- 9 servicios odontológicos
- 6 casos de éxito antes/después
- 7 ciudades con landing pages

## 📁 Estructura del Proyecto

```bash
src/
├── components/
│   ├── Navbar.jsx          # Navegación principal
│   ├── Footer.jsx          # Pie de página
│   ├── WhatsAppButton.jsx  # Botón flotante
│   ├── Gallery.jsx         # Galería antes/después
│   ├── ServiceCard.jsx     # Tarjeta de servicio
│   └── SEOHead.jsx         # Gestor de meta tags
├── pages/
│   ├── Home.jsx            # Página de inicio
│   ├── Services.jsx        # Listado de servicios
│   ├── ServiceDetail.jsx   # Detalle del servicio
│   ├── BeforeAfter.jsx     # Galería completa
│   ├── About.jsx           # Sobre la odontóloga
│   ├── Contact.jsx         # Contacto
│   ├── Booking.jsx         # Reservar turno
│   └── CityLanding.jsx     # Landing por ciudad
├── data/
│   ├── services.js         # Array de servicios
│   ├── beforeAfterCases.js # Casos antes/después
│   └── cities.js           # Ciudades
├── styles/
│   ├── global.css          # Estilos globales
│   ├── components/         # CSS modules de componentes
│   └── pages/              # CSS modules de páginas
├── App.jsx                 # Router principal
└── main.jsx                # Entry point
```

## 🚀 Instalación y Uso

### Requisitos previos

- Node.js v16+
- npm o yarn

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:5173` (o el puerto mostrado en terminal)

### Compilación para producción

```bash
npm run build
```

## 📋 Servicios Incluidos

1. **Odontología General** - Cuidados integrales
2. **Limpieza y Profilaxis** - Mantenimiento preventivo
3. **Estética Dental** - Blanqueamiento y carillas
4. **Ortodoncia** - Alineación dental
5. **Implantes Dentales** - Reemplazo de piezas
6. **Blanqueamiento** - Clareado profesional
7. **Urgencias Odontológicas** - Atención inmediata
8. **Odontopediatría** - Cuidado infantil
9. **Rehabilitación Oral** - Reconstrucción completa

## 📍 Ciudades Cubiertas

- Mar del Plata (principal)
- Tandil
- Necochea
- Miramar
- Pinamar
- Cariló
- Batán

## 🔧 Tecnologías Utilizadas

- **React 19**: UI library
- **Vite 7**: Build tool
- **React Router 6**: Routing
- **React Helmet Async 2**: SEO meta tags
- **CSS Modules**: Component styling

## 📱 Responsive Design

El sitio está completamente optimizado para:

- 📱 Dispositivos móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1200px+)

## 🎨 Paleta de Colores

- **Primary**: #2196F3 (Azul)
- **Secondary**: #4CAF50 (Verde)
- **Accent**: #FF9800 (Naranja)
- **Danger**: #F44336 (Rojo)
- **WhatsApp**: #25D366 (Verde WhatsApp)

## 🔍 SEO

- **Meta tags dinámicos** por página
- **Schema JSON-LD** para Local Business y Dentist
- **URLs semánticas** y limpias
- **Imágenes optimizadas** con alt text
- **Sitemap compatible** (puede agregarse)
- **Mobile-first** design

## 📞 Información de Contacto

- **Teléfono**: 221-661-4289
- **WhatsApp**: [wa.me/2216614289](https://wa.me/2216614289)
- **Dirección**: Rodríguez Peña 1502, Mar del Plata
- **Horarios**: Lunes-Viernes 9:00-18:00, Sábado 9:00-14:00

## 🎯 Próximos Pasos Recomendados

1. **Reemplazar imágenes placeholder** en `beforeAfterCases.js`
2. **Agregar logo y favicon** en `public/`
3. **Configurar dominio y hosting**
4. **Implementar backend** para formulario de contacto
5. **Agregar más casos antes/después** reales
6. **Integrar Google Analytics**
7. **Implementar gestión de turnos** (Calendly, Acuity Scheduling)

## 📝 Licencia

Este proyecto es específicamente para la Dra. Pelaez Galatea.

---

**¡El sitio está listo para comenzar!** 🚀
