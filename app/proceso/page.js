import Link from 'next/link';

export const metadata = {
  title: 'El proceso — cómo empezamos | Ofelia Texis',
  description:
    'Recuperar tu paz sin depender de que los demás cambien es un proceso, no una plática suelta. Así es como lo hacemos, paso a paso.',
};

const PASOS = [
  {
    num: '01',
    titulo: 'Agenda tu sesión gratuita',
    texto:
      'Primera sesión de claridad, gratuita y de 30 minutos, online. Sin compromiso: es para que nos conozcamos y veas si este acompañamiento es para ti.',
    cta: 'AGENDAR SESIÓN GRATIS',
  },
  {
    num: '02',
    titulo: 'Hablamos de tu situación',
    texto:
      'En esa primera sesión conversamos sobre lo que hoy te quita la calma —tu pareja, tu familia, tus relaciones— y qué te gustaría recuperar. Saldrás con claridad sobre tu siguiente paso, aunque decidas no continuar.',
  },
  {
    num: '03',
    titulo: 'Empezamos tu proceso (12 semanas)',
    texto:
      'Si hay match, iniciamos un programa de 12 semanas: 1 sesión por semana, notas de voz entre sesiones y grabación de cada sesión. El objetivo: que dejes de perder la calma por lo que hacen los demás y recuperes tu paz desde ti.',
  },
];

export default function ProcesoPage() {
  return (
    <div className="page-proceso">
      <div className="legal-hero">
        <div className="seccion-label center">Paso a paso</div>
        <h1>El proceso — cómo empezamos</h1>
        <p className="proceso-intro">
          Recuperar tu paz sin depender de que los demás cambien es un proceso,
          no una plática suelta. Así es como lo hacemos, paso a paso.
        </p>
      </div>

      <div className="container">
        <ol className="proceso-pasos">
          {PASOS.map((p) => (
            <li className="metodo-card proceso-paso" key={p.num}>
              <div className="metodo-num">{p.num}</div>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
              {p.cta && (
                <Link className="btn-primario proceso-btn" href="/contacto">
                  {p.cta}
                </Link>
              )}
            </li>
          ))}
        </ol>

        <section className="proceso-cierre">
          <h2 className="titulo-seccion">¿Lista para empezar?</h2>
          <Link className="btn-primario proceso-btn" href="/contacto">
            AGENDA TU SESIÓN GRATIS — 30 MINUTOS
          </Link>
        </section>
      </div>
    </div>
  );
}
