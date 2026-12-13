// Produit les pages statiques du site public à partir de site/donnees.mjs.
// Lancé avant chaque construction (npm run build). Les fichiers produits ne sont pas suivis par git.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, APP, DEMO, MODULES, FAMILLES, IA, QUESTIONS } from './donnees.mjs'

const ici = path.dirname(fileURLToPath(import.meta.url))
const racine = path.resolve(ici, '..')
const lire = (nom) => readFileSync(path.join(ici, 'contenu', nom), 'utf8')
const jour = '2026-12-13'

const PLAUSIBLE = `<script async src="https://plausible.io/js/pa-UeZa-i7Ch8fwWU1WKEsJS.js"></script>
    <script>
      window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
      plausible.init()
    </script>`

// Ferme les menus déroulants au clic ailleurs et à la touche Échap. Sans script, les menus s'ouvrent quand même (<details>).
const SCRIPT_MENU = `<script>
      (function () {
        var menus = document.querySelectorAll('details[data-menu]');
        document.addEventListener('click', function (e) {
          menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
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

const entete = () => `<a class="evitement" href="#contenu">Aller au contenu</a>

    <header class="entete">
      <div class="cadre">
        <a class="marque" href="/" translate="no">Arpet</a>
        <nav class="menu" aria-label="Menu principal">
          <a href="/#socle">Le socle</a>
          <details class="deroulant" data-menu>
            <summary>Modules</summary>
            <div class="panneau">
              ${menuModules()}
            </div>
          </details>
          <a href="/#ia">IA</a>
          <a href="/#connecteurs">Connecteurs</a>
          <a href="/#demarrer">Mise en place</a>
        </nav>
        <div class="actions">
          <a class="bouton bouton-second lien-connexion" href="${APP}">Se connecter</a>
          <a class="bouton bouton-principal bouton-demo" href="${DEMO}">Demander une démonstration</a>
          <details class="menu-mobile" data-menu>
            <summary aria-label="Ouvrir le menu"><span></span></summary>
            <nav class="panneau" aria-label="Menu">
              <a href="/#socle"><b>Le socle</b></a>
              <a href="/#ia"><b>IA</b></a>
              <a href="/#connecteurs"><b>Connecteurs</b></a>
              <a href="/#demarrer"><b>Mise en place</b></a>
              ${FAMILLES.map((f) => `<p>${f.titre}</p>\n              ${f.modules.map(lienModule).join('\n              ')}`).join('\n              ')}
              <a class="bouton bouton-second" href="${APP}">Se connecter</a>
              <a class="bouton bouton-principal" href="${DEMO}">Demander une démonstration</a>
            </nav>
          </details>
        </div>
      </div>
    </header>`

const pied = () => `<footer class="pied">
      <div class="cadre">
        <div class="pied-colonnes">
          <div>
            <a class="marque" href="/" translate="no">Arpet</a>
            <p>Le logiciel de gestion des artisans du bâtiment.</p>
            <p>Édité par Confer SAS, Toulouse.</p>
          </div>
          <nav aria-label="Produit">
            <h2>Produit</h2>
            <a href="/#socle">Le socle</a>
            <a href="/#ia">Intelligence artificielle</a>
            <a href="/#connecteurs">Connecteurs</a>
            <a href="/#demarrer">Mise en place</a>
            <a href="/#questions">Questions fréquentes</a>
          </nav>
${FAMILLES.map((f) => `          <nav aria-label="${f.titre}">\n            <h2>${f.titre}</h2>\n            ${f.modules.map((m) => `<a href="/modules/${m.slug}">${m.nom}</a>`).join('\n            ')}\n          </nav>`).join('\n')}
          <nav aria-label="Société">
            <h2>Société</h2>
            <a href="mailto:contact@arpet.ai">contact@arpet.ai</a>
            <a href="${APP}">Se connecter</a>
            <a href="/confidentialite">Politique de confidentialité</a>
            <a href="/mentions-legales">Mentions légales</a>
          </nav>
        </div>
      </div>
    </footer>
    ${SCRIPT_MENU}`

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
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="theme-color" content="#F7F5F1" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Arpet" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:title" content="${titre}" />
    <meta property="og:description" content="${description}" />
    <link rel="stylesheet" href="/site/site.css" />
    ${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
    ${PLAUSIBLE}
  </head>
  <body>
    ${entete()}

    ${corps}

    ${pied()}
  </body>
</html>
`
}

const appel = (titre = 'Voir Arpet sur un cas de votre entreprise') => `<section class="appel">
        <div class="cadre">
          <h2>${titre}</h2>
          <p>Écrivez-nous en indiquant votre métier et la taille de votre équipe. Nous vous répondons sous deux jours ouvrés.</p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Demander une démonstration</a>
            <a href="mailto:contact@arpet.ai">contact@arpet.ai</a>
          </div>
        </div>
      </section>`

// ---------- Accueil : le socle ----------

const EDITEUR = {
  '@type': 'Organization',
  '@id': `${SITE}/#editeur`,
  name: 'Confer SAS',
  url: 'https://www.confer-sas.fr',
  email: 'contact@arpet.ai',
  address: { '@type': 'PostalAddress', addressLocality: 'Toulouse', addressCountry: 'FR' },
}

const descriptionSite =
  'Arpet est un logiciel français de gestion pour les artisans et les entreprises du bâtiment : clients, planning, devis et chantiers dans un socle commun, des modules par métier, et l’intelligence artificielle intégrée à chacun.'

const accueil = () =>
  page({
    chemin: '/',
    titre: 'Arpet, logiciel de gestion pour les artisans du bâtiment',
    description: descriptionSite,
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        EDITEUR,
        { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Arpet', inLanguage: 'fr-FR', publisher: { '@id': `${SITE}/#editeur` } },
        {
          '@type': 'SoftwareApplication',
          '@id': `${SITE}/#logiciel`,
          name: 'Arpet',
          url: `${SITE}/`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'fr-FR',
          description: descriptionSite,
          audience: { '@type': 'BusinessAudience', audienceType: 'Artisans et entreprises du bâtiment' },
          publisher: { '@id': `${SITE}/#editeur` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: QUESTIONS.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
        },
      ],
    },
    corps: `<main id="contenu">
      <section class="hero">
        <div class="cadre">
          <h1>Le logiciel de gestion des artisans du bâtiment</h1>
          <p class="chapeau">
            <span translate="no">Arpet</span> réunit vos clients, votre planning, vos devis et vos chantiers dans un socle commun.
            Vous y ajoutez les modules de votre métier. Une entreprise de chauffage et de climatisation du Tarn l’utilise chaque jour.
          </p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Demander une démonstration</a>
            <a class="bouton bouton-second" href="#socle">Découvrir le socle</a>
          </div>
${lire('apercu-accueil.html')}
        </div>
      </section>

      <section class="section" id="socle">
        <div class="cadre">
          <h2>Le socle, inclus pour chaque entreprise</h2>
          <p class="intro">
            Le socle décrit votre entreprise, vos clients et leurs appareils. Chaque information y est saisie une fois
            et sert ensuite au planning, aux devis et aux chantiers.
          </p>

          <div class="rangee">
            <div class="texte">
              <h3>Clients et équipements</h3>
              <p class="douleur"><span>Le problème</span>L’historique d’un client est dispersé entre un classeur, un tableur et la mémoire de celui qui est passé chez lui.</p>
              <p class="reponse-module"><span>Avec Arpet</span>Une fiche par client réunit ses appareils, son contrat, ses interventions, ses devis et ses documents. Le logiciel garde la trace de qui a modifié quoi, et quand.</p>
            </div>
            <div class="fragment" role="img" aria-label="Exemple de fiche client, avec des données fictives : deux appareils, un contrat actif et la dernière intervention.">
              <div aria-hidden="true">
                <p class="fragment-titre">Mme Lacoste <small>Albi · cliente depuis 2019</small></p>
                <ul>
                  <li><span>Poêle à granulés, posé en 2019</span><span class="etat etat-ok">Contrat actif</span></li>
                  <li><span>Climatisation réversible, posée en 2023</span><span class="etat etat-neutre">Sans contrat</span></li>
                  <li><span>Dernier entretien</span><b>12 janvier</b></li>
                  <li><span>Devis en cours</span><b>1</b></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="rangee rangee-inverse">
            <div class="texte">
              <h3>Planning</h3>
              <p class="douleur"><span>Le problème</span>Un rendez-vous déplacé au téléphone n’arrive pas jusqu’au technicien, qui se présente à la mauvaise heure.</p>
              <p class="reponse-module"><span>Avec Arpet</span>Toute l’équipe voit le même planning, à jour. Chaque technicien a sa journée et son itinéraire sur sa tablette ou son téléphone.</p>
            </div>
            <div class="fragment" role="img" aria-label="Exemple de journée d’un technicien, avec des données fictives : trois rendez-vous et les temps de trajet.">
              <div aria-hidden="true">
                <p class="fragment-titre">Journée de Philippe <small>mardi 12 janvier</small></p>
                <ul class="trajet">
                  <li><time>8 h 00</time><span>Départ du dépôt</span></li>
                  <li><time>8 h 30</time><span><b>Mme Lacoste</b>, Albi</span><small>25 min de route</small></li>
                  <li><time>10 h 15</time><span><b>M. Vidal</b>, Lescure-d’Albigeois</span><small>12 min de route</small></li>
                  <li><time>16 h 30</time><span><b>M. Ferrand</b>, Lisle-sur-Tarn</span><small>35 min de route</small></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="rangee">
            <div class="texte">
              <h3>Demandes et devis</h3>
              <p class="douleur"><span>Le problème</span>Un devis envoyé reste sans réponse et personne ne pense à relancer.</p>
              <p class="reponse-module"><span>Avec Arpet</span>Chaque demande est suivie du premier appel à la signature. Les devis sans réponse depuis trois semaines ressortent dans la liste de ce qui reste à traiter.</p>
            </div>
            <div class="fragment" role="img" aria-label="Exemple de suivi des demandes, avec des données fictives : quatre colonnes, de la demande au devis signé.">
              <div class="colonnes" aria-hidden="true">
                <div><p>Nouveau <b>3</b></p><span>M. Blanc<small>Pompe à chaleur</small></span><span>Mme Py<small>Poêle</small></span></div>
                <div><p>Visite <b>2</b></p><span>M. Roussel<small>Climatisation</small></span></div>
                <div><p>Devis envoyé <b>5</b></p><span>SCI Lauga<small>8 400 € HT</small></span><span>M. Costes<small>4 150 € HT</small></span></div>
                <div><p>Gagné <b>4</b></p><span>Mme Aubry<small>12 900 € HT</small></span></div>
              </div>
            </div>
          </div>

          <div class="rangee rangee-inverse">
            <div class="texte">
              <h3>Chantiers</h3>
              <p class="douleur"><span>Le problème</span>La pose est planifiée alors que le matériel n’est pas arrivé.</p>
              <p class="reponse-module"><span>Avec Arpet</span>Un devis accepté ouvre son chantier. Commandes et réceptions y sont suivies, une pose reste signalée comme provisoire tant que le matériel n’est pas reçu, et le client signe le procès-verbal de réception en ligne.</p>
            </div>
            <div class="fragment" role="img" aria-label="Exemple de chantier, avec des données fictives : matériel reçu, matériaux en attente, pose provisoire.">
              <div aria-hidden="true">
                <p class="fragment-titre">Pompe à chaleur, Mme Aubry <small>Gaillac · 12 900 € HT</small></p>
                <ul>
                  <li><span>Équipement</span><span class="etat etat-ok">Reçu</span></li>
                  <li><span>Matériaux</span><span class="etat etat-attente">Commandé</span></li>
                  <li><span>Pose, 2 jours à 2 personnes</span><span class="etat etat-info">Provisoire</span></li>
                  <li><span>Procès-verbal de réception</span><span class="etat etat-neutre">À signer</span></li>
                </ul>
              </div>
            </div>
          </div>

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
              <dt>Territoire</dt>
              <dd>Une carte montre vos clients et votre zone d’intervention, calculée en minutes de route depuis votre siège.</dd>
            </div>
            <div>
              <dt>Modèles de documents</dt>
              <dd>Devis, certificats et procès-verbaux portent votre logo, vos mentions et votre signature.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="section section-ia" id="ia">
        <div class="cadre">
          <h2>L’intelligence artificielle, dans chaque outil</h2>
          <p class="intro">
            Dans Arpet, l’IA est intégrée aux écrans où elle fait gagner du temps. Elle lit vos notices, vos offres de prix et vos documents,
            et chaque réponse indique d’où elle vient.
          </p>
          <dl class="fonctions">
            ${IA.map(([t, d]) => `<div>\n              <dt>${t}</dt>\n              <dd>${d}</dd>\n            </div>`).join('\n            ')}
          </dl>
        </div>
      </section>

      <section class="section" id="modules">
        <div class="cadre">
          <h2>Modules généraux et outils métier</h2>
          <p class="intro">Chaque module s’appuie sur le socle et s’active pour votre entreprise quand vous en avez besoin.</p>
          ${listesModules()}
        </div>
      </section>

      <section class="section" id="connecteurs">
        <div class="cadre">
          <h2>Connecteurs</h2>
          <p class="intro">Arpet échange avec les outils que vous utilisez déjà. Chaque liaison est facultative.</p>
          <dl class="fonctions">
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
      </section>

      <section class="section" id="demarrer">
        <div class="cadre">
          <h2>Mise en place</h2>
          <p class="intro">Arpet s’ouvre aux entreprises une par une, avec un accompagnement au démarrage.</p>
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

// ---------- Page d'un module ----------

const pageModule = (m) => {
  return page({
    chemin: `/modules/${m.slug}`,
    titre: `${m.titre} | Arpet`,
    description: m.chapeau,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Arpet', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Modules', item: `${SITE}/#modules` },
        { '@type': 'ListItem', position: 3, name: m.nom, item: `${SITE}/modules/${m.slug}` },
      ],
    },
    corps: `<main id="contenu">
      <section class="hero hero-module">
        <div class="cadre">
          <nav class="fil" aria-label="Fil d’Ariane"><a href="/">Arpet</a> <span aria-hidden="true">/</span> <a href="/#modules">${m.famille === 'metier' ? 'Outils métier' : 'Modules généraux'}</a> <span aria-hidden="true">/</span> ${m.nom}</nav>
          <h1>${m.titre}</h1>
          <p class="chapeau">${m.chapeau}</p>
          <div class="actions">
            <a class="bouton bouton-principal" href="${DEMO}">Demander une démonstration</a>
            <a class="bouton bouton-second" href="/#socle">Voir le socle</a>
          </div>
        </div>
      </section>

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
          <h2>Avec l’intelligence artificielle</h2>
          <div class="texte"><p>${m.ia}</p></div>
        </div>
      </section>
`
    : ''
}
      <section class="section">
        <div class="cadre">
          <h2>Les autres modules</h2>
          <p class="intro">Ce module s’appuie sur <a href="/#socle">le socle d’Arpet</a> : clients, planning, devis et chantiers.</p>
          ${listesModules(m.slug)}
        </div>
      </section>

      ${appel(`Voir le module ${m.nom} sur un cas de votre entreprise`)}
    </main>`,
  })
}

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

const urls = ['/', ...MODULES.map((m) => `/modules/${m.slug}`), '/confidentialite', '/mentions-legales']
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

- [Accueil](${SITE}/) : le socle (clients, planning, devis, chantiers), l'intelligence artificielle, les connecteurs, la mise en place.
${MODULES.map((m) => `- [Module ${m.nom}](${SITE}/modules/${m.slug}) : ${m.chapeau.replace(/’/g, "'")}`).join('\n')}
- [Politique de confidentialité](${SITE}/confidentialite) : données traitées, hébergement, usage des accès Google, droits.
- [Mentions légales](${SITE}/mentions-legales) : éditeur et hébergeur.

## Application

- L'application est à l'adresse https://app.arpet.ai (accès réservé aux entreprises clientes).
- Contact : contact@arpet.ai
`,
)
console.log(`Site : ${urls.length} pages produites.`)
