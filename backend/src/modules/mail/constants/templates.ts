import { SGOA_BRAND_NAME, SGOA_LOGO_CID } from './brand';

/**
 * Paleta de correo alineada con la identidad visual de SGOA.
 * Fuente de verdad: frontend/src/App.css
 */
const COLORS = {
  primary: '#144C74',
  primaryDark: '#0D3556',
  primaryHover: '#1E6BA8',
  accent: '#F4D434',
  background: '#F5F7FB',
  card: '#FFFFFF',
  foreground: '#1F2937',
  muted: '#6B7280',
  subtle: '#9CA3AF',
  border: '#E4E7EC',
  softBlue: '#F1F6FA',
  softBlueBorder: '#9DB8CC',
  softYellow: '#FFF9DB',
  softYellowText: '#5F4A00',
} as const;

const FONT_FAMILY =
  "'Poppins', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const FONT_MONO =
  "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace";

const currentYear = new Date().getFullYear();

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const trailingSlash = /\/+$/;

export interface IEmailTemplateOptions {
  /** URL base del frontend, usada para construir enlaces al sistema. */
  systemUrl?: string;
}

const resolveOptions = (options?: IEmailTemplateOptions) => ({
  systemUrl: (options?.systemUrl ?? 'http://localhost:5173').replace(
    trailingSlash,
    '',
  ),
});

const htmlGreeting = (name?: string): string =>
  name?.trim() ? `Hola, ${escapeHtml(name.trim())}` : 'Hola';

const textGreeting = (name?: string): string =>
  name?.trim() ? `Hola, ${name.trim()}` : 'Hola';

const preheaderFiller = '&nbsp;&zwnj;'.repeat(24);

interface IRenderButton {
  href: string;
  label: string;
}

const renderButton = ({ href, label }: IRenderButton): string => {
  const safeHref = escapeHtml(href);
  const safeLabel = escapeHtml(label);

  return `
              <!--[if mso]>
              <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${safeHref}" style="height:48px;v-text-anchor:middle;width:260px;" arcsize="18%" strokecolor="${COLORS.primary}" fillcolor="${COLORS.primary}">
                <w:anchorlock/>
                <center style="color:#FFFFFF;font-family:Arial,sans-serif;font-size:15px;font-weight:700;">${safeLabel}</center>
              </v:roundrect>
              <![endif]-->
              <!--[if !mso]><!-- -->
              <a class="email-button" href="${safeHref}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:${COLORS.primary};color:#FFFFFF;font-family:${FONT_FAMILY};font-size:15px;font-weight:600;line-height:1.2;text-align:center;text-decoration:none;padding:15px 30px;border-radius:8px;">${safeLabel}</a>
              <!--<![endif]-->`;
};

interface IRenderLayout {
  preheader: string;
  title: string;
  content: string;
}

const renderEmailLayout = ({
  preheader,
  title,
  content,
}: IRenderLayout): string => `
<!DOCTYPE html>
<html lang="es" xml:lang="es" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta http-equiv="Content-Language" content="es" />
  <meta name="language" content="es" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(title)}</title>
  <!--[if mso]>
  <style type="text/css">
    table, td { border-collapse: collapse; }
    .outlook-fallback { font-family: Arial, sans-serif !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
    * { -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt !important; mso-table-rspace: 0pt !important; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    a { text-decoration: none; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .email-px { padding-left: 20px !important; padding-right: 20px !important; }
      .email-header { padding: 22px 20px !important; }
      .email-title { font-size: 21px !important; }
      .email-button { display: block !important; width: 100% !important; box-sizing: border-box !important; }
    }

    :root { color-scheme: only light !important; supported-color-schemes: light !important; }

    /* Modo oscuro: conservar siempre la paleta original del correo */
    @media (prefers-color-scheme: dark) {
      body, .email-bg { background-color: ${COLORS.background} !important; }
      .email-card, .email-content { background-color: ${COLORS.card} !important; }
      .email-card { border-color: ${COLORS.border} !important; }
      .email-header { background-color: ${COLORS.primary} !important; background-image: linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%) !important; }
      .email-accent-bar { background-color: ${COLORS.accent} !important; }
      .email-footer { background-color: #F7F9FC !important; border-color: ${COLORS.border} !important; }
      .email-title { color: ${COLORS.primaryDark} !important; }
      .email-text { color: ${COLORS.foreground} !important; }
      .email-muted { color: ${COLORS.muted} !important; }
      .email-subtle { color: ${COLORS.subtle} !important; }
      .email-heading-strong, .email-footer-brand { color: ${COLORS.primaryDark} !important; }
      .email-header-text { color: #FFFFFF !important; }
      .email-header-subtext { color: rgba(255,255,255,0.78) !important; }
      .email-box-yellow { background-color: ${COLORS.softYellow} !important; border-color: ${COLORS.accent} !important; }
      .email-box-yellow-text { color: ${COLORS.softYellowText} !important; }
      .email-box-blue { background-color: ${COLORS.softBlue} !important; border-color: ${COLORS.softBlueBorder} !important; }
      .email-code-label { color: #5B7083 !important; }
      .email-code { color: ${COLORS.primaryDark} !important; }
      .email-link { color: ${COLORS.primaryHover} !important; }
      .email-button { background-color: ${COLORS.primary} !important; color: #FFFFFF !important; }
      .email-rule { border-color: ${COLORS.border} !important; }
    }

    /* Outlook.com / Outlook app: anular su inversión automática de colores */
    body[data-ogsc], body[data-ogsb], [data-ogsc] .email-bg, [data-ogsb] .email-bg { background-color: ${COLORS.background} !important; }
    [data-ogsc] .email-card, [data-ogsc] .email-content, [data-ogsb] .email-card, [data-ogsb] .email-content { background-color: ${COLORS.card} !important; }
    [data-ogsc] .email-card, [data-ogsb] .email-card { border-color: ${COLORS.border} !important; }
    [data-ogsc] .email-header, [data-ogsb] .email-header { background-color: ${COLORS.primary} !important; background-image: linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%) !important; }
    [data-ogsc] .email-accent-bar, [data-ogsb] .email-accent-bar { background-color: ${COLORS.accent} !important; }
    [data-ogsc] .email-footer, [data-ogsb] .email-footer { background-color: #F7F9FC !important; border-color: ${COLORS.border} !important; }
    [data-ogsc] .email-title, [data-ogsb] .email-title { color: ${COLORS.primaryDark} !important; }
    [data-ogsc] .email-text, [data-ogsb] .email-text { color: ${COLORS.foreground} !important; }
    [data-ogsc] .email-muted, [data-ogsb] .email-muted { color: ${COLORS.muted} !important; }
    [data-ogsc] .email-subtle, [data-ogsb] .email-subtle { color: ${COLORS.subtle} !important; }
    [data-ogsc] .email-heading-strong, [data-ogsb] .email-heading-strong { color: ${COLORS.primaryDark} !important; }
    [data-ogsc] .email-footer-brand, [data-ogsb] .email-footer-brand { color: ${COLORS.primaryDark} !important; }
    [data-ogsc] .email-header-text, [data-ogsb] .email-header-text { color: #FFFFFF !important; }
    [data-ogsc] .email-header-subtext, [data-ogsb] .email-header-subtext { color: rgba(255,255,255,0.78) !important; }
    [data-ogsc] .email-box-yellow, [data-ogsb] .email-box-yellow { background-color: ${COLORS.softYellow} !important; border-color: ${COLORS.accent} !important; }
    [data-ogsc] .email-box-yellow-text, [data-ogsb] .email-box-yellow-text { color: ${COLORS.softYellowText} !important; }
    [data-ogsc] .email-box-blue, [data-ogsb] .email-box-blue { background-color: ${COLORS.softBlue} !important; border-color: ${COLORS.softBlueBorder} !important; }
    [data-ogsc] .email-code-label, [data-ogsb] .email-code-label { color: #5B7083 !important; }
    [data-ogsc] .email-code, [data-ogsb] .email-code { color: ${COLORS.primaryDark} !important; }
    [data-ogsc] .email-link, [data-ogsb] .email-link { color: ${COLORS.primaryHover} !important; }
    [data-ogsc] .email-button, [data-ogsb] .email-button { background-color: ${COLORS.primary} !important; color: #FFFFFF !important; }
    [data-ogsc] .email-rule, [data-ogsb] .email-rule { border-color: ${COLORS.border} !important; }
  </style>
</head>
<body lang="es" bgcolor="${COLORS.background}" style="margin:0;padding:0;background-color:${COLORS.background};">
  <div style="display:none;font-size:1px;color:${COLORS.background};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}${preheaderFiller}</div>

  <table role="presentation" class="email-bg" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.background}" style="background-color:${COLORS.background};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" class="email-container email-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:${COLORS.card};border:1px solid ${COLORS.border};border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(20,76,116,0.08);">
          <tr>
            <td class="email-header" bgcolor="${COLORS.primary}" style="background-color:${COLORS.primary};background-image:linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%);padding:28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="54" valign="middle" style="width:54px;">
                    <img src="cid:${SGOA_LOGO_CID}" width="46" alt="Universidad Nacional Autónoma de Honduras" style="display:block;width:46px;height:auto;border:0;outline:none;text-decoration:none;" />
                  </td>
                  <td valign="middle" style="padding-left:16px;">
                    <div class="email-header-text" style="font-family:${FONT_FAMILY};font-size:20px;font-weight:700;line-height:1.2;letter-spacing:0.04em;color:#FFFFFF;">${SGOA_BRAND_NAME}</div>
                    <div class="email-header-subtext" style="margin-top:4px;font-family:${FONT_FAMILY};font-size:11px;font-weight:400;line-height:1.4;color:rgba(255,255,255,0.78);">Sistema de Gestión y Organización Académica</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td height="4" class="email-accent-bar" bgcolor="${COLORS.accent}" style="height:4px;line-height:4px;font-size:0;background-color:${COLORS.accent};">&nbsp;</td>
          </tr>
          <tr>
            <td class="email-px email-content" style="padding:32px 40px 36px;">
              <h1 class="email-title" style="margin:0 0 18px;font-family:${FONT_FAMILY};font-size:24px;font-weight:600;line-height:1.25;letter-spacing:-0.02em;color:${COLORS.primaryDark};">${escapeHtml(title)}</h1>
${content}
            </td>
          </tr>
          <tr>
            <td class="email-px email-footer" style="padding:22px 40px 26px;background-color:#F7F9FC;border-top:1px solid ${COLORS.border};text-align:center;">
              <p class="email-footer-brand" style="margin:0 0 4px;font-family:${FONT_FAMILY};font-size:13px;font-weight:700;line-height:1.4;letter-spacing:0.04em;color:${COLORS.primary};">SGOA UNAH</p>
              <p class="email-muted" style="margin:0 0 10px;font-family:${FONT_FAMILY};font-size:11px;font-weight:400;line-height:1.5;color:${COLORS.muted};">Sistema de Gestión y Organización Académica</p>
              <p class="email-subtle" style="margin:0;font-family:${FONT_FAMILY};font-size:11px;font-weight:400;line-height:1.6;color:${COLORS.subtle};">Este es un correo automático, no respondas a este mensaje.<br />© ${currentYear} SGOA UNAH</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const paragraphStyle = `margin:0 0 16px;font-family:${FONT_FAMILY};font-size:15px;line-height:1.65;color:${COLORS.foreground};`;
const smallTextStyle = `margin:0;font-family:${FONT_FAMILY};font-size:12px;line-height:1.6;color:${COLORS.muted};`;

/**
 * Correo de restablecimiento de contraseña.
 */
export const TEMPLATE_RESET_PASSWORD = (
  link: string,
  name?: string,
): string => {
  const safeLink = escapeHtml(link);

  const content = `              <p class="email-text" style="${paragraphStyle}">${htmlGreeting(name)},</p>
              <p class="email-text" style="${paragraphStyle}">Recibimos una solicitud para restablecer la contraseña de tu cuenta en <strong>SGOA UNAH</strong>.</p>
              <p class="email-text" style="${paragraphStyle}">Haz clic en el botón para crear una nueva contraseña:</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0;">
                <tr>
                  <td align="center">
                    ${renderButton({ href: link, label: 'Restablecer contraseña' })}
                  </td>
                </tr>
              </table>
              <div class="email-box-yellow" style="margin:26px 0 0;padding:16px 18px;background-color:${COLORS.softYellow};border-left:4px solid ${COLORS.accent};border-radius:8px;">
                <p class="email-box-yellow-text" style="margin:0;font-family:${FONT_FAMILY};font-size:13px;line-height:1.6;color:${COLORS.softYellowText};"><strong>Importante:</strong> el enlace vence en 1 hora y solo puede usarse una vez.</p>
              </div>
              <div class="email-rule" style="margin:26px 0 0;padding-top:22px;border-top:1px solid ${COLORS.border};">
                <p class="email-heading-strong" style="margin:0 0 6px;font-family:${FONT_FAMILY};font-size:14px;font-weight:600;line-height:1.5;color:${COLORS.primaryDark};">¿No solicitaste este cambio?</p>
                <p class="email-muted" style="${smallTextStyle}">Puedes ignorar este correo; tu contraseña actual seguirá siendo válida.</p>
              </div>
              <p class="email-subtle" style="margin:22px 0 0;font-family:${FONT_FAMILY};font-size:11px;line-height:1.6;color:${COLORS.subtle};">Si el botón no funciona, copia y pega este enlace en tu navegador:<br /><a class="email-link" href="${safeLink}" target="_blank" rel="noopener noreferrer" style="color:${COLORS.primaryHover};word-break:break-all;">${safeLink}</a></p>`;

  return renderEmailLayout({
    preheader:
      'Solicitud para restablecer tu contraseña de SGOA UNAH. El enlace vence en 1 hora.',
    title: 'Restablecer contraseña',
    content,
  });
};

export const TEMPLATE_RESET_PASSWORD_TEXT = (
  link: string,
  name?: string,
): string => `${textGreeting(name)},

Recibimos una solicitud para restablecer la contraseña de tu cuenta en SGOA UNAH.

Abre el siguiente enlace para crear una nueva contraseña:
${link}

El enlace vence en 1 hora y solo puede usarse una vez.

Si no solicitaste este cambio, puedes ignorar este correo; tu contraseña actual seguirá siendo válida.

--
SGOA UNAH · Sistema de Gestión y Organización Académica
Este es un correo automático, no respondas a este mensaje.
© ${currentYear} SGOA UNAH`;

/**
 * Correo con contraseña temporal para el primer inicio de sesión.
 */
export const TEMPLATE_TEMP_PASSWORD = (
  tempPassword: string,
  name?: string,
  options?: IEmailTemplateOptions,
): string => {
  const { systemUrl } = resolveOptions(options);
  const loginLink = `${systemUrl}/auth/login`;
  const safePassword = escapeHtml(tempPassword);

  const content = `              <p class="email-text" style="${paragraphStyle}">${htmlGreeting(name)},</p>
              <p class="email-text" style="${paragraphStyle}">Se creó tu cuenta en <strong>SGOA UNAH</strong> y se generó una contraseña temporal para tu primer inicio de sesión.</p>
              <div class="email-box-blue" style="margin:24px 0;padding:20px;background-color:${COLORS.softBlue};border:1px dashed ${COLORS.softBlueBorder};border-radius:10px;text-align:center;">
                <p class="email-code-label" style="margin:0 0 8px;font-family:${FONT_FAMILY};font-size:11px;font-weight:700;line-height:1.4;letter-spacing:0.14em;text-transform:uppercase;color:#5B7083;">Contraseña temporal</p>
                <p class="email-code" style="margin:0;font-family:${FONT_MONO};font-size:24px;font-weight:700;line-height:1.3;letter-spacing:0.12em;color:${COLORS.primaryDark};word-break:break-all;">${safePassword}</p>
              </div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 4px;">
                <tr>
                  <td align="center">
                    ${renderButton({ href: loginLink, label: 'Iniciar sesión' })}
                  </td>
                </tr>
              </table>
              <ol class="email-text" style="margin:22px 0 0 20px;padding:0;font-family:${FONT_FAMILY};font-size:14px;line-height:1.7;color:${COLORS.foreground};">
                <li style="margin-bottom:6px;">Inicia sesión con tu correo electrónico y la contraseña temporal.</li>
                <li style="margin-bottom:6px;">Cambia la contraseña desde tu perfil.</li>
                <li>No compartas esta contraseña con nadie.</li>
              </ol>
              <div class="email-box-yellow" style="margin:24px 0 0;padding:16px 18px;background-color:${COLORS.softYellow};border-left:4px solid ${COLORS.accent};border-radius:8px;">
                <p class="email-box-yellow-text" style="margin:0;font-family:${FONT_FAMILY};font-size:13px;line-height:1.6;color:${COLORS.softYellowText};"><strong>Recuerda:</strong> por seguridad, cambia esta contraseña inmediatamente después de iniciar sesión.</p>
              </div>
              <p class="email-subtle" style="margin:22px 0 0;font-family:${FONT_FAMILY};font-size:11px;line-height:1.6;color:${COLORS.subtle};">Si el botón no funciona, ingresa a:<br /><a class="email-link" href="${escapeHtml(loginLink)}" target="_blank" rel="noopener noreferrer" style="color:${COLORS.primaryHover};word-break:break-all;">${escapeHtml(loginLink)}</a></p>`;

  return renderEmailLayout({
    preheader:
      'Tu cuenta de SGOA UNAH está lista. Usa la contraseña temporal para iniciar sesión.',
    title: 'Tu cuenta está lista',
    content,
  });
};

export const TEMPLATE_TEMP_PASSWORD_TEXT = (
  tempPassword: string,
  name?: string,
  options?: IEmailTemplateOptions,
): string => `${textGreeting(name)},

Se creó tu cuenta en SGOA UNAH y se generó una contraseña temporal para tu primer inicio de sesión.

Contraseña temporal: ${tempPassword}

Ingresa al sistema: ${resolveOptions(options).systemUrl}/auth/login

Pasos:
1. Inicia sesión con tu correo electrónico y la contraseña temporal.
2. Cambia la contraseña desde tu perfil.
3. No compartas esta contraseña con nadie.

Recuerda: por seguridad, cambia esta contraseña inmediatamente después de iniciar sesión.

--
SGOA UNAH · Sistema de Gestión y Organización Académica
Este es un correo automático, no respondas a este mensaje.
© ${currentYear} SGOA UNAH`;

/**
 * Alias retrocompatible con el nombre anterior de la plantilla.
 * @deprecated Usa TEMPLATE_RESET_PASSWORD.
 */
export const TEMPLATE = (link: string): string => TEMPLATE_RESET_PASSWORD(link);
