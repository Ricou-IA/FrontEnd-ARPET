// Contenu du site public d'Arpet.
// Le découpage suit le catalogue de l'application (src/lib/modules.js du dépôt de l'application) :
// un SOCLE toujours inclus, des MODULES activables, des CONNECTEURS (Pennylane, Google Agenda).
// L'intelligence artificielle n'est pas un module : elle renforce le socle et les modules (champ `ia`).

export const SITE = 'https://www.arpet.ai'
export const APP = 'https://app.arpet.ai/login'
export const DEMO = 'mailto:contact@arpet.ai?subject=Demande%20de%20d%C3%A9monstration%20Arpet'

/**
 * Modules présentés sur le site, dans l'ordre du menu.
 * `famille: 'metier'` = outil propre à un métier (étude ou dimensionnement) ; sans famille = module général.
 */
export const MODULES = [
  {
    slug: 'entretiens-contrats',
    nom: 'Entretiens et contrats',
    court: 'Contrats, tournées, certificats et SAV',
    titre: 'Plus un entretien oublié, plus un dépannage perdu',
    chapeau:
      'Les entretiens de l’année se programment par secteur, les journées des techniciens se remplissent en comptant les trajets, et chaque dépannage est suivi jusqu’à la facture.',
    probleme:
      'Les entretiens se planifient un par un, au téléphone. Des clients sous contrat sont oubliés, et une demande de dépannage notée sur un papier se perd.',
    fonctions: [
      ['Contrats', 'Le prix se calcule selon la zone et le type d’appareil. La proposition part par e-mail et le client la signe en ligne.'],
      ['Programmation de l’année', 'Les contrats sont regroupés par secteur. Ce qui est fait, planifié et à planifier se lit sur un seul écran.'],
      ['Tournées', 'Chaque journée se remplit en comptant les trajets et le temps de travail de chaque appareil.'],
      ['Certificat d’entretien', 'Le technicien le remplit sur sa tablette, le client signe sur place et reçoit le document par e-mail.'],
      ['SAV', 'Chaque demande est enregistrée avec son urgence : devis accepté en ligne, pièces à commander, intervention, rapport remis au client.'],
      ['Facturation', 'La facture d’un entretien réalisé se prépare en un clic, avec les lignes et les prix du contrat.'],
    ],
    ia: 'Devant un appareil en panne, l’IA cherche la référence de la pièce ou la marche à suivre dans la notice du fabricant, et cite la page.',
  },
  {
    slug: 'communication',
    nom: 'Communication',
    court: 'E-mails, SMS et campagnes',
    titre: 'Vos clients sont prévenus, sans que vous y pensiez',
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
    titre: 'La bonne puissance de pompe à chaleur, calcul à l’appui',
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
    slug: 'boutique',
    nom: 'Boutique',
    court: 'Commandes de votre boutique en ligne',
    titre: 'Les commandes de votre boutique en ligne, à côté de vos clients',
    chapeau:
      'Catalogue, commandes et livraisons se suivent dans Arpet, sur le même écran que le planning et les fiches des clients.',
    probleme:
      'Les commandes de la boutique arrivent par e-mail et se suivent à part, loin du planning et des fiches des clients.',
    fonctions: [
      ['Catalogue', 'Produits, prix, photos et frais d’expédition se règlent au même endroit.'],
      ['Commandes', 'Chaque commande avance sur un tableau, de la préparation à la livraison.'],
      ['Livraisons', 'Les livraisons sur palette s’organisent par secteur et par jour.'],
    ],
  },
  {
    slug: 'visibilite-locale',
    nom: 'Visibilité locale',
    court: 'Votre position sur Google, commune par commune',
    titre: 'Sachez où vous ressortez sur Google, commune par commune',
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
    slug: 'taches-recurrentes',
    nom: 'Tâches récurrentes',
    court: 'Contrôles d’atelier, avec une borne',
    titre: 'Les contrôles d’atelier faits à l’heure, preuve à l’appui',
    chapeau:
      'Un écran d’atelier affiche les tâches du jour. Chaque opérateur valide ce qu’il a fait, et le registre s’exporte en PDF.',
    probleme:
      'Les contrôles et nettoyages réguliers sont notés sur une feuille. Personne ne sait ce qui est en retard, ni qui a fait quoi.',
    fonctions: [
      ['Tâches à fréquence', 'Chaque machine ou zone a ses tâches, à faire certains jours ou tous les N jours.'],
      ['Borne d’atelier', 'Un écran affiche ce qui est dû. L’opérateur valide avec son prénom et son code.'],
      ['Suivi', 'Le responsable voit les retards et reçoit un résumé par e-mail chaque soir.'],
      ['Registre', 'L’historique s’exporte en PDF. Il ne peut pas être modifié après coup.'],
    ],
  },
  {
    slug: 'dpe',
    nom: 'DPE du logement',
    court: 'Le logement du client avant la visite',
    titre: 'Connaître le logement avant d’y entrer',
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
  ['Vous demandez, il trouve', 'Écrivez votre question comme vous la poseriez à un collègue : « Quels clients n’ont pas eu leur entretien cette année ? ». La liste s’affiche et chaque ligne ouvre sa fiche.'],
  ['Il lit les notices', 'La référence d’une pièce, la marche à suivre d’un dépannage : la réponse vient de la notice du fabricant et cite la page.'],
  ['Il range vos prix', 'L’offre de prix d’un fournisseur arrive en PDF. Arpet la lit et met vos articles à jour.'],
  ['Il écrit le premier jet', 'Votre campagne d’e-mails est rédigée. Vous corrigez, puis vous envoyez.'],
]

export const QUESTIONS = [
  [
    'À quels métiers Arpet s’adresse-t-il ?',
    'Arpet s’adresse aux artisans et aux entreprises du bâtiment qui installent, entretiennent et dépannent des équipements : chauffage, climatisation, pompes à chaleur, poêles, photovoltaïque.',
  ],
  [
    'Que contient le socle, et que sont les modules ?',
    'Le socle est toujours inclus : clients et équipements, planning, demandes et devis, chantiers, articles, équipe. S’y ajoutent des modules généraux (entretiens et contrats, communication) et des outils métier (solaire, thermique, climatisation, fumisterie), selon votre activité.',
  ],
  [
    'Arpet fonctionne-t-il sans intelligence artificielle ?',
    'Oui. Clients, planning, devis, chantiers et modules fonctionnent sans IA. L’IA est une option qui s’ajoute à votre abonnement : elle lit les notices et les offres de prix, répond à vos questions et rédige vos e-mails.',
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
    'Oui, par un connecteur. Une entreprise qui utilise Pennylane y retrouve ses clients, ses devis et ses factures d’entretien. Arpet s’utilise aussi sans Pennylane.',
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
