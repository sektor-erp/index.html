// Mail de confirmación al que pide una demo (2026-10-23).
// El HTML sale de sig-envios/plantillas/confirmacion-demo.html; si cambia la
// plantilla, regenerar este archivo. Los archivos de api/ que empiezan con "_"
// no son rutas en Vercel.
//
// Lo que escribe el visitante entra escapado y recortado: el formulario es
// público, y cualquiera podría poner la dirección de otro y texto propio en el
// nombre. Por eso el mail no repite el mensaje ni el teléfono.

const TEMPLATE = "<!DOCTYPE html>\n<html lang=\"es\" xmlns=\"http://www.w3.org/1999/xhtml\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"color-scheme\" content=\"light dark\">\n<meta name=\"supported-color-schemes\" content=\"light dark\">\n<title>Recibimos tu pedido de demo de Sektor</title>\n<!--\n  Plantilla de mail de Sektor (2026-10-23). Mismo sistema que sektor.com.ar:\n  papel #F3F5F9, tinta noche #05070C, un solo azul #2457E6, Inter con Arial de respaldo.\n  Hecha con tablas y estilos en línea para que se vea igual en Gmail, Outlook y el celular.\n  Variables: {{nombre}}, {{empresa}}.\n-->\n<style>\n  body { margin: 0; padding: 0; background: #F3F5F9; }\n  a { color: #2457E6; }\n  @media (max-width: 620px) {\n    .wrap { width: 100% !important; }\n    .pad { padding-left: 24px !important; padding-right: 24px !important; }\n    .h1 { font-size: 30px !important; line-height: 34px !important; }\n    .col { display: block !important; width: 100% !important; }\n    .shot { padding-left: 6px !important; padding-right: 6px !important; }\n  }\n  @media (prefers-color-scheme: dark) {\n    .bg { background: #05070C !important; }\n    .card { background: #0D121C !important; }\n    .ink { color: #F3F5F9 !important; }\n    .soft { color: #A3ACBF !important; }\n    .tone { background: #161C29 !important; }\n  }\n</style>\n</head>\n<body style=\"margin:0;padding:0;background:#F3F5F9;\">\n<!-- Texto de vista previa (lo que se ve en la bandeja, debajo del asunto) -->\n<div style=\"display:none;max-height:0;overflow:hidden;opacity:0;\">Te escribimos en 24 a 48 horas hábiles para coordinar la demo con los casos de tu empresa.&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>\n\n<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" class=\"bg\" style=\"background:#F3F5F9;\">\n<tr><td align=\"center\" style=\"padding:32px 12px;\">\n\n  <table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" class=\"wrap\" style=\"width:600px;max-width:600px;\">\n\n    <!-- Encabezado -->\n    <tr><td class=\"pad\" style=\"padding:0 40px 24px;\">\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr>\n        <td class=\"ink\" style=\"font-family:Inter,Arial,Helvetica,sans-serif;font-size:30px;line-height:30px;font-weight:800;letter-spacing:-1.5px;color:#05070C;\">Sektor</td>\n        <td align=\"right\" class=\"soft\" style=\"font-family:Inter,Arial,Helvetica,sans-serif;font-size:13px;color:#4A5266;\">sektor.com.ar</td>\n      </tr></table>\n    </td></tr>\n\n    <!-- Tarjeta principal -->\n    <tr><td class=\"card\" style=\"background:#FFFFFF;border-radius:4px;\">\n\n      <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n        <tr><td class=\"pad\" style=\"padding:48px 40px 8px;font-family:Inter,Arial,Helvetica,sans-serif;\">\n          <h1 class=\"h1 ink\" style=\"margin:0;font-size:38px;line-height:40px;font-weight:700;letter-spacing:-1.2px;color:#05070C;\">Recibimos tu pedido de demo.</h1>\n          <p class=\"ink\" style=\"margin:24px 0 0;font-size:18px;line-height:28px;color:#05070C;\">Hola {{nombre}}, gracias por escribirnos. Vamos a preparar una demo de Sektor con los casos de {{empresa}}: tus ventas, tu facturación y la parte de planta que más te interesa.</p>\n        </td></tr>\n\n        <!-- Pantalla real del sistema. La ventana de Mac (barra, botones, borde y sombra)\n             viene dibujada en la imagen: PNG con esquinas transparentes, se ve bien en\n             modo claro y oscuro. Fuente: assets/email/dashboard-mac.png (2x, 1112px). -->\n        <tr><td class=\"shot\" align=\"center\" style=\"padding:28px 22px 8px;\">\n          <img src=\"https://sektor.com.ar/assets/email/dashboard-mac.png\" width=\"556\" alt=\"Dashboard de Sektor con ventas, gastos y vencimientos de ARCA\" style=\"display:block;width:100%;max-width:556px;height:auto;border:0;outline:none;\">\n        </td></tr>\n\n        <!-- Qué sigue -->\n        <tr><td class=\"pad\" style=\"padding:40px 40px 8px;font-family:Inter,Arial,Helvetica,sans-serif;\">\n          <h2 class=\"ink\" style=\"margin:0 0 20px;font-size:22px;line-height:28px;font-weight:700;letter-spacing:-0.4px;color:#05070C;\">Qué sigue</h2>\n          <table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n            <tr><td class=\"tone\" style=\"background:#F3F5F9;padding:18px 20px;border-radius:4px;\">\n              <p class=\"ink\" style=\"margin:0;font-size:16px;line-height:24px;color:#05070C;\"><strong>Te escribimos en 24 a 48 horas hábiles</strong><br><span class=\"soft\" style=\"color:#4A5266;\">Para coordinar el día y quiénes de tu equipo participan.</span></p>\n            </td></tr>\n            <tr><td style=\"height:8px;font-size:0;line-height:0;\">&nbsp;</td></tr>\n            <tr><td class=\"tone\" style=\"background:#F3F5F9;padding:18px 20px;border-radius:4px;\">\n              <p class=\"ink\" style=\"margin:0;font-size:16px;line-height:24px;color:#05070C;\"><strong>Hacemos la demo en vivo</strong><br><span class=\"soft\" style=\"color:#4A5266;\">Una hora, por videollamada, con el sistema real y ejemplos de tu rubro.</span></p>\n            </td></tr>\n            <tr><td style=\"height:8px;font-size:0;line-height:0;\">&nbsp;</td></tr>\n            <tr><td class=\"tone\" style=\"background:#F3F5F9;padding:18px 20px;border-radius:4px;\">\n              <p class=\"ink\" style=\"margin:0;font-size:16px;line-height:24px;color:#05070C;\"><strong>Te mandamos la propuesta</strong><br><span class=\"soft\" style=\"color:#4A5266;\">Paquete, usuarios, extensiones e implementación, todo a la vista.</span></p>\n            </td></tr>\n          </table>\n        </td></tr>\n\n        <!-- Acción -->\n        <tr><td class=\"pad\" style=\"padding:32px 40px 48px;font-family:Inter,Arial,Helvetica,sans-serif;\">\n          <p class=\"ink\" style=\"margin:0 0 20px;font-size:16px;line-height:24px;color:#05070C;\">¿Ya sabés qué días te quedan cómodos? Respondé este mail con dos o tres horarios y lo dejamos agendado.</p>\n          <table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr>\n            <td align=\"center\" bgcolor=\"#2457E6\" style=\"background:#2457E6;\">\n              <a href=\"https://sektor.com.ar/\" style=\"display:inline-block;padding:15px 28px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;color:#FFFFFF;text-decoration:none;\">Conocer Sektor mientras tanto</a>\n            </td>\n          </tr></table>\n        </td></tr>\n      </table>\n\n    </td></tr>\n\n    <!-- Pie -->\n    <tr><td class=\"pad\" style=\"padding:28px 40px 0;font-family:Inter,Arial,Helvetica,sans-serif;\">\n      <p class=\"soft\" style=\"margin:0;font-size:13px;line-height:20px;color:#4A5266;\">\n        <strong class=\"ink\" style=\"color:#05070C;\">Sektor</strong> · sistema de gestión empresarial, de Sektor · Buenos Aires, Argentina<br>\n        <a href=\"https://sektor.com.ar/\" style=\"color:#4A5266;\">sektor.com.ar</a> · <a href=\"mailto:contacto@sektor.com.ar\" style=\"color:#4A5266;\">contacto@sektor.com.ar</a><br>\n        Recibís este mail porque pediste una demo en sektor.com.ar.\n      </p>\n    </td></tr>\n\n  </table>\n\n</td></tr>\n</table>\n</body>\n</html>\n";

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clip(value, max) {
  const s = String(value || '').replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max).trim() : s;
}

function buildConfirmation({ nombre, empresa }) {
  const nom = clip(nombre, 40) || 'qué tal';
  const emp = clip(empresa, 60) || 'tu empresa';
  const html = TEMPLATE.split('{{nombre}}').join(esc(nom)).split('{{empresa}}').join(esc(emp));
  const text = [
    `Hola ${nom}, gracias por escribirnos.`,
    '',
    `Recibimos tu pedido de demo de Sektor. Vamos a prepararla con los casos de ${emp}: ventas, facturación y la parte de planta que más te interesa.`,
    '',
    'Qué sigue:',
    '- Te escribimos en 24 a 48 horas hábiles para coordinar el día y quiénes participan.',
    '- Hacemos la demo en vivo, por videollamada, con el sistema real.',
    '- Te mandamos la propuesta: paquete, usuarios, extensiones e implementación.',
    '',
    '¿Ya sabés qué días te quedan cómodos? Respondé este mail con dos o tres horarios.',
    '',
    '--',
    'Sektor, sistema de gestión empresarial · sektor.com.ar · contacto@sektor.com.ar',
  ].join('\n');
  return { subject: 'Recibimos tu pedido de demo de Sektor', html, text };
}

module.exports = { buildConfirmation, esc };
