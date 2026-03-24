<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>JobGuard — Fake Job Detection</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
  :root {
    --cream: #FAF8F4;
    --ink: #1A1814;
    --warm: #8B6F47;
    --accent: #C4956A;
    --light: #EDE9E1;
    --muted: #9E9589;
    --danger: #C0392B;
    --safe: #27784A;
    --border: rgba(26,24,20,0.1);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--ink);
    font-weight: 300;
    overflow-x: hidden;
  }

  /* ── NAV ── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.4rem 5%;
    background: rgba(250,248,244,0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.5rem; font-weight: 600; letter-spacing: 0.02em;
    color: var(--ink); text-decoration: none;
  }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .nav-links a {
    font-size: 0.82rem; letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--muted); text-decoration: none; transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--ink); }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column; justify-content: center;
    padding: 8rem 5% 4rem;
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; z-index: 0;
    background: radial-gradient(ellipse 80% 60% at 70% 50%, rgba(196,149,106,0.08) 0%, transparent 70%);
  }
  .hero-line {
    position: absolute; top: 20%; right: 8%;
    width: 1px; height: 40vh;
    background: linear-gradient(to bottom, transparent, var(--accent), transparent);
    opacity: 0.4;
  }
  .hero-content { position: relative; z-index: 1; max-width: 780px; }
  .hero-tag {
    display: inline-block; font-size: 0.72rem; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--accent);
    border: 1px solid var(--accent); padding: 0.35rem 0.9rem;
    margin-bottom: 2rem; border-radius: 2px;
    opacity: 0; animation: fadeUp 0.7s 0.2s forwards;
  }
  .hero h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem, 7vw, 5.5rem);
    font-weight: 300; line-height: 1.05; letter-spacing: -0.01em;
    margin-bottom: 1.8rem;
    opacity: 0; animation: fadeUp 0.8s 0.4s forwards;
  }
  .hero h1 em { font-style: italic; color: var(--accent); }
  .hero p {
    font-size: 1.05rem; line-height: 1.8; color: var(--muted);
    max-width: 520px; margin-bottom: 3rem;
    opacity: 0; animation: fadeUp 0.8s 0.6s forwards;
  }
  .hero-cta {
    display: flex; gap: 1.2rem; flex-wrap: wrap;
    opacity: 0; animation: fadeUp 0.8s 0.8s forwards;
  }
  .btn-primary {
    background: var(--ink); color: var(--cream);
    padding: 0.9rem 2.2rem; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
    letter-spacing: 0.06em; text-transform: uppercase;
    text-decoration: none; display: inline-block;
    transition: background 0.25s, transform 0.2s;
  }
  .btn-primary:hover { background: var(--warm); transform: translateY(-1px); }
  .btn-secondary {
    background: transparent; color: var(--ink);
    padding: 0.9rem 2.2rem; border: 1px solid var(--border); cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
    letter-spacing: 0.06em; text-transform: uppercase;
    text-decoration: none; display: inline-block;
    transition: border-color 0.25s, transform 0.2s;
  }
  .btn-secondary:hover { border-color: var(--ink); transform: translateY(-1px); }

  /* ── STATS BAND ── */
  .stats {
    background: var(--ink); color: var(--cream);
    padding: 3rem 5%; display: flex;
    justify-content: space-around; flex-wrap: wrap; gap: 2rem;
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.8rem; font-weight: 300; color: var(--accent);
    display: block; line-height: 1;
  }
  .stat-label { font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(250,248,244,0.5); margin-top: 0.4rem; }

  /* ── SECTION BASE ── */
  section { padding: 7rem 5%; }
  .section-label {
    font-size: 0.72rem; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--accent); margin-bottom: 1rem; display: block;
  }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 4vw, 3rem); font-weight: 300;
    line-height: 1.15; margin-bottom: 1.5rem;
  }
  .section-title em { font-style: italic; color: var(--accent); }
  .divider {
    width: 48px; height: 1px; background: var(--accent);
    margin-bottom: 3rem;
  }

  /* ── ABOUT ── */
  .about-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 5rem;
    align-items: start; max-width: 1100px;
  }
  .about-text p {
    font-size: 1rem; line-height: 1.9; color: #4A4640;
    margin-bottom: 1.2rem;
  }
  .about-visual {
    background: var(--light); padding: 2.5rem;
    border-left: 3px solid var(--accent);
  }
  .about-visual h4 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;
  }
  .feature-item {
    display: flex; align-items: flex-start; gap: 1rem;
    margin-bottom: 1.2rem; padding-bottom: 1.2rem;
    border-bottom: 1px solid var(--border);
  }
  .feature-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
  .feature-icon {
    width: 32px; height: 32px; background: var(--accent);
    color: white; display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; flex-shrink: 0; margin-top: 2px;
  }
  .feature-item h5 { font-size: 0.88rem; font-weight: 500; margin-bottom: 0.2rem; }
  .feature-item p { font-size: 0.82rem; color: var(--muted); line-height: 1.5; }

  /* ── HOW IT WORKS ── */
  .how { background: var(--light); }
  .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0; }
  .step {
    padding: 2.5rem 2rem; border-right: 1px solid var(--border);
    position: relative;
  }
  .step:last-child { border-right: none; }
  .step-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 3.5rem; font-weight: 300; color: var(--accent);
    opacity: 0.3; line-height: 1; margin-bottom: 1rem;
  }
  .step h4 { font-size: 0.9rem; font-weight: 500; margin-bottom: 0.6rem; letter-spacing: 0.02em; }
  .step p { font-size: 0.82rem; color: var(--muted); line-height: 1.7; }

  /* ── DEMO ── */
  .demo-container { max-width: 860px; margin: 0 auto; }
  .demo-box {
    background: white; border: 1px solid var(--border);
    box-shadow: 0 8px 40px rgba(26,24,20,0.06);
  }
  .demo-header {
    background: var(--ink); padding: 1.2rem 1.8rem;
    display: flex; align-items: center; gap: 0.8rem;
  }
  .demo-dot { width: 10px; height: 10px; border-radius: 50%; }
  .demo-header span { font-size: 0.78rem; color: rgba(250,248,244,0.4); letter-spacing: 0.08em; margin-left: auto; text-transform: uppercase; }
  .demo-body { padding: 2.5rem; }
  .demo-body label {
    display: block; font-size: 0.75rem; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 0.6rem;
  }
  .demo-body textarea {
    width: 100%; min-height: 160px; padding: 1rem 1.2rem;
    border: 1px solid var(--border); background: var(--cream);
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; line-height: 1.7;
    color: var(--ink); resize: vertical; outline: none;
    transition: border-color 0.2s;
  }
  .demo-body textarea:focus { border-color: var(--accent); }
  .demo-examples {
    display: flex; gap: 0.6rem; flex-wrap: wrap; margin: 1rem 0 1.5rem;
  }
  .example-pill {
    font-size: 0.75rem; padding: 0.3rem 0.8rem;
    border: 1px solid var(--border); background: var(--light);
    cursor: pointer; color: var(--muted); transition: all 0.2s;
    letter-spacing: 0.03em;
  }
  .example-pill:hover { border-color: var(--accent); color: var(--accent); background: white; }
  .demo-footer {
    padding: 1.5rem 2.5rem; border-top: 1px solid var(--border);
    display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap;
  }
  .analyze-btn {
    background: var(--ink); color: var(--cream);
    padding: 0.85rem 2rem; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.82rem;
    letter-spacing: 0.08em; text-transform: uppercase;
    transition: background 0.25s; display: flex; align-items: center; gap: 0.6rem;
  }
  .analyze-btn:hover:not(:disabled) { background: var(--warm); }
  .analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .analyze-btn .spinner {
    width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3);
    border-top-color: white; border-radius: 50%;
    animation: spin 0.7s linear infinite; display: none;
  }
  .analyzing .spinner { display: block; }
  .demo-note { font-size: 0.78rem; color: var(--muted); line-height: 1.5; }

  /* ── RESULT ── */
  .result-panel {
    margin: 0 2.5rem 2rem; padding: 1.8rem;
    display: none; border-left: 4px solid;
    animation: fadeUp 0.4s ease;
  }
  .result-panel.show { display: block; }
  .result-panel.fake { border-color: var(--danger); background: rgba(192,57,43,0.04); }
  .result-panel.real { border-color: var(--safe); background: rgba(39,120,74,0.04); }
  .result-verdict {
    display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;
  }
  .verdict-badge {
    font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
    padding: 0.3rem 0.8rem; font-weight: 500;
  }
  .fake .verdict-badge { background: var(--danger); color: white; }
  .real .verdict-badge { background: var(--safe); color: white; }
  .verdict-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem; font-weight: 600;
  }
  .fake .verdict-title { color: var(--danger); }
  .real .verdict-title { color: var(--safe); }
  .confidence-bar-wrap { margin-bottom: 1rem; }
  .confidence-label {
    display: flex; justify-content: space-between;
    font-size: 0.75rem; color: var(--muted); margin-bottom: 0.4rem;
    text-transform: uppercase; letter-spacing: 0.06em;
  }
  .confidence-bar {
    height: 4px; background: var(--light); border-radius: 2px; overflow: hidden;
  }
  .confidence-fill {
    height: 100%; width: 0%; border-radius: 2px;
    transition: width 1s ease;
  }
  .fake .confidence-fill { background: var(--danger); }
  .real .confidence-fill { background: var(--safe); }
  .result-reasoning { font-size: 0.86rem; line-height: 1.8; color: #4A4640; }
  .red-flags { margin-top: 1rem; }
  .red-flags h5 {
    font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 0.6rem;
  }
  .flag-list { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .flag-tag {
    font-size: 0.75rem; padding: 0.25rem 0.65rem;
    background: rgba(192,57,43,0.08); color: var(--danger);
    border: 1px solid rgba(192,57,43,0.2);
  }
  .green-tag {
    font-size: 0.75rem; padding: 0.25rem 0.65rem;
    background: rgba(39,120,74,0.08); color: var(--safe);
    border: 1px solid rgba(39,120,74,0.2);
  }

  /* ── DATASET ── */
  .dataset-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem; margin-top: 2rem;
  }
  .dataset-card {
    padding: 2rem; border: 1px solid var(--border);
    transition: border-color 0.2s, transform 0.2s;
  }
  .dataset-card:hover { border-color: var(--accent); transform: translateY(-3px); }
  .dataset-card .num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.2rem; color: var(--accent); font-weight: 300; display: block;
  }
  .dataset-card p { font-size: 0.82rem; color: var(--muted); margin-top: 0.4rem; line-height: 1.5; }

  /* ── FOOTER ── */
  footer {
    background: var(--ink); color: rgba(250,248,244,0.5);
    padding: 3rem 5%; text-align: center;
    font-size: 0.8rem; letter-spacing: 0.05em; line-height: 2;
  }
  footer strong { color: var(--accent); font-weight: 400; }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .about-grid { grid-template-columns: 1fr; gap: 3rem; }
    .steps { grid-template-columns: 1fr 1fr; }
    .step { border-right: none; border-bottom: 1px solid var(--border); }
    .nav-links { display: none; }
  }
</style>
</head>
<body>

<!-- NAV -->
<nav>
  <a class="nav-logo" href="#">Job<span>Guard</span></a>
  <ul class="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#how">Process</a></li>
    <li><a href="#demo">Live Demo</a></li>
    <li><a href="#dataset">Dataset</a></li>
  </ul>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-bg"></div>
  <div class="hero-line"></div>
  <div class="hero-content">
    <span class="hero-tag">PBL-4 &nbsp;·&nbsp; CSP390 &nbsp;·&nbsp; B.Tech IT</span>
    <h1>Detecting <em>Fake</em><br>Job Postings<br>with Precision</h1>
    <p>A text-based machine learning system that analyses job advertisements and identifies fraudulent postings — protecting students and job seekers from recruitment scams.</p>
    <div class="hero-cta">
      <a href="#demo" class="btn-primary">Try Live Demo</a>
      <a href="#about" class="btn-secondary">Learn More</a>
    </div>
  </div>
</section>

<!-- STATS -->
<div class="stats">
  <div class="stat"><span class="stat-num">17,880</span><div class="stat-label">Job Postings Analysed</div></div>
  <div class="stat"><span class="stat-num">~97%</span><div class="stat-label">SVM Accuracy</div></div>
  <div class="stat"><span class="stat-num">4</span><div class="stat-label">ML Models Compared</div></div>
  <div class="stat"><span class="stat-num">TF-IDF</span><div class="stat-label">Feature Extraction</div></div>
</div>

<!-- ABOUT -->
<section id="about">
  <span class="section-label">About the Project</span>
  <div class="about-grid">
    <div class="about-text">
      <h2 class="section-title">Safeguarding <em>careers</em><br>through intelligent text analysis</h2>
      <div class="divider"></div>
      <p>Online recruitment fraud has become an escalating threat, particularly targeting students and fresh graduates who are eager to find their first opportunity. Fraudulent postings mimic legitimate companies, using professional language to deceive applicants into revealing personal data or paying fake registration fees.</p>
      <p>This project — developed by Tanya (2023551725) at Sharda University — applies Natural Language Processing and Machine Learning to automatically classify job postings as genuine or fraudulent based solely on their textual content.</p>
      <p>By training on real-world data and comparing multiple classification algorithms, the system identifies subtle linguistic patterns that human readers may overlook.</p>
    </div>
    <div class="about-visual">
      <h4>Key Capabilities</h4>
      <div class="feature-item">
        <div class="feature-icon">🔍</div>
        <div><h5>Text Pattern Analysis</h5><p>Identifies urgency phrases, vague descriptions, and exaggerated salary claims common in fake postings.</p></div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">⚖️</div>
        <div><h5>Multi-Model Comparison</h5><p>Logistic Regression, Naive Bayes, SVM, and Random Forest evaluated side by side.</p></div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">📊</div>
        <div><h5>TF-IDF Vectorization</h5><p>Transforms raw text into structured numerical features for accurate ML classification.</p></div>
      </div>
      <div class="feature-item">
        <div class="feature-icon">🛡️</div>
        <div><h5>Fraud Pattern Detection</h5><p>Trained on 17,880 labeled postings to recognise real-world scam patterns effectively.</p></div>
      </div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section id="how" class="how">
  <span class="section-label">Methodology</span>
  <h2 class="section-title">How it <em>works</em></h2>
  <div class="divider"></div>
  <div class="steps">
    <div class="step"><div class="step-num">01</div><h4>Data Collection</h4><p>Real/Fake Job Posting dataset sourced from Kaggle with 17,880 labeled entries including job titles, descriptions, benefits, and requirements.</p></div>
    <div class="step"><div class="step-num">02</div><h4>Preprocessing</h4><p>Text is cleaned via lowercasing, punctuation removal, tokenisation, and stop-word elimination using NLTK to reduce noise.</p></div>
    <div class="step"><div class="step-num">03</div><h4>TF-IDF Vectorisation</h4><p>Text is transformed into numerical feature vectors (5,000 features) capturing word importance across the entire dataset.</p></div>
    <div class="step"><div class="step-num">04</div><h4>Model Training</h4><p>Four ML classifiers trained on an 80/20 stratified split: Logistic Regression, Naive Bayes, SVM, and Random Forest.</p></div>
    <div class="step"><div class="step-num">05</div><h4>Evaluation</h4><p>Models assessed using Accuracy, Precision, Recall, and F1-Score. SVM achieves the highest performance at ~97% accuracy.</p></div>
    <div class="step"><div class="step-num">06</div><h4>Prediction</h4><p>New job postings are preprocessed and classified in real time — output: Real (0) or Fake (1) with confidence score.</p></div>
  </div>
</section>

<!-- DEMO -->
<section id="demo">
  <span class="section-label">Live Demo</span>
  <h2 class="section-title">Analyse a job <em>posting</em></h2>
  <div class="divider"></div>
  <div class="demo-container">
    <div class="demo-box">
      <div class="demo-header">
        <div class="demo-dot" style="background:#ff5f57"></div>
        <div class="demo-dot" style="background:#febc2e"></div>
        <div class="demo-dot" style="background:#28c840"></div>
        <span>JobGuard Analysis Engine</span>
      </div>
      <div class="demo-body">
        <label>Paste job posting text below</label>
        <textarea id="jobInput" placeholder="e.g. Urgent hiring! Work from home. Earn ₹50,000/month. No experience needed. Apply immediately and send your Aadhaar card and bank details to confirm your slot..."></textarea>
        <div style="margin-top:0.8rem">
          <label>Or try an example</label>
          <div class="demo-examples">
            <div class="example-pill" onclick="loadExample('fake1')">🚨 Fake — Urgent WFH</div>
            <div class="example-pill" onclick="loadExample('fake2')">🚨 Fake — Too Good</div>
            <div class="example-pill" onclick="loadExample('real1')">✅ Real — Software Engineer</div>
            <div class="example-pill" onclick="loadExample('real2')">✅ Real — Marketing Intern</div>
          </div>
        </div>
      </div>
      <div class="result-panel" id="resultPanel">
        <div class="result-verdict">
          <span class="verdict-badge" id="verdictBadge"></span>
          <span class="verdict-title" id="verdictTitle"></span>
        </div>
        <div class="confidence-bar-wrap">
          <div class="confidence-label"><span id="confLabel">Confidence</span><span id="confPct"></span></div>
          <div class="confidence-bar"><div class="confidence-fill" id="confFill"></div></div>
        </div>
        <p class="result-reasoning" id="resultReasoning"></p>
        <div class="red-flags" id="flagsSection">
          <h5 id="flagsTitle"></h5>
          <d