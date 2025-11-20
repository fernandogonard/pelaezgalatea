# 📚 Guía Rápida - Sitio Web Pelaez Galatea

## 🎯 ¿Qué se ha creado?

Un sitio web profesional **completo** para la odontóloga Pelaez Galatea con:

### ✅ Arquitectura
- React 19 + Vite (rápido y moderno)
- React Router (navegación SPA)
- CSS Modules (estilos aislados)
- React Helmet (SEO dinámico)

### ✅ Páginas Creadas (8)
1. **Home** - Página principal con hero, características y CTA
2. **Servicios** - Catálogo completo con 9 servicios
3. **Detalle de Servicio** - Página individual por especialidad
4. **Antes/Después** - Galería interactiva con lightbox
5. **Sobre Mí** - Información profesional de la odontóloga
6. **Contacto** - Ubicación, mapa embed y formulario
7. **Reservar Turno** - Opciones de contacto y reserva
8. **Landings SEO** - Páginas por ciudad (7 ciudades)

### ✅ Componentes Reutilizables (6)
- `Navbar` - Navegación con logo y menú
- `Footer` - Pie de página con información
- `WhatsAppButton` - Botón flotante verde
- `Gallery` - Galería antes/después con lightbox
- `ServiceCard` - Tarjeta de servicio
- `SEOHead` - Gestor de meta tags

### ✅ Datos Estructurados
- **9 servicios** con descripciones y colores
- **6 casos** antes/después con detalles
- **7 ciudades** con landing pages SEO

### ✅ Estilos
- CSS Modules para cada componente y página
- Diseño responsive (móvil, tablet, desktop)
- Paleta profesional de colores
- Animaciones y transiciones suaves

### ✅ SEO Incluido
- Meta tags dinámicos por página
- Schema JSON-LD (LocalBusiness, Dentist)
- URLs semánticas y limpias
- Imágenes con alt text

---

## 🚀 Cómo Usar

### Iniciar el servidor
```bash
npm run dev
```
El sitio abrirá en `http://localhost:5173` (o el puerto que muestre)

### Compilar para producción
```bash
npm run build
```

### Estructura de carpetas
```
src/
├── components/     # Componentes reutilizables
├── pages/         # Páginas principales
├── data/          # Arrays de servicios, casos, ciudades
├── styles/        # CSS Modules y estilos globales
├── App.jsx        # Router configurado
└── main.jsx       # Entry point
```

---

## 📝 Cómo Personalizar

### 1️⃣ Cambiar Información de Contacto
Busca y reemplaza en archivos:
- Teléfono: `2216614289` → tu teléfono
- Dirección: `Rodríguez Peña 1502` → tu dirección
- Horarios: En componentes y páginas

### 2️⃣ Agregar Servicios
En `src/data/services.js`, agrega al array:
```javascript
{
  id: 'nuevo-servicio',
  name: 'Nombre del Servicio',
  slug: 'nuevo-servicio',
  description: 'Descripción corta',
  metaDescription: 'Para SEO',
  longDescription: 'Descripción larga',
  icon: '🦷',
  color: '#2196F3',
}
```

### 3️⃣ Agregar Casos Antes/Después
En `src/data/beforeAfterCases.js`:
```javascript
{
  id: 7,
  service: 'ortodoncia',
  title: 'Título del caso',
  description: 'Descripción',
  beforeImage: '/images/cases/case7-before.jpg',
  afterImage: '/images/cases/case7-after.jpg',
  duration: '24 meses',
  treatment: 'Tipo de tratamiento',
}
```

### 4️⃣ Cambiar Colores
En `src/styles/global.css`, modifica las variables:
```css
:root {
  --primary-color: #2196F3;      /* Azul primario */
  --secondary-color: #4CAF50;    /* Verde */
  --accent-color: #FF9800;       /* Naranja */
}
```

### 5️⃣ Agregar Imágenes
1. Copia imágenes a `public/images/`
2. Actualiza rutas en `beforeAfterCases.js`
3. Reemplaza placeholders

---

## 🔍 Rutas Disponibles

| Ruta | Página |
|------|--------|
| `/` | Home |
| `/servicios` | Todos los servicios |
| `/servicios/:slug` | Detalle del servicio |
| `/antes-despues` | Galería completa |
| `/sobre-mi` | Información profesional |
| `/contacto` | Contacto |
| `/turnos` | Reservar turno |
| `/:citySlug` | Landing por ciudad |

### Slugs de ciudades
- `mar-del-plata`
- `tandil`
- `necochea`
- `miramar`
- `pinamar`
- `carilo`
- `batan`

---

## 📱 Características Mobile

✅ Menú responsive
✅ Galería swipe
✅ Botón WhatsApp optimizado
✅ Formularios adaptables
✅ Imágenes lazy loading

---

## 🔧 Dependencias Instaladas

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^6.x",
  "react-helmet-async": "^2.0.5"
}
```

---

## 📞 Información Actual (Ejemplo)

- **Odontóloga**: Pelaez Galatea
- **Teléfono**: 221-661-4289
- **WhatsApp**: https://wa.me/2216614289
- **Dirección**: Rodríguez Peña 1502, Mar del Plata
- **Horarios**: Lunes-Viernes 9:00-18:00, Sábado 9:00-14:00

---

## 🎨 Colores de Servicios

Cada servicio tiene un color asignado:
- 🦷 Odontología General: #2196F3 (Azul)
- ✨ Limpieza: #4CAF50 (Verde)
- 😁 Estética: #FF9800 (Naranja)
- 📐 Ortodoncia: #9C27B0 (Púrpura)
- 🔩 Implantes: #F44336 (Rojo)
- ⚪ Blanqueamiento: #00BCD4 (Celeste)
- 🚨 Urgencias: #E91E63 (Rosa)
- 👶 Odontopediatría: #673AB7 (Índigo)
- 🦁 Rehabilitación: #FF5722 (Naranja oscuro)

---

## 🎯 Próximos Pasos

1. ✅ Agregar imágenes reales (casos antes/después)
2. ✅ Personalizar textos con información real
3. ✅ Agregar favicon y logo
4. ✅ Configurar dominio
5. ✅ Implementar backend para formularios
6. ✅ Agregar Google Analytics
7. ✅ Integrar plataforma de turnos

---

## ❓ Preguntas Frecuentes

**P: ¿Cómo agrego más servicios?**
R: En `src/data/services.js`, agrega un nuevo objeto al array.

**P: ¿Cómo cambio la paleta de colores?**
R: En `src/styles/global.css`, modifica las variables CSS en `:root`.

**P: ¿Cómo agrego más casos antes/después?**
R: En `src/data/beforeAfterCases.js`, agrega nuevos objetos.

**P: ¿Cómo cambio el número de teléfono?**
R: Busca y reemplaza `2216614289` en todo el proyecto.

**P: ¿El sitio es SEO-friendly?**
R: Sí, incluye meta tags dinámicos, Schema JSON-LD, URLs semánticas, y está optimizado para mobile-first.

---

**¡El proyecto está completamente funcional y listo para usar!** 🚀
