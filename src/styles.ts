export const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f8fafd;
    --bg2: #ffffff;
    --bg3: #eef3fa;
    --border: #dce6f0;
    --text: #0d1b2e;
    --muted: #5a7092;
    --blue: #1a56db;
    --blue-light: #3b82f6;
    --blue-pale: #e8f0fb;
    --sans: 'Inter', sans-serif;
    --mono: 'JetBrains Mono', monospace;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    line-height: 1.7;
    overflow-x: hidden;
  }

  /* ── BACKGROUND ── */
  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 80% 60% at 10% 0%, rgba(59,130,246,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 90% 100%, rgba(26,86,219,0.05) 0%, transparent 60%);
  }

  /* ── NAV ── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(248,250,253,0.88);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
    animation: slideDown 0.6s ease both;
  }
  @keyframes slideDown {
    from { transform: translateY(-100%); opacity: 0; }
    to   { transform: translateY(0); opacity: 1; }
  }
  .nav-inner {
    max-width: 980px; margin: 0 auto; padding: 0 2rem;
    height: 62px; display: flex; align-items: center; justify-content: space-between;
  }
  .nav-logo { font-family: var(--mono); font-size: 13px; color: var(--blue); font-weight: 500; }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a {
    font-size: 13px; color: var(--muted); text-decoration: none;
    font-weight: 500; transition: color 0.2s; position: relative; padding-bottom: 2px;
  }
  .nav-links a::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 1.5px; background: var(--blue);
    transition: width 0.28s ease;
  }
  .nav-links a:hover { color: var(--blue); }
  .nav-links a:hover::after { width: 100%; }

  /* ── PAGE ── */
  .page { max-width: 980px; margin: 0 auto; padding: 0 2rem; position: relative; z-index: 1; }

  /* ── HERO ── */
  #about { padding: 9rem 0 5.5rem; border-bottom: 1px solid var(--border); }

  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: var(--mono); font-size: 11px; color: var(--blue);
    background: var(--blue-pale); border: 1px solid rgba(26,86,219,0.2);
    padding: 5px 14px; border-radius: 99px; margin-bottom: 1.75rem;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .badge-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--blue);
    animation: blink 2.2s ease infinite;
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .hero-name {
    font-size: clamp(2.4rem, 5.5vw, 3.8rem);
    font-weight: 700; line-height: 1.1; letter-spacing: -0.03em;
    color: var(--text); margin-bottom: 1.1rem;
    animation: fadeUp 0.6s 0.3s ease both;
  }
  .hero-name .blue { color: var(--blue); }

  .hero-role {
    font-size: 1rem; color: var(--muted); font-weight: 400;
    margin-bottom: 1.25rem;
    animation: fadeUp 0.6s 0.4s ease both;
  }

  .hero-bio {
    font-size: 0.97rem; color: var(--muted);
    max-width: 520px; line-height: 1.85;
    margin-bottom: 2.25rem; font-weight: 300;
    animation: fadeUp 0.6s 0.5s ease both;
  }

  .hero-cta { display: flex; gap: 0.75rem; flex-wrap: wrap; animation: fadeUp 0.6s 0.6s ease both; }

  .hero-grid {
    display: grid;
    gap: 2.5rem;
    align-items: center;
  }

  .hero-photo {
    display: flex;
    justify-content: center;
  }

  .hero-photo img {
    width: min(100%, 260px);
    border-radius: 28px;
    border: 1px solid var(--border);
    box-shadow: 0 24px 45px rgba(13, 27, 46, 0.09);
    object-fit: cover;
  }

  @media (min-width: 900px) {
    .hero-grid {
      grid-template-columns: 260px minmax(320px, 1fr);
      gap: 3rem;
    }
  }

  .btn-primary {
    padding: 11px 26px; font-size: 13px; font-weight: 600;
    text-decoration: none; background: var(--blue); color: #fff;
    border: none; border-radius: 7px; cursor: pointer;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    background: #1548c0; transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(26,86,219,0.28);
  }
  .btn-secondary {
    padding: 11px 26px; font-size: 13px; font-weight: 600;
    text-decoration: none; background: transparent; color: var(--blue);
    border: 1.5px solid var(--blue); border-radius: 7px; cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover { background: var(--blue-pale); transform: translateY(-2px); }

  /* ── META ROW ── */
  .meta-row {
    display: flex; gap: 3rem; flex-wrap: wrap;
    padding: 2rem 0; border-bottom: 1px solid var(--border);
    animation: fadeUp 0.6s 0.7s ease both;
  }
  .meta-label { font-family: var(--mono); font-size: 11px; color: var(--muted); letter-spacing: 0.07em; text-transform: uppercase; margin-bottom: 4px; }
  .meta-value { font-size: 14px; color: var(--text); font-weight: 500; }

  /* ── SECTION ── */
  .section { padding: 5rem 0; border-bottom: 1px solid var(--border); }
  .section-label {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--mono); font-size: 11px; color: var(--blue);
    text-transform: uppercase; letter-spacing: 0.12em; margin-bottom: 0.6rem;
  }
  .section-label::before { content: ''; width: 20px; height: 1.5px; background: var(--blue); }
  .section-title {
    font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700;
    letter-spacing: -0.025em; color: var(--text); margin-bottom: 2.75rem;
  }

  /* ── PROJECTS ── */
  .project-card {
    display: grid; grid-template-columns: 52px 1fr;
    gap: 1.5rem; align-items: start;
    padding: 1.75rem; background: var(--bg2);
    border: 1px solid var(--border); border-radius: 12px;
    margin-bottom: 1rem; cursor: default;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    position: relative; overflow: hidden;
  }
  .project-card::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 2px;
    background: var(--blue);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.35s ease;
  }
  .project-card:hover {
    border-color: rgba(26,86,219,0.3);
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(26,86,219,0.09);
  }
  .project-card:hover::before { transform: scaleX(1); }

  .project-num { font-family: var(--mono); font-size: 11px; color: var(--muted); padding-top: 3px; }
  .project-name { font-size: 1rem; font-weight: 600; color: var(--text); margin-bottom: 0.45rem; letter-spacing: -0.01em; }
  .project-desc { font-size: 13.5px; color: var(--muted); line-height: 1.75; margin-bottom: 1.1rem; font-weight: 300; }
  .stack-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .stack-tag {
    font-family: var(--mono); font-size: 11px; padding: 3px 10px;
    background: var(--bg3); border: 1px solid var(--border);
    color: var(--muted); border-radius: 4px; transition: all 0.2s;
  }
  .project-card:hover .stack-tag { color: var(--blue); background: var(--blue-pale); border-color: rgba(26,86,219,0.2); }

  /* ── SKILLS ── */
  .skills-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem; margin-bottom: 2.75rem;
  }
  .skill-card {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: 10px; padding: 1.25rem 1.5rem;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
  }
  .skill-card:hover {
    border-color: rgba(26,86,219,0.3);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(26,86,219,0.07);
  }
  .skill-name { font-size: 14px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .skill-desc { font-size: 12px; color: var(--muted); margin-bottom: 0.875rem; }
  .bar-bg { height: 4px; background: var(--bg3); border-radius: 99px; overflow: hidden; }
  .bar-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--blue), var(--blue-light));
    border-radius: 99px; width: 0%;
    transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* ── CERT ── */
  .cert-card {
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 1rem;
    background: var(--blue-pale); border: 1px solid rgba(26,86,219,0.18);
    border-radius: 10px; padding: 1.25rem 1.5rem;
  }
  .cert-label { font-family: var(--mono); font-size: 11px; color: var(--blue); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 4px; }
  .cert-title { font-size: 14px; color: var(--text); font-weight: 500; }
  .cert-meta { font-family: var(--mono); font-size: 12px; color: var(--muted); text-align: right; line-height: 1.65; }

  /* ── CONTACT ── */
  .contact-section { padding: 5rem 0 7rem; }
  .contact-intro { font-size: 0.97rem; color: var(--muted); max-width: 480px; line-height: 1.85; font-weight: 300; margin-bottom: 2.25rem; }

  .contact-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 1px; background: var(--border);
    border: 1px solid var(--border); border-radius: 12px; overflow: hidden;
  }
  .contact-item {
    background: var(--bg2); padding: 1.5rem;
    text-decoration: none; color: inherit; transition: background 0.2s;
  }
  a.contact-item:hover { background: var(--blue-pale); }
  .contact-item-label { font-family: var(--mono); font-size: 11px; color: var(--muted); letter-spacing: 0.07em; text-transform: uppercase; margin-bottom: 6px; }
  .contact-item-value { font-size: 13.5px; color: var(--text); font-weight: 500; word-break: break-word; }

  /* ── FOOTER ── */
  footer {
    border-top: 1px solid var(--border);
    padding: 1.5rem 2rem;
    display: flex; justify-content: space-between; align-items: center;
    max-width: 980px; margin: 0 auto; position: relative; z-index: 1;
  }
  footer span { font-family: var(--mono); font-size: 12px; color: var(--muted); }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .reveal {
    opacity: 0; transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal.in { opacity: 1; transform: translateY(0); }

  @media (max-width: 640px) {
    .contact-grid { grid-template-columns: 1fr; }
    .project-card { grid-template-columns: 1fr; }
    .project-num { display: none; }
    .nav-links { gap: 1.25rem; }
    .meta-row { gap: 1.5rem; }
    footer { flex-direction: column; gap: 0.5rem; text-align: center; }
  }
`;
