import React, { useEffect, useState } from 'react';
import Trace from './components/Trace';
import { email, github, history, layers, linkedin, ui } from './data/content';
import portrait from './assets/me-reading.webp';
import cvPdf from './assets/cv.pdf';

const External = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

function App() {
  const [lang, setLang] = useState(() => (localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en'));
  const [reached, setReached] = useState(-1);
  const current = Math.min(reached, layers.length - 1);
  const t = (text) => text[lang];

  useEffect(() => {
    localStorage.setItem('portfolio-language', lang);
    document.documentElement.lang = lang;
    document.title = ui.pageTitle[lang];
  }, [lang]);

  const other = lang === 'en' ? 'es' : 'en';
  const cv = (className) => (
    <a className={className} href={cvPdf} download="David-Lozada-CV.pdf">{t(ui.cv)}</a>
  );

  return (
    <main className="page">
      <Trace onReach={setReached} />

      <header className="hero">
        <h1>David Lozada</h1>
        <img src={portrait} width="480" height="600" alt={t(ui.portrait)} />
        <div className="intro">
          <p className="lead">{t(ui.lead)}</p>
          <p className="actions">
            {cv('button')}
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <ul className="facts">
            {ui.facts.map((fact) => <li key={fact.en}>{t(fact)}</li>)}
            <li>
              <button type="button" lang={other} onClick={() => setLang(other)}>{t(ui.otherLanguage)}</button>
            </li>
          </ul>
        </div>
        <a className="tap" href="#screen" data-node aria-label={t(ui.tapLabel)}>{t(ui.tap)}</a>
      </header>

      <div className="stack">
        {layers.map(({ id, title, lead, items }) => (
          <section key={id} id={id} className={`layer ${id}`} aria-labelledby={`${id}-title`}>
            <span className="node" data-node />
            <h2 id={`${id}-title`}>{t(title)}</h2>
            <p className="lead">{t(lead)}</p>
            <ul className="items">
              {items.map(({ name, text, strong, image, link, code }) => (
                <li key={name.en}>
                  <h3>{t(name)}</h3>
                  <p>{t(text)}{strong && <> <strong>{t(strong)}</strong></>}</p>
                  {(link || code) && (
                    <p className="links">
                      {link && <External href={link.href}>{t(link.label)}</External>}
                      {code && <External href={code}>{t(ui.code)}</External>}
                    </p>
                  )}
                  {image && <img src={image.src} width={image.width} height={image.height} alt={t(image.alt)} loading="lazy" />}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="rail">
          <nav className="request" aria-label={t(ui.layersNav)}>
            <p>GET /david-lozada</p>
            <ol>
              {layers.map(({ id, title, stack }, i) => (
                <li key={id} className={i <= reached ? 'on' : ''} data-current={i === Math.max(current, 0) || undefined}>
                  <a href={`#${id}`} aria-current={i === current ? 'step' : undefined}>{t(title).toLowerCase()}</a>
                  <span>{stack}</span>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      <section className="history" aria-labelledby="history-title">
        <span className="node" data-node />
        <h2 id="history-title">{t(ui.history)}</h2>
        <ol>
          {history.map(({ dates, place, role, link }) => (
            <li key={place}>
              <span>{t(dates)}</span>
              <div>
                <h3>{place}</h3>
                {role && <p>{t(role)}</p>}
                {link && <p><External href={link.href}>{t(link.label)}</External></p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="response" id="contact">
        <span className="node" data-node />
        <h2>200 OK</h2>
        <p className="lead">{t(ui.closing)}</p>
        <p className="actions">
          <a className="button" href={`mailto:${email}`}>{email}</a>
          <External href={linkedin}>LinkedIn</External>
          <External href={github}>GitHub</External>
          {cv()}
        </p>
      </footer>
    </main>
  );
}

export default App;
