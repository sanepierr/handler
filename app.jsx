// Handler Labs — Main App (monochrome, single font)
const { useState, useEffect, useRef } = React;

const Icon = {
  Sun: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>,
  Moon: () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>,
  Arrow: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>,
  ArrowUR: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17 17 7M9 7h8v8" /></svg>
};

const Logo = () =>
<svg viewBox="0 0 32 32" fill="none">
  <path d="M6 6 L6 26 M16 6 L16 26 M26 6 L26 26 M6 16 L26 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
</svg>;

const Nav = ({ theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="nav-logo">
        <span className="mark"><Logo /></span>
        <span className="brand">Handler Labs</span>
      </a>
      <div className="nav-links">
        <a href="#studio">Studio</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-actions">
        <button className="theme-toggle" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          <span className="knob">{theme === 'dark' ? <Icon.Moon /> : <Icon.Sun />}</span>
        </button>
        <a className="cta-btn" href="#contact">Get in touch <span className="arrow"><Icon.Arrow /></span></a>
      </div>
    </nav>);
};

const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="hero-bg">
        <div className="ring r1"></div>
        <div className="ring r2"></div>
        <div className="ring r3"></div>
      </div>
      <div className="hero-inner">
        <div className="hero-meta reveal">
          <span className="dot"></span>
          <span>Independent studio, established 2024</span>
        </div>
        <h1 className="hero-title">
          We build <span className="soft">quiet</span> software with <span className="medium">intelligence</span> tucked inside.
        </h1>
        <div className="hero-foot">
          <p className="hero-desc reveal">
            Handler Labs is an umbrella studio for the things we ship. Mobile apps, agents, web tools, the occasional weird experiment. Six products in build, more on paper.
          </p>
          <div className="hero-actions reveal">
            <a href="#work" className="cta-btn">See the work <span className="arrow"><Icon.Arrow /></span></a>
            <a href="#contact" className="ghost-btn">Get in touch</a>
          </div>
        </div>
      </div>
    </section>);
};

const Studio = () => {
  return (
    <section id="studio" className="section studio">
      <div className="studio-grid">
        <div>
          <div className="eyebrow"><span></span>The studio</div>
          <h2 className="display">
            One studio, several<br /><span className="light">disciplines.</span>
          </h2>
        </div>
        <div className="studio-text">
          <p>Handler Labs is the workshop. The work is the products that come out of it.</p>
          <p>We move across mobile, agents, and the web, picking the surface that fits the problem. Some weeks that means a Swift app. Some weeks it means a model that quietly sits in your inbox. The medium is incidental. The point is the artifact.</p>
          <p>We are small on purpose. Independent on purpose. Slow when slow is correct, fast when fast is correct.</p>
        </div>
      </div>
      <div className="disciplines">
        <div className="disc"><span className="num">01</span><div><h4>Mobile</h4><p>Native apps for iOS and Android. Built like furniture, not feeds.</p></div></div>
        <div className="disc"><span className="num">02</span><div><h4>Agents</h4><p>Software that does the boring middle. Models with hands, working in the background.</p></div></div>
        <div className="disc"><span className="num">03</span><div><h4>Web tools</h4><p>Single purpose websites that do one job impossibly well. Then leave you alone.</p></div></div>
        <div className="disc"><span className="num">04</span><div><h4>Experiments</h4><p>The weird ones. Things we ship to find out if anyone else thinks them.</p></div></div>
      </div>
    </section>);
};

const projects = [
  {
    id: 'loom', name: 'Loom',
    tagline: 'A native PDF toolkit. Quiet, local, fast.',
    surface: 'macOS / iPadOS', status: 'In private beta',
    body: "Loom is a desktop PDF utility that respects your machine. Merge, redact, OCR, sign, every action runs locally in around six hundred milliseconds. The model lives on the side, helping you find the thing you were looking for. It does not narrate. It does not hover. It just works.",
    pillars: [
      { title: 'Smart redact', body: 'Point at one name. Loom finds and covers every instance across four hundred pages.' },
      { title: 'Local OCR', body: 'Transcription that never touches a server. Your contracts stay yours.' },
      { title: 'Semantic split', body: 'Hand it a deposition, get back clean per witness PDFs in seconds.' }
    ],
    visual: 'pdf', caption: 'loom / contract_03.pdf'
  },
  {
    id: 'ledger', name: 'Ledger',
    tagline: 'Personal finance for people who hate personal finance apps.',
    surface: 'iOS / Android', status: 'Shipping v1.2',
    body: "Ledger reads your bank, learns your patterns, and tells you the truth about your money once a week. No streaks. No green checkmarks. No red exclamation points. Just a calm weekly note in plain English, and a very honest forecast of where the next ninety days are going.",
    pillars: [
      { title: 'Plain English summaries', body: "Once a week. Lowercase. 'You are fine. Coffee is the only outlier.'" },
      { title: 'Predictive runway', body: 'Models the next ninety days based on what you actually do, not what you say.' },
      { title: 'No engagement metrics', body: 'There are no streaks. We do not want you in the app.' }
    ],
    visual: 'ledger'
  },
  {
    id: 'margin', name: 'Margin',
    tagline: 'A reading agent that reads with you.',
    surface: 'Web / iPad', status: 'Public beta',
    body: "Margin is the reader for people who annotate. Highlight a passage, ask a question, get an answer that has actually finished the book. The agent indexes the entire text on device. Every claim it makes is anchored to a citation. Nothing fabricated, no vibes.",
    pillars: [
      { title: 'Whole book context', body: 'Indexed locally. Your highlights and the full text in one window.' },
      { title: 'Citation first', body: 'Every claim is linked to a passage. Click to verify.' },
      { title: 'Reading graph', body: 'Sees connections across your library. Books arguing without you.' }
    ],
    visual: 'margin'
  },
  {
    id: 'stenograph', name: 'Stenograph',
    tagline: 'Meeting agent. Decisions, not transcripts.',
    surface: 'macOS agent', status: 'Internal',
    body: "Stenograph sits quietly in the corner of your meetings. Recordings stay on your laptop. What it sends out is a tiny, structured artifact: the decisions made, the questions still open, the owner of each thing. A week later it pings the owner. Did this happen?",
    pillars: [
      { title: 'Decisions, not transcripts', body: 'A meeting is a list of decisions and questions. We extract those.' },
      { title: 'Local first', body: 'Recordings never leave your device. Only the structured notes do.' },
      { title: 'Action follow through', body: "Pings each owner a week later. 'Did this happen?'" }
    ],
    visual: 'steno'
  }
];

const ProjectVisual = ({ kind, caption }) => {
  if (kind === 'pdf') {
    return (
      <div className="visual visual-pdf">
        <div className="pdf-stack">
          <div className="pdf-doc d3"></div>
          <div className="pdf-doc d2"></div>
          <div className="pdf-doc d1">
            <div className="pdf-line w-60"></div>
            <div className="pdf-line w-90"></div>
            <div className="pdf-line w-80"></div>
            <div className="pdf-line w-70 redacted"></div>
            <div className="pdf-line w-95"></div>
            <div className="pdf-line w-50"></div>
          </div>
        </div>
        {caption && <div className="visual-caption">{caption}</div>}
      </div>);
  }
  if (kind === 'ledger') {
    return (
      <div className="visual visual-ledger">
        <div className="led-card">
          <div className="led-week">Week of May 4</div>
          <div className="led-bal">$12,847<span>.30</span></div>
          <div className="led-delta">↑ on track. Coffee up 14%.</div>
          <div className="led-spark">
            <svg viewBox="0 0 100 30" preserveAspectRatio="none">
              <path d="M 0 22 L 12 18 L 24 20 L 36 14 L 48 16 L 60 10 L 72 12 L 84 6 L 100 8" fill="none" stroke="currentColor" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="led-rows">
            <div><span>Groceries</span><span className="muted">$420 of $600</span></div>
            <div><span>Rent</span><span className="muted">$1,800 of $1,800</span></div>
            <div><span>Coffee</span><span className="muted">$182 of $80</span></div>
          </div>
        </div>
      </div>);
  }
  if (kind === 'margin') {
    return (
      <div className="visual visual-margin">
        <div className="marg-page">
          <div className="marg-line"></div>
          <div className="marg-line w-95"></div>
          <div className="marg-line w-80 hl"><span className="hl-bar"></span></div>
          <div className="marg-line w-90"></div>
          <div className="marg-line w-70"></div>
          <div className="marg-line w-85"></div>
        </div>
        <div className="marg-bubble">
          <div className="marg-q">why this passage?</div>
          <div className="marg-a">Three threads. Scott on legibility. Borges on exactitude. Chiang on software objects.</div>
          <div className="marg-cite">3 citations · 1.2s</div>
        </div>
      </div>);
  }
  return (
    <div className="visual visual-steno">
      <div className="steno-card">
        <div className="steno-head"><span className="rec"></span>28 Apr · Q2 planning · 47:12</div>
        <div className="steno-section">
          <div className="steno-h">Decisions (3)</div>
          <div className="steno-row">◆ Ship Loom v0.8 by May 14 <em>M</em></div>
          <div className="steno-row">◆ Pause Ledger Android until July <em>S</em></div>
          <div className="steno-row">◆ Hire 1 designer, 3mo contract <em>S</em></div>
        </div>
        <div className="steno-section">
          <div className="steno-h">Open questions</div>
          <div className="steno-row dim">? Pricing model for Margin</div>
          <div className="steno-row dim">? Launch event, yes or no</div>
        </div>
      </div>
    </div>);
};

const ProjectShowcase = ({ p, idx }) => {
  const flip = idx % 2 === 1;
  return (
    <article className={`showcase${flip ? ' flip' : ''}`} id={p.id}>
      <div className="showcase-meta">
        <div className="case-num">{String(idx + 1).padStart(2, '0')}</div>
        <div className="case-tags">
          <span className="case-tag">{p.surface}</span>
          <span className="case-status"><span className="pip"></span>{p.status}</span>
        </div>
      </div>
      <div className="showcase-content">
        <div className="case-text">
          <h3 className="case-name">{p.name}</h3>
          <p className="case-tagline">{p.tagline}</p>
          <p className="case-body">{p.body}</p>
          <div className="case-pillars">
            {p.pillars.map((pl, i) => (
              <div className="case-pillar" key={i}>
                <div className="pillar-title">{pl.title}</div>
                <div className="pillar-body">{pl.body}</div>
              </div>
            ))}
          </div>
          <a href="#contact" className="case-link">Read more about {p.name} <Icon.ArrowUR /></a>
        </div>
        <div className="case-visual">
          <ProjectVisual kind={p.visual} caption={p.caption} />
        </div>
      </div>
    </article>);
};

const Work = () => {
  useEffect(() => {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.utils.toArray('.showcase').forEach((el) => {
      window.gsap.from(el.querySelectorAll('.case-text > *, .case-visual'), {
        y: 36, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 78%' }
      });
    });
  }, []);
  return (
    <section id="work" className="section work">
      <div className="section-head">
        <div className="eyebrow"><span></span>Selected work</div>
        <h2 className="display">
          Four products. Four very<br />different <span className="light">surfaces.</span>
        </h2>
        <p className="lead">Each one is a hypothesis about where intelligence belongs in a workflow. Some are public. Some are still figuring themselves out.</p>
      </div>
      <div className="showcases">
        {projects.map((p, i) => <ProjectShowcase key={p.id} p={p} idx={i} />)}
      </div>
    </section>);
};

const Contact = () => {
  return (
    <footer id="contact" className="contact">
      <div className="contact-inner">
        <div className="eyebrow"><span></span>Get in touch</div>
        <h2 className="contact-headline">
          Have a problem worth <span className="light">building for?</span>
        </h2>
        <p className="contact-lead">We take on a small number of partner projects each year. If your team needs a model thoughtfully placed inside an existing product, or a new one built around it, we would like to hear about it.</p>
        <a href="mailto:hello@handlerlabs.co" className="cta-btn big">hello@handlerlabs.co <span className="arrow"><Icon.Arrow /></span></a>
        <div className="contact-row">
          <div className="contact-col">
            <h4>Studio</h4>
            <p>Handler Labs is an independent product studio. We design and ship our own apps, and occasionally partner with teams who want their work treated like ours.</p>
          </div>
          <div className="contact-col">
            <h4>Read</h4>
            <a href="#">Notes, every Friday</a>
            <a href="#">Why we don't do chatbots</a>
            <a href="#">The local first manifesto</a>
            <a href="#">Changelog</a>
          </div>
          <div className="contact-col">
            <h4>Find us</h4>
            <a href="#">github.com/handlerlabs</a>
            <a href="#">@handlerlabs on are.na</a>
            <a href="#">Newsletter, monthly</a>
          </div>
        </div>
        <div className="footer">
          <div>© 2026 Handler Labs Inc.</div>
          <div>Built without a roadmap.</div>
          <div>Last shipped {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
        </div>
      </div>
    </footer>);
};

const TweaksUI = ({ tweaks, setTweak }) => {
  const { TweaksPanel, TweakSection, TweakRadio } = window;
  if (!TweaksPanel) return null;
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Theme">
        <TweakRadio label="Mode" value={tweaks.theme} onChange={(v) => setTweak('theme', v)} options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
      </TweakSection>
    </TweaksPanel>);
};

const App = () => {
  const useTweaks = window.useTweaks;
  const [tweaks, setTweak] = useTweaks ?
    useTweaks(window.HANDLER_TWEAKS_DEFAULTS) :
    [window.HANDLER_TWEAKS_DEFAULTS, () => {}];

  useEffect(() => {
    document.documentElement.classList.remove('theme-dark', 'theme-light');
    document.documentElement.classList.add('theme-' + tweaks.theme);
    localStorage.setItem('handler-theme', tweaks.theme);
  }, [tweaks.theme]);

  useEffect(() => {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.reveal').forEach((el) => {
      window.gsap.from(el, { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  }, []);

  return (
    <>
      <Nav theme={tweaks.theme} setTheme={(t) => setTweak('theme', t)} />
      <Hero />
      <Studio />
      <Work />
      <Contact />
      <TweaksUI tweaks={tweaks} setTweak={setTweak} />
    </>);
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
