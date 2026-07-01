/* ============================================================
   SMILE Agency — main.js  v2.1
   ============================================================ */

const LANG_KEY = 'smile_lang';

// ── Translations ────────────────────────────────────────────────
const TRANSLATIONS = {
  // Homepage
  'Building Visibility': { fr: 'Construire la Visibilité' },
  'Creating Opportunities': { fr: 'Créer des Opportunités' },
  'Explore Services': { fr: 'Explorer les Services' },
  'Get in Touch': { fr: 'Nous Contacter' },
  'Your Goals, Our Solutions': { fr: 'Vos Objectifs, Nos Solutions' },
  'A structured agency connecting talent, brands, and institutions through communication, media, and management solutions.': { fr: 'Une agence structurée qui connecte les talents, les marques et les institutions à travers la communication, les médias et les solutions de gestion.' },
  'Cameroon · Africa & Beyond': { fr: 'Cameroun · Afrique et au-delà' },
  'Our Team · Yaoundé, Cameroon': { fr: 'Notre Équipe · Yaoundé, Cameroon' },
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
  'Our Clients & Partners': { fr: 'Nos Clients & Partenaires' },
  'Trusted by': { fr: 'Approuvé par' },
  'those who build.': { fr: 'ceux qui construisent.' },
  'Your Brand Here': { fr: 'Votre Marque Ici' },
  'Let\'s work together': { fr: 'Travaillons ensemble' },
  'Ready to build something': { fr: 'Prêt à construire quelque chose' },
  'extraordinary?': { fr: 'extraordinaire?' },
  'Tell us about your vision. We\'ll bring the creativity, structure, and execution to make it real.': { fr: 'Parlez-nous de votre vision. Nous apporterons la créativité, la structure et l\'exécution pour la rendre réelle.' },
  'Our Services': { fr: 'Nos Services' },

  // About page
  'About SMILE': { fr: 'À Propos de SMILE' },
  'Building visibility,': { fr: 'Construire la visibilité,' },
  'developing talent,': { fr: 'développer les talents,' },
  'creating opportunity.': { fr: 'créer des opportunités.' },
  'A structured multiservice agency built to solve a real gap - the lack of visibility, organisation, and opportunity for talents, businesses, and institutions across Cameroon and beyond.': { fr: 'Une agence multiservices structurée construite pour résoudre une lacune réelle - le manque de visibilité, d\'organisation et d\'opportunité pour les talents, les entreprises et les institutions au Cameroun et au-delà.' },
  'Our Story': { fr: 'Notre Histoire' },
  'Not just another': { fr: 'Pas juste une autre' },
  'agency.': { fr: 'agence.' },

  // Services page
  'What We Offer': { fr: 'Ce Que Nous Offrons' },
  'Brand Visibility': { fr: 'Visibilité de Marque' },
  'Building Presence': { fr: 'Construire une Présence' },
  'Strategic Communication': { fr: 'Communication Stratégique' },

  // Portfolio page
  'Recent Work': { fr: 'Travaux Récents' },
  'Case Study': { fr: 'Étude de Cas' },
  'View Details': { fr: 'Voir les Détails' },
  'Back to Portfolio': { fr: 'Retour au Portefeuille' },

  // Contact page
  'Contact Us': { fr: 'Nous Contacter' },
  'Your goals are our': { fr: 'Vos objectifs sont nos' },
  'solutions.': { fr: 'solutions.' },
  'Whether you\'re a brand, institution, athlete, or individual - SMILE is ready to build something real with you. Reach out and let\'s get started.': { fr: 'Que vous soyez une marque, une institution, un athlète ou un particulier - SMILE est prêt à construire quelque chose de réel avec vous. Contactez-nous et commençons.' },
  'Talented? Ambitious?': { fr: 'Talentueux? Ambitieux?' },
  'Let\'s talk.': { fr: 'Parlons.' },
  'We\'re always looking for driven creatives, strategists, and professionals who want to build something real.': { fr: 'Nous recherchons toujours des créatifs motivés, des stratèges et des professionnels qui veulent construire quelque chose de réel.' },
  '"Representing SMILE means representing a commitment to real work, real results, and real impact."': { fr: '"Représenter SMILE signifie représenter un engagement envers le vrai travail, les vrais résultats et le vrai impact."' },
  'Follow on Instagram': { fr: 'Suivre sur Instagram' },

  // Communications page
  'Core Services': { fr: 'Services principaux' },
  'Brand Assets': { fr: 'Actifs de marque' },
  'Websites Launched': { fr: 'Sites Web lancés' },
  'What We Do': { fr: 'Ce que nous faisons' },
  'A complete creative': { fr: 'Un écosystème créatif' },
  'ecosystem.': { fr: 'complet.' },
  'Media Production': { fr: 'Production médias' },
  'Video & Photo': { fr: 'Vidéo et photo' },
  'Interviews, short films, match highlights, BTS content, event photography, and business portraits all delivered at professional quality.': { fr: 'Interviews, courts-métrages, faits saillants du match, contenu BTS, photographie d\'événements et portraits d\'affaires, tous livrés en qualité professionnelle.' },
  'Design': { fr: 'Design' },
  'Graphic Design & Branding': { fr: 'Design graphique et marque' },
  'Logos, posters, flyers, business cards, and complete brand identity kits that make businesses stand out and command recognition.': { fr: 'Logos, affiches, dépliants, cartes de visite et kits d\'identité de marque complets qui font ressortir les entreprises et commandent la reconnaissance.' },
  'Digital': { fr: 'Numérique' },
  'Social Media Management': { fr: 'Gestion des médias sociaux' },
  'Daily posting, content creation, analytics, and community management building your digital presence with consistency and strategy.': { fr: 'Publication quotidienne, création de contenu, analytique et gestion communautaire construisant votre présence numérique avec cohérence et stratégie.' },
  'Web': { fr: 'Web' },
  'Website Creation': { fr: 'Création de site Web' },
  'Simple, institutional, e-commerce, and portfolio websites built to perform, look great, and convert visitors into clients.': { fr: 'Sites Web simples, institutionnels, de commerce électronique et de portefeuille construits pour performer, avoir belle apparence et convertir les visiteurs en clients.' },
  'Advertising': { fr: 'Publicité' },
  'Facebook & Instagram Ads': { fr: 'Annonces Facebook et Instagram' },
  'Paid ad creatives and campaign management on Facebook and Instagram targeted to reach your exact audience and drive results.': { fr: 'Créatifs publicitaires payants et gestion de campagne sur Facebook et Instagram ciblés pour atteindre votre audience exacte et générer des résultats.' },
  'Relations': { fr: 'Relations' },
  'Public Relations': { fr: 'Relations publiques' },
  'Press releases, media invitations, crisis communication, and public image consulting to build and protect your reputation.': { fr: 'Communiqués de presse, invitations médias, communication de crise et conseil en image publique pour construire et protéger votre réputation.' },
  'Sports': { fr: 'Sports' },
  'Sports Media': { fr: 'Médias sportifs' },
  'Matchday coverage, player branding, club digital presence, sponsor activation media, and seasonal media packages for sports institutions.': { fr: 'Couverture des jours de match, image de marque des joueurs, présence numérique du club, activation des parrains et forfaits médias saisonniers pour les institutions sportives.' },
  'Events': { fr: 'Événements' },
  'Event Coverage': { fr: 'Couverture d\'événements' },
  'Multi-camera filming, professional photography, live social media coverage, and highlight reel production for any event.': { fr: 'Tournage multicaméra, photographie professionnelle, couverture des médias sociaux en direct et production de vidéo promotionnelle pour tout événement.' },
  'Our Work': { fr: 'Notre travail' },
  'Communications in': { fr: 'Communications en' },
  'action.': { fr: 'action.' },
  'Ready to grow?': { fr: 'Prêt à croître?' },
  'Let\'s build your': { fr: 'Construisons votre' },
  'visibility together.': { fr: 'visibilité ensemble.' },
  'Contact SMILE Communications today for a free discovery call.': { fr: 'Contactez SMILE Communications aujourd\'hui pour un appel de découverte gratuit.' },
  'Get a Free Consultation': { fr: 'Obtenir une consultation gratuite' },

  // Foundation page
  'Ensuring that SMILE\'s growth remains meaningful, extending our work into youth development, community impact, and social empowerment across Cameroon.': { fr: 'Assurer que la croissance de SMILE reste significative, en étendant notre travail au développement des jeunes, à l\'impact communautaire et à l\'autonomisation sociale au Cameroun.' },
  'Support the Foundation': { fr: 'Soutenir la Fondation' },
  'Growth that remains': { fr: 'La croissance qui reste' },
  'meaningful.': { fr: 'significative.' },
  'Youth Empowerment': { fr: 'Autonomisation des jeunes' },
  'Equipping young people with skills, opportunities, and mentorship to build their own paths and contribute to their communities.': { fr: 'Doter les jeunes de compétences, d\'opportunités et de mentorat pour construire leurs propres chemins et contribuer à leurs communautés.' },
  'Community Development': { fr: 'Développement communautaire' },
  'Supporting grassroot initiatives, local institutions, and community projects that create real, lasting impact at the neighbourhood level.': { fr: 'Soutenir les initiatives de base, les institutions locales et les projets communautaires qui créent un impact réel et durable au niveau du quartier.' },
  'Sports & Talent Support': { fr: 'Soutien aux sports et aux talents' },
  'Sponsoring equipment, jerseys, and media coverage for grassroot sports clubs starting with Académie Agneau de Dieu in Yaoundé.': { fr: 'Parrainer l\'équipement, les maillots et la couverture médiatique des clubs de sports de base commençant par l\'Académie Agneau de Dieu à Yaoundé.' },
  'Foundation Director': { fr: 'Directrice de la Fondation' },
  'COO & SMILE Foundation Director': { fr: 'COO et Directrice de la Fondation SMILE' },
  'Josephina leads the SMILE Foundation with a commitment to making sure that the agency\'s success extends beyond business into the communities, youth, and institutions that define the future of Cameroon. Under her leadership, the Foundation is building programs that create real and lasting social impact.': { fr: 'Joséphine dirige la Fondation SMILE avec l\'engagement de faire en sorte que le succès de l\'agence s\'étende au-delà des affaires dans les communautés, les jeunes et les institutions qui définissent l\'avenir du Cameroun. Sous sa direction, la Fondation construit des programmes qui créent un impact social réel et durable.' },
  'Get Involved': { fr: 'S\'impliquer' },
  'Support our': { fr: 'Soutenez notre' },
  'community work.': { fr: 'travail communautaire.' },
  'Partner with the SMILE Foundation, donate to a cause, or collaborate on a community project.': { fr: 'Partenaire de la Fondation SMILE, donner à une cause ou collaborer à un projet communautaire.' },
  'Contact the Foundation': { fr: 'Contacter la Fondation' }
};

// ── Preloader ────────────────────────────────────────────────
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) setTimeout(() => pre.classList.add('done'), 700);
});

// ── Language Toggle ──────────────────────────────────────────
function setLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.body.className = document.body.className.replace(/lang-\w+/g, '') + ` lang-${lang}`;
  updateTranslations(lang);
}

function getLanguage() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

function updateTranslations(lang) {
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(el => {
    const key = el.getAttribute('data-translate');
    if (TRANSLATIONS[key]) {
      const text = lang === 'fr' ? TRANSLATIONS[key].fr : key;
      el.textContent = text;
    }
  });
}

// ── Initialize Language ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const lang = getLanguage();
  setLanguage(lang);
});

// ── Header/Footer Injection ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const headerEl = document.getElementById('header');
  const footerEl = document.getElementById('footer');
  
  if (headerEl) {
    fetch(window.location.pathname.includes('/pages/') ? '../components/header.html' : './components/header.html')
      .then(r => r.text())
      .then(html => { headerEl.innerHTML = html; setupLanguageToggle(); })
      .catch(() => console.log('Header not found'));
  }
  
  if (footerEl) {
    fetch(window.location.pathname.includes('/pages/') ? '../components/footer.html' : './components/footer.html')
      .then(r => r.text())
      .then(html => footerEl.innerHTML = html)
      .catch(() => console.log('Footer not found'));
  }
});

function setupLanguageToggle() {
  const toggle = document.querySelector('[data-lang-toggle]');
  if (!toggle) return;
  
  const currentLang = getLanguage();
  toggle.textContent = currentLang === 'en' ? 'FR' : 'EN';
  
  toggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'fr' : 'en';
    setLanguage(newLang);
    toggle.textContent = newLang === 'fr' ? 'EN' : 'FR';
  });
}
