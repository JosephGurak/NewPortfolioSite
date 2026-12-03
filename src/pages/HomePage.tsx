import { useState } from 'react'
import {
  certsByLevel,
  expertCert,
  partnerCerts,
  type Certification,
} from '../data/certifications.ts'
import {
  featuredProjects,
  proofCapabilities,
  skillGroups,
  siteMeta,
} from '../data/projects.ts'
import { asset } from '../lib/asset.ts'
import { CertLightbox } from '../components/CertLightbox.tsx'

export function HomePage() {
  const [activeCert, setActiveCert] = useState<Certification | null>(null)

  return (
    <div className="site">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand-mark" href="#top">
            {siteMeta.name}
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              <li>
                <a href="#work">Work</a>
              </li>
              <li>
                <a href="#credentials">Credentials</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-brand">
          <div className="hero-atmosphere" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-nodes">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="hero-lines">
              <div className="hero-line" />
              <div className="hero-line" />
              <div className="hero-line" />
              <div className="hero-line" />
              <div className="hero-line" />
            </div>
          </div>
          <div className="container">
            <div className="hero-copy">
              <h1 id="hero-brand" className="hero-brand">
                {siteMeta.name}
              </h1>
              <p className="hero-headline">{siteMeta.headline}</p>
              <p className="hero-support">{siteMeta.supporting}</p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#credentials">
                  View credentials
                </a>
                <a className="btn btn-ghost" href="#work">
                  View work
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Core capabilities">
          <div className="container">
            <ul className="proof-list">
              {proofCapabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className="section">
          <div className="container reveal">
            <header className="section-head">
              <p className="section-kicker">Featured work</p>
              <h2 className="section-title">Tools that reduce friction</h2>
              <p className="section-lead">
                Projects that show how I approach employee experience: automate the repetitive,
                ship clear desktop and browser tooling, and leave people with less to fight.
              </p>
            </header>

            <div className="work-list">
              {featuredProjects.map((project) => (
                <article key={project.id} className="work-item">
                  <h3 className="work-name">
                    <a href={project.url} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  </h3>
                  <p className="work-summary">{project.summary}</p>
                  <p className="work-why">
                    <strong>Why it matters for DEX: </strong>
                    {project.whyItMatters}
                  </p>
                  <ul className="stack">
                    {project.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="section">
          <div className="container reveal">
            <header className="section-head">
              <p className="section-kicker">Nexthink credentials</p>
              <h2 className="section-title">Sixteen certifications, Expert spotlight</h2>
              <p className="section-lead">
                Formal depth across NQL, DEX automation, platform administration, and experience
                management, plus the full Nexthink Partner track, backing my day to day work as a
                DEX engineer.
              </p>
            </header>

            <div className="cert-spotlight">
              <div className="cert-spotlight-copy">
                <span className="level-chip">{expertCert.level}</span>
                <h3>{expertCert.title}</h3>
                <p>
                  Issued {expertCert.issued}. Valid through {expertCert.validThrough}. Open the
                  certificate PDF, or verify the credential on Nexthink Certified.
                </p>
                <div className="cta-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setActiveCert(expertCert)}
                  >
                    View certificate
                  </button>
                  {expertCert.verifyUrl ? (
                    <a
                      className="btn btn-ghost"
                      href={expertCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify credential
                    </a>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                className="cert-thumb-btn"
                onClick={() => setActiveCert(expertCert)}
                aria-label={`Open ${expertCert.title} certificate`}
              >
                <img
                  src={asset(expertCert.thumb)}
                  alt={`${expertCert.title} certificate preview`}
                />
              </button>
            </div>

            <div className="partner-panel">
              <div className="partner-panel-copy">
                <span className="level-chip">Partner</span>
                <h3>Nexthink Partner Certified</h3>
                <div className="partner-stat">
                  <strong>
                    {partnerCerts.length} / {partnerCerts.length}
                  </strong>
                  <span>Partner tracks</span>
                </div>
                <p>
                  Product, sales, technical demo, and managed service delivery, completed November
                  2026.
                </p>
              </div>
              <ul className="partner-badges">
                {partnerCerts.map((cert) => (
                  <li key={cert.id}>
                    <button
                      type="button"
                      className="partner-badge"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Open ${cert.title} certificate`}
                    >
                      {cert.badge ? <img src={asset(cert.badge)} alt="" /> : null}
                      <span className="partner-badge-name">{cert.shortTitle ?? cert.title}</span>
                      <span className="partner-badge-date">{cert.issued}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {certsByLevel.map((group) => (
              <div key={group.level} className="cert-group">
                <h3>{group.level}</h3>
                <div className="cert-grid">
                  {group.items.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      className="cert-tile"
                      onClick={() => setActiveCert(cert)}
                    >
                      <img src={asset(cert.thumb)} alt="" />
                      <p className="cert-tile-title">{cert.title}</p>
                      <p className="cert-tile-meta">
                        {cert.issued}, through {cert.validThrough}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container reveal">
            <header className="section-head">
              <p className="section-kicker">Skills bridge</p>
              <h2 className="section-title">Evidence-backed capabilities</h2>
              <p className="section-lead">
                DEX concepts and Nexthink fluency paired with the scripting and product skills that
                make remediation and tooling real.
              </p>
            </header>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.title} className="skill-block">
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container reveal">
            <header className="section-head">
              <p className="section-kicker">About</p>
              <h2 className="section-title">From EUC engineering to DEX</h2>
            </header>
            <p className="about-text">
              I work as a DEX engineer, building on an EUC background in platform administration
              and endpoint ownership. Nexthink is at the center of how I measure and improve the
              digital workplace. I have invested in Nexthink certifications (including Expert, NQL,
              DEX Automation, and the full Partner track) and build endpoint automation and desktop
              tools that improve day to day experience for employees and IT teams. The work I care
              about most is where platform fluency, scripting, and practical tooling meet.
            </p>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container reveal">
            <header className="section-head">
              <p className="section-kicker">Contact</p>
              <h2 className="section-title">Let&apos;s talk DEX</h2>
            </header>
            <p className="contact-text">
              Open to conversations about Digital Employee Experience, Nexthink, and EUC tooling
              that makes work feel lighter.
            </p>
            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${siteMeta.email}`}>
                {siteMeta.email}
              </a>
              <a
                className="btn btn-ghost"
                href={siteMeta.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--navy-900)', borderColor: 'var(--line)' }}
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {siteMeta.name}
          </span>
          <span>{siteMeta.location}</span>
        </div>
      </footer>

      <CertLightbox cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  )
}
