// ─── Arthur Gaspar — site script ────────────────────────────────────────────

// ════════════════════════════════════════════════════════════
// CONFIG —
// ════════════════════════════════════════════════════════════

// Spotify via Last.fm
// 1. Crie conta em https://www.last.fm e conecte ao Spotify (Settings → Applications)
// 2. Gere uma API key em https://www.last.fm/api/account/create (gratuito)
// 3. Preencha abaixo:
const LASTFM_USER    = 'gaspararthur';  // ex: 'ogaspar__'
const LASTFM_API_KEY = 'ac6ed5a2cfc0765493542185bbe495d5';  // ex: 'a1b2c3d4e5f6...'

// Contador de visitantes — namespace único do site
const COUNTER_NAMESPACE = 'gaspararthur-github-io';
const COUNTER_KEY       = 'visitas';

// ════════════════════════════════════════════════════════════

(function () {
  const isEn = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const i18n = isEn ? {
    skills: 'Skills',
    viewSkills: 'View skills',
    projects: 'Projects',
    viewProjects: 'View projects',
    history: 'History',
    viewHistory: 'View history',
    back: 'Back',
    backToProfile: 'Back to profile',
    pauseAnimAria: 'Pause background animation',
    pauseAnimTitle: 'Pause animation',
    resumeAnimAria: 'Resume background animation',
    resumeAnimTitle: 'Resume animation',
    locale: 'en-US',
    listeningNow: 'Gaspar is listening now',
    lastPlayed: 'Gaspar last listened to',
    copiedEmail: 'Email copied!',
    termWelcome: [
      '<span class="t-green">Arthur Gaspar — Terminal v1.0</span>',
      '<span class="t-dim">Type <span class="t-cyan">help</span> to see available commands.</span>',
      '<span class="t-dim">──────────────────────────────</span>',
    ],
    termNotFound: cmd => `<span class="t-red">Command not found: ${cmd}</span>  Type <span class="t-cyan">help</span>.`,
    termHelp: [
      '<span class="t-cyan">Available commands:</span>',
      '  <span class="t-yellow">about</span>      → About me',
      '  <span class="t-yellow">projects</span>   → Projects &amp; research',
      '  <span class="t-yellow">skills</span>     → Skills',
      '  <span class="t-yellow">contact</span>    → Contact &amp; social links',
      '  <span class="t-yellow">github</span>     → Open GitHub',
      '  <span class="t-yellow">lattes</span>     → Open Lattes CV',
      '  <span class="t-yellow">clear</span>      → Clear terminal',
      '  <span class="t-yellow">exit</span>       → Close terminal',
    ],
    termAbout: [
      '<span class="t-green">Arthur Santana Gaspar Lima</span>',
      'Chemistry Technician, researcher, and technology enthusiast.',
      'IFMA — Imperatriz Campus · PIBIC/CNPq · Grêmio Paulo Freire',
      'Interests: Science · Education · Technology · Geopolitics',
    ],
    termProjects: [
      '<span class="t-cyan">Featured &amp; Technology:</span>',
      '  <span class="t-white">[*]</span> Trilha ENEM · 2026–            <span class="t-green">● Live online</span>',
      '  <span class="t-white">[·]</span> Skylix Network · 2025–         <span class="t-dim">In development</span>',
      '  <span class="t-white">[·]</span> Mais Digital · 2026–           <span class="t-dim">In development</span>',
      '<span class="t-cyan">Scientific Initiation (PIBIC):</span>',
      '  <span class="t-white">[1]</span> Botanical Survey of Toxic Plants · 2024–2025  <span class="t-yellow">✓ 1st Place IC Seminar</span>',
      '  <span class="t-white">[2]</span> Antimicrobial Activity of Essential Oils · 2026–   <span class="t-green">● Ongoing</span>',
    ],
    termSkills: [
      '<span class="t-cyan">Skills:</span>',
      '  Scientific writing  <span class="t-green">██████████</span> 90%',
      '  Leadership          <span class="t-green">█████████░</span> 88%',
      '  Research            <span class="t-green">████████░░</span> 84%',
      '  Geopolitics         <span class="t-green">████████░░</span> 80%',
      '  Python/JS/TS        <span class="t-yellow">██░░░░░░░░</span> 30%',
    ],
    termContact: [
      '<span class="t-cyan">Contact:</span>',
      '  GitHub    → github.com/gaspararthur',
      '  LinkedIn  → linkedin.com/in/arthur-santana-gaspar-lima-293b7a251',
      '  Instagram → @gaspar.arthur_',
      '  X         → @ogaspar__',
      '  E-mail    → gaspar.arthur@acad.ifma.edu.br (academic)',
      '  E-mail    → contato.gaspararthur@gmail.com (personal)',
    ],
    termGithub: '<span class="t-green">Opening GitHub...</span>',
    termLattes: '<span class="t-green">Opening Lattes CV...</span>',
    termClear: '<span class="t-red">Terminal cleared. Type "help" to see available commands.</span>',
    termC6h6Title: '<span class="t-cyan">C₆H₆ — Benzene</span>',
    termC6h6Sub: '<span class="t-dim">Aromatic structure · Kekulé (1865)</span>',
    termH2o: '<span class="t-cyan">H₂O — The molecule of life.</span>',
    termSudo: '<span class="t-red">This system does not require superpowers.</span>',
    termImport: ['<span class="t-green">Importing gaspar...</span>', '<span class="t-cyan">Loaded:</span> curiosity, persistence, coffee ☕'],
    termNpm: '<span class="t-red">npm: not found.</span> Try Python.',
  } : {
    skills: 'Habilidades',
    viewSkills: 'Ver habilidades',
    projects: 'Projetos',
    viewProjects: 'Ver projetos',
    history: 'Histórico',
    viewHistory: 'Ver histórico',
    back: 'Voltar',
    backToProfile: 'Voltar ao perfil',
    pauseAnimAria: 'Pausar animação de fundo',
    pauseAnimTitle: 'Pausar animação',
    resumeAnimAria: 'Retomar animação de fundo',
    resumeAnimTitle: 'Retomar animação',
    locale: 'pt-BR',
    listeningNow: 'Gaspar está ouvindo agora',
    lastPlayed: 'Gaspar ouviu por último',
    copiedEmail: 'E-mail copiado!',
    termWelcome: [
      '<span class="t-green">Arthur Gaspar — Terminal v1.0</span>',
      '<span class="t-dim">Digite <span class="t-cyan">help</span> para ver os comandos.</span>',
      '<span class="t-dim">──────────────────────────────</span>',
    ],
    termNotFound: cmd => `<span class="t-red">Comando não encontrado: ${cmd}</span>  Digite <span class="t-cyan">help</span>.`,
    termHelp: [
      '<span class="t-cyan">Comandos disponíveis:</span>',
      '  <span class="t-yellow">about</span>      → Sobre mim',
      '  <span class="t-yellow">projects</span>   → Projetos e pesquisa',
      '  <span class="t-yellow">skills</span>     → Habilidades',
      '  <span class="t-yellow">contact</span>    → Contato e redes sociais',
      '  <span class="t-yellow">github</span>     → Abrir GitHub',
      '  <span class="t-yellow">lattes</span>     → Abrir Currículo Lattes',
      '  <span class="t-yellow">clear</span>      → Limpar terminal',
      '  <span class="t-yellow">exit</span>       → Fechar terminal',
    ],
    termAbout: [
      '<span class="t-green">Arthur Santana Gaspar Lima</span>',
      'Técnico em Química, pesquisador e entusiasta de tecnologia.',
      'IFMA — Campus Imperatriz · PIBIC/CNPq · Grêmio Paulo Freire',
      'Interesses: Ciência · Educação · Tecnologia · Geopolítica',
    ],
    termProjects: [
      '<span class="t-cyan">Destaque e Tecnologia:</span>',
      '  <span class="t-white">[*]</span> Trilha ENEM · 2026–            <span class="t-green">● Disponível online</span>',
      '  <span class="t-white">[·]</span> Skylix Network · 2025–         <span class="t-dim">Em desenvolvimento</span>',
      '  <span class="t-white">[·]</span> Mais Digital · 2026–           <span class="t-dim">Em desenvolvimento</span>',
      '<span class="t-cyan">Iniciação Científica (PIBIC):</span>',
      '  <span class="t-white">[1]</span> Levantamento Botânico de Plantas Tóxicas · 2024–2025  <span class="t-yellow">✓ 1º Lugar Seminário de IC</span>',
      '  <span class="t-white">[2]</span> Atividade Antimicrobiana de Óleos Essenciais · 2026–   <span class="t-green">● Em andamento</span>',
    ],
    termSkills: [
      '<span class="t-cyan">Habilidades:</span>',
      '  Escrita científica  <span class="t-green">██████████</span> 90%',
      '  Liderança           <span class="t-green">█████████░</span> 88%',
      '  Pesquisa            <span class="t-green">████████░░</span> 84%',
      '  Geopolítica         <span class="t-green">████████░░</span> 80%',
      '  Python/JS/TS        <span class="t-yellow">██░░░░░░░░</span> 30%',
    ],
    termContact: [
      '<span class="t-cyan">Contato:</span>',
      '  GitHub    → github.com/gaspararthur',
      '  LinkedIn  → linkedin.com/in/arthur-santana-gaspar-lima-293b7a251',
      '  Instagram → @gaspar.arthur_',
      '  X         → @ogaspar__',
      '  E-mail    → gaspar.arthur@acad.ifma.edu.br (acadêmico)',
      '  E-mail    → contato.gaspararthur@gmail.com (pessoal)',
    ],
    termGithub: '<span class="t-green">Abrindo GitHub...</span>',
    termLattes: '<span class="t-green">Abrindo Currículo Lattes...</span>',
    termClear: '<span class="t-red">Terminal limpo. Digite "help" para ver os comandos disponíveis.</span>',
    termC6h6Title: '<span class="t-cyan">C₆H₆ — Benzeno</span>',
    termC6h6Sub: '<span class="t-dim">Estrutura aromática · Kekulé (1865)</span>',
    termH2o: '<span class="t-cyan">H₂O — A molécula da vida.</span>',
    termSudo: '<span class="t-red">Este sistema não requer superpoderes.</span>',
    termImport: ['<span class="t-green">Importando gaspar...</span>', '<span class="t-cyan">Loaded:</span> curiosidade, persistência, café ☕'],
    termNpm: '<span class="t-red">npm: não encontrado.</span> Tente Python.',
  };

  // ════════════════════════════════════════════════════════════
  // 1. TROCA DE TELAS (bio / projetos / habilidades / histórico)
  // ════════════════════════════════════════════════════════════
  const screenBio      = document.getElementById('screen-bio');
  const screenProjects = document.getElementById('screen-projects');
  const screenSkills   = document.getElementById('screen-skills');
  const screenLinks    = document.getElementById('screen-links');
  const btnSwitch      = document.getElementById('btn-switch');
  const btnLabel       = document.getElementById('btn-switch-label');
  const btnIcon        = document.getElementById('btn-switch-icon');
  const btnSkills      = document.getElementById('btn-skills');
  const btnSkillsLabel = document.getElementById('btn-skills-label');
  const btnProjects    = document.getElementById('btn-projects');
  const btnProjectsLabel = document.getElementById('btn-projects-label');

  let currentScreen = 'bio';
  let screenTransitionTimer = null;

  const screens = { bio: screenBio, projects: screenProjects, skills: screenSkills, links: screenLinks };

  function goTo(target, options = {}) {
    if (!screens[target]) return;
    const immediate = options.immediate === true;

    window.clearTimeout(screenTransitionTimer);

    if (target === currentScreen) {
      syncNav();
      if (target === 'projects') animateProjCounters();
      if (target === 'skills')   animateSkillBars();
      return;
    }

    const from = screens[currentScreen];
    from.classList.remove('active');

    const finishTransition = () => {
      const to = screens[target];
      to.scrollTop = 0;
      to.classList.add('active');
      currentScreen = target;
      syncNav();
      if (target === 'projects') animateProjCounters();
      if (target === 'skills')   animateSkillBars();
      if (target === 'links')  { animateTrajectory(); renderParts(); }
    };

    if (immediate) finishTransition();
    else screenTransitionTimer = window.setTimeout(finishTransition, 200);
  }

  function clearProjectsHash() {
    if (window.location.hash !== '#projetos' && window.location.hash !== '#projects') return;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  function goToFromNav(target) {
    if (target !== 'projects') clearProjectsHash();
    goTo(target);
  }

  function syncNav() {
    btnSkillsLabel.textContent = i18n.skills;
    btnSkills.setAttribute('aria-label', i18n.viewSkills);
    btnSkills.classList.remove('active');
    btnProjectsLabel.textContent = i18n.projects;
    btnProjects.setAttribute('aria-label', i18n.viewProjects);
    btnProjects.classList.remove('active');
    btnSwitch.style.flexDirection = '';

    if (currentScreen === 'bio') {
      btnLabel.textContent = i18n.history;
      btnIcon.className    = 'fa-solid fa-arrow-right';
      btnSwitch.setAttribute('aria-label', i18n.viewHistory);
    } else if (currentScreen === 'projects') {
      btnProjectsLabel.textContent = i18n.back;
      btnProjects.setAttribute('aria-label', i18n.backToProfile);
      btnProjects.classList.add('active');
      btnLabel.textContent = i18n.history;
      btnIcon.className    = 'fa-solid fa-arrow-right';
      btnSwitch.setAttribute('aria-label', i18n.viewHistory);
    } else if (currentScreen === 'skills') {
      btnSkillsLabel.textContent = i18n.back;
      btnSkills.setAttribute('aria-label', i18n.backToProfile);
      btnSkills.classList.add('active');
      btnLabel.textContent = i18n.history;
      btnIcon.className    = 'fa-solid fa-arrow-right';
      btnSwitch.setAttribute('aria-label', i18n.viewHistory);
    } else if (currentScreen === 'links') {
      btnLabel.textContent = i18n.back;
      btnIcon.className    = 'fa-solid fa-arrow-left';
      btnSwitch.style.flexDirection = 'row-reverse';
      btnSwitch.setAttribute('aria-label', i18n.backToProfile);
    }
  }

  btnSwitch.addEventListener('click', () => {
    if (currentScreen === 'links') goToFromNav('bio');
    else goToFromNav('links');
  });

  btnSkills.addEventListener('click', () => {
    if (currentScreen === 'skills') goToFromNav('bio');
    else goToFromNav('skills');
  });

  btnProjects.addEventListener('click', () => {
    if (currentScreen === 'projects') goToFromNav('bio');
    else goTo('projects');
  });

  function syncScreenWithHash(options = {}) {
    if (window.location.hash === '#projetos' || window.location.hash === '#projects') {
      goTo('projects', options);
    } else if (currentScreen === 'projects') {
      goTo('bio', options);
    }
  }

  window.addEventListener('hashchange', () => syncScreenWithHash());
  syncScreenWithHash({ immediate: true });

  // ════════════════════════════════════════════════════════════
  // 2. PARTICIPAÇÕES — COLAPSÁVEL
  // ════════════════════════════════════════════════════════════
  const partToggle = document.getElementById('part-toggle');
  const partList   = document.getElementById('part-list');

  if (partToggle && partList) {
    const chevron = partToggle.querySelector('.chevron');
    partToggle.addEventListener('click', () => {
      const isOpen = partList.classList.toggle('open');
      if (chevron) chevron.style.transform = isOpen ? 'rotate(180deg)' : '';
      partToggle.setAttribute('aria-expanded', String(isOpen));
      partList.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  // ════════════════════════════════════════════════════════════
  // 3. MODAIS DOS CARDS
  // ════════════════════════════════════════════════════════════
  const modalOverlay  = document.getElementById('modal-overlay');
  const modalBackdrop = modalOverlay.querySelector('.modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openModal(id) {
    const content = document.getElementById('modal-' + id);
    if (!content) return;
    document.querySelectorAll('.modal-content').forEach(c => { c.hidden = true; });
    content.hidden = false;
    modalOverlay.setAttribute('aria-hidden', 'false');
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
    if (id === 'stats') triggerCountUp();
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
  });

  document.querySelectorAll('.card-clickable[data-modal]').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.modal));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.modal);
      }
    });
  });

  // ════════════════════════════════════════════════════════════
  // 4. ANIMAÇÃO DE FUNDO — QUÍMICA + PROGRAMAÇÃO
  // ════════════════════════════════════════════════════════════
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  const animBtn  = document.getElementById('anim-toggle');
  const animIcon = animBtn.querySelector('i');

  let running = true;
  let rafId   = null;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const CHEM_FORMULAS = ['H₂O','CO₂','C₆H₆','CH₄','NaCl','H₂SO₄','O₂','N₂','NH₃','HCl','C₂H₅OH','H₂O₂','CaCO₃','NO₂','KMnO₄'];
  const ELEMENTS      = ['H','C','N','O','Na','Cl','Fe','Au','Ag','Cu','Mg','Ca','K','P','S','Si','He','Li','B','F','Zn','Br'];
  const CODE_SNIPPETS = ['def','import','class','for()','while','print()','{}','[]','//','const','return','if','int','None','True','False','list()','range()','len()','map()','self','null','void','new','#!','()','</>','&&'];
  const MATH_SYMBOLS  = ['∑','Δ','∞','≡','∫','π','√','∂','≈','λ','μ','σ'];

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr)  { return arr[Math.floor(Math.random() * arr.length)]; }

  function createParticle(scatter) {
    const roll = Math.random();
    let type, text, color;

    if      (roll < 0.22) { type = 'formula'; text = pick(CHEM_FORMULAS); color = '#009aa6'; }
    else if (roll < 0.42) { type = 'element'; text = pick(ELEMENTS);      color = '#00c4d1'; }
    else if (roll < 0.62) { type = 'code';    text = pick(CODE_SNIPPETS); color = '#4a6b70'; }
    else if (roll < 0.72) { type = 'math';    text = pick(MATH_SYMBOLS);  color = '#009aa6'; }
    else if (roll < 0.86) { type = 'benzene'; text = null;                color = '#009aa6'; }
    else                  { type = 'atom';    text = null;                color = '#009aa6'; }

    return {
      x:           rand(0, canvas.width),
      y:           scatter ? rand(-canvas.height, canvas.height) : canvas.height + rand(10, 60),
      vy:          -rand(0.18, 0.52),
      vx:          (Math.random() - 0.5) * 0.25,
      opacity:     rand(0.05, 0.15),
      fontSize:    type === 'element' ? rand(11, 22) : rand(11, 17),
      size:        rand(10, 20),
      type, text, color,
      wobble:      rand(0, Math.PI * 2),
      wobbleSpeed: rand(0.008, 0.022),
      wobbleAmp:   rand(0.15, 0.70),
    };
  }

  const PARTICLE_COUNT = window.innerWidth < 700 ? 22 : 38;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(true));

  function drawBenzene(p) {
    const { x, y, size, opacity, color } = p;
    ctx.save();
    ctx.globalAlpha = opacity; ctx.strokeStyle = color; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI / 3) - Math.PI / 6;
      i === 0 ? ctx.moveTo(x + size * Math.cos(a), y + size * Math.sin(a))
              : ctx.lineTo(x + size * Math.cos(a), y + size * Math.sin(a));
    }
    ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, size * 0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawAtom(p) {
    const { x, y, size, opacity, color } = p;
    ctx.save();
    ctx.globalAlpha = opacity; ctx.strokeStyle = color; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x, y, size * 0.13, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(i * Math.PI / 3);
      ctx.scale(1, 0.38); ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  function drawText(p) {
    ctx.save();
    ctx.globalAlpha = p.opacity; ctx.fillStyle = p.color;
    ctx.font = p.type === 'code'
      ? `${p.fontSize}px "Courier Prime","Courier New",monospace`
      : `${p.fontSize}px Inter,sans-serif`;
    ctx.fillText(p.text, p.x, p.y);
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.wobble += p.wobbleSpeed;
      p.x += p.vx + Math.sin(p.wobble) * p.wobbleAmp;
      p.y += p.vy;
      if (p.y < -40)               Object.assign(p, createParticle(false));
      if (p.x < -30)               p.x = canvas.width + 10;
      if (p.x > canvas.width + 30) p.x = -10;
      if      (p.type === 'benzene') drawBenzene(p);
      else if (p.type === 'atom')    drawAtom(p);
      else                           drawText(p);
    }
    rafId = requestAnimationFrame(animate);
  }

  animBtn.addEventListener('click', () => {
    running = !running;
    if (running) {
      rafId = requestAnimationFrame(animate);
      animIcon.className = 'fa-solid fa-pause';
      animBtn.setAttribute('aria-label', i18n.pauseAnimAria);
      animBtn.setAttribute('title', i18n.pauseAnimTitle);
    } else {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animIcon.className = 'fa-solid fa-play';
      animBtn.setAttribute('aria-label', i18n.resumeAnimAria);
      animBtn.setAttribute('title', i18n.resumeAnimTitle);
    }
  });

  rafId = requestAnimationFrame(animate);

  // ════════════════════════════════════════════════════════════
  // 5. CONTADOR DE VISITANTES
  // ════════════════════════════════════════════════════════════
  const visitorEl = document.getElementById('visitor-count');

  async function fetchVisits() {
    try {
      const res  = await fetch(`https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}/hit`);
      const data = await res.json();
      if (data && typeof data.count === 'number') {
        visitorEl.textContent = data.count.toLocaleString(i18n.locale);
      }
    } catch (_) {
      visitorEl.textContent = '—';
    }
  }
  fetchVisits();

  // ════════════════════════════════════════════════════════════
  // 6. CONTADORES SINCRONIZADOS & ANIMAÇÃO DE CONTAGEM
  // ════════════════════════════════════════════════════════════
  function syncCounters() {
    const counts = {
      research:   document.querySelectorAll('#screen-projects [data-kind="research"]').length,
      tech:       document.querySelectorAll('#screen-projects [data-kind="tech"]').length,
      events:     document.querySelectorAll('#parts-list .part-card').length,
      milestones: document.querySelectorAll('#traj .traj-item').length,
      awards:     document.querySelectorAll('#traj .traj-medal').length,
      languages:  document.querySelectorAll('[data-programming-lang]').length,
    };

    document.querySelectorAll('[data-count]').forEach(el => {
      const key = el.dataset.count;
      if (!(key in counts)) return;
      const val = counts[key];
      if (el.hasAttribute('data-target')) {
        el.dataset.target = String(val);
        if (el.dataset.done) el.textContent = String(val);
      } else {
        el.textContent = String(val);
      }
    });

    // Sincroniza contadores dos filtros de participações
    const partCards = Array.from(document.querySelectorAll('#parts-list .part-card'));
    document.querySelectorAll('#parts-filters .parts-filter').forEach(btn => {
      const badge = btn.querySelector('.pf-count');
      if (!badge) return;
      const filter = btn.getAttribute('data-filter');
      const total = filter === 'all'
        ? partCards.length
        : partCards.filter(c => c.getAttribute('data-type') === filter).length;
      badge.textContent = String(total);
    });
  }
  syncCounters();

  function countUp(el, duration = 1000) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = parseInt(el.dataset.target, 10);
    if (!target) { el.textContent = '0'; return; }
    const start = performance.now();
    el.textContent = '0';
    function tick(now) {
      const t    = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * ease);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  let statsAnimated = false;
  function triggerCountUp() {
    syncCounters();
    if (statsAnimated) return;
    document.querySelectorAll('#modal-stats .stat-number').forEach(el => countUp(el, 1400));
    statsAnimated = true;
  }

  // Avatar → easter egg de estatísticas
  const avatar = document.getElementById('avatar');
  avatar.addEventListener('click', () => openModal('stats'));
  avatar.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal('stats'); }
  });

  // Botões de copiar e-mail
  document.querySelectorAll('[data-copy]').forEach(btn => {
    const labelEl = btn.querySelector('.copy-label');
    const iconEl  = btn.querySelector('i');
    const originalText = labelEl ? labelEl.textContent : '';
    const originalIcon = iconEl ? iconEl.className : '';
    let copyTimer = null;

    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      let ok = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch (_) {}
      if (!ok) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); ok = true; } catch (_) {}
        document.body.removeChild(ta);
      }
      if (!ok) return;

      window.clearTimeout(copyTimer);
      btn.classList.add('copied');
      if (labelEl) labelEl.textContent = i18n.copiedEmail;
      if (iconEl)  iconEl.className = 'fa-solid fa-check';
      copyTimer = window.setTimeout(() => {
        btn.classList.remove('copied');
        if (labelEl) labelEl.textContent = originalText;
        if (iconEl)  iconEl.className = originalIcon;
      }, 2000);
    });
  });

  // ════════════════════════════════════════════════════════════
  // 7. SPOTIFY / LAST.FM — NOW PLAYING
  // ════════════════════════════════════════════════════════════
  const spotifyWidget  = document.getElementById('spotify-widget');
  const spotifyArtWrap = spotifyWidget ? spotifyWidget.querySelector('.spotify-art-wrap') : null;
  const spotifyArt     = document.getElementById('spotify-art');
  const spotifyBars    = document.getElementById('spotify-bars');
  const spotifyStatus  = document.getElementById('spotify-status');
  const spotifyTrack   = document.getElementById('spotify-track');
  const spotifyArtist  = document.getElementById('spotify-artist');

  if (spotifyArt && spotifyArtWrap) {
    spotifyArt.addEventListener('error', () => {
      spotifyArt.hidden = true;
      spotifyArtWrap.hidden = true;
    });
  }

  async function fetchNowPlaying() {
    if (!LASTFM_USER || !LASTFM_API_KEY || !spotifyWidget) return;
    try {
      const url  = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USER}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;
      const res  = await fetch(url);
      const data = await res.json();
      const track = data?.recenttracks?.track?.[0];
      if (!track) { spotifyWidget.hidden = true; return; }

      const isPlaying = track['@attr']?.nowplaying === 'true';
      const name      = track.name || '—';
      const artist    = track.artist?.['#text'] || '—';
      const imgs      = Array.isArray(track.image) ? track.image : [];
      const art       = imgs.find(i => i.size === 'large')?.['#text']
                     || imgs.find(i => i.size === 'medium')?.['#text']
                     || imgs.find(i => i['#text'])?.['#text']
                     || '';

      spotifyTrack.textContent  = name;
      spotifyArtist.textContent = artist;

      if (art) {
        spotifyArt.src = art;
        spotifyArt.hidden = false;
        if (spotifyArtWrap) spotifyArtWrap.hidden = false;
      } else {
        spotifyArt.removeAttribute('src');
        spotifyArt.hidden = true;
        if (spotifyArtWrap) spotifyArtWrap.hidden = true;
      }

      if (isPlaying) {
        spotifyStatus.textContent = i18n.listeningNow;
        spotifyStatus.classList.remove('last-played');
        spotifyBars.classList.add('playing');
      } else {
        spotifyStatus.textContent = i18n.lastPlayed;
        spotifyStatus.classList.add('last-played');
        spotifyBars.classList.remove('playing');
      }

      spotifyWidget.hidden = false;
    } catch (_) {
      spotifyWidget.hidden = true;
    }
  }

  fetchNowPlaying();
  setInterval(fetchNowPlaying, 30_000);

  // ════════════════════════════════════════════════════════════
  // 8. LOADING SCREEN + SELETOR DE IDIOMA
  // ════════════════════════════════════════════════════════════
  const LANG_KEY = 'gaspar_site_lang';
  const currentLang = isEn ? 'en' : 'pt';

  function getSavedLang() {
    try { return sessionStorage.getItem(LANG_KEY); } catch (_) { return null; }
  }
  function saveLang(lang) {
    try { sessionStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }

  // Trocar idioma pela barra superior registra a escolha na sessão
  document.querySelectorAll('.lang-switch').forEach(link => {
    link.addEventListener('click', () => {
      saveLang(isEn ? 'pt' : 'en');
    });
  });

  const loadingScreen = document.getElementById('loading-screen');
  const loadingLang   = document.getElementById('loading-lang');

  if (loadingScreen) {
    const dismissLoading = () => {
      loadingScreen.classList.add('fade-out');
      setTimeout(() => { loadingScreen.style.display = 'none'; }, 460);
    };

    const savedLang = getSavedLang();
    if (!savedLang && loadingLang) {
      setTimeout(() => {
        loadingLang.hidden = false;
        loadingScreen.classList.add('lang-ready');
      }, 320);

      loadingLang.querySelectorAll('[data-select-lang]').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = btn.dataset.selectLang;
          const href   = btn.dataset.href;
          saveLang(chosen);
          if (chosen === currentLang) {
            dismissLoading();
          } else if (href) {
            loadingScreen.classList.remove('lang-ready');
            loadingLang.hidden = true;
            window.location.href = href + window.location.hash;
          }
        });
      });

      const onSplashKey = e => {
        if (e.key === 'Escape' && loadingScreen.style.display !== 'none') {
          saveLang(currentLang);
          dismissLoading();
          document.removeEventListener('keydown', onSplashKey);
        }
      };
      document.addEventListener('keydown', onSplashKey);
    } else {
      setTimeout(dismissLoading, 600);
    }
  }

  // ════════════════════════════════════════════════════════════
  // 9. CONTADORES ANIMADOS (tela projetos)
  // ════════════════════════════════════════════════════════════
  function animateProjCounters() {
    syncCounters();
    document.querySelectorAll('#screen-projects .proj-stat-num').forEach(el => countUp(el, 1000));
  }

  // ════════════════════════════════════════════════════════════
  // 10. BARRAS DE PROFICIÊNCIA (tela habilidades)
  // ════════════════════════════════════════════════════════════
  function animateSkillBars() {
    document.querySelectorAll('.skill-bar-fill').forEach(el => el.classList.add('animated'));
  }

  // ════════════════════════════════════════════════════════════
  // 11. TERMINAL INTERATIVO
  // ════════════════════════════════════════════════════════════
  const terminalBtn    = document.getElementById('terminal-btn');
  const terminalModal  = document.getElementById('terminal-modal');
  const terminalClose  = document.getElementById('terminal-close');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalInput  = document.getElementById('terminal-input');

  const T_CMDS = {
    help: () => i18n.termHelp,
    about: () => i18n.termAbout,
    whoami: () => T_CMDS.about(),
    projects: () => i18n.termProjects,
    skills: () => i18n.termSkills,
    contact: () => i18n.termContact,
    github:  () => { window.open('https://github.com/gaspararthur','_blank'); return [i18n.termGithub]; },
    lattes:  () => { window.open('http://lattes.cnpq.br/1517261797918288','_blank'); return [i18n.termLattes]; },
    clear:   () => { terminalOutput.innerHTML = ''; return [i18n.termClear];},
    exit:    () => { closeTerminal(); return null; },
    // Easter eggs
    'c6h6':           () => [i18n.termC6h6Title,'    \\   /','  — C = C —',' /         \\','C           C',' \\         /','  — C = C —','    /   \\',i18n.termC6h6Sub],
    'h2o':            () => ['  H   H','   \\ /','    O',i18n.termH2o],
    'sudo':           () => [i18n.termSudo],
    'import gaspar':  () => i18n.termImport,
    'print("hello")': () => ['<span class="t-green">Hello, World! 🌎</span>'],
    'npm start':      () => [i18n.termNpm],
  };

  function tPrint(lines) {
    if (!lines) return;
    lines.forEach(html => {
      const p = document.createElement('p');
      p.className = 't-line t-white';
      p.innerHTML = html;
      terminalOutput.appendChild(p);
    });
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function tCmd(raw) {
    const p = document.createElement('p');
    p.className = 't-line';
    p.innerHTML = `<span class="t-cyan">arthur@gaspar:~$</span> <span class="t-cmd">${raw}</span>`;
    terminalOutput.appendChild(p);
  }

  function processCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    tCmd(raw.trim());
    const fn = T_CMDS[cmd];
    if (fn) {
      tPrint(fn());
    } else {
      tPrint([i18n.termNotFound(cmd)]);
    }
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function openTerminal() {
    terminalModal.classList.add('open');
    terminalModal.setAttribute('aria-hidden','false');
    if (!terminalOutput.children.length) {
      tPrint(i18n.termWelcome);
    }
    setTimeout(() => terminalInput.focus(), 80);
  }

  function closeTerminal() {
    terminalModal.classList.remove('open');
    terminalModal.setAttribute('aria-hidden','true');
  }

  terminalBtn.addEventListener('click', () => terminalModal.classList.contains('open') ? closeTerminal() : openTerminal());
  terminalClose.addEventListener('click', closeTerminal);
  terminalInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const v = terminalInput.value; terminalInput.value = ''; processCmd(v); }
  });

  // ════════════════════════════════════════════════════════════
  // 13. SIDEBAR NAV — rolagem suave + destaque ativo por seção
  // ════════════════════════════════════════════════════════════
  const bioContent  = document.querySelector('.bio-content');

  // Voltar ao topo
  const backToTopBtn = document.getElementById('back-to-top');
  if (bioContent && backToTopBtn) {
    bioContent.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', bioContent.scrollTop > 120);
    });
    backToTopBtn.addEventListener('click', () => {
      bioContent.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const sideLinks   = Array.from(document.querySelectorAll('.sidebar-link'));

  // Clique → rola o painel direito até a seção
  sideLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target || !bioContent) return;
      e.preventDefault();
      const scrollTop = target.getBoundingClientRect().top - bioContent.getBoundingClientRect().top + bioContent.scrollTop - 32;
      bioContent.scrollTo({ top: scrollTop, behavior: 'smooth' });
    });
  });

  // IntersectionObserver → marca o link da seção visível como ativo
  const sections = Array.from(document.querySelectorAll('.bio-content .section-block'));

  if (sections.length && bioContent) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const link = sideLinks.find(l => l.getAttribute('href') === '#' + entry.target.id);
        if (link) link.classList.toggle('active', entry.isIntersecting);
      });
    }, { root: bioContent, threshold: 0.25 });

    sections.forEach(s => obs.observe(s));
  }

  // ════════════════════════════════════════════════════════════
  // 14. TRAJETÓRIA INTERATIVA (tela Histórico)
  // ════════════════════════════════════════════════════════════
  const traj = document.getElementById('traj');
  if (traj) {
    const items = Array.from(traj.querySelectorAll('.traj-item'));
    const heads = items.map(i => i.querySelector('.traj-head'));

    // Abre o item idx (acordeão) e preenche o trilho até ele
    function openItem(idx) {
      items.forEach((item, i) => {
        const isActive = i === idx;
        item.classList.toggle('active', isActive);
        item.classList.toggle('reached', i <= idx);
        if (heads[i]) heads[i].setAttribute('aria-expanded', isActive ? 'true' : 'false');
      });
    }

    // Fecha todos, mantendo o trilho preenchido até o índice anterior
    function collapseTo(idx) {
      items.forEach((item, i) => {
        item.classList.remove('active');
        item.classList.toggle('reached', i < idx);
        if (heads[i]) heads[i].setAttribute('aria-expanded', 'false');
      });
    }

    heads.forEach((head, i) => {
      head.addEventListener('click', () => {
        if (items[i].classList.contains('active')) collapseTo(i);
        else openItem(i);
      });
    });

    openItem(0); // primeiro item aberto por padrão
  }

  // Reexecuta a animação de entrada da trajetória ao abrir a tela
  function animateTrajectory() {
    const t = document.getElementById('traj');
    if (!t) return;
    t.classList.remove('animate');
    void t.offsetWidth; // força reflow para reiniciar a animação
    t.classList.add('animate');
  }

  // ════════════════════════════════════════════════════════════
  // 15. PARTICIPAÇÕES — FILTRO INTERATIVO
  // ════════════════════════════════════════════════════════════
  const partsFilters = document.getElementById('parts-filters');
  const partsList    = document.getElementById('parts-list');

  // Aplica o filtro ativo e reanima os cards visíveis (com stagger)
  function renderParts() {
    if (!partsFilters || !partsList) return;
    const active = partsFilters.querySelector('.parts-filter.active');
    const type   = active ? active.getAttribute('data-filter') : 'all';
    const cards  = Array.from(partsList.querySelectorAll('.part-card'));
    let vis = 0;
    cards.forEach(card => {
      const match = type === 'all' || card.getAttribute('data-type') === type;
      card.style.display = match ? '' : 'none';
      if (match) {
        card.style.setProperty('--pi', vis++);
        card.classList.remove('part-in');
        void card.offsetWidth; // reflow para reiniciar a animação
        card.classList.add('part-in');
      }
    });
  }

  if (partsFilters && partsList) {
    const filterBtns = Array.from(partsFilters.querySelectorAll('.parts-filter'));
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderParts();
      });
    });
  }

})();
