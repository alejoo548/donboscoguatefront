# Estructura de Contenido - Strapi (Colegio Don Bosco Carchá)

Este documento describe la estructura actual de tipos de contenido, componentes y Dynamic Zones configurados en el proyecto de Strapi.

---

## 1. Single Types (Tipos Únicos)

### `Global`
Información global del sitio que se comparte en todo el proyecto (footer, redes sociales, datos de contacto, etc.).

**Campos principales:**
- `descripcion_footer` (Text)
- `telefono`
- `correo`
- `direccion`
- `logo_header` (Media)
- `logo_carcha` (Media)

**Componentes:**
- `shared.redes-sociales` (repetible)
- `shared.contacto`
- `shared.links-extras` (repetible)

---

### `Inicio`
Página principal del colegio.

**Componentes:**
- `estadisticas` (componente)
- `carrusel_multimedia` → componente `inicio.imagenes-carrusel` (repetible, recomendado 1-8)
- `nuestros_pilares` → componente `inicio.bloque-identidad` (repetible, recomendado 1-10)
- `secciones_dinamicas` → **Dynamic Zone**

---

### `Contacto`
Single Type para la página de contacto.

**Campos:**
- `titulo` (Text)
- `titulo_secundario` (Text)

---

## 2. Collection Types (Tipos de Colección)

### `Quienes-somos-paginas`
Páginas dinámicas de la sección "Quiénes Somos".

**Campos principales:**
- `titulo`
- `slug`
- `banner` (Media)
- `color_fondo_banner`
- `activar_filtro` (Boolean)
- `secciones` → **Dynamic Zone**

---

### `Niveles-academicos-paginas`
Páginas por nivel académico.

**Campos principales:**
- `titulo`
- `slug`
- `descripcion_hero`
- `banner`
- `secciones` → **Dynamic Zone**

---

### `Docentes-paginas`
Páginas de docentes agrupados por nivel.

**Campos principales:**
- `titulo`
- `nivelacademico`
- `profesores` (repetible) → componente `shared.profesores`

---

### `Mensajes`
Colección donde se almacenan los mensajes enviados desde el formulario de contacto.

**Campos:**
- `nombre_completo`
- `correo_electronico`
- `telefono`
- `comentario`

---

## 3. Componentes (Components)

### Componentes Compartidos (`shared`)
- `redes-sociales`
- `contacto`
- `links-extras`
- `profesores`
- `encabezado-seccion`
- `grid-tarjetas`
- `informacion-centrada`
- `lista`
- `items`
- `minititulo`
- `texto-centrado`
- `grid-objetivos`

### Componentes de Inicio (`inicio`)
- `estadisticas`
- `imagenes-carrusel`
- `bloque-identidad`
- `seccion-personalizada`
- `shared-encabezado-seccion`

---

## 4. Dynamic Zones

Se utilizan para dar flexibilidad al administrador de contenido.

**Ubicaciones principales:**

| Ubicación                        | Campo                | Componentes permitidos                          |
|----------------------------------|----------------------|--------------------------------------------------|
| Inicio                           | `secciones_dinamicas` | `inicio.bloque-identidad`, `inicio.seccion-personalizada`, `inicio.shared-encabezado-seccion` |
| Quienes Somos Páginas            | `secciones`          | Varios componentes shared + personalizados      |
| Niveles Académicos Páginas       | `secciones`          | Varios componentes shared + personalizados      |

---

## 5. Recomendaciones Actuales

### Buenas prácticas que ya se están usando:
- Uso correcto de **Dynamic Zones** para flexibilidad.
- Separación clara entre contenido global y páginas específicas.
- Uso de componentes repetibles donde corresponde.

### Mejoras recomendadas:

1. **Centralizar componentes**
   - Evitar duplicar componentes similares entre `shared` e `inicio`.

2. **Documentación para editores**
   - Crear guías simples de qué componente usar en cada sección.

3. **Seguridad del formulario de contacto**
   - Usar API Token con permisos limitados (solo `create` en `Mensajes`).
   - Implementar sanitización en `lifecycles.js` del Content Type `Mensaje`.

4. **Estructura de carpetas en Strapi**
   - Mantener buena organización en `src/components` y `src/api`.

---

**Última actualización:** Mayo 2026

---

¿Quieres que agregue más detalle sobre algún Content Type específico, o que cree también una versión más corta para que la usen los administradores de contenido?