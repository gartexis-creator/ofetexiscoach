import Link from 'next/link';

import { EMAIL, WA_HREF } from '@/lib/contacto';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-logo-sec">
            <div className="footer-logo">Ofelia Texis</div>
            <p>
              La calma que no depende de nadie más. Coaching 1 a 1 para mujeres,
              basado en los Tres Principios.
            </p>
          </div>
          <div className="footer-col">
            <h5>Navegar</h5>
            <ul>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/contacto">Agendar sesión</Link></li>
              <li><Link href="/sobre-mi">Sobre mí</Link></li>
              <li><Link href="/testimonios">Testimonios</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Recursos</h5>
            <ul>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contacto">Agendar sesión</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Contacto</h5>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={WA_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href="https://instagram.com/ofeliatexiscoach" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Soberanía Relacional · Todos los derechos reservados</p>
          <div className="footer-legal">
            <Link href="/aviso-privacidad">Aviso de Privacidad</Link>
            <Link href="/terminos">Términos y Condiciones</Link>
          </div>
          <div className="footer-social">
            <a title="Instagram" href="https://instagram.com/ofeliatexiscoach" target="_blank" rel="noopener noreferrer">&#9769;</a>
            <a title="WhatsApp" href={WA_HREF} target="_blank" rel="noopener noreferrer">&#9742;</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
