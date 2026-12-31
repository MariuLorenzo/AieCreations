import { Resend } from 'resend';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { error: 'El cuerpo de la solicitud no es un JSON válido.' },
        400
      );
    }

    const nombre = String(body?.nombre ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const mensaje = String(body?.mensaje ?? '').trim();
    // Campo honeypot oculto anti-spam: los humanos lo dejan vacío.
    const website = String(body?.website ?? '').trim();

    if (website) {
      return jsonResponse({ ok: true, message: 'Mensaje recibido.' }, 200);
    }

    if (!nombre || !email || !mensaje) {
      return jsonResponse(
        { error: 'Por favor completá nombre, correo electrónico y mensaje.' },
        400
      );
    }

    if (nombre.length > 120 || email.length > 160 || mensaje.length > 4000) {
      return jsonResponse(
        { error: 'Uno de los campos supera la longitud máxima permitida.' },
        400
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return jsonResponse(
        { error: 'Ingresá un correo electrónico válido.' },
        400
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || 'mariulorenzo@gmail.com';

    if (!apiKey) {
      return jsonResponse(
        {
          error:
            'El servicio de correo aún no está configurado en el servidor (falta RESEND_API_KEY).',
        },
        500
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(nombre);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(mensaje).replace(/\n/g, '<br />');

    const { data, error } = await resend.emails.send({
      from: 'AIE Creations <onboarding@resend.dev>',
      to: [contactEmail],
      replyTo: email,
      subject: `Nuevo mensaje desde AIE Creations — ${nombre}`,
      text: [
        `Nombre: ${nombre}`,
        `Email: ${email}`,
        '',
        'Mensaje:',
        mensaje,
      ].join('\n'),
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
          <h2 style="margin-bottom: 12px; color: #8B5CF6;">Nuevo mensaje desde AIE Creations</h2>
          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Correo:</strong> ${safeEmail}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Mensaje:</strong></p>
          <p style="background: #f8fafc; padding: 14px; border-radius: 8px; border-left: 3px solid #00A6ED;">
            ${safeMessage}
          </p>
          <p style="font-size: 12px; color: #64748b; margin-top: 20px;">
            Respondé directamente a este correo para contestarle a ${safeName}.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Error de Resend:', error);
      return jsonResponse(
        { error: 'No se pudo enviar el correo en este momento. Intentá más tarde.' },
        502
      );
    }

    return jsonResponse(
      { ok: true, id: data?.id ?? null, message: 'Mensaje enviado con éxito.' },
      200
    );
  } catch (err) {
    console.error('Error inesperado en /api/contact:', err);
    return jsonResponse(
      { error: 'Ocurrió un error interno al enviar tu mensaje.' },
      500
    );
  }
}

export async function GET() {
  return jsonResponse({ error: 'Método no permitido. Usá POST.' }, 405);
}
