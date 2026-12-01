import {
  TEMPLATE_RESET_PASSWORD,
  TEMPLATE_RESET_PASSWORD_TEXT,
  TEMPLATE_TEMP_PASSWORD,
  TEMPLATE_TEMP_PASSWORD_TEXT,
} from '../templates';

const RESET_LINK =
  'https://sgoa.example.edu/auth/reset-password?token=abc123token';
const TEMPLATE_OPTIONS = {
  systemUrl: 'https://sgoa.example.edu',
};

describe('Plantillas de correo', () => {
  describe('TEMPLATE_RESET_PASSWORD', () => {
    it('incluye el enlace, el nombre, el logo y el aviso de vencimiento', () => {
      const html = TEMPLATE_RESET_PASSWORD(RESET_LINK, 'Ana López');

      expect(html).toContain(`href="${RESET_LINK}"`);
      expect(html).toContain('Hola, Ana López');
      expect(html).toContain('Restablecer contraseña');
      expect(html).toContain('vence en 1 hora');
      expect(html).toContain('src="cid:sgoa-unah-logo"');
      expect(html).toContain('©');
      expect(html).not.toContain('undefined');
    });

    it('declara el idioma español y bloquea el modo oscuro', () => {
      const html = TEMPLATE_RESET_PASSWORD(RESET_LINK, 'Ana López');

      expect(html).toContain('<html lang="es"');
      expect(html).toContain('<body lang="es"');
      expect(html).toContain('http-equiv="Content-Language" content="es"');
      expect(html).toContain('name="color-scheme" content="light only"');
      expect(html).toContain('name="supported-color-schemes" content="light"');
      expect(html).toContain('@media (prefers-color-scheme: dark)');
      expect(html).toContain('[data-ogsc]');
      expect(html).toContain('background-color: #144C74 !important');
    });

    it('escapa el nombre y el enlace para evitar inyección de HTML', () => {
      const html = TEMPLATE_RESET_PASSWORD(
        'https://sgoa.example.edu/?a=1&b=2',
        '<script>alert(1)</script>',
      );

      expect(html).not.toContain('<script>alert(1)</script>');
      expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
      expect(html).toContain('a=1&amp;b=2');
    });

    it('usa un saludo genérico cuando no hay nombre', () => {
      const html = TEMPLATE_RESET_PASSWORD(RESET_LINK);

      expect(html).toContain('>Hola,<');
    });

    it('genera una versión de texto plano coherente', () => {
      const text = TEMPLATE_RESET_PASSWORD_TEXT(RESET_LINK, 'Ana López');

      expect(text).toContain('Hola, Ana López,');
      expect(text).toContain(RESET_LINK);
      expect(text).toContain('vence en 1 hora');
      expect(text).not.toContain('<a ');
    });
  });

  describe('TEMPLATE_TEMP_PASSWORD', () => {
    const TEMP_PASSWORD = 'Sgoa-2026-Temp!';

    it('incluye la contraseña temporal, el nombre y el botón de acceso', () => {
      const html = TEMPLATE_TEMP_PASSWORD(
        TEMP_PASSWORD,
        'Carlos Su',
        TEMPLATE_OPTIONS,
      );

      expect(html).toContain('Hola, Carlos Su');
      expect(html).toContain(TEMP_PASSWORD);
      expect(html).toContain('Iniciar sesión');
      expect(html).toContain(`${TEMPLATE_OPTIONS.systemUrl}/auth/login`);
      expect(html).toContain('cambia esta contraseña');
      expect(html).not.toContain('undefined');
    });

    it('escapa la contraseña y el nombre', () => {
      const html = TEMPLATE_TEMP_PASSWORD('a<b>&"c', '<b>Nombre</b>');

      expect(html).toContain('a&lt;b&gt;&amp;&quot;c');
      expect(html).toContain('&lt;b&gt;Nombre&lt;/b&gt;');
    });

    it('genera una versión de texto plano coherente', () => {
      const text = TEMPLATE_TEMP_PASSWORD_TEXT(TEMP_PASSWORD, 'Carlos Su');

      expect(text).toContain('Hola, Carlos Su,');
      expect(text).toContain(`Contraseña temporal: ${TEMP_PASSWORD}`);
      expect(text).toContain('/auth/login');
    });
  });
});
