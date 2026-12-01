import { EMAIL } from '@/lib/contacto';

export const metadata = {
  title: 'Aviso de privacidad — ofeliatexis.com',
  description:
    'Qué datos recopilamos al agendar tu sesión gratuita, para qué los usamos y cómo ejercer tus derechos.',
};

export default function AvisoPrivacidadPage() {
  return (
    <div className="page-legal">
      <div className="legal-hero">
        <div className="seccion-label center">Tu confianza importa</div>
        <h1>Aviso de privacidad — ofeliatexis.com</h1>
      </div>

      <div className="legal-body">
        <p>
          <strong>Responsable:</strong> Ofelia Texis (Soberanía Relacional).
          <br />
          <strong>Contacto para asuntos de privacidad:</strong>{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>

        <h2>Qué datos recopilamos</h2>
        <p>
          Cuando agendas tu sesión gratuita en /contacto recopilamos: nombre,
          correo electrónico, número de WhatsApp (opcional) y la nota opcional
          que quieras compartirnos.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Únicamente para agendar, confirmar y dar seguimiento a tu sesión
          gratuita de claridad de 30 minutos, y para responder tus mensajes
          relacionados con el coaching.
        </p>

        <h2>Con quién los compartimos</h2>
        <p>
          No vendemos tus datos. Solo se comparten con las herramientas
          necesarias para operar el sitio y el agendamiento (por ejemplo, el
          calendario y el correo/WhatsApp de contacto).
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes solicitar acceso, corrección o cancelación de tus datos, o
          revocar tu consentimiento, escribiendo a{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Atenderemos tu solicitud en el
          menor tiempo posible.
        </p>

        <h2>Cambios a este aviso</h2>
        <p>
          Si este aviso cambia, publicaremos la versión actualizada en esta
          misma página.
        </p>
      </div>
    </div>
  );
}
