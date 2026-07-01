/* ============================================================
   SMILE Agency — main.js  v2.1
   ============================================================ */

const LANG_KEY = 'smile_lang';

// ── Translations ─────────────────────────────────────────────
const TRANSLATIONS = {
  // Homepage
  'Building Visibility': { fr: 'Construire la Visibilité' },
  'Creating Opportunities': { fr: 'Créer des Opportunités' },
  'Explore Services': { fr: 'Explorer les Services' },
  'Get in Touch': { fr: 'Nous Contacter' },
  'Your Goals, Our Solutions': { fr: 'Vos Objectifs, Nos Solutions' },
  'A structured agency connecting talent, brands, and institutions through communication, media, and management solutions.': { fr: 'Une agence structurée qui connecte les talents, les marques et les institutions à travers la communication, les médias et les solutions de gestion.' },
  'Cameroon · Africa & Beyond': { fr: 'Cameroun · Afrique & Au-delà' },
  'Our Team · Yaoundé, Cameroon': { fr: 'Notre Équipe · Yaoundé, Cameroun' },
  'Video Views': { fr: 'Vues Vidéo' },
  'Brand Assets Delivered': { fr: 'Actifs de Marque Livrés' },
  'Web Launches': { fr: 'Lancements Web' },
  'Divisions · Cameroon': { fr: 'Divisions · Cameroun' },
  'Projects': { fr: 'Projets' },
  'Divisions': { fr: 'Divisions' },
  'Leadership & Team': { fr: 'Direction & Équipe' },
  'The people behind': { fr: 'Les gens derrière' },
  'the work.': { fr: 'le travail.' },
  'Full Team': { fr: 'Équipe Complète' },
  'CEO & Co-Founder': { fr: 'PDG & Co-Fondateur' },
  'COO · Foundation Director': { fr: 'Directeur de l\'Exploitation · Directrice de Fondation' },
  'Administrative Assistant': { fr: 'Assistante Administrative' },
  'Head of Web Dev': { fr: 'Chef du Développement Web' },
  'The face of SMILE — embodying the agency\'s commitment to excellence, professionalism, and the bold ambition of a generation that builds its own path. Laurice represents SMILE\'s vision across campaigns, events, and digital platforms.': { fr: 'Le visage de SMILE — incarnant l\'engagement de l\'agence envers l\'excellence, le professionnalisme et l\'ambition audacieuse d\'une génération qui se construit son propre chemin. Laurice représente la vision de SMILE dans les campagnes, les événements et les plateformes numériques.' },
  'Our Clients & Partners': { fr: 'Nos Clients & Partenaires' },
  'Trusted by': { fr: 'Approuvé par' },
  'those who build.': { fr: 'ceux qui construisent.' },
  'Your Brand Here': { fr: 'Votre Marque Ici' },
  'Let\'s work together': { fr: 'Travaillons ensemble' },
  'Ready to build something': { fr: 'Prêt à construire quelque chose' },
  'extraordinary?': { fr: 'extraordinaire?' },
  'Tell us about your vision. We\'ll bring the creativity, structure, and execution to make it real.': { fr: 'Parlez-nous de votre vision. Nous apporterons la créativité, la structure et l\'exécution pour la réaliser.' },
  'Our Services': { fr: 'Nos Services' },
  
  // About page
  'About SMILE': { fr: 'À Propos de SMILE' },
  'Building visibility,': { fr: 'Construire la visibilité,' },
  'developing talent,': { fr: 'développer les talents,' },
  'creating opportunity.': { fr: 'créer des opportunités.' },
  'A structured multiservice agency built to solve a real gap — the lack of visibility, organisation, and opportunity for talents, businesses, and institutions across Cameroon and beyond.': { fr: 'Une agence multiservices structurée construite pour combler un vrai manque — l\'absence de visibilité, d\'organisation et d\'opportunités pour les talents, les entreprises et les institutions à travers le Cameroun et au-delà.' },
  'Our Story': { fr: 'Notre Histoire' },
  'Not just another': { fr: 'Pas juste une autre' },
  'agency.': { fr: 'agence.' },
  'SMILE was not created to be just another agency. It was built as a structured system designed to solve a real gap — the lack of visibility, organisation, and opportunity for talents, businesses, and institutions.': { fr: 'SMILE n\'a pas été créé pour être juste une autre agence. Il a été construit comme un système structuré conçu pour combler un vrai manque — l\'absence de visibilité, d\'organisation et d\'opportunités pour les talents, les entreprises et les institutions.' },
  'From the beginning, the vision was clear: build something that connects communication, media, talent development, and management into one ecosystem capable of producing real results.': { fr: 'Dès le début, la vision était claire: construire quelque chose qui connecte la communication, les médias, le développement des talents et la gestion en un seul écosystème capable de produire de vrais résultats.' },
  'What started as a focused initiative around communication quickly evolved into a broader structure integrating media, sports, property management, and institutional support. This evolution was not accidental — it was driven by a deeper understanding that impact requires structure, and growth requires systems.': { fr: 'Ce qui a commencé comme une initiative ciblée autour de la communication a rapidement évolué en une structure plus large intégrant les médias, les sports, la gestion immobilière et le soutien institutionnel. Cette évolution n\'était pas accidentelle — elle a été motivée par une compréhension plus profonde que l\'impact nécessite une structure, et la croissance nécessite des systèmes.' },
  'Today, SMILE is positioning itself not just as a service provider, but as a platform — one that connects people, ideas, and opportunities, and is built to scale beyond Yaoundé into a national and international presence.': { fr: 'Aujourd\'hui, SMILE se positionne non seulement comme un prestataire de services, mais comme une plateforme — qui connecte les gens, les idées et les opportunités, et est construite pour se développer au-delà de Yaoundé vers une présence nationale et internationale.' },
  'Yaoundé, Cameroon · 2025': { fr: 'Yaoundé, Cameroun · 2025' },
  'Strategic Discussion': { fr: 'Discussion Stratégique' },
  'Purpose': { fr: 'Objectif' },
  'Mission &': { fr: 'Mission &' },
  'Vision.': { fr: 'Vision.' },
  'Our Mission': { fr: 'Notre Mission' },
  'To build a structured ecosystem that enhances visibility, develops talent, and creates real opportunities for businesses, institutions, and individuals through strategic communication, media, and management solutions.': { fr: 'Construire un écosystème structuré qui améliore la visibilité, développe les talents et crée de véritables opportunités pour les entreprises, les institutions et les individus par le biais de solutions stratégiques de communication, de médias et de gestion.' },
  'Our Vision': { fr: 'Notre Vision' },
  'To become a leading platform that connects talent, brands, and opportunities — transforming how visibility and growth are created across Africa and beyond.': { fr: 'Devenir une plateforme leader qui connecte les talents, les marques et les opportunités — transformant la façon dont la visibilité et la croissance sont créées à travers l\'Afrique et au-delà.' },
  'SMILE Motto': { fr: 'Devise de SMILE' },
  'Core Values': { fr: 'Valeurs Fondamentales' },
  'Three founding': { fr: 'Trois motivations' },
  'motivations.': { fr: 'fondatrices.' },
  'Human Compassion': { fr: 'Compassion Humaine' },
  'A genuine desire to see people happy, supported, and empowered through practical solutions that make a real difference.': { fr: 'Un désir sincère de voir les gens heureux, soutenus et autonomisés par des solutions pratiques qui font une vraie différence.' },
  'Talent & Service': { fr: 'Talent & Service' },
  'The team saw the unique combination of skills they possessed — communication, media, management — and decided to turn these into services that solve real problems.': { fr: 'L\'équipe a vu la combinaison unique de compétences qu\'elle possédait — communication, médias, gestion — et a décidé de les transformer en services qui résolvent de vrais problèmes.' },
  'Faith & Purpose': { fr: 'Foi & Objectif' },
  'SMILE is inspired by a deeper purpose — to serve with integrity, kindness, and generosity, and to create lasting value for communities.': { fr: 'SMILE est inspiré par un objectif plus profond — servir avec intégrité, gentillesse et générosité, et créer une valeur durable pour les communautés.' },
  'Work With Us': { fr: 'Travaillez Avec Nous' },
  'Ready to start': { fr: 'Prêt à commencer' },
  'building?': { fr: 'à construire?' },
  'Tell us your goals. We\'ll build the structure, visibility, and execution to achieve them.': { fr: 'Parlez-nous de vos objectifs. Nous construirons la structure, la visibilité et l\'exécution pour les atteindre.' },
  
  // Team page
  'Our People': { fr: 'Notre Équipe' },
  'The team that builds': { fr: 'L\'équipe qui crée' },
  'real results.': { fr: 'de vrais résultats.' },
  'A structured, multi-talented team of communicators, creatives, developers, and strategists — united by one mission: your goals, our solutions.': { fr: 'Une équipe structurée et multitalentueuse de communicants, de créatifs, de développeurs et de stratèges — unie par une seule mission: vos objectifs, nos solutions.' },
  'Leadership': { fr: 'Direction' },
  'Founders & ': { fr: 'Fondateurs & ' },
  'Directors.': { fr: 'Directeurs.' },
  'Division Directors': { fr: 'Directeurs des Divisions' },
  'CEO & Co-Founder': { fr: 'PDG & Co-Fondateur' },
  'SMILE Communications Director': { fr: 'Directeur de SMILE Communications' },
  'The visionary behind SMILE, Fanka Michel built the agency as a structured system to solve a real gap — the lack of visibility, organisation, and opportunity for talents, businesses, and institutions across Cameroon and beyond.': { fr: 'Le visionnaire derrière SMILE, Fanka Michel a construit l\'agence comme un système structuré pour combler un vrai manque — l\'absence de visibilité, d\'organisation et d\'opportunités pour les talents, les entreprises et les institutions à travers le Cameroun et au-delà.' },
  'Chief Operating Officer': { fr: 'Directeur de l\'Exploitation' },
  'COO & SMILE Foundation Director': { fr: 'Directeur de l\'Exploitation & Directrice de Fondation SMILE' },
  'Josephina leads SMILE\'s daily operations and heads the Foundation — ensuring that SMILE\'s growth extends into meaningful community impact, youth empowerment, and strategic operations excellence.': { fr: 'Josephina dirige les opérations quotidiennes de SMILE et dirige la Fondation — assurant que la croissance de SMILE s\'étend à un impact communautaire significatif, l\'autonomisation des jeunes et l\'excellence opérationnelle stratégique.' },
  'Brand Ambassador': { fr: 'Ambassadrice de Marque' },
  'The Face of SMILE': { fr: 'Le Visage de SMILE' },
  'Laurice Mimosette is the face of SMILE — embodying the agency\'s commitment to excellence, professionalism, and the bold ambition of a generation that builds its own path. She represents SMILE\'s vision across campaigns, events, social media, and digital platforms.': { fr: 'Laurice Mimosette est le visage de SMILE — incarnant l\'engagement de l\'agence envers l\'excellence, le professionnalisme et l\'ambition audacieuse d\'une génération qui se construit son propre chemin. Elle représente la vision de SMILE dans les campagnes, les événements, les médias sociaux et les plateformes numériques.' },
  '"Your Goals, Our Solutions — that\'s not just a motto, it\'s a commitment we live every day."': { fr: '"Vos Objectifs, Nos Solutions — ce n\'est pas juste une devise, c\'est un engagement que nous vivons chaque jour."' },
  'Join the SMILE Family': { fr: 'Rejoignez la Famille SMILE' },
  'Talented? Ambitious?': { fr: 'Talentueux? Ambitieux?' },
  'Let\'s talk.': { fr: 'Parlons.' },
  'We\'re always looking for driven creatives, strategists, and professionals who want to build something real.': { fr: 'Nous recherchons toujours des créatifs motivés, des stratèges et des professionnels qui veulent construire quelque chose de réel.' },
  '"Representing SMILE means representing a commitment to real work, real results, and real impact."': { fr: '"Représenter SMILE signifie représenter un engagement envers le vrai travail, les vrais résultats et le vrai impact."' },
  'Follow on Instagram': { fr: 'Suivre sur Instagram' },
  
  // Contact page
  'Your goals are our': { fr: 'Vos objectifs sont nos' },
  'solutions.': { fr: 'solutions.' },
  'Whether you\'re a brand, institution, athlete, or individual — SMILE is ready to build something real with you. Reach out and let\'s get started.': { fr: 'Que vous soyez une marque, une institution, un athlète ou un particulier — SMILE est prêt à construire quelque chose de réel avec vous. Contactez-nous et commençons.' },
};

// ── Preloader ────────────────────────────────────────────────
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) setTimeout(() => pre.classList.add('done'), 700);
});

// ── Language toggle ──────────────────────────────────────────
function setLang(lang) {
  document.body.classList.remove('lang-en', 'lang-fr');
  document.body.classList.add('lang-' + lang);
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });
  
  // Update translatable content
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (lang === 'fr' && TRANSLATIONS[key]) {
      el.textContent = TRANSLATIONS[key].fr;
    } else {
      el.textContent = key;
    }
  });
  
  // Smart text translation for elements without data-translate
  // This will recursively translate text nodes that match translation keys
  function translateElement(element) {
    element.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent.trim();
        if (text && TRANSLATIONS[text]) {
          node.textContent = lang === 'fr' ? TRANSLATIONS[text].fr : text;
        }
      } else if (node.nodeType === Node.ELEMENT_NODE && !node.hasAttribute('data-translate')) {
        // Only process children if they don't have data-translate
        translateElement(node);
      }
    });
  }
  
  // Apply smart translation to body
  translateElement(document.body);
}

// ── Scroll animations ────────────────────────────────────────
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

function initFade() {
  document.querySelectorAll('.fade-up, .fade-in').forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = Math.min(i * 70, 400);
    fadeObserver.observe(el);
  });
}

// ── Service card accordion ───────────────────────────────────
function initAccordion() {
  document.querySelectorAll('.service-card').forEach(card => {
    const header = card.querySelector('.service-card-header');
    if (!header) return;
    header.addEventListener('click', () => {
      const isOpen = card.classList.contains('is-open');
      document.querySelectorAll('.service-card.is-open').forEach(c => c.classList.remove('is-open'));
      if (!isOpen) card.classList.add('is-open');
    });
  });
}

// ── Nav scroll ───────────────────────────────────────────────
function initNav() {
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }
}

// ── Page transition ───────────────────────────────────────────
function initTransitions() {
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('http') || a.target === '_blank') return;
    a.addEventListener('click', function(e) {
      const pre = document.getElementById('preloader');
      if (!pre) return;
      e.preventDefault();
      const dest = href;
      pre.classList.remove('done');
      Object.assign(pre.style, { opacity:'1', visibility:'visible' });
      setTimeout(() => { window.location.href = dest; }, 380);
    });
  });
}

// ── Relative path helper ─────────────────────────────────────
function getRelPath() {
  const path = window.location.pathname;
  const inPages = path.includes('/pages/');
  return inPages ? '../' : './';
}

// ── Header injection ─────────────────────────────────────────
function injectHeader() {
  const el = document.getElementById('header');
  if (!el) return;
  const rel = getRelPath();
  const page = document.body.getAttribute('data-page');

  el.innerHTML = `
  <nav class="nav" id="site-nav">
    <a class="nav-brand" href="${rel}index.html">
      <img src="${rel}images/Logo de Branding.jpg" alt="SMILE Logo" class="nav-logo-img" style="width:50px;height:50px;object-fit:contain;">
      <span class="nav-wordmark">SMIL<span>E</span></span>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="${rel}index.html" data-page="home">Home</a></li>
      <li><a href="${rel}pages/about.html" data-page="about">About</a></li>
      <li><a href="${rel}pages/services.html" data-page="services">Services</a></li>
      <li><a href="${rel}pages/portfolio.html" data-page="portfolio">Portfolio</a></li>
      <li><a href="${rel}pages/team.html" data-page="team">Team</a></li>
      <li><a href="${rel}pages/contact.html" data-page="contact">Contact</a></li>
    </ul>
    <div class="nav-lang">
      <button class="lang-btn" data-lang="en">EN</button>
      <button class="lang-btn" data-lang="fr">FR</button>
    </div>
    <button class="nav-mobile-toggle" id="nav-mobile-toggle" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>`;

  // Mobile toggle
  const t = document.getElementById('nav-mobile-toggle');
  const l = document.getElementById('nav-links');
  if (t && l) t.addEventListener('click', () => l.classList.toggle('mobile-open'));

  // Active link
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('data-page') === page) a.classList.add('active');
  });

  // Lang
  const saved = localStorage.getItem(LANG_KEY) || 'en';
  setLang(saved);
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => setLang(b.getAttribute('data-lang')));
  });
}

// ── Footer injection ─────────────────────────────────────────
function injectFooter() {
  const el = document.getElementById('footer');
  if (!el) return;
  const rel = getRelPath();

  el.innerHTML = `
  <footer class="footer">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name" style="display:flex;align-items:center;gap:.75rem;">
          <img src="${rel}images/Logo de Branding.jpg" alt="SMILE" style="width:36px;height:36px;object-fit:contain;" onerror="this.style.display='none';">
          SMIL<span>E</span>
        </div>
        <p class="footer-tagline">
          Connecting talent, brands, and opportunities through structured communication, media, and management solutions.
          <br><br>
          <em style="color:var(--gold);font-style:italic;">Your Goals, Our Solutions.</em>
        </p>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.25rem;">
          <a href="https://www.instagram.com/smileagency_24" target="_blank" rel="noopener" style="width:32px;height:32px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--muted);text-decoration:none;transition:all .25s;" onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold)';" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--muted)';">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://www.facebook.com/share/1BCnCs9pXk/" target="_blank" rel="noopener" style="width:32px;height:32px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--muted);text-decoration:none;transition:all .25s;" onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold)';" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--muted)';">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://www.youtube.com/@smileagency-24" target="_blank" rel="noopener" style="width:32px;height:32px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--muted);text-decoration:none;transition:all .25s;" onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold)';" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--muted)';">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://whatsapp.com/channel/0029VbCBSRy35fLwAUMuCl2e" target="_blank" rel="noopener" style="width:32px;height:32px;border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--muted);text-decoration:none;transition:all .25s;" onmouseover="this.style.borderColor='var(--gold)';this.style.color='var(--gold)';" onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--muted)';">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </a>
        </div>
      </div>
      <div>
        <div class="footer-col-title">Services</div>
        <ul class="footer-links">
          <li><a href="${rel}pages/services.html#video">Media Production</a></li>
          <li><a href="${rel}pages/services.html#branding">Graphic Design &amp; Branding</a></li>
          <li><a href="${rel}pages/services.html#social">Social Media Management</a></li>
          <li><a href="${rel}pages/services.html#web">Website Creation</a></li>
          <li><a href="${rel}pages/services.html#ads">Facebook &amp; Instagram Ads</a></li>
          <li><a href="${rel}pages/services.html#sports">Sports Media</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">Company</div>
        <ul class="footer-links">
          <li><a href="${rel}pages/about.html">About SMILE</a></li>
          <li><a href="${rel}pages/team.html">Our Team</a></li>
          <li><a href="${rel}pages/portfolio.html">Portfolio</a></li>
          <li><a href="${rel}pages/communications.html">SMILE Communications</a></li>
          <li><a href="${rel}pages/property.html">SMILE Property</a></li>
          <li><a href="${rel}pages/foundation.html">SMILE Foundation</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">Contact</div>
        <ul class="footer-links">
          <li><a href="mailto:info@smile-company.com">info@smile-company.com</a></li>
          <li><a href="mailto:foundation@smiles-company.com">foundation@smiles-company.com</a></li>
          <li><a href="mailto:properties@smiles-company.com">properties@smiles-company.com</a></li>
          <li><a href="tel:+237687081044">+237 687 081 044</a></li>
          <li style="color:var(--muted);font-size:.85rem;margin-top:.25rem;">Yaoundé, Cameroon</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 SMILE Agency. All rights reserved.</span>
      <span style="color:var(--gold);font-family:var(--font-display);letter-spacing:.1em;font-size:.72rem;">YOUR GOALS, OUR SOLUTIONS</span>
    </div>
  </footer>`;
}

// ── Init all ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectHeader();
  injectFooter();
  initNav();
  initFade();
  initAccordion();
  initTransitions();

  // Re-init fade after dynamic content
  setTimeout(initFade, 100);
});
