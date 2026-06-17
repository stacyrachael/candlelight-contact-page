// src/app/contact/page.jsx
import Navbar      from '../../components/layout/Navbar';
import ContactForm from '../../components/ui/ContactForm';
import styles      from './contact.module.css';

export const metadata = {
  title: 'Contact Us — Candlelight for Empowerment Kenya',
  description: 'Get in touch with the Candlelight Kenya team.',
};

function Icon({ children }) {
  return (
    <div className={styles.cIcon}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <Navbar activePath="/contact" />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Contact Us</span>
          <h1>
            Let&apos;s build a <span className={styles.accent}>brighter future</span>,<br />
            together
          </h1>
          <p>
            Whether you want to volunteer, partner with us, or simply learn
            more — we&apos;d love to hear from you.
          </p>
          <div className={styles.heroCtas}>
            <a href="#message" className={styles.btnPrimary}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              Send a Message
            </a>
            <a href="#location" className={styles.btnOutline}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
              </svg>
              Find Our Office
            </a>
          </div>
        </div>
        <div className={styles.heroScroll} aria-hidden="true">
          <div className={styles.scrollLine} />
          <span>Scroll</span>
        </div>
      </section>

      {/* REACH OUT */}
      <section className={styles.reachSection} id="reach">
        <div className="section-wrap">
          <div className={styles.reachGrid}>
            <div>
              <span className="eyebrow">Reach Out</span>
              <h2 className="section-title">We&apos;re here to<br />connect and help</h2>
              <p className="section-lead">
                Have a question, want to get involved, or looking to explore a partnership?
                Our team responds within 2 business days.
              </p>
              <div className={styles.cards}>
                <div className={styles.card}>
                  <Icon>
                    <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                  </Icon>
                  <div>
                    <p className={styles.cLabel}>Location</p>
                    <p className={styles.cValue}>Mtwapa, Kilifi County</p>
                    <p className={styles.cSub}>Kenya, East Africa</p>
                  </div>
                </div>
                <div className={styles.card}>
                  <Icon>
                    <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
                  </Icon>
                  <div>
                    <p className={styles.cLabel}>Phone</p>
                    <p className={styles.cValue}>+254 700 000 000</p>
                    <p className={styles.cSub}>Mon – Fri, 8 am – 5 pm EAT</p>
                  </div>
                </div>
                <div className={styles.card}>
                  <Icon>
                    <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                  </Icon>
                  <div>
                    <p className={styles.cLabel}>Email</p>
                    <p className={styles.cValue}>info@candlelightkenya.org</p>
                    <p className={styles.cSub}>We reply within 2 business days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.quoteCard}>
              <span className={styles.qMark}>&ldquo;</span>
              <p className={styles.quoteBody}>
                Every conversation opens a new door. We believe that together, even small actions
                create transformative change for Kenya&apos;s most vulnerable communities.
              </p>
              <div className={styles.quoteAuthor}>
                <div className={styles.avatar}>FA</div>
                <div>
                  <p className={styles.authorName}>Fatuma Abdi</p>
                  <p className={styles.authorRole}>Executive Director, Candlelight Kenya</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEND A MESSAGE */}
      <section className={styles.formSection} id="message">
        <div className="section-wrap">
          <div className={styles.formGrid}>
            <div>
              <span className="eyebrow">Send a Message</span>
              <h2 className="section-title">Tell us what&apos;s<br />on your mind</h2>
              <p className="section-lead">
                Fill in the form and one of our team members will get back to you shortly.
              </p>
              <ul className={styles.benefits}>
                {[
                  'Volunteer with our community programmes',
                  'Explore partnership or funding opportunities',
                  'Sponsor a child or donate essential resources',
                  'Learn more about our projects and impact',
                ].map(item => (
                  <li key={item}>
                    <div className={styles.checkIcon}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/>
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.formCard}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className={styles.mapSection} id="location">
        <div className="section-wrap">
          <div className={styles.mapHeader}>
            <span className="eyebrow">Find Us</span>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Our office in Kenya</h2>
          </div>
          <div className={styles.mapLayout}>
            <div className={styles.mapFrame}>
              <svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="420" fill="#F2F4F0"/>
                <path d="M230,28 L292,24 L355,42 L400,52 L438,88 L462,130 L480,170 L492,210 L486,248 L464,275 L440,300 L408,325 L372,348 L338,370 L308,388 L282,394 L258,386 L238,368 L220,342 L206,310 L194,278 L186,244 L180,212 L176,178 L180,144 L192,114 L210,86 Z" fill="#d8ecd8" stroke="#a8ccaa" strokeWidth="1.5"/>
                <path d="M400,52 L438,88 L462,130 L450,160 L430,180 L410,190 L390,185 L375,170 L368,148 L372,125 L382,100 Z" fill="#c2e0c2" stroke="#a8ccaa" strokeWidth="1"/>
                <circle cx="270" cy="258" r="5" fill="#2D6A4F" opacity=".7"/>
                <text x="280" y="256" fontSize="11" fill="#1B4332" fontFamily="Inter,sans-serif" fontWeight="500">Nairobi</text>
                <circle cx="390" cy="340" r="4" fill="#2D6A4F" opacity=".5"/>
                <text x="398" y="338" fontSize="10" fill="#2D6A4F" fontFamily="Inter,sans-serif">Mombasa</text>
                <circle cx="405" cy="155" r="18" fill="rgba(139,37,0,0.1)"/>
                <circle cx="405" cy="155" r="8" fill="#8B2500"/>
                <circle cx="405" cy="155" r="4" fill="white"/>
                <rect x="420" y="133" width="130" height="42" rx="8" fill="white" stroke="#D1D5DB" strokeWidth="1"/>
                <text x="432" y="150" fontSize="11" fontWeight="700" fill="#111827" fontFamily="Inter,sans-serif">Mtwapa Office</text>
                <text x="432" y="165" fontSize="10" fill="#6B7280" fontFamily="Inter,sans-serif">Kilifi County, Kenya</text>
                <line x1="405" y1="147" x2="420" y2="147" stroke="#8B2500" strokeWidth="1" strokeDasharray="3,2"/>
                <circle cx="58" cy="58" r="24" fill="white" stroke="#D1D5DB" strokeWidth="1"/>
                <text x="58" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1B4332" fontFamily="Inter,sans-serif">N</text>
                <polygon points="58,52 55,64 58,62 61,64" fill="#1B4332"/>
              </svg>
            </div>

            <div className={styles.officeCard}>
              <div className={styles.officeHeader}>
                <span className={styles.officeTag}>Main Office</span>
                <h3>Candlelight Kenya HQ</h3>
                <p>Serving communities across Kilifi County and beyond</p>
              </div>
              <div className={styles.officeBody}>
                {[
                  { path: <><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></>, text: 'Mtwapa, Kilifi County, Kenya' },
                  { path: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>, text: '+254 700 000 000' },
                  { path: <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>, text: 'info@candlelightkenya.org' },
                  { path: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/>, text: 'Mon – Fri: 8:00 am – 5:00 pm EAT' },
                ].map(({ path, text }) => (
                  <div key={text} className={styles.officeDetail}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {path}
                    </svg>
                    <span>{text}</span>
                  </div>
                ))}
                <a href="https://maps.google.com/?q=Mtwapa+Kilifi+Kenya" className={styles.mapsLink} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                  </svg>
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <span className={styles.footerLogo}>
                <svg width="30" height="30" viewBox="0 0 34 34" fill="none">
                  <path d="M17 3C17 3 9 11 9 18.5A8 8 0 0025 18.5C25 11 17 3 17 3Z" fill="#52B788"/>
                  <path d="M17 9C17 9 13 14 13 18.5A4 4 0 0021 18.5C21 14 17 9 17 9Z" fill="#D8F3DC"/>
                  <circle cx="17" cy="18.5" r="2.2" fill="white"/>
                </svg>
                Candlelight Kenya
              </span>
              <p>Empowering communities and sustaining futures across Kenya through education, health, and compassion since 2008.</p>
            </div>
            {[
              { heading: 'Pages', links: ['Home','Our Projects','Impact & Programs','About Us','Gallery'] },
              { heading: 'Get Involved', links: ['Donate Now','Volunteer','Partnerships','Sponsor a Child'] },
              { heading: 'Contact', links: ['Mtwapa, Kilifi County','+254 700 000 000','info@candlelightkenya.org'] },
            ].map(({ heading, links }) => (
              <div key={heading} className={styles.footerCol}>
                <h4>{heading}</h4>
                {links.map(l => <a key={l} href="#">{l}</a>)}
              </div>
            ))}
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 Candlelight for Empowerment Kenya. All rights reserved.</span>
            <span>Registered NGO · Kenya</span>
          </div>
        </div>
      </footer>
    </>
  );
}