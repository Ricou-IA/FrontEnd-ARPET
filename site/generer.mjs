// Produit les pages statiques du site public à partir de site/donnees.mjs.
// Lancé avant chaque construction (npm run build). Les fichiers produits ne sont pas suivis par git.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, APP, DEMO, AGENDA_URL, TELEPHONE, FORMULAIRE_ENDPOINT, OFFRE, MODULES, FAMILLES, IA, QUESTIONS, SOURCES_IA } from './donnees.mjs'
import { GA_ID, lienCookies, mesure } from './mesure.mjs'

const ici = path.dirname(fileURLToPath(import.meta.url))
const racine = path.resolve(ici, '..')
const lire = (nom) => readFileSync(path.join(ici, 'contenu', nom), 'utf8')
const jour = '2026-12-22'

// Ferme les menus déroulants au clic ailleurs et à la touche Échap. Sans script, les menus s'ouvrent quand même (<details>).
const SCRIPT_MENU = `<script>
      (function () {
        var menus = document.querySelectorAll('details[data-menu]');
        document.addEventListener('click', function (e) {
          menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
        });
        // Le fil à plomb du logo se rembobine dans l'en-tête dès que la page défile.
        var racine = document.documentElement;
        function fil() { racine.classList.toggle('defile', window.scrollY > 12); }
        window.addEventListener('scroll', fil, { passive: true });
        fil();
        // Vidéos de démonstration : le bouton lance la lecture puis s'efface.
        document.querySelectorAll('[data-lire]').forEach(function (b) {
          var v = b.parentNode.querySelector('video');
          v.controls = false;
          b.addEventListener('click', function () { v.controls = true; v.play(); });
          v.addEventListener('play', function () { b.hidden = true; });
        });
        document.addEventListener('keydown', function (e) {
          if (e.key !== 'Escape') return;
          menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
        });
      })();
    </script>`

const lienModule = (m) => `<a href="/modules/${m.slug}"><b>${m.nom}</b><span>${m.court}</span></a>`

// Menu déroulant : une colonne par famille (modules généraux, outils métier).
const menuModules = () =>
  FAMILLES.map((f) => `<div>\n                <p>${f.titre}</p>\n                ${f.modules.map(lienModule).join('\n                ')}\n              </div>`).join('\n              ')

// Listes de liens vers les modules, une par famille. `sauf` retire le module de la page courante.
const listesModules = (sauf = null) =>
  FAMILLES.map((f) => {
    const liens = f.modules.filter((m) => m.slug !== sauf)
    if (!liens.length) return ''
    return `<div class="famille">\n            <h3>${f.titre}</h3>\n            <p>${f.intro}</p>\n            <div class="liste-modules">\n              ${liens.map(lienModule).join('\n              ')}\n            </div>\n          </div>`
  }).join('\n          ')

// Icônes au trait du bandeau de l'option IA.
const ICONES_IA = {
  norme: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3M8.5 8h7M8.5 11.5h5" />',
  notice: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3z" /><path d="M14.7 6.3a4 4 0 0 1 4-2.8l-2 2.6 1.2 1.2 2.6-2a4 4 0 0 1-.8 6" />',
  pdf: '<path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M9 12h6M9 15.5h6" />',
}
const iconeIa = (nom) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONES_IA[nom]}</svg>`

// Plomb de maçon du logo, redessiné d'après l'image de marque. Avec `fil`, le fil part du point du logo.
const plomb = (classe, fil = true) => `<svg class="${classe}" viewBox="${fil ? '0 -270 100 470' : '0 12 100 188'}" aria-hidden="true" focusable="false">
            <circle cx="50" cy="25" r="8.5" fill="none" stroke="#c2a060" stroke-width="5" />
            <path d="M43.5 19.5a8.5 8.5 0 0 0-2 5.5" fill="none" stroke="#e3c684" stroke-width="2.2" />
            <line x1="50" y1="${fil ? -270 : 12}" x2="50" y2="26" stroke="#1c1915" stroke-width="${fil ? 7 : 2.8}" stroke-linecap="round" />
            <rect x="30" y="32" width="40" height="8" fill="#c7a15e" />
            <rect x="37" y="32" width="7" height="8" fill="#e3c684" />
            <rect x="62" y="32" width="8" height="8" fill="#a98646" />
            <rect x="35" y="40" width="30" height="10" fill="#bd9853" />
            <rect x="40" y="40" width="5" height="10" fill="#dcbf7c" />
            <rect x="58" y="40" width="7" height="10" fill="#a07e41" />
            <path d="M35 50H65L88 68H12Z" fill="#c7a15e" />
            <path d="M36 50H43L37 68H22Z" fill="#e3c684" />
            <path d="M58 50H65L88 68H66Z" fill="#a98646" />
            <path d="M12 68H88V70.5H12Z" fill="#e8cf93" />
            <path d="M12 70.5H88L60 162H40Z" fill="#c7a15e" />
            <path d="M24 70.5H38L46 162H42.5Z" fill="#e3c684" />
            <path d="M68 70.5H88L60 162H56Z" fill="#a98646" />
            <path d="M40 162H60L50 197Z" fill="#454952" />
            <path d="M50 162H60L50 197Z" fill="#2e3138" />
          </svg>`

const entete = () => `<a class="evitement" href="#contenu">Aller au contenu</a>

    <header class="entete">
      <div class="cadre">
        <a class="marque" href="/" translate="no" aria-label="Arpet">Arpet.${plomb('marque-plomb')}</a>
        <nav class="menu" aria-label="Menu principal">
          <a href="/#gestion">La gestion</a>
          <details class="deroulant" data-menu>
            <summary>Modules</summary>
            <div class="panneau">
              ${menuModules()}
            </div>
          </details>
          <a href="/#ia">Assistant IA</a>
          <a href="/#connecteurs">Connecteurs</a>
          <a href="/#demarrer">Mise en place</a>
          <a href="/tarifs">Tarifs</a>
        </nav>
        <div class="actions">
          <a class="bouton bouton-second lien-connexion" href="${APP}">Se connecter</a>
          <a class="bouton bouton-principal bouton-demo" href="${DEMO}">Réserver une démo</a>
          <details class="menu-mobile" data-menu>
            <summary aria-label="Ouvrir le menu"><span></span></summary>
            <nav class="panneau" aria-label="Menu">
              <a href="/#gestion"><b>La gestion</b></a>
              <a href="/#ia"><b>Assistant IA</b></a>
              <a href="/#connecteurs"><b>Connecteurs</b></a>
              <a href="/#demarrer"><b>Mise en place</b></a>
              <a href="/tarifs"><b>Tarifs</b></a>
              ${FAMILLES.map((f) => `<p>${f.titre}</p>\n              ${f.modules.map(lienModule).join('\n              ')}`).join('\n              ')}
              <a class="bouton bouton-second" href="${APP}">Se connecter</a>
              <a class="bouton bouton-principal" href="${DEMO}">Réserver une démo</a>
            </nav>
          </details>
        </div>
      </div>
    </header>`

// Logo officiel « Identifié par CSTB’Lab » (fichier du site du CSTB, non retouché).
const cstbLab = (classe = '') =>
  `<p class="distinction${classe ? ` ${classe}` : ''}"><a href="https://www.cstb.fr/recherche-expertise/incubateur-start-ups" rel="noopener"><img src="/logos/cstb-lab-identifie.jpg" width="389" height="128" alt="Identifié par CSTB’Lab, l’incubateur de start-up du CSTB" loading="lazy" decoding="async" /></a></p>`

const pied = () => `<footer class="pied">
      <div class="cadre">
        <div class="pied-colonnes">
          <div>
            <a class="marque" href="/" translate="no" aria-label="Arpet">Arpet.${plomb('marque-plomb')}</a>
            <p>Le logiciel de gestion des installateurs chauffage, climatisation, poêles et photovoltaïque.</p>
            <p>Édité par Confer SAS, Toulouse.</p>
            ${cstbLab()}
          </div>
          <nav aria-label="Produit">
            <h2>Produit</h2>
            <a href="/#gestion">La gestion</a>
            <a href="/#ia">Assistant IA</a>
            <a href="/#connecteurs">Connecteurs</a>
            <a href="/#demarrer">Mise en place</a>
            <a href="/tarifs">Tarifs</a>
            <a href="/#questions">Questions fréquentes</a>
          </nav>
${FAMILLES.map((f) => `          <nav aria-label="${f.titre}">\n            <h2>${f.titre}</h2>\n            ${f.modules.map((m) => `<a href="/modules/${m.slug}">${m.nom}</a>`).join('\n            ')}\n          </nav>`).join('\n')}
          <nav aria-label="Société">
            <h2>Société</h2>
            <a href="mailto:contact@arpet.ai">contact@arpet.ai</a>${TELEPHONE ? `\n            <a href="tel:${TELEPHONE.replace(/\s/g, '')}">${TELEPHONE}</a>` : ''}
            <a href="${APP}">Se connecter</a>
            <a href="https://www.youtube.com/playlist?list=PLHEUOS8f9kF8" rel="noopener">Démonstrations sur YouTube</a>
            <a href="/confidentialite">Politique de confidentialité</a>
            <a href="/mentions-legales">Mentions légales</a>${lienCookies()}
          </nav>
        </div>
      </div>
    </footer>
    ${SCRIPT_MENU}
    ${mesure()}`

function page({ chemin, titre, description, corps, ld = null, profondeur = 0 }) {
  const url = chemin === '/' ? `${SITE}/` : `${SITE}${chemin}`
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${titre}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#F7F5F1" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Arpet" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:title" content="${titre}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${SITE}/partage.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Arpet, le logiciel des installateurs : écran du planning" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="stylesheet" href="/site/site.css" />
    ${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
  </head>
  <body>
    ${entete()}

    ${corps}

    ${pied()}
  </body>
</html>
`
}

const appel = (titre = 'Voir Arpet à l’œuvre dans votre métier') => `<section class="appel">
        <div class="cadre">
          <h2>${titre}</h2>
          <p>20 minutes en visio sur un cas réel de votre entreprise. Vous voyez l’outil tourner, vous décidez.</p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Réserver une démo</a>
          </div>
        </div>
      </section>`

// ---------- Accueil : le socle ----------

// Vrai écran de l'application (entreprise de démonstration, données fictives). Fichiers dans public/ecrans.
const ecran = (nom, largeur, hauteur, alt, premier = false) =>
  `<figure class="ecran${premier ? ' ecran-hero' : ''}">
            <a href="/ecrans/${nom}.webp" aria-label="Agrandir l’écran">
              <img src="/ecrans/${nom}.webp" width="${largeur}" height="${hauteur}" alt="${alt}" ${premier ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} />
            </a>
          </figure>`

// Vidéo de démonstration d'un module (fichiers dans public/videos). Rien n'est chargé avant le clic.
const video = (nom, titre) => {
  const secondes = VIDEOS.find((v) => v.nom === nom).duree.match(/^PT(\d+)S$/)[1]
  return `<figure class="ecran video">
            <video controls preload="none" playsinline width="1280" height="720" poster="/videos/${nom}.jpg" aria-label="Vidéo de démonstration : ${titre}">
              <source src="/videos/${nom}.mp4" type="video/mp4" />
            </video>
            <button type="button" class="lire" data-lire>Voir la démonstration (${secondes}&nbsp;s)</button>
          </figure>`
}

// Lien vers la page d'un module, par son slug, avec le nom du module pour texte.
const versModule = (slug) => {
  const m = MODULES.find((x) => x.slug === slug)
  return `<a href="/modules/${m.slug}">${m.nom}</a>`
}

// Vidéos de démonstration de l'accueil, déclarées aux moteurs de recherche. `youtube` : adresse de la vidéo sur YouTube, une fois publiée.
const VIDEOS = [
  { nom: 'fiche', titre: 'La fiche client dans Arpet', texte: 'La fiche d’un client réunit ses appareils, son contrat, ses interventions et ses devis. Chaque modification est tracée.', duree: 'PT24S', youtube: 'https://youtu.be/6fxIpMhznHo' },
  { nom: 'planning', titre: 'Le planning dans Arpet', texte: 'Toute l’équipe voit le même planning. Chaque technicien ouvre sa journée avec sa tournée, ses temps de trajet et la durée de ses interventions.', duree: 'PT24S', youtube: 'https://youtu.be/WrUovAD0-GE' },
  { nom: 'demandes', titre: 'Demandes et devis dans Arpet', texte: 'Chaque demande avance étape par étape, du premier contact à la signature. Rendez-vous, relances et devis sont notés et datés.', duree: 'PT33S', youtube: 'https://youtu.be/yT-crC057bU' },
  { nom: 'chantiers', titre: 'Les chantiers dans Arpet', texte: 'Dès qu’un devis est accepté, vous planifiez l’intervention en suivant l’approvisionnement. La pose reste provisoire tant que le matériel n’est pas reçu.', duree: 'PT25S', youtube: 'https://youtu.be/03jnAYmFuAY' },
  { nom: 'carte', titre: 'La carte des clients dans Arpet', texte: 'Une carte montre vos clients et votre zone d’intervention, pour regrouper les interventions et repérer les clients trop éloignés.', duree: 'PT24S', youtube: 'https://youtu.be/PQKXZ5bRfNM' },
]

const bloc = (titre, probleme, reponse, image, liens = '') => `<article class="bloc">
            <h3>${titre}</h3>
            <div class="bloc-texte">
              <p class="douleur"><span>Le problème</span>${probleme}</p>
              <p class="reponse-module"><span>Avec Arpet</span>${reponse}</p>
            </div>
            ${image}${liens ? `
            <p class="note-ecran">${liens}</p>` : ''}
          </article>`

const EDITEUR = {
  '@type': 'Organization',
  '@id': `${SITE}/#editeur`,
  name: 'Confer SAS',
  url: 'https://www.confer-sas.fr',
  email: 'contact@arpet.ai',
  address: { '@type': 'PostalAddress', postalCode: '31320', addressLocality: 'Castanet-Tolosan', addressCountry: 'FR' },
}

const descriptionSite =
  'Arpet est un logiciel français de gestion pour les entreprises qui installent et entretiennent du chauffage, de la climatisation, des poêles et du photovoltaïque. Il réunit les clients, le planning, les devis, les chantiers et les entretiens. Une IA en option lit les notices et les offres de prix.'

const accueil = () =>
  page({
    chemin: '/',
    titre: 'Arpet, logiciel pour installateurs chauffage, clim et solaire',
    description: 'Logiciel de gestion pour les installateurs de chauffage, climatisation, poêles et solaire : clients, planning, devis, chantiers, entretiens. IA en option.',
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        EDITEUR,
        { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Arpet', inLanguage: 'fr-FR', publisher: { '@id': `${SITE}/#editeur` } },
        ...VIDEOS.map((v) => ({
          '@type': 'VideoObject',
          name: v.titre,
          description: v.texte,
          thumbnailUrl: `${SITE}/videos/${v.nom}.jpg`,
          contentUrl: `${SITE}/videos/${v.nom}.mp4`,
          uploadDate: '2026-12-21T00:00:00+01:00',
          duration: v.duree,
          inLanguage: 'fr-FR',
          publisher: { '@id': `${SITE}/#editeur` },
          ...(v.youtube ? { sameAs: v.youtube, embedUrl: v.youtube.replace('youtu.be/', 'www.youtube.com/embed/') } : {}),
        })),
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE}/#logiciel`,
          name: 'Arpet',
          url: `${SITE}/`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'fr-FR',
          description: descriptionSite,
          audience: { '@type': 'BusinessAudience', audienceType: 'Installateurs chauffage, climatisation, poêles et photovoltaïque' },
          publisher: { '@id': `${SITE}/#editeur` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: QUESTIONS.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r.replace(/<[^>]+>/g, '') } })),
        },
      ],
    },
    corps: `<main id="contenu">
      <section class="hero hero-accueil">
        <div class="hero-plomb" aria-hidden="true">${plomb('', false)}</div>
        <div class="cadre">
          <p class="surtitre">Pour les installateurs chauffage · climatisation · solaire</p>
          <h1>L’outil qui structure les entreprises d’installation exigeantes.</h1>
          <p class="chapeau">
            Conçu pour les professionnels du chauffage, de la climatisation, du bois et du photovoltaïque.
            Clients, planning, devis, chantiers et tournées d’entretien réunis dans un seul outil, pensé pour les équipes terrain de 3 à 30 personnes. L’assistant IA est en option.
          </p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Réserver une démo</a>
            <a class="bouton bouton-second" href="#ia">Voir l’assistant IA</a>
          </div>
          <p class="rassure">Pour les PME chauffage, PAC, clim, bois et photovoltaïque · Données hébergées à Paris · Connecté à Pennylane</p>
          ${cstbLab('distinction-hero')}
          ${ecran('application', 1528, 648, 'Application Arpet, écran du planning : le menu, et la semaine de trois techniciens, avec des entretiens, des dépannages et une pose de deux jours.', true)}
          <p class="note-ecran">Écran réel d’Arpet. Les clients et les rendez-vous sont ceux d’une entreprise de démonstration.</p>
        </div>
      </section>

      <section class="section section-origine" id="origine">
        <div class="cadre">
          <h2>Pour les installateurs qui veulent quitter Excel et les logiciels trop lourds</h2>
          <p class="intro">
            <span translate="no">Arpet</span> est fait pour les entreprises qui vendent, posent, entretiennent et dépannent des équipements thermiques et solaires.
            Le même dossier suit le client du premier appel au dépannage, en passant par le devis et la pose.
          </p>
          <!-- Volume de clients : à ajouter seulement avec un chiffre réel validé par Eric -->
          <dl class="fonctions fonctions-trois">
            <div>
              <dt>Métier énergie et CVC</dt>
              <dd>Pompes à chaleur, climatisation, poêles, fumisterie, photovoltaïque, contrats et SAV.</dd>
            </div>
            <div>
              <dt>Démarrage accompagné</dt>
              <dd>Nous reprenons votre fichier de clients, en Excel ou en CSV, avec un contrôle des doublons.</dd>
            </div>
            <div>
              <dt>Sur mesure</dt>
              <dd>Un besoin propre à votre entreprise devient un module Arpet, à partir de 500 € HT.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="section" id="gestion">
        <div class="cadre">
          <h2>Un socle complet, sans ressaisie du bureau au chantier</h2>
          <p class="intro">
            Vous saisissez un client une fois. Sa fiche sert ensuite au planning, aux devis, aux chantiers et aux entretiens. Ces fonctions sont incluses pour chaque entreprise.
          </p>

          ${bloc(
            'La fiche du client',
            'L’historique d’un client est dans un classeur, dans un tableur ou dans la tête du technicien qui est passé chez lui.',
            'La fiche d’un client réunit ses appareils, son contrat, ses interventions, ses devis et ses documents. Chaque modification est tracée : vous voyez qui a changé quoi, et quand.',
            video('fiche', 'la fiche du client'),
            `Les contrats et les entretiens du client se gèrent dans le module ${versModule('entretiens-contrats')}. Avant une visite, le module ${versModule('dpe')} retrouve l’étiquette énergétique du logement.`,
          )}

          ${bloc(
            'Le planning',
            'Un rendez-vous déplacé au téléphone n’arrive pas jusqu’au technicien, qui se présente à la mauvaise heure.',
            'Toute l’équipe voit le même planning. Chaque technicien ouvre sa journée et son itinéraire sur son téléphone.',
            video('planning', 'le planning'),
            `Les tournées d’entretien se préparent dans le module ${versModule('entretiens-contrats')}. Les confirmations et les rappels de rendez-vous partent avec le module ${versModule('communication')}.`,
          )}

          ${bloc(
            'Les demandes et les devis',
            'Un devis part, et ensuite plus personne ne sait où en est le client.',
            'Chaque demande avance étape par étape, du premier contact à la signature. Le rendez-vous, les relances et le devis y sont notés et datés. Un devis sans relance depuis trois semaines ressort dans ce qui reste à traiter.',
            video('demandes', 'les demandes et les devis'),
            `Le chiffrage s’appuie sur les outils métier : ${['solaire', 'thermique', 'climatisation', 'fumisterie'].map(versModule).join(', ')}. Les relances de devis partent seules avec le module ${versModule('communication')}.`,
          )}

          ${bloc(
            'Les chantiers',
            'La pose est planifiée alors que le matériel n’est pas arrivé.',
            'Dès qu’un devis est accepté, vous planifiez l’intervention, tout en gardant un œil sur l’approvisionnement. La pose reste provisoire tant que le matériel n’est pas reçu. Le client signe en ligne le procès-verbal de réception, puis la levée des réserves s’il y en a. Vous lui demandez ensuite un avis Google par SMS, depuis la fiche du chantier.',
            video('chantiers', 'les chantiers'),
          )}

          ${bloc(
            'La carte des clients',
            'Un rendez-vous accepté trop loin du dépôt coûte une demi-journée de route.',
            'Une carte montre vos clients et votre zone d’intervention, calculée en minutes de route depuis votre siège. Vous regroupez vos interventions et vos tournées, et vous repérez les clients trop éloignés pour ajuster vos offres.',
            video('carte', 'la carte des clients'),
            `Pour savoir où votre entreprise apparaît sur Google dans cette zone, voyez le module ${versModule('visibilite-locale')}.`,
          )}

          <dl class="fonctions">
            <div>
              <dt>Articles et fournisseurs</dt>
              <dd>Vos articles, leurs prix d’achat chez chaque fournisseur et leurs fiches techniques alimentent les devis.</dd>
            </div>
            <div>
              <dt>Équipe et droits</dt>
              <dd>Chaque personne a son rôle. Vous réglez qui voit et qui modifie les clients, les devis ou les marges.</dd>
            </div>
            <div>
              <dt>Modèles de documents</dt>
              <dd>Devis, certificats et procès-verbaux portent votre logo, vos mentions et votre signature.</dd>
            </div>
          </dl>
          <p class="relance"><a class="bouton bouton-principal" href="${DEMO}">Réserver une démo</a></p>
        </div>
      </section>

      <section class="section section-ia" id="ia">
        <div class="cadre">
          <h2>L’option IA, la version augmentée d’<span translate="no">Arpet</span></h2>
          <p class="promesse-ia">Il cherche les réponses, vous prenez les décisions.</p>
          <p class="intro">
            L’assistant cherche dans vos clients, vos devis, les notices et les normes. Vous l’utilisez dans <span translate="no">Arpet</span>, sans ouvrir un autre logiciel.
            Il est compris dans l’<a href="/tarifs">option Premium</a>, et <span translate="no">Arpet</span> fonctionne aussi sans lui.
          </p>
          <div class="sources-ia">
            <p>Appuyé sur des sources fiables et citées</p>
            <ul>
              ${SOURCES_IA.map(([icone, texte]) => `<li>${iconeIa(icone)}${texte.replace('&', '&amp;')}</li>`).join('\n              ')}
            </ul>
          </div>
          <dl class="fonctions">
            ${IA.map(([t, d]) => `<div>\n              <dt>${t}</dt>\n              <dd>${d}</dd>\n            </div>`).join('\n            ')}
          </dl>
        </div>
      </section>

      <section class="section" id="modules">
        <div class="cadre">
          <h2>Vous activez votre métier, rien de superflu</h2>
          <p class="intro">Vous activez les modules qui servent à votre activité : entretiens, solaire, thermique, climatisation, fumisterie.</p>
          ${ecran('entretiens', 786, 460, 'Module Entretiens et contrats d’Arpet : dix contrats actifs, huit entretiens planifiés avec leur date, leur prix et le certificat à remplir.')}
          <p class="note-ecran">Le module <a href="/modules/entretiens-contrats">Entretiens et contrats</a> : les entretiens de l’année, à planifier, planifiés et réalisés.</p>
          ${listesModules()}
          <div class="sur-mesure">
            <h3>Module sur mesure</h3>
            <p>
              Vous avez un certificat propre à votre activité, un calcul sur Excel ou un outil à relier. Nous développons le module dans Arpet.
              La mise en place coûte à partir de 500 € HT selon la complexité, puis vous payez un abonnement mensuel.
            </p>
          </div>
        </div>
      </section>

      <section class="section" id="offre">
        <div class="cadre">
          <h2>Quatre formules, selon votre activité</h2>
          <div class="formules">
            ${OFFRE.formules.map((f) => `<div class="formule">
              <h3>${f.nom}</h3>
              <p>${f.resume}</p>
              <p class="prix">${f.prix || 'Tarif sur démonstration'}</p>
            </div>`).join('\n            ')}
          </div>
          <p class="relance"><a class="bouton bouton-second" href="/tarifs">Voir les tarifs</a></p>
        </div>
      </section>

      <section class="section" id="demarrer">
        <div class="cadre deux">
          <div>
            <h2>Opérationnel vite, sans bloquer vos chantiers</h2>
            <p class="intro">Nous reprenons votre fichier de clients et nous réglons Arpet avec vous. Vous commencez avec vos vraies données.</p>
            <ol class="etapes">
              <li>
                <h3>Démonstration</h3>
                <p>Nous vous montrons le logiciel sur des cas de votre métier et nous répondons à vos questions.</p>
              </li>
              <li>
                <h3>Reprise de vos clients</h3>
                <p>Votre fichier de clients, exporté en Excel ou en CSV, est importé avec un contrôle des doublons.</p>
              </li>
              <li>
                <h3>Réglages de votre entreprise</h3>
                <p>Identité, équipe, types d’appareils et modèles de documents se règlent dans les paramètres.</p>
              </li>
            </ol>
          </div>
          <div id="connecteurs">
            <h2>Connecteurs</h2>
            <p class="intro">Arpet échange avec les outils que vous utilisez déjà. Chaque liaison est facultative.</p>
            <dl class="fonctions fonctions-une">
              <div>
                <dt>Pennylane</dt>
                <dd>Clients, devis et factures d’entretien circulent entre Arpet et votre comptabilité, sans double saisie.</dd>
              </div>
              <div>
                <dt>Google Agenda</dt>
                <dd>Chaque personne peut retrouver ses rendez-vous Arpet dans son agenda Google. Arpet ne lit pas ses autres événements. <a href="/confidentialite#google">Détail</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section class="section" id="questions">
        <div class="cadre">
          <h2>Questions fréquentes</h2>
          <div class="questions">
            ${QUESTIONS.map(([q, r]) => `<details>\n              <summary>${q}</summary>\n              <p>${r}</p>\n            </details>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${appel()}
    </main>`,
  })

// Fil d'Ariane déclaré aux moteurs : l'accueil, puis chaque [nom, chemin].
const filAriane = (...etapes) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Arpet', '/'], ...etapes].map(([name, chemin], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${chemin}` })),
})

// ---------- Page d'un module ----------

const pageModule = (m) => {
  return page({
    chemin: `/modules/${m.slug}`,
    titre: `${m.titreSeo || m.titre} | Arpet`,
    description: m.descriptionSeo || m.chapeau,
    ld: filAriane(['Modules', '/#modules'], [m.nom, `/modules/${m.slug}`]),
    corps: `<main id="contenu">
      <section class="hero hero-module">
        <div class="cadre">
          <nav class="fil" aria-label="Fil d’Ariane"><a href="/">Arpet</a> <span aria-hidden="true">/</span> <a href="/#modules">${m.famille === 'metier' ? 'Outils métier' : 'Modules généraux'}</a> <span aria-hidden="true">/</span> ${m.nom}</nav>
          <h1>${m.titre}</h1>
          <p class="chapeau">${m.chapeau}</p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Réserver une démo</a>
            <a class="bouton bouton-second" href="/#gestion">Voir tout le logiciel</a>
          </div>
        </div>
      </section>

${m.ecran ? `      <section class="section section-ecran">
        <div class="cadre">
          ${ecran(...m.ecran)}${m.ecranNote ? `\n          <p class="note-ecran">${m.ecranNote}</p>` : ''}
        </div>
      </section>
` : '      <!-- Capture à fournir : écran réel du module -->\n'}
      <section class="section">
        <div class="cadre deux">
          <div class="texte">
            <h2>Le problème</h2>
            <p>${m.probleme}</p>
          </div>
          <div>
            <h2>${m.famille === 'metier' ? 'Ce que fait l’outil' : 'Ce que fait le module'}</h2>
            <dl class="fonctions fonctions-une">
              ${m.fonctions.map(([t, d]) => `<div>\n                <dt>${t}</dt>\n                <dd>${d}</dd>\n              </div>`).join('\n              ')}
            </dl>
          </div>
        </div>
      </section>
${
  m.ia
    ? `
      <section class="section section-ia">
        <div class="cadre deux">
          <h2>Avec l’option IA</h2>
          <div class="texte"><p>${m.ia}</p></div>
        </div>
      </section>
`
    : ''
}
      <section class="section">
        <div class="cadre">
          <h2>Les autres modules</h2>
          <p class="intro">Ce module utilise les clients, le planning, les devis et les chantiers d’<a href="/#gestion">Arpet</a>.</p>
          ${listesModules(m.slug)}
        </div>
      </section>

      ${appel(`Voir le module ${m.nom} sur un cas de votre entreprise`)}
    </main>`,
  })
}

// ---------- Page de demande de démonstration ----------

const METIERS = ['Pompes à chaleur et chauffage', 'Climatisation', 'Poêles et fumisterie', 'Photovoltaïque', 'Plusieurs métiers']
const TAILLES = ['1 à 3', '4 à 10', '11 à 25', 'Plus de 25']

const pageDemo = () =>
  page({
    chemin: '/demo',
    titre: 'Réserver une démonstration d’Arpet',
    description: 'Une démonstration d’Arpet de 20 minutes, en visio, sur un cas réel de votre entreprise : une fiche client, une tournée d’entretien ou un chiffrage.',
    ld: filAriane(['Démonstration', '/demo']),
    corps: `<main id="contenu">
      <section class="hero hero-module">
        <div class="cadre deux">
          <div>
            <h1>Réservez votre démonstration de 20 minutes</h1>
            <p class="chapeau">
              Nous partons d’un cas réel de votre entreprise : une fiche client, une tournée d’entretien ou un chiffrage.
              Vous voyez l’outil tourner, vous posez vos questions, vous décidez.
            </p>
            ${TELEPHONE ? `<p class="rassure">Vous préférez appeler ? <a href="tel:${TELEPHONE.replace(/\s/g, '')}">${TELEPHONE}</a></p>` : ''}
          </div>
          <form class="formulaire" id="demande" action="mailto:contact@arpet.ai" method="post" enctype="text/plain" novalidate>
            <div class="champ">
              <label for="nom">Nom et entreprise</label>
              <input id="nom" name="nom" type="text" autocomplete="name" maxlength="150" required />
              <p class="erreur" id="erreur-nom" hidden>Erreur : indiquez votre nom et votre entreprise.</p>
            </div>
            <div class="champ">
              <label for="contact">Téléphone ou e-mail</label>
              <input id="contact" name="contact" type="text" maxlength="150" required />
              <p class="erreur" id="erreur-contact" hidden>Erreur : indiquez un téléphone ou un e-mail.</p>
            </div>
            <div class="champ">
              <label for="metier">Votre métier</label>
              <select id="metier" name="metier" required>
                <option value="">Choisir</option>
                ${METIERS.map((m) => `<option>${m}</option>`).join('\n                ')}
              </select>
              <p class="erreur" id="erreur-metier" hidden>Erreur : choisissez votre métier.</p>
            </div>
            <fieldset class="champ">
              <legend>Taille de l’équipe</legend>
              <div class="choix">
                ${TAILLES.map((t, i) => `<label><input type="radio" name="taille" value="${t}"${i === 1 ? ' checked' : ''} /> <span>${t}</span></label>`).join('\n                ')}
              </div>
            </fieldset>
            <div class="piege" aria-hidden="true">
              <label for="complement">Ne pas remplir</label>
              <input id="complement" name="complement" type="text" tabindex="-1" autocomplete="off" />
            </div>
            <button class="bouton bouton-principal" type="submit">${AGENDA_URL ? 'Être rappelé ou choisir mon créneau' : 'Envoyer ma demande'}</button>
            <p class="note-formulaire">${AGENDA_URL ? '' : 'Nous vous rappelons pour fixer le créneau.'}</p>
            <div class="suite" id="suite" role="status" aria-live="polite" hidden>
              <p id="suite-texte"></p>
              ${AGENDA_URL ? `<p><a class="bouton bouton-second" href="${AGENDA_URL}">Choisir mon créneau</a></p>` : ''}
            </div>
          </form>
        </div>
      </section>
    </main>
    <script>
      (function () {
        var f = document.getElementById('demande');
        var adresse = ${JSON.stringify(FORMULAIRE_ENDPOINT)};
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var premier = null;
          ['nom', 'contact', 'metier'].forEach(function (n) {
            var c = f.elements[n], vide = !c.value.trim();
            document.getElementById('erreur-' + n).hidden = !vide;
            c.setAttribute('aria-invalid', vide ? 'true' : 'false');
            if (vide && !premier) premier = c;
          });
          if (premier) { premier.focus(); return; }
          var v = { nom: f.elements.nom.value.trim(), contact: f.elements.contact.value.trim(), metier: f.elements.metier.value, taille: f.elements.taille.value, complement: f.elements.complement.value };
          var suite = document.getElementById('suite'), texte = document.getElementById('suite-texte');
          function montrer(t) { texte.textContent = t; suite.hidden = false; }
          // Demande de démo comptée comme conversion, sans aucune donnée saisie.
          function compter(voie) { if (window.arpetMesure) arpetMesure('generate_lead', { voie: voie }); }
          if (adresse) {
            var b = f.querySelector('button'); b.disabled = true; b.textContent = 'Envoi…';
            fetch(adresse, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) })
              .then(function (r) { if (!r.ok) throw 0; compter('formulaire'); montrer('Demande reçue.'); b.textContent = 'Demande envoyée'; })
              .catch(function () { b.disabled = false; b.textContent = 'Envoyer ma demande'; montrer('Erreur : la demande n’est pas partie. Réessayez ou écrivez à contact@arpet.ai.'); });
          } else {
            var corps = 'Nom et entreprise : ' + v.nom + '\\n' + 'Téléphone ou e-mail : ' + v.contact + '\\n' + 'Métier : ' + v.metier + '\\n' + 'Taille de l’équipe : ' + v.taille;
            location.href = 'mailto:contact@arpet.ai?subject=' + encodeURIComponent('Demande de démonstration Arpet') + '&body=' + encodeURIComponent(corps);
            compter('messagerie');
            montrer('Votre messagerie s’ouvre avec votre demande. Envoyez le message pour la valider.');
          }
        });
      })();
    </script>`,
  })

// ---------- Page des tarifs ----------

const COCHE = '<svg class="coche" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span class="sr-only">Inclus</span>'
const SUR_MESURE = OFFRE.formules.find((f) => f.complement)

const pageTarifs = () =>
  page({
    chemin: '/tarifs',
    titre: 'Tarifs d’Arpet : socle, options Pro et Premium, sur mesure',
    description: 'Ce que contient chaque formule d’Arpet : le socle de gestion, les options Pro et Premium, et les modules sur mesure à partir de 500 € HT de mise en place.',
    ld: filAriane(['Tarifs', '/tarifs']),
    corps: `<main id="contenu">
      <section class="hero hero-module">
        <div class="cadre">
          <h1>Tarifs</h1>
          <p class="chapeau">Un socle pour gérer l’entreprise, des options Pro et Premium selon votre activité, et des modules sur mesure. Le prix vous est donné pendant la démonstration, selon la taille de votre équipe.</p>
        </div>
      </section>

      <section class="section">
        <div class="cadre">
          <div class="tableau-defilant" tabindex="0" role="region" aria-label="Contenu des formules">
            <table class="tarifs">
              <caption>Ce que contient chaque formule</caption>
              <thead>
                <tr>
                  <th scope="col">Capacités</th>
                  ${OFFRE.formules.filter((f) => !f.complement).map((f) => `<th scope="col">${f.nom}<span class="prix${f.prix ? '' : ' prix-attente'}">${f.prix || 'Tarif sur démonstration'}</span></th>`).join('\n                  ')}
                </tr>
              </thead>
              <tbody>
                ${OFFRE.lignes.map(([l, c]) => `<tr>\n                  <th scope="row">${l}</th>\n                  ${c.map((x) => (x ? `<td>${COCHE}</td>` : '<td><span aria-hidden="true">—</span><span class="sr-only">Non inclus</span></td>')).join('\n                  ')}\n                </tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>
          <p class="note-ecran">En préparation : le paiement des contrats d’entretien en plusieurs fois.</p>
          <div class="sur-mesure">
            <h2>${SUR_MESURE.nom}, en complément du socle</h2>
            <p>${SUR_MESURE.resume}</p>
            <p class="prix">${SUR_MESURE.prix}</p>
          </div>
        </div>
      </section>

      ${appel()}
    </main>`,
  })

// ---------- Pages de texte ----------

const pageTexte = (chemin, fichier, titre, description) =>
  page({
    chemin,
    titre,
    description,
    corps: `<main id="contenu" class="page-texte">
      <div class="cadre">
        <div class="colonne">
${lire(fichier)}
        </div>
      </div>
    </main>`,
  })

// ---------- Écriture ----------

const ecrire = (relatif, contenu) => {
  const cible = path.join(racine, relatif)
  mkdirSync(path.dirname(cible), { recursive: true })
  writeFileSync(cible, contenu.replace(/\r\n/g, '\n'), 'utf8')
}

rmSync(path.join(racine, 'modules'), { recursive: true, force: true })
ecrire('index.html', accueil())
for (const m of MODULES) ecrire(`modules/${m.slug}.html`, pageModule(m))
ecrire('demo.html', pageDemo())
ecrire('tarifs.html', pageTarifs())
ecrire(
  'confidentialite.html',
  pageTexte(
    '/confidentialite',
    'confidentialite.html',
    'Politique de confidentialité | Arpet',
    'Quelles données Arpet traite, pourquoi, où elles sont hébergées, ce que le logiciel fait des accès Google et comment exercer vos droits.',
  ),
)
ecrire(
  'mentions-legales.html',
  pageTexte(
    '/mentions-legales',
    'mentions-legales.html',
    'Mentions légales | Arpet',
    'Éditeur, directeur de la publication et hébergeur du site www.arpet.ai et de l’application Arpet.',
  ),
)

const urls = ['/', '/demo', '/tarifs', ...MODULES.map((m) => `/modules/${m.slug}`), '/confidentialite', '/mentions-legales']
ecrire(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${jour}</lastmod></url>`).join('\n')}
</urlset>
`,
)
ecrire(
  'public/llms.txt',
  `# Arpet

> ${descriptionSite.replace(/’/g, "'")} Il est édité par Confer SAS (Toulouse).

## Pages

- [Accueil](${SITE}/) : la gestion (clients, planning, devis, chantiers), l'intelligence artificielle, les connecteurs, la mise en place.
${MODULES.map((m) => `- [Module ${m.nom}](${SITE}/modules/${m.slug}) : ${m.chapeau.replace(/’/g, "'")}`).join('\n')}
- [Tarifs](${SITE}/tarifs) : contenu du socle, des options Pro et Premium, et des modules sur mesure.
- [Réserver une démonstration](${SITE}/demo) : démonstration de 20 minutes sur un cas de votre entreprise.
- [Politique de confidentialité](${SITE}/confidentialite) : données traitées, hébergement, usage des accès Google, droits.
- [Mentions légales](${SITE}/mentions-legales) : éditeur et hébergeur.

## Application

- L'application est à l'adresse https://app.arpet.ai (accès réservé aux entreprises clientes).
- Contact : contact@arpet.ai
`,
)
console.log(`Site : ${urls.length} pages produites. GA4 : ${GA_ID || 'inactif (hors production ou NEXT_PUBLIC_GA_ID absent)'}.`)
