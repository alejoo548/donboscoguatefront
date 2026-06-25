import type { APIRoute } from 'astro';

// Reintenta ante fallas de red transitorias (ej. Strapi reiniciando) en vez de
// fallar al primer intento, para que la comunicacion entre el sitio y Strapi sea confiable.
async function fetchStrapiConReintento(
  url: string,
  init: RequestInit,
  intentos = 2,
  timeoutMs = 8000
): Promise<Response> {
  let ultimoError: unknown;
  for (let i = 0; i < intentos; i++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...init, signal: controller.signal });
    } catch (err) {
      ultimoError = err;
      if (i < intentos - 1) await new Promise((r) => setTimeout(r, 300 * (i + 1)));
    } finally {
      clearTimeout(timeout);
    }
  }
  throw ultimoError;
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const nombre_completo = (body.nombre_completo || '').trim();
    const correo_electronico = (body.correo_electronico || '').trim();
    const telefono = (body.telefono || '').trim();
    let comentario = (body.comentario || '').trim();

    // 1. Validaciones básicas de presencia
    if (!nombre_completo || !correo_electronico || !telefono || !comentario) {
      return new Response(
        JSON.stringify({ error: { message: 'Todos los campos obligatorios deben estar completos.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 2. Validación de nombre (solo letras y espacios, sin símbolos ni números, máximo 80 caracteres)
    if (nombre_completo.length > 80) {
      return new Response(
        JSON.stringify({ error: { message: 'El nombre no puede superar los 80 caracteres.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(nombre_completo)) {
      return new Response(
        JSON.stringify({ error: { message: 'El nombre solo puede contener letras y espacios.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 3. Validación de formato de correo (máximo 150 caracteres)
    if (correo_electronico.length > 150) {
      return new Response(
        JSON.stringify({ error: { message: 'El correo electrónico no puede superar los 150 caracteres.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo_electronico)) {
      return new Response(
        JSON.stringify({ error: { message: 'El correo electrónico no es válido.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 4. Validación de formato de teléfono (8 dígitos, formato Guatemala)
    if (!/^\d{8}$/.test(telefono)) {
      return new Response(
        JSON.stringify({ error: { message: 'El teléfono debe tener exactamente 8 dígitos numéricos.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 5. Validación de longitud de comentario (el frontend ya limita a 1000, esto cubre llamadas directas a la API)
    if (comentario.length > 1000) {
      return new Response(
        JSON.stringify({ error: { message: 'El comentario no puede superar los 1000 caracteres.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 5.1. Validación de caracteres permitidos en el comentario (letras, números, espacios y , . ; -)
    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9\s.,;-]+$/.test(comentario)) {
      return new Response(
        JSON.stringify({ error: { message: 'El comentario contiene caracteres no permitidos. Utilice únicamente letras, números y los signos , . ; -.' } }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 6. Sanitización de etiquetas HTML básicas
    comentario = comentario.replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // 5. Configurar llamada segura a Strapi
    const strapiUrl = import.meta.env.STRAPI_URL || import.meta.env.PUBLIC_STRAPI_URL;
    // Usamos primero el token dedicado al formulario; el token general puede no tener permiso de crear mensajes.
    const strapiToken =
      import.meta.env.STRAPI_CONTACT_TOKEN ||
      import.meta.env.PUBLIC_STRAPI_CONTACT_TOKEN ||
      import.meta.env.STRAPI_API_TOKEN;

    if (!strapiUrl) {
      console.error('[API Contacto] STRAPI_URL no está configurado en el servidor.');
      return new Response(
        JSON.stringify({ error: { message: 'Servicio temporalmente no disponible.' } }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const targetUrl = `${strapiUrl.replace(/\/$/, '')}/api/mensajes`;

    const response = await fetchStrapiConReintento(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(strapiToken ? { Authorization: `Bearer ${strapiToken}` } : {}),
      },
      body: JSON.stringify({
        data: {
          nombre_completo,
          correo_electronico,
          telefono,
          comentario,
        },
      }),
    });

    if (response.ok) {
      return new Response(
        JSON.stringify({ success: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      const errorData = await response.json().catch(() => ({}));
      const strapiError = errorData?.error?.message ?? `Error HTTP de Strapi ${response.status}`;
      console.error('[API Contacto] Error de Strapi:', strapiError);
      return new Response(
        JSON.stringify({ error: { message: strapiError } }),
        { status: response.status, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error: any) {
    const esErrorDeConexion = error?.name === 'AbortError' || error instanceof TypeError;
    console.error('[API Contacto] Error interno:', error);
    return new Response(
      JSON.stringify({
        error: {
          message: esErrorDeConexion
            ? 'No fue posible comunicarse con el servidor. Por favor, intente nuevamente en unos momentos.'
            : 'Ocurrió un error inesperado al procesar la solicitud.',
        },
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
