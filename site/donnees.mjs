// Contenu du site public d'Arpet.
// Le découpage suit le catalogue de l'application (src/lib/modules.js du dépôt de l'application) :
// un SOCLE toujours inclus, des MODULES activables, des CONNECTEURS (Pennylane, Google Agenda).
// L'intelligence artificielle n'est pas un module : elle renforce le socle et les modules (champ `ia`).

export const SITE = 'https://www.arpet.ai'
export const APP = 'https://app.arpet.ai/login'
export const DEMO = '/demo'

// Réglages de la page /demo. Une valeur vide retire le bloc correspondant, le site reste utilisable.
export const AGENDA_URL = '' // lien de prise de rendez-vous (créneaux de 20 minutes)
export const TELEPHONE = '' // numéro direct, affiché sur /demo et en pied de page
export const FORMULAIRE_ENDPOINT = 'https://ejqqqwudmizqisdkxohw.supabase.co/functions/v1/demande-demo' // adresse qui reçoit le formulaire (POST JSON) ; vide : la messagerie s'ouvre avec la demande
export const VIDEO_URL = '' // vidéo de démonstration

/**
 * Modules présentés sur le site, dans l'ordre du menu.
 * `famille: 'metier'` = outil propre à un métier (étude ou dimensionnement) ; sans famille = module général.
 */
export const MODULES = [
  {
    slug: 'entretiens-contrats',
    ecran: ['entretiens', 786, 460, 'Module Entretiens et contrats d’Arpet : dix contrats actifs, huit entretiens planifiés avec leur date, leur prix et le certificat à remplir.'],
    nom: 'Entretiens et contrats',
    descriptionSeo: 'Entretiens programmés par secteur, tournées qui comptent les trajets, certificats signés sur tablette et SAV suivi jusqu’à la facture.',
    court: 'Contrats, tournées, certificats et SAV',
    titre: 'Les entretiens, les contrats et le SAV de vos clients',
    chapeau:
      'Les entretiens de l’année se programment par secteur, les journées des techniciens se remplissent en comptant les trajets, et chaque dépannage est suivi jusqu’à la facture.',
    probleme:
      'Les entretiens se planifient un par un, au téléphone. Des clients sous contrat sont oubliés, et une demande de dépannage notée sur un papier se perd.',
    fonctions: [
      ['Contrats', 'Le prix se calcule selon la zone et le type d’appareil. La proposition part par e-mail et le client la signe en ligne.'],
      ['Programmation de l’année', 'Les contrats sont regroupés par secteur. Ce qui est fait, planifié et à planifier se lit sur un seul écran.'],
      ['Tournées', 'Chaque journée se remplit en comptant les trajets et le temps de travail de chaque appareil.'],
      ['Rendez-vous en ligne', 'Vous envoyez un lien au client. Il choisit sa demi-journée parmi celles où un technicien peut passer.'],
      ['Certificat d’entretien', 'Le technicien le remplit sur sa tablette, avec le ramonage ou le contrôle F-Gaz selon l’appareil. Le client signe sur place et reçoit le document par e-mail.'],
      ['SAV', 'Chaque demande est enregistrée avec son urgence : devis accepté en ligne, pièces à commander, intervention, rapport remis au client.'],
      ['Facturation', 'La facture d’un entretien réalisé se prépare en un clic, avec les lignes et les prix du contrat.'],
    ],
    ia: 'Devant un appareil en panne, l’IA cherche la référence de la pièce ou la marche à suivre dans la notice du fabricant, et cite la page.',
  },
  {
    slug: 'communication',
    ecran: ['leads', 1130, 246, 'Suivi des demandes dans Arpet : quatre colonnes, de la nouvelle demande au devis envoyé, avec le montant de chaque projet.'],
    ecranNote: 'Le suivi des demandes et des devis dans Arpet. Les relances partent de cet écran.',
    nom: 'Communication',
    titreSeo: 'Confirmations, rappels et relances automatiques',
    court: 'E-mails, SMS et campagnes',
    titre: 'Confirmations, rappels et relances envoyés automatiquement',
    chapeau:
      'Confirmations, rappels de rendez-vous et relances de devis partent tout seuls, au nom de votre entreprise, avec vos textes et vos couleurs.',
    probleme:
      'Confirmer un rendez-vous, rappeler la veille, relancer un devis : ces messages sont écrits à la main, quand quelqu’un en a le temps.',
    fonctions: [
      ['E-mails automatiques', 'Confirmation de rendez-vous, proposition de contrat, procès-verbal, facture : chaque e-mail part au bon moment, avec un texte que vous pouvez modifier.'],
      ['Rappels par SMS', 'Le client reçoit un rappel de son rendez-vous, la veille ou en début de semaine.'],
      ['Relances', 'Un nouveau prospect est accueilli, un devis sans réponse est relancé après le délai que vous fixez.'],
      ['Campagnes', 'Un message part vers un groupe de clients choisi par critères : type d’appareil, secteur, contrat.'],
      ['Votre identité', 'Les e-mails portent votre logo, vos couleurs et partent de votre adresse.'],
    ],
    ia: 'L’IA propose une première rédaction de vos campagnes, que vous relisez et corrigez avant l’envoi.',
  },
  {
    slug: 'solaire',
    famille: 'metier',
    nom: 'Solaire',
    court: 'Étude de rentabilité photovoltaïque',
    titre: 'L’étude photovoltaïque remise pendant le rendez-vous',
    chapeau:
      'Production, autoconsommation et rentabilité se chiffrent chez le client en trois étapes. Il repart avec son étude en PDF, à vos couleurs.',
    probleme:
      'Chiffrer la rentabilité d’une installation demande un tableur et une soirée. Le client attend son étude plusieurs jours.',
    fonctions: [
      ['Trois étapes', 'L’adresse et le toit, la consommation du foyer, puis les résultats.'],
      ['Production estimée', 'Elle se calcule à partir des données d’ensoleillement PVGIS de la Commission européenne, pour l’orientation et la pente du toit.'],
      ['Puissances comparées', 'Les paliers de 3, 6 et 9 kWc sont comparés, avec celui qui convient le mieux à la consommation du client.'],
      ['Étude en PDF', 'Le client repart avec une étude à vos couleurs, à laquelle se joignent les fiches techniques du matériel.'],
      ['Hypothèses prudentes', 'L’électricité produite en trop n’est jamais comptée en euros dans la rentabilité.'],
    ],
  },
  {
    slug: 'thermique',
    famille: 'metier',
    nom: 'Thermique',
    court: 'Déperditions et dimensionnement de pompe à chaleur',
    titre: 'Le dimensionnement d’une pompe à chaleur selon la norme EN 12831',
    chapeau:
      'Les déperditions du logement se calculent pièce par pièce selon la norme EN 12831. Le client reçoit un rapport qui justifie la puissance retenue.',
    probleme:
      'Une pompe à chaleur choisie « à la surface » est souvent trop puissante ou trop juste. Le client n’a aucun document qui justifie le choix.',
    fonctions: [
      ['Pièce par pièce', 'Le calcul suit la norme EN 12831 : parois, vitrages, ventilation, température extérieure de base.'],
      ['Dimensionnement', 'La puissance de la pompe à chaleur et sa consommation annuelle estimée découlent du calcul.'],
      ['Rapport en PDF', 'Le client reçoit un rapport lisible, avec le détail par pièce.'],
      ['Étude conservée', 'L’étude remise au client reste enregistrée telle qu’elle lui a été donnée.'],
    ],
  },
  {
    slug: 'climatisation',
    famille: 'metier',
    nom: 'Climatisation',
    court: 'Du relevé des pièces au devis',
    titre: 'Du relevé des pièces au devis de climatisation, sans ressaisie',
    chapeau:
      'Vous relevez les pièces, le module calcule la puissance de chacune et remplit le devis avec les unités et les prix de votre catalogue.',
    probleme:
      'Les unités se choisissent pièce par pièce sur un carnet, puis tout est ressaisi dans le devis.',
    fonctions: [
      ['Relevé des pièces', 'Surface, exposition et vitrage de chaque pièce à climatiser.'],
      ['Puissance par pièce', 'Le module propose un mono-split ou un multi-split selon le nombre de pièces et les liaisons.'],
      ['Devis prérempli', 'Les unités, le groupe extérieur et les liaisons arrivent dans le devis, aux prix de votre catalogue.'],
    ],
  },
  {
    slug: 'fumisterie',
    ecran: ['fumisterie', 1912, 1372, 'Métré d’un conduit de fumée dans Arpet : à gauche, la coupe cotée de la maison et du conduit ; à droite, le relevé avec le diamètre, les hauteurs et les niveaux traversés.'],
    ecranNote: 'Le relevé et la coupe cotée d’un conduit, dans Arpet. Le chantier et les prix sont fictifs.',
    famille: 'metier',
    nom: 'Fumisterie',
    court: 'Métré des conduits de fumée',
    titre: 'Le métré d’un conduit de fumée en quelques cotes',
    chapeau:
      'Vous saisissez le type de pose, les hauteurs et le diamètre. La liste chiffrée des pièces et le plan coté rejoignent le devis, sans pièce oubliée.',
    probleme:
      'Lister à la main les éléments d’un conduit prend du temps. Une pièce oubliée dans le devis est une pièce offerte au client.',
    fonctions: [
      ['Relevé en quelques cotes', 'Type de pose, hauteurs, traversées, diamètre : le relevé tient sur un écran.'],
      ['Liste des pièces', 'Chaque élément est repris du tarif du fabricant, avec sa référence et son prix.'],
      ['Plan coté', 'Une coupe cotée du conduit est jointe au devis.'],
      ['Règles de l’art', 'Les points à vérifier (hauteur de sortie, écart au feu) sont signalés avec le texte qui s’applique.'],
      ['Rien n’est deviné', 'Une pièce absente du tarif est marquée « à chiffrer », jamais remplacée par une autre.'],
    ],
  },
  {
    slug: 'visibilite-locale',
    ecran: ['carte', 1287, 557, 'Carte d’Arpet : les clients et les demandes autour d’Albi, et le contour de la zone d’intervention.'],
    ecranNote: 'La carte des clients et de la zone d’intervention dans Arpet.',
    nom: 'Visibilité locale',
    court: 'Votre position sur Google, commune par commune',
    titre: 'Votre position sur Google, commune par commune',
    chapeau:
      'La position de votre entreprise est relevée dans chaque commune de votre secteur, pour chaque recherche qui compte, et comparée d’un relevé à l’autre.',
    probleme:
      'Savoir si l’entreprise ressort sur Google dans les communes voisines oblige à faire les recherches une par une.',
    fonctions: [
      ['Position par commune', 'Pour chaque mot-clé, la position de votre fiche d’établissement est relevée commune par commune ou sur un quadrillage.'],
      ['Listes de mots-clés', 'Vos recherches importantes sont suivies ensemble et comparées d’un relevé à l’autre.'],
      ['Recherches sur votre site', 'En reliant la Search Console de votre site, vous lisez les requêtes qui amènent des visiteurs.'],
    ],
  },
  {
    slug: 'dpe',
    ecran: ['dpe', 1720, 1008, 'Bloc Logement d’une fiche client dans Arpet : étiquette E, 112 m², chauffage au gaz, isolation par poste, pertes de chaleur en barres avec leur pourcentage et coût annuel.'],
    ecranNote: 'Le DPE du logement sur la fiche client, dans Arpet. Le logement et les valeurs sont fictifs.',
    nom: 'DPE du logement',
    court: 'Le logement du client avant la visite',
    titre: 'Le DPE du logement avant la visite',
    chapeau:
      'À partir de l’adresse du client, Arpet retrouve le diagnostic de performance énergétique : étiquette, pertes de chaleur et équipements déclarés.',
    probleme:
      'Avant une visite, on ne sait rien du logement : ni son isolation, ni son chauffage, ni son étiquette énergie.',
    fonctions: [
      ['Recherche par l’adresse', 'Le diagnostic est retrouvé dans les données publiques de l’ADEME. Un rattachement douteux n’est jamais fait d’office.'],
      ['Lecture du logement', 'Étiquette, pertes de chaleur par poste et équipements déclarés s’affichent sur la fiche.'],
      ['Rapport pour le client', 'Une analyse complète du logement peut lui être envoyée par e-mail.'],
    ],
  },
]

/** Ce que l'IA apporte, là où elle existe dans le logiciel. */
export const IA = [
  ['Pilotez vos clients en langage naturel', 'Posez votre question comme à un collaborateur : « Quels clients n’ont pas eu leur entretien cette année ? ». Arpet interroge votre base en temps réel et affiche la liste cliquable, directement liée à chaque fiche client.'],
  ['DTU, normes et notices à portée de clic', 'Une tolérance DTU, une référence de pièce ou une procédure de dépannage ? Arpet fouille les DTU, les normes et les notices fabricants, répond en quelques secondes et indique le document et la page à vérifier.'],
  ['Offres fournisseurs en PDF lues automatiquement', 'Un fournisseur vous envoie son offre de prix en PDF : Arpet extrait les lignes, normalise les références et met à jour les prix d’achat de votre catalogue sans ressaisie.'],
  ['Rédaction et campagnes prêtes à valider', 'Campagnes et e-mails de relance : déléguez la première version à Arpet, relisez en 30 secondes et gardez toujours la main avant l’envoi.'],
]

/** Bandeau de réassurance de l'option IA : [icône, texte]. Icônes sobres, aucun logo de tiers. */
export const SOURCES_IA = [
  ['norme', 'Référentiel DTU & normes'],
  ['notice', 'Notices techniques & pièces'],
  ['pdf', 'Vos tarifs fournisseurs et documents chantier'],
]

export const QUESTIONS = [
  [
    'À quels métiers Arpet s’adresse-t-il ?',
    'Arpet s’adresse aux installateurs de chauffage, climatisation, pompes à chaleur, poêles et photovoltaïque, qui posent, entretiennent et dépannent ces équipements.',
  ],
  [
    'Pourquoi Arpet plutôt qu’un logiciel du bâtiment généraliste ?',
    'Un logiciel de devis généraliste ne gère ni le parc d’appareils, ni les tournées d’entretien par secteur, ni les études de pompe à chaleur, de solaire, de climatisation ou de fumisterie, ni le matériel reçu avant la pose. Arpet couvre tout le cycle du client d’un installateur.',
  ],
  [
    'Qu’est-ce qui est inclus, et que sont les modules ?',
    'Chaque entreprise dispose des clients et de leurs équipements, du planning, des demandes et des devis, des chantiers, des articles et de la gestion de l’équipe. S’y ajoutent des modules généraux (<a href="/modules/entretiens-contrats">entretiens et contrats</a>, <a href="/modules/communication">communication</a>) et des outils métier (<a href="/modules/solaire">solaire</a>, <a href="/modules/thermique">thermique</a>, <a href="/modules/climatisation">climatisation</a>, <a href="/modules/fumisterie">fumisterie</a>), selon votre activité.',
  ],
  [
    'Arpet fonctionne-t-il sans intelligence artificielle ?',
    'Oui. Clients, planning, devis, chantiers et modules fonctionnent sans IA. L’<a href="/#ia">assistant IA</a> est une option, comprise dans l’<a href="/tarifs">option Premium</a> : il lit les notices et les offres de prix, répond à vos questions et prépare vos e-mails.',
  ],
  [
    'Mes techniciens vont-ils réussir à s’en servir ?',
    'Oui. Sur son téléphone ou sa tablette, le technicien ouvre sa journée : ses rendez-vous, son itinéraire, la fiche de l’appareil et le certificat à faire signer. Vous réglez ce que chaque personne voit, par exemple les marges.',
  ],
  [
    'Puis-je demander une fonction propre à mon entreprise ?',
    'Oui. Si un besoin manque, nous développons un module pour votre entreprise, directement dans Arpet : mise en place à partir de 500 € HT selon la complexité, puis un abonnement mensuel.',
  ],
  [
    'Comment est construit le prix ?',
    'Un socle pour gérer l’entreprise, des options Pro et Premium selon votre activité, et des modules sur mesure dès 500 € HT de mise en place. Le détail est sur la page <a href="/tarifs">Tarifs</a>.',
  ],
  [
    'Comment rejoindre Arpet ?',
    '<a href="/demo">Réservez une démonstration de 20 minutes</a> : nous testons Arpet sur un cas concret de votre entreprise.',
  ],
  [
    'Où sont enregistrées les données de mon entreprise ?',
    'Les données de votre entreprise sont enregistrées dans une base de données hébergée à Paris. Chaque entreprise ne voit que ses propres données.',
  ],
  [
    'Puis-je reprendre mon fichier de clients ?',
    'Oui. Arpet importe un fichier Excel ou CSV exporté de votre ancien logiciel, signale les doublons avant l’import et permet de retirer un import.',
  ],
  [
    'Arpet fonctionne-t-il avec Pennylane ?',
    'Oui, par un <a href="/#connecteurs">connecteur</a>. Une entreprise qui utilise Pennylane y retrouve ses clients, ses devis et ses factures d’entretien. Arpet s’utilise aussi sans Pennylane.',
  ],
  [
    'Arpet se relie-t-il à Google Agenda ?',
    'Oui, si vous le souhaitez. Chaque personne peut relier son agenda Google depuis son profil : Arpet y inscrit ses rendez-vous, sans lire ses autres événements.',
  ],
  [
    'Arpet s’utilise-t-il sur tablette et sur téléphone ?',
    'Oui. Arpet s’ouvre dans le navigateur d’un ordinateur, d’une tablette ou d’un téléphone, sans installation.',
  ],
]

/** Les deux familles de modules, dans l'ordre d'affichage. */
export const FAMILLES = [
  {
    cle: 'general',
    titre: 'Modules généraux',
    intro: 'Ils servent à toute entreprise, quel que soit son métier.',
    modules: MODULES.filter((m) => m.famille !== 'metier'),
  },
  {
    cle: 'metier',
    titre: 'Outils métier',
    intro: 'Ils chiffrent et dimensionnent une installation, et préparent le devis.',
    modules: MODULES.filter((m) => m.famille === 'metier'),
  },
]

/**
 * Offre commerciale. `prix` vide : la page affiche « Tarif sur démonstration ».
 * Le tableau de /tarifs compare les trois premières formules, dans l'ordre : Socle, Option Pro, Option Premium.
 * `complement: true` : formule présentée sous le tableau, car elle s'ajoute aux autres.
 */
export const OFFRE = {
  formules: [
    { nom: 'Socle', prix: '', resume: 'Clients, planning, devis et chantiers.' },
    { nom: 'Option Pro', prix: '', resume: 'Le socle, les entretiens et contrats, la communication et les outils métier.' },
    { nom: 'Option Premium', prix: '', resume: 'L’option Pro, l’assistant IA, la visibilité locale et le DPE.' },
    { nom: 'Sur mesure', complement: true, prix: 'Dès 500 € HT de mise en place, selon la complexité, puis abonnement mensuel', resume: 'Un module développé pour votre entreprise.' },
  ],
  lignes: [
    ['Clients, équipements, historique et carte de zone', [1, 1, 1]],
    ['Planning partagé, vue mobile du technicien, Google Agenda', [1, 1, 1]],
    ['Demandes, devis, relances, chantiers et réceptions', [1, 1, 1]],
    ['<a href="/modules/entretiens-contrats">Entretiens et contrats</a> : tournées, certificats et SAV', [0, 1, 1]],
    ['<a href="/modules/communication">Communication</a> automatique (confirmations, rappels, campagnes)', [0, 1, 1]],
    ['Outils métier (<a href="/modules/solaire">Solaire</a>, <a href="/modules/thermique">Thermique</a> EN 12831, <a href="/modules/climatisation">Climatisation</a>, <a href="/modules/fumisterie">Fumisterie</a>)', [0, 1, 1]],
    ['Assistant IA (questions sur vos données, notices, tarifs PDF)', [0, 0, 1]],
    ['<a href="/modules/visibilite-locale">Visibilité locale</a> Google et <a href="/modules/dpe">DPE</a> avant la visite', [0, 0, 1]],
  ],
}
