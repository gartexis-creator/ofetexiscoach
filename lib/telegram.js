// ============================================================
//  Aviso por Telegram (a Ofelia) cuando entra una reserva.
//  Se activa solo si están TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID.
//  Si no están, no se rompe nada: simplemente no envía el aviso
//  (los datos siempre quedan guardados en el panel y llega el correo).
// ============================================================

export async function enviarTelegram(texto) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { ok: false, skipped: true };

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: texto,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) {
      console.error('[telegram] respondió', res.status, await res.text().catch(() => ''));
      return { ok: false };
    }
    return { ok: true };
  } catch (e) {
    console.error('[telegram] Error al enviar:', e.message);
    return { ok: false };
  }
}

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Aviso breve para Telegram: solo lo esencial para reconocer la reserva.
// Los datos completos (correo, WhatsApp, mensaje) llegan por email y están en el panel.
export function textoReservaTelegram({ nombre, etiquetaFecha, rangoHora }) {
  return [
    '🗓️ <b>Nueva Sesión de Claridad reservada</b>',
    '',
    `<b>${esc(nombre)}</b> apartó un horario:`,
    `${esc(etiquetaFecha)} · ${esc(rangoHora)} h (CDMX)`,
    '',
    'Revisa los detalles en tu correo o en ofeliatexis.com/admin',
  ].join('\n');
}
