import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

/** Escapa el input del usuario antes de interpolarlo en el HTML del correo. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: ContactInput) {
  const rows: Array<[string, string]> = [
    ["Nombre", data.nombre],
    ["Correo", data.email],
    ["Empresa", data.empresa?.trim() ? data.empresa : "—"],
  ];

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#F7F8FA; padding:32px;">
      <div style="max-width:560px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 8px 24px -8px rgba(16,24,40,0.08);">
        <div style="background:#0A1F44; padding:24px 32px;">
          <p style="margin:0; color:#ffffff; font-size:18px; font-weight:600;">Nuevo contacto desde andaricore.com</p>
        </div>
        <div style="padding:32px;">
          <table style="width:100%; border-collapse:collapse;">
            ${rows
              .map(
                ([label, value]) => `
              <tr>
                <td style="padding:8px 0; color:#5B6478; font-size:13px; width:96px; vertical-align:top;">${label}</td>
                <td style="padding:8px 0; color:#0B1220; font-size:14px; font-weight:500;">${escapeHtml(value)}</td>
              </tr>`,
              )
              .join("")}
          </table>
          <div style="margin-top:24px; padding-top:24px; border-top:1px solid #E9EBF0;">
            <p style="margin:0 0 8px; color:#5B6478; font-size:13px;">Mensaje</p>
            <p style="margin:0; color:#0B1220; font-size:14px; line-height:1.6; white-space:pre-wrap;">${escapeHtml(data.mensaje)}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Demasiados envíos. Intenta de nuevo más tarde.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return NextResponse.json(
      { error: "Revisa los datos del formulario.", fieldErrors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    console.error(
      "[contact] Falta RESEND_API_KEY o CONTACT_EMAIL en el entorno.",
    );
    return NextResponse.json(
      { error: "El formulario no está disponible en este momento." },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      // TODO: reemplazar por un remitente de un dominio verificado en Resend
      // (p. ej. web@andaricore.com). "onboarding@resend.dev" solo entrega
      // al correo dueño de la cuenta.
      from: "Andari <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: parsed.data.email,
      subject: `Nuevo contacto: ${parsed.data.nombre}`,
      html: buildEmailHtml(parsed.data),
    });

    if (error) {
      console.error("[contact] Resend devolvió un error:", error);
      return NextResponse.json(
        { error: "No pudimos enviar tu mensaje. Intenta de nuevo." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[contact] Fallo inesperado al enviar:", error);
    return NextResponse.json(
      { error: "No pudimos enviar tu mensaje. Intenta de nuevo." },
      { status: 500 },
    );
  }
}
