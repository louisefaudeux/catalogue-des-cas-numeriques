import { slugify, type MethodType } from "./taxonomy";
import { deepTypo } from "@/lib/typo";

export interface Lever {
  title: string;
  format?: string;
  environments: string[];
  data?: string;
  kpis?: string[];
  howItWorks: string[];
}

export interface CaseStudy {
  slug: string;
  brand: string;
  anonymous?: boolean;
  partners: string[];
  contributor: string;
  period: string;
  tags: {
    pdvType: string[];
    scale: string;
    pdvCount: string;
    frequency: string;
    frequencyDetail?: string;
    mainKpi: string;
    environments: string[];
    formats: string[];
    dataSources: string[];
    otherSpecified?: Record<string, string>;
  };
  challenge: string;
  context?: { situation?: string; trigger?: string; constraints?: string };
  levers: Lever[];
  adjustments?: string;
  keyFigure?: { value: string; sentence: string; source: string; note?: string };
  results: { value: string; label: string }[];
  otherResults?: string[];
  method: { type: MethodType; detail?: string };
  qualitative?: string[];
  lessons?: string[];
  nextSteps?: string;
  // ratio "auto" : planche de plusieurs créas fournie telle quelle (affichée pleine largeur, sans recadrage).
  creatives: { label: string; ratio: "1:1" | "16:9" | "728:90" | "9:16" | "4:5" | "4:3" | "auto"; src?: string; caption?: string }[];
}

const ids = (...l: string[]) => l.map(slugify);

const raw: CaseStudy[] = [
  // Cas réels uniquement (cas fictifs retirés le 17/11). Source : classeur « Bibliotheque_Cas_Template_DigitPro », version du 17/11/2026 (15 h 40).
  // Seuls les cas dont le contributeur n'a pas nommé l'enseigne sont anonymisés (Azerion, Azira n° 2, Havas, Groupe Parade) ; les autres enseignes sont nommées (validé le 17/11).
  {
    slug: "netto",
    brand: "Netto",
    partners: ["Zenith (agence média)"],
    contributor: "Azira",
    period: "Fil rouge annuel",
    tags: {
      pdvType: ids("GSA"), scale: slugify("National"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("ROI"),
      environments: ids("Display / Programmatique"),
      formats: ids("Mosaïque / flux produits"),
      dataSources: ids("Donnée géolocalisée propriétaire régie"),
    },
    challenge: "Comment mettre en place une stratégie de digitalisation des prospectus en fil rouge efficace ?",
    context: {
      situation: "Embarquer les points de vente dans la digitalisation des prospectus, dans un contexte de stratégie digitale à 360°.",
    },
    levers: [{
      title: "Formats display web et mobile (DCO)",
      format: "Formats display web et mobile mettant en avant une sélection de produits dynamique ainsi que l'adresse du point de vente (DCO).",
      environments: ids("Display / Programmatique"),
      data: "Donnée géolocalisée propriétaire régie",
      kpis: ["CPV", "CPIV", "ROI"],
      howItWorks: [
        "Ciblage des profils les plus pertinents au sein des zones de chalandise de l'enseigne, grâce aux données de déplacement analysées.",
        "Affichage de publicités géolocalisées.",
        "Mesure de la visite en point de vente et calcul du retour sur investissement généré.",
      ],
    }],
    keyFigure: {
      value: "+35 %",
      sentence: "de ROI par rapport à l'année précédente, sur un dispositif en fil rouge couvrant l'intégralité du parc.",
      source: "Azira. Mesure des visites en point de vente avec un groupe de contrôle non exposé.",
    },
    results: [
      { value: "+35 %", label: "de ROI vs N-1" },
      { value: "6 000+", label: "campagnes par an" },
    ],
    method: { type: "control_group", detail: "Mesure des visites en point de vente auprès des profils exposés à la campagne et d'un groupe de contrôle non exposé." },
    qualitative: ["Adhésion des équipes locales au digital."],
    lessons: [
      "La digitalisation du prospectus s'inscrit dans une démarche de transformation digitale.",
      "Une stratégie de fil rouge permet de tirer des enseignements à long terme et d'optimiser la performance.",
    ],
    creatives: [],
  },
  {
    slug: "jardiland",
    brand: "Jardiland",
    partners: ["Cospirit (agence média)", "Okube (mesure)"],
    contributor: "DeepReach",
    period: "Fil rouge",
    tags: {
      pdvType: ids("GSS"), scale: slugify("Multilocal"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"),
      frequencyDetail: "2025 : 1 435 campagnes, 17 opérations",
      mainKpi: slugify("Coût par visite magasin"),
      environments: ids("Social Ads", "Display / Programmatique"),
      formats: ids("Bannière avec redirection vers catalogue enseigne", "Stories / Carrousels / Formats natifs social"),
      dataSources: ids("Donnée géolocalisée propriétaire régie"),
    },
    challenge: "Comment déployer des campagnes drive-to-store avec une granularité et une performance ultra locales ?",
    context: {
      situation: "Les campagnes nationales de digitalisation du catalogue assuraient une couverture large et cohérente du réseau. Des opportunités d'optimisation ont cependant été identifiées afin de mieux prendre en compte le potentiel de chaque point de vente, d'améliorer la précision du ciblage local et de réduire les zones de chevauchement entre magasins. Des campagnes géolocalisées existaient déjà, avec des niveaux de performance variables selon les leviers et les solutions activés, laissant encore des opportunités d'optimisation sur la précision du ciblage et l'efficacité média.",
      trigger: "La volonté d'avoir des indicateurs par magasin afin d'obtenir des résultats au point de vente et d'optimiser les performances locales.",
    },
    levers: [{
      title: "Facebook, Instagram, display programmatique",
      environments: ids("Social Ads", "Display / Programmatique"),
      data: "Géolocalisation hyperlocale, données socio-démographiques",
      howItWorks: [
        "Ciblage géolocalisé par magasin, avec des zones de chalandise définies selon la situation (choix retenu pour Jardiland : l'IRIS).",
        "Maîtrise des zones pour éviter les chevauchements et la déperdition de budget.",
        "Création de packs média mis à la disposition des magasins.",
      ],
    }],
    adjustments: "Au fil des campagnes, les performances des supports et des formats ont été analysées afin d'optimiser le plan média de chaque point de vente (prix, création, zone, plan média), après chaque campagne.",
    keyFigure: {
      value: "−63 %",
      sentence: "de coût par visite en magasin, avec une hausse de 221 % des visites en magasin.",
      source: "DeepReach. Mesure par un tiers mesureur (Okube).",
    },
    results: [
      { value: "−63 %", label: "de coût par visite (CPV)" },
      { value: "+221 %", label: "de visites en magasin" },
      { value: "+36 %", label: "d'impressions vs N-1" },
      { value: "÷ 3", label: "sur le CPM" },
      { value: "× 7", label: "d'audience par rapport au tract, en 2025" },
    ],
    otherResults: ["Forte augmentation des audiences.", "ROAS en forte augmentation dès 2024."],
    method: { type: "third_party", detail: "Mesure réalisée par un tiers mesureur : Okube." },
    creatives: [
      { label: "Carrousel Meta, carte 1", ratio: "9:16", src: "/cases/jardiland/carrousel-meta-1.jpg" },
      { label: "Carrousel Meta, carte 2", ratio: "9:16", src: "/cases/jardiland/carrousel-meta-2.jpg" },
      { label: "Carrousel Meta, carte 3", ratio: "9:16", src: "/cases/jardiland/carrousel-meta-3.jpg" },
      { label: "Display 728×90 (mise en situation)", ratio: "4:3", src: "/cases/jardiland/display-728x90.jpg" },
    ],
  },
  {
    // Azerion. Résultats en attente (demande en cours auprès du contributeur).
    slug: "gsa-display-drive-to-store",
    brand: "Enseigne anonymisée",
    anonymous: true,
    partners: ["Publicis Media (agence média)", "Kairos (mesure)"],
    contributor: "Azerion",
    period: "Fil rouge",
    tags: {
      pdvType: ids("GSA"), scale: slugify("Multilocal"), pdvCount: "1 800 magasins",
      // KPI retenu le 17/11 : coût par visite incrémentale (CPVI), rattaché à « Coût par visite magasin ».
      frequency: slugify("Fil rouge"), mainKpi: slugify("Coût par visite magasin"),
      environments: ids("Display / Programmatique"),
      formats: ids("Bannière avec expérience intégrée", "Bannière avec redirection vers catalogue enseigne"),
      dataSources: ids("Donnée géolocalisée propriétaire régie", "Zones géographiques (IRIS, isochrones, zones de chalandise)"),
    },
    challenge: "Comment générer du trafic en magasin à partir des promotions mises en avant dans les bannières ?",
    context: {
      situation: "Réduction des volumes papier liée au Stop Pub / Oui Pub et hausse des coûts d'impression : créer des campagnes drive-to-store pour générer du trafic en magasin, dans une stratégie multilocale.",
    },
    levers: [{
      title: "Formats display web et mobile (DCO)",
      format: "Formats display web et mobile mettant en avant une sélection de produits dynamique ainsi que l'adresse du point de vente (DCO).",
      environments: ids("Display / Programmatique"),
      data: "Données géolocalisées en isochrone, triangulées domicile, travail et loisirs",
      kpis: ["Coût par visite magasin", "Ventes incrémentales", "ROI", "Coût par visite site", "Reach"],
      howItWorks: ["Ciblage de données hyperlocales en fonction des zones de chalandise validées par le client."],
    }],
    results: [],
    otherResults: ["Résultats chiffrés en attente de confirmation par le contributeur."],
    method: { type: "third_party", detail: "Mesure réalisée via Kairos." },
    lessons: ["Le fil rouge a permis de générer des uplifts en magasin grâce à une optimisation quotidienne des créations et des paramétrages."],
    nextSteps: "Extension du dispositif aux formats social ads à partir de 2027, et déploiement progressif sur le réseau franchisé après validation sur les succursales pilotes.",
    creatives: [],
  },
  {
    // Mobsuccess 1.
    slug: "feu-vert",
    brand: "Feu Vert",
    partners: [],
    contributor: "Mobsuccess",
    period: "Fil rouge annuel depuis 2024",
    tags: {
      pdvType: ids("Autre (préciser)"), scale: slugify("Multilocal"), pdvCount: "330 magasins",
      frequency: slugify("Fil rouge"), mainKpi: slugify("Autre"),
      environments: ids("Agrégateur catalogue", "Social Ads", "Display / Programmatique"),
      formats: ids("Bannière avec redirection vers catalogue enseigne", "Stories / Carrousels / Formats natifs social"),
      dataSources: ids("Zones géographiques (IRIS, isochrones, zones de chalandise)", "Data d'intention"),
      otherSpecified: { pdvType: "Centres auto", mainKpi: "Coût par lecture" },
    },
    challenge: "Comment uniformiser la communication au local d'un réseau national de 330 points de vente fractionné entre succursales et franchisés ?",
    levers: [
      { title: "Meta", environments: ids("Social Ads"), data: "Zones géographiques (IRIS)", kpis: ["Coût par vue catalogue", "Temps passé"], howItWorks: ["Diffusion de l'e-catalogue dans la zone personnalisée de chaque magasin."] },
      { title: "Display", environments: ids("Display / Programmatique"), data: "Zones géographiques (IRIS)", kpis: ["Coût par vue catalogue", "Temps passé"], howItWorks: ["Diffusion de l'e-catalogue dans la zone personnalisée de chaque magasin."] },
      { title: "Demand Gen", environments: ids("Display / Programmatique"), data: "Zones géographiques (IRIS)", kpis: ["Coût par vue catalogue", "Temps passé"], howItWorks: ["Diffusion de l'e-catalogue dans la zone personnalisée de chaque magasin."] },
    ],
    keyFigure: {
      value: "≈ 0,20 €",
      sentence: "de coût par consultation du catalogue, pour un temps passé de 30 à 60 secondes.",
      source: "Mobsuccess. Pas d'élément de comparaison avec le catalogue papier.",
    },
    results: [
      { value: "≈ 0,20 €", label: "de coût par consultation, sur l'ensemble du dispositif" },
      { value: "30 à 60 s", label: "de temps passé sur le catalogue" },
    ],
    method: { type: "campaign_metrics", detail: "Pas d'élément de comparaison avec le catalogue papier." },
    lessons: ["La digitalisation du catalogue peut prendre la forme de kits digitaux proposés via une plateforme de commande, pour rendre les magasins autonomes dans la prise de commande."],
    nextSteps: "Extension du fil rouge pour 2027. Travail sur l'animation commerciale pour augmenter les taux d'adhésion.",
    creatives: [
      { label: "Planche des créas : Meta (post catalogue), Display (300×600 et interstitiel), Demand Gen", ratio: "auto", src: "/cases/feu-vert/creas.jpg" },
    ],
  },
  {
    // Mobsuccess 2. Social Ads coché (levier Meta) : validé le 17/11.
    slug: "carrefour",
    brand: "Carrefour",
    partners: ["Aristid (flux produit)"],
    contributor: "Mobsuccess",
    period: "Fil rouge annuel depuis 2025",
    tags: {
      pdvType: ids("GSA"), scale: slugify("Multilocal"), pdvCount: "57 magasins",
      frequency: slugify("Fil rouge"), frequencyDetail: "1 à 6 opérations hebdomadaires",
      mainKpi: slugify("Reach"),
      environments: ids("Social Ads", "Display / Programmatique", "CTV"),
      formats: ids("Stories / Carrousels / Formats natifs social"),
      dataSources: ids("Zones géographiques (IRIS, isochrones, zones de chalandise)"),
    },
    challenge: "Comment remplacer le prospectus papier et maintenir la performance locale sur des centaines de magasins, avec un haut niveau de personnalisation ?",
    context: { situation: "57 magasins actifs sur 1 à 6 opérations hebdomadaires." },
    levers: [
      { title: "Meta", environments: ids("Social Ads"), data: "Zones géographiques (IRIS)", kpis: ["Reach", "CPM"], howItWorks: ["Budget calibré au magasin et bascule automatique par levier via IA pour assurer le delivery."] },
      { title: "YouTube", environments: ids("Display / Programmatique"), data: "Zones géographiques (IRIS)", kpis: ["Reach", "CPM"], howItWorks: ["Budget calibré au magasin et bascule automatique par levier via IA pour assurer le delivery."] },
      { title: "CTV", environments: ids("CTV"), data: "Zones géographiques (IRIS)", kpis: ["Reach", "CPM"], howItWorks: ["Budget calibré au magasin et bascule automatique par levier via IA pour assurer le delivery."] },
    ],
    keyFigure: {
      value: "1,5 à 2 M",
      sentence: "de personnes touchées par opération hebdomadaire sur Meta, contre 350 à 800 K sur YouTube et 140 à 200 K sur CTV.",
      source: "Mobsuccess.",
    },
    results: [
      { value: "1,5 à 2 M", label: "de personnes touchées par opération hebdomadaire, sur Meta" },
      { value: "350 à 800 K", label: "de personnes touchées par opération hebdomadaire, sur YouTube" },
      { value: "140 à 200 K", label: "de personnes touchées par opération hebdomadaire, sur CTV" },
    ],
    method: { type: "campaign_metrics" },
    lessons: ["La partie créative peut s'avérer complexe et nécessite une véritable expertise en fonction des leviers activés."],
    nextSteps: "Extension du fil rouge pour 2027 en cours de confirmation.",
    creatives: [
      { label: "Planche des créas : Meta (carrousel), YouTube (vidéo 16:9), CTV (spot TV)", ratio: "auto", src: "/cases/carrefour/creas.jpg" },
    ],
  },
  {
    // Mobsuccess 3.
    slug: "but",
    brand: "BUT",
    partners: ["Adsquare (mesure)"],
    contributor: "Mobsuccess",
    period: "Du 24 septembre au 28 octobre 2024",
    tags: {
      pdvType: ids("GSS"), scale: slugify("Multilocal"), pdvCount: "Intégralité du parc",
      frequency: slugify("Opération ponctuelle"), mainKpi: slugify("Reach"),
      environments: ids("Site/App Enseigne", "Agrégateur catalogue", "Social Ads", "Display / Programmatique"),
      formats: ids("Liseuse / catalogue feuilletable hébergé sur site/app enseigne"),
      dataSources: ids("Donnée géolocalisée propriétaire régie", "Zones géographiques (IRIS, isochrones, zones de chalandise)", "Data d'intention"),
    },
    challenge: "Comment compenser 85 % de la contactabilité papier et générer du trafic en magasin sur une opération menée sans distribution de prospectus ?",
    context: {
      situation: "BUT recherche une alternative comparable à la performance des prospectus papier. Le sujet est devenu un enjeu sociétal, avec une forte augmentation du prix du papier liée à l'inflation. Il s'agit de la première opération But Cuisines menée sans distribution de prospectus. Objectifs de l'opération : compenser 85 % de la contactabilité papier ; assurer la visibilité et la consultation des offres But Cuisines sur les zones dédiées via le catalogue ; générer du trafic en magasin.",
    },
    levers: [
      { title: "Meta", environments: ids("Social Ads"), data: "Intentionnistes cuisines et zone IRIS", kpis: ["CPC : 0,36 €"], howItWorks: [] },
      { title: "Display", environments: ids("Display / Programmatique"), data: "Visiteurs de cuisinistes concurrents et zone IRIS", kpis: ["CPC : 0,77 €"], howItWorks: [] },
      { title: "Demand Gen", environments: ids("Display / Programmatique"), data: "Intentionnistes cuisines et zone IRIS", kpis: ["CPC : 0,09 €"], howItWorks: [] },
      { title: "Agrégateurs", environments: ids("Agrégateur catalogue"), data: "Appétants catalogues et zone IRIS", kpis: ["CPC : 0,09 €"], howItWorks: [] },
    ],
    keyFigure: {
      value: "× 1,51",
      sentence: "le reach du catalogue papier, avec un coût par clic et un coût par lecture inférieurs à ceux du papier.",
      source: "Mobsuccess. Comparaison avec le catalogue papier ; visites mesurées par un tiers mesureur (Adsquare).",
    },
    results: [
      { value: "× 1,51", label: "le reach du catalogue papier" },
      { value: "−0,05 €", label: "de coût par clic par rapport au catalogue papier" },
      { value: "−1,00 €", label: "de coût par lecture par rapport au catalogue papier" },
      { value: "0,97 €", label: "de coût par visite en magasin, mesuré par un tiers" },
      { value: "+119 %", label: "d'uplift de visites en magasin, mesuré par un tiers" },
    ],
    method: {
      type: "third_party",
      detail: "Coût par visite et uplift de visites mesurés par un tiers mesureur indépendant, Adsquare. Reach, coût par clic et coût par lecture comparés au catalogue papier.",
    },
    lessons: ["L'approche omnicanale est clé pour maximiser l'impact d'un point de vente dans sa zone de chalandise. Ce cas montre la capacité à activer et centraliser plusieurs leviers pour chaque magasin au sein d'une même campagne (Meta, Display, Google, agrégateurs)."],
    creatives: [
      { label: "Planche des créas : Meta (vidéo), Display (MPU 300×250 et interstitiel)", ratio: "auto", src: "/cases/but/creas.jpg" },
    ],
  },
  {
    // Mobsuccess 4. « Trafic en dépôts » : terme de l'enseigne, conservé (17/11).
    slug: "brico-depot",
    brand: "Brico Dépôt",
    partners: ["Adsquare (mesure)"],
    contributor: "Mobsuccess",
    period: "Semaine 9, 2025",
    tags: {
      pdvType: ids("GSS"), scale: slugify("Multilocal"), pdvCount: "122 magasins",
      frequency: slugify("Opération ponctuelle"), mainKpi: slugify("Coût par visite magasin"),
      environments: ids("Site/App Enseigne", "Social Ads"),
      formats: ids("Liseuse / catalogue feuilletable hébergé sur site/app enseigne", "Bannière avec redirection vers catalogue enseigne"),
      dataSources: ids("Donnée géolocalisée propriétaire régie", "Zones géographiques (IRIS, isochrones, zones de chalandise)", "Data d'intention"),
    },
    challenge: "Comment améliorer la visibilité et la consultation des offres relayées via le catalogue sur les zones dédiées, et générer du trafic en dépôts en s'appuyant sur un mix média par magasin, piloté directement par une IA propriétaire ?",
    levers: [{
      title: "Meta",
      environments: ids("Social Ads"),
      data: "Intentionnistes bricolage (magasins de bricolage, magasins de jardinage, bricolage, propriétaires), lookalike, broad, zones IRIS",
      kpis: ["Visites", "CPV"],
      howItWorks: [],
    }],
    keyFigure: {
      value: "150 000",
      sentence: "visites en magasin mesurées, pour un coût par visite de 0,54 €.",
      source: "Mobsuccess. Mesure par un tiers mesureur indépendant (Adsquare).",
    },
    results: [
      { value: "150 000", label: "visites mesurées en magasin" },
      { value: "0,54 €", label: "de coût par visite en magasin" },
      { value: "+63 %", label: "de taux de clics par rapport à une campagne sans IA" },
      { value: "−28 %", label: "de coût par clic" },
      { value: "−69 %", label: "de coût par consultation" },
      { value: "+15 000", label: "ajouts au panier" },
    ],
    method: {
      type: "third_party",
      detail: "Visites en magasin mesurées par un tiers mesureur indépendant, Adsquare.",
    },
    lessons: ["Le media trading et l'implémentation d'agents IA performants sont clés pour atteindre les meilleures performances possibles dans le pilotage des campagnes."],
    creatives: [
      { label: "Planche des créas : Meta, trois vidéos produits (abri, perceuse, tondeuse)", ratio: "auto", src: "/cases/brico-depot/creas.jpg" },
    ],
  },
  {
    // Nanotera. Rédaction du contributeur conservée telle quelle (17/11), sauf l'enjeu (titre) reformulé.
    // Nanotera en apporteur uniquement, pas en partenaire (17/11).
    slug: "cooperative-u",
    brand: "Coopérative U",
    partners: [],
    contributor: "Nanotera",
    period: "Menu traiteur fin d'année 2025",
    tags: {
      pdvType: ids("GSA"), scale: slugify("Multilocal"), pdvCount: "368 magasins - Région Ouest",
      frequency: slugify("Opération ponctuelle"), frequencyDetail: "Annuelle",
      mainKpi: slugify("Ventes incrémentales"),
      environments: [
        ...ids("Site/App Enseigne", "WhatsApp/Messenger/RCS", "Emailing", "Page Social (fb)"),
        ...ids("Bases Partenaires (campagnes CRM sur bases tierces opt-in)"),
        ...ids("Social Ads", "Display / Programmatique", "Search"),
        "paid-autre",
      ],
      formats: ids(
        "Liseuse / catalogue feuilletable hébergé sur site/app enseigne",
        "Bannière avec redirection vers catalogue enseigne",
        "Stories / Carrousels / Formats natifs social",
        "Catalogue intégré liste de courses",
      ),
      dataSources: ids("Flux produit (PIM / DAM / ERP)", "Zones géographiques (IRIS, isochrones, zones de chalandise)", "CRM / Programme de fidélité enseigne"),
      otherSpecified: { environments: "Webpush notification" },
    },
    challenge: "Comment augmenter les commandes du menu traiteur de fin d'année sur le site de l'enseigne ?",
    context: { situation: "Opération récurrente de fin d'année avec dispositif régional pour 1/3 du parc magasins (630 magasins)." },
    levers: [
      {
        title: "Meta (Facebook, Instagram) : 5 carrousels, 3 vidéos",
        environments: ids("Social Ads"),
        data: "Géolocalisation à l'IRIS",
        kpis: ["Impression", "Couverture", "Clic", "Répétition", "CTR", "CPM"],
        howItWorks: ["Capitaliser sur le comportement d'achat sur les réseaux sociaux ainsi que sur la géolocalisation des réseaux sociaux."],
      },
      {
        title: "Display : 9 bannières HTML5",
        environments: ids("Display / Programmatique"),
        data: "Géolocalisation à l'IRIS",
        kpis: ["Impression", "Couverture", "Clic", "Répétition", "CTR", "CPM"],
        howItWorks: ["Capitaliser sur la géolocalisation."],
      },
      {
        title: "Webpush notification : 15 bannières différentes",
        environments: ["paid-autre"],
        data: "Géolocalisation au code postal",
        kpis: ["Envoi", "Ouverture", "Clic", "Taux d'ouverture", "Taux de clic"],
        howItWorks: ["Capitaliser sur la qualité de la base de contacts et la géolocalisation."],
      },
      {
        title: "Google Performance Max : 12 bannières, 2 vidéos",
        environments: ids("Search"),
        data: "Géolocalisation au code postal et comportement de l'utilisateur",
        kpis: ["Impression", "Clic", "Taux de clic", "Conversion"],
        howItWorks: ["Capitaliser sur le comportement de l'utilisateur dans l'environnement Google ainsi que sur la géolocalisation."],
      },
    ],
    adjustments: "Tout est optimisé en direct en fonction de la diffusion.",
    keyFigure: {
      value: "4 000 000",
      sentence: "d'impressions et 2 millions de personnes touchées.",
      source: "Nanotera. Tracking campagne et site, nombre de commandes.",
    },
    results: [
      { value: "4 000 000", label: "d'impressions" },
      { value: "2 millions", label: "de personnes touchées" },
    ],
    method: { type: "campaign_metrics", detail: "Tracking campagne + site et nombre de commandes." },
    qualitative: ["Opération 2025 dont les résultats quantitatifs et les retours PDV sont très positifs, ce qui conduit à renouveler le dispositif cette année (+ de 45 000 commandes web en complément des commandes instore)."],
    lessons: ["Le mix média est une solution optimisée pour diffuser l'offre promo : cela permet d'allier couverture, impression et clic en fonction des canaux activés → optimisation budget."],
    nextSteps: "Optimisation et ajout de nouveaux canaux et formats à l'édition 2026.",
    creatives: [],
  },
  {
    // Aristid (classeur du 18/11). Enjeu non renseigné par le contributeur : titre proposé.
    // Les colonnes LEVIER décrivent les trois phases du projet (pas des leviers média) : un levier par colonne,
    // titres tels que saisis ; les lignes data et KPI contenant des phrases, elles sont reprises dans « Fonctionnement ».
    slug: "rona",
    brand: "RONA",
    partners: [],
    contributor: "Aristid",
    period: "Printemps 2026",
    tags: {
      pdvType: ids("GSS"), scale: slugify("National"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("ROI"),
      environments: [
        ...ids("Site/App Enseigne", "WhatsApp/Messenger/RCS", "Emailing", "Page Social (fb)"),
        ...ids("Agrégateur catalogue"),
        ...ids("Social Ads", "Display / Programmatique"),
      ],
      formats: ids(
        "Liseuse / catalogue feuilletable hébergé sur agrégateur",
        "Liseuse / catalogue feuilletable hébergé sur site/app enseigne",
        "Mosaïque / flux produits",
        "Stories / Carrousels / Formats natifs social",
        "Catalogue intégré liste de courses",
        "Catalogue shoppable avec ajout panier",
      ),
      dataSources: ids("Flux produit (PIM / DAM / ERP)", "Zones géographiques (IRIS, isochrones, zones de chalandise)"),
    },
    challenge: "Comment automatiser la production de promotions localisées sur un réseau national de plus de 400 magasins ?",
    context: {
      situation: "Il y a deux ans, RONA a constaté que la complexité de ses opérations promotionnelles avait atteint un seuil critique. Avec plus de 400 magasins, plusieurs formats de points de vente, plus de 20 zones tarifaires et des communications bilingues à travers le Canada, la gestion manuelle des promotions n'était plus viable. Pour accompagner sa transformation, RONA a choisi Aristid, à l'issue d'un audit complet, afin de moderniser ses opérations promotionnelles, d'automatiser l'exécution à grande échelle et de construire les fondations d'un marketing retail de nouvelle génération.",
    },
    levers: [
      {
        title: "Construire des fondations solides",
        environments: [],
        howItWorks: ["Avant d'introduire de nouvelles technologies, RONA a concentré ses efforts sur la préparation de ses équipes, de ses processus et de son organisation. Ensemble, RONA et Aristid ont défini une feuille de route de transformation visant à simplifier les workflows, améliorer la qualité des données et mettre en place les fondations opérationnelles nécessaires à l'automatisation de la production promotionnelle à grande échelle."],
      },
      {
        title: "Automatiser l'exécution promotionnelle",
        environments: [],
        howItWorks: [
          "Le déploiement de la plateforme Aristid a permis à RONA d'automatiser la production de ses circulaires promotionnelles et de ses supports de communication magasin à travers des dizaines de versions localisées.",
          "Le délai de production est passé de 15 semaines à seulement 2 semaines, tandis que près de 50 % d'économies opérationnelles ont été réalisées.",
          "Plus important encore, cette nouvelle plateforme a donné à RONA la capacité de gérer une complexité promotionnelle croissante sans augmenter la charge de travail des équipes.",
        ],
      },
      {
        title: "Déployer des promotions locales pertinentes partout au Canada",
        environments: [],
        howItWorks: [
          "Aujourd'hui, RONA est capable d'exécuter des promotions fortement localisées à travers l'ensemble de son réseau.",
          "Déploiement dans plus de 20 zones tarifaires et plus de 40 variantes promotionnelles.",
          "Les équipes magasins et les adhérents bénéficient désormais de promotions adaptées aux contextes locaux, permettant de proposer les bons produits, au bon prix et au bon endroit. Grâce à ces fondations solides, RONA est désormais prête à accélérer la personnalisation de ses actions marketing et l'utilisation de l'intelligence artificielle.",
        ],
      },
    ],
    keyFigure: {
      value: "× 7,5",
      sentence: "plus rapide : le délai de production passe de 15 à 2 semaines, pour accélérer la mise en marché des promotions.",
      source: "Aristid. Chiffres cités par le VP des opérations marketing de RONA lors de la conférence RCC.",
    },
    results: [
      { value: "× 7,5", label: "plus rapide : délai de production réduit de 15 à 2 semaines" },
      { value: "−50 %", label: "de coûts opérationnels" },
    ],
    method: { type: "simple_comparison", detail: "Chiffres cités par le VP des opérations marketing de RONA lors de la conférence RCC (l'équivalent canadien de la NRF)." },
    nextSteps: "Accélérer la personnalisation grâce à l'IA et à Meta : l'enseigne mise sur la puissance combinée d'Aristid et de Meta pour déployer des campagnes promotionnelles hautement personnalisées.",
    creatives: [
      { label: "Circulaires promotionnelles localisées", ratio: "auto", src: "/cases/rona/circulaires.jpg" },
      { label: "Déclinaisons sur les supports numériques et en magasin", ratio: "auto", src: "/cases/rona/declinaisons.jpg" },
    ],
  },
  {
    // Azira, cas anonymisé (classeur du 9/12). Leviers 1 et 2 = colonnes 1 et 2 (validé le 9/12).
    // Colonne 3 (seulement « Flux produit » en data) : traitement en attente du contributeur, non affichée ; le flux produit reste dans les tags.
    slug: "gsa-promotions-rayons-fil-rouge",
    brand: "Enseigne anonymisée",
    anonymous: true,
    partners: [],
    contributor: "Azira",
    period: "Fil rouge mensuel",
    tags: {
      pdvType: ids("GSA"), scale: slugify("National"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("Reach"),
      environments: ids("Display / Programmatique"),
      formats: ids("Bannière avec redirection vers catalogue enseigne"),
      dataSources: ids("Flux produit (PIM / DAM / ERP)", "Donnée géolocalisée propriétaire régie", "Zones géographiques (IRIS, isochrones, zones de chalandise)"),
    },
    challenge: "Comment valoriser auprès du plus grand nombre les promotions commerciales de plusieurs rayons, pour l'ensemble du parc, semaine après semaine ?",
    context: {
      situation: "L'enseigne souhaitait relayer un dispositif déjà présent sur le social : promouvoir chaque semaine les produits de ses rayons partenaires (boucherie, poissonnerie, épicerie, etc.) afin de toucher un grand nombre de consommateurs et de générer des visites en magasin.",
    },
    levers: [
      {
        title: "Formats pavé et interstitiel en display mobile",
        environments: ids("Display / Programmatique"),
        data: "Donnée géolocalisée propriétaire",
        kpis: ["Reach", "Impressions", "CTR", "Trafic en magasin", "CPV", "CPIV"],
        howItWorks: ["Ciblage des profils les plus pertinents au sein des zones de chalandise des magasins concernés (25 ans et plus, CSP+)."],
      },
      {
        title: "Produit en promotion par rayon et CTA vers le site de l'enseigne",
        format: "Produit mis en avant avec une promotion ponctuelle par rayon ; CTA pour consulter toutes les offres disponibles sur le site de l'enseigne.",
        environments: ids("Display / Programmatique"),
        data: "Zones isochrones : 20 minutes maximum autour des magasins en zone rurale, 15 minutes maximum en zone périurbaine",
        howItWorks: ["Optimisation en continu de la campagne en fonction des performances."],
      },
    ],
    keyFigure: {
      value: "6,9 M",
      sentence: "d'impressions par mois en moyenne sur les six premiers mois, pour un CTR moyen de 0,8 %.",
      source: "Azira. Reportings hebdomadaires et mensuels de la campagne.",
    },
    results: [
      { value: "6,9 M", label: "d'impressions par mois en moyenne (six premiers mois)" },
      { value: "0,8 %", label: "de CTR moyen par mois (six premiers mois)" },
      { value: "0,96 %", label: "de CTR sur la campagne de février (6,6 M d'impressions)" },
    ],
    method: { type: "campaign_metrics", detail: "Reportings personnalisés par semaine et par mois avec différents KPI. Mesure des visites par un tiers mesureur partenaire." },
    creatives: [],
  },
  {
    // Havas, cas anonymisé (classeur du 9/12). Havas, apporteur, n'est pas répété en partenaire (même règle que Nanotera).
    slug: "gss-compensation-catalogues-papier",
    brand: "Enseigne anonymisée",
    anonymous: true,
    partners: [],
    contributor: "Havas",
    period: "Octobre 2024",
    tags: {
      pdvType: ids("GSS"), scale: slugify("Multilocal"), pdvCount: "30 % du parc",
      frequency: slugify("Opération ponctuelle"), mainKpi: slugify("Reach"),
      environments: ids("Display / Programmatique"),
      formats: ids("Bannière avec redirection vers catalogue enseigne"),
      dataSources: ids("Zones géographiques (IRIS, isochrones, zones de chalandise)"),
    },
    challenge: "Comment compenser en digital la réduction des catalogues papier ?",
    context: {
      situation: "Mesure de l'appétence catalogue de la cible sur chaque bassin de vie. Affectation des exemplaires en fonction de l'appétence catalogue sur le bassin.",
    },
    levers: [{
      title: "Formats display web et mobile (DCO)",
      format: "Formats display web et mobile mettant en avant une sélection de produits dynamique ainsi que l'adresse du point de vente (DCO).",
      environments: ids("Display / Programmatique"),
      data: "Donnée géolocalisée IRIS France Pub",
      kpis: ["Couverture", "Répétition"],
      howItWorks: [
        "Affichage de publicités géolocalisées.",
        "Surpression digitale pour compenser la réduction de catalogues sur les bassins concernés.",
        "Mesure des sorties de caisse et calcul du retour sur investissement généré.",
      ],
    }],
    keyFigure: {
      value: "+20 %",
      sentence: "de tickets de caisse sur la première semaine, avec 30 % de changement d'adresses de distribution à budget constant.",
      source: "Havas. Mesure des sorties de caisse.",
    },
    results: [
      { value: "+20 %", label: "de tickets de caisse sur la première semaine" },
      { value: "30 %", label: "de changement d'adresses de distribution, à budget constant" },
    ],
    method: { type: "simple_comparison", detail: "Mesure des sorties de caisse sur la première semaine. Création d'un schéma directeur de distribution pour une campagne type." },
    lessons: ["Surpression digitale pour compenser la réduction de catalogues sur les bassins concernés."],
    nextSteps: "Création de nouveaux schémas directeurs sur des thématiques spécifiques (décoration…).",
    creatives: [],
  },
  {
    // Promotons pour Coopérative U (classeur du 9/12). Enjeu rédigé comme un objectif : titre proposé, objectif repris dans le contexte.
    // Trois KPI principaux cochés : coût par visite magasin retenu (objectif de trafic en magasin). Colonne 3 : seul le KPI
    // « Visites en magasins » est renseigné, rattaché au levier display (retargeting vers le magasin, mesuré par Okube).
    slug: "cooperative-u-promotons",
    brand: "Coopérative U",
    partners: ["Okube (mesure)"],
    contributor: "Promotons",
    period: "Fil rouge 2026",
    tags: {
      pdvType: ids("GSA"), scale: slugify("Multilocal"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("Coût par visite magasin"),
      environments: [...ids("Agrégateur catalogue"), ...ids("Display / Programmatique")],
      formats: ids(
        "Liseuse / catalogue feuilletable hébergé sur agrégateur",
        "Bannière avec expérience intégrée",
        "Bannière avec redirection vers catalogue agrégateur",
      ),
      dataSources: ids(
        "Flux produit (PIM / DAM / ERP)",
        "Donnée géolocalisée propriétaire régie",
        "Zones géographiques (IRIS, isochrones, zones de chalandise)",
        "Data shopper 1st party agrégateur",
        "Data d'intention",
      ),
    },
    challenge: "Comment passer de la consultation du catalogue à la génération de trafic en magasin ?",
    context: {
      situation: "Au début de la relation, l'objectif était de faire lire le catalogue sur des plateformes comme Promoaccro. Par la suite, la question s'est posée de la manière de mesurer et d'améliorer les performances de génération de trafic en magasin : l'objectif est passé de la maximisation du volume de consultations à la génération de trafic en magasin. L'objectif est double : exposer les opérations de Coopérative U auprès d'une audience intentionniste en phase de préparation d'achat, puis recibler ces mêmes utilisateurs en display afin d'avoir suffisamment de points de contact pour générer une visite en magasin, mesurée par Okube.",
    },
    levers: [
      {
        title: "Formats display",
        environments: ids("Display / Programmatique"),
        data: "Data shopper 1st party agrégateur",
        kpis: ["Reach", "Visites en magasin"],
        howItWorks: ["Promotons capitalise sur sa donnée géolocalisée propriétaire pour identifier les profils les plus pertinents autour de chaque point de vente de l'enseigne. Le studio créatif produit chaque semaine des bannières reprenant les codes visuels du catalogue papier, géocontextualisées avec l'adresse du point de vente de référence."],
      },
      {
        title: "Format catalogue PDF",
        environments: ids("Agrégateur catalogue"),
        kpis: ["Consultations"],
        howItWorks: [],
      },
    ],
    adjustments: "Les KPI et l'objectif principal ont évolué : d'un volume de consultations à une analyse de l'impact sur le trafic en magasin.",
    keyFigure: {
      value: "0,22 €",
      sentence: "de coût par visite en magasin en moyenne, avec un uplift moyen de 26 % entre population exposée et non exposée.",
      source: "Promotons. Visites mesurées par un tiers mesureur (Okube), exposés vs non exposés.",
    },
    results: [
      { value: "0,22 €", label: "de coût par visite en magasin en moyenne" },
      { value: "+26 %", label: "d'uplift moyen, population exposée vs non exposée" },
      { value: "× 4", label: "de shoppers consultant les opérations en un an" },
      { value: "1 min 58", label: "passées en moyenne sur un catalogue" },
      { value: "40 %", label: "d'un catalogue lu en moyenne" },
    ],
    // Base de l'uplift précisée par le contributeur le 9/12 : exposés vs non exposés ; méthode laissée en « mesureur tiers » (choix du 9/12).
    method: { type: "third_party", detail: "Visites en magasin mesurées par un tiers mesureur (Okube), en comparant une population exposée à la campagne à une population non exposée." },
    nextSteps: "Analyser l'impact sur les performances en fonction des typologies de promotions et de produits affichés dans les créas. Analyser aussi les formats les plus contributeurs à la génération de trafic en magasin.",
    creatives: [],
  },
  {
    // Groupe Parade, cas anonymisé (classeur reçu le 15/12). Titre proposé à partir de l'enjeu saisi (« Comment valoriser une offre
    // commerciale à travers un nouveau canal de communication ? »). Deux KPI principaux cochés (CTR, Reach) : CTR retenu, seul KPI
    // assorti d'un résultat. Nombre de PDV non coché. « Site/App Enseigne » ajouté aux environnements pour le levier 2 (liseuse
    // sur le site de l'enseigne, format coché par le contributeur). L'A/B test porte sur les redirections et ses résultats ne sont
    // pas fournis : les taux remontés sont des indicateurs de campagne.
    slug: "gsa-carrousel-rcs-noel",
    brand: "Enseigne anonymisée",
    anonymous: true,
    partners: [],
    contributor: "Groupe Parade",
    period: "Noël 2026 (lancement le 26 octobre)",
    tags: {
      pdvType: ids("GSA"), scale: slugify("Multilocal"), pdvCount: "Non précisé",
      frequency: slugify("Opération ponctuelle"), mainKpi: slugify("CTR"),
      environments: ids("Site/App Enseigne", "WhatsApp/Messenger/RCS"),
      formats: ids("Liseuse / catalogue feuilletable hébergé sur site/app enseigne"),
      dataSources: ids("Flux produit (PIM / DAM / ERP)", "CRM / Programme de fidélité enseigne"),
    },
    challenge: "Comment valoriser les offres du catalogue de Noël à travers un nouveau canal de communication, le RCS ?",
    context: {
      situation: "Émerger auprès des clients via un nouveau canal de communication, le RCS, sur le temps fort Noël, pour promouvoir les offres de la période.",
    },
    levers: [
      {
        title: "Carrousel RCS",
        environments: ids("WhatsApp/Messenger/RCS"),
        data: "CRM / Programme de fidélité de l'enseigne",
        kpis: ["Taux d'ouverture", "CTR"],
        howItWorks: ["Ciblage de données CRM sur des clients acheteurs au Noël précédent et sur des clients non acheteurs au Noël précédent."],
      },
      {
        title: "Liseuse catalogue sur le site de l'enseigne",
        environments: ids("Site/App Enseigne"),
        data: "Flux produits",
        kpis: ["Nombre de visiteurs uniques", "Nombre de visiteurs engagés", "Nombre de clics sur les pages", "Taux de rebond"],
        howItWorks: ["Liseuse activée en fonction du ciblage."],
      },
    ],
    keyFigure: {
      value: "91,3 %",
      sentence: "de taux d'ouverture des messages RCS, pour un taux de clic de 11 %.",
      source: "Groupe Parade. Indicateurs de campagne.",
    },
    results: [
      { value: "91,3 %", label: "de taux d'ouverture" },
      { value: "11 %", label: "de taux de clic" },
    ],
    method: { type: "campaign_metrics", detail: "Mise en place d'un A/B test pour évaluer la pertinence des redirections." },
    creatives: [],
  },
  {
    // Fidme pour Coopérative U (classeur reçu le 15/12). KPI principal « Autre » : nombre de consultations et temps passé (sans chiffre
    // fourni). Leviers 1 et 3 saisis « Owned » : ils se déroulent dans l'application Fidme, d'où le badge « Agrégateur catalogue ».
    // « Display / Programmatique » coché sans levier correspondant : laissé tel que coché. Bases précisées par Fidme le 16/12 : visites vs période sans campagne ; ouvertures de cartes vs période avant campagne et même période N-1.
    // Planche des créas : nom, numéro et code-barres de la carte U masqués (données personnelles).
    slug: "cooperative-u-fidme",
    brand: "Coopérative U",
    partners: [],
    contributor: "Fidme",
    period: "Fil rouge 2025",
    tags: {
      pdvType: ids("GSA"), scale: slugify("National"), pdvCount: "70 % du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("Autre"),
      environments: ids("Agrégateur catalogue", "Display / Programmatique"),
      formats: ids(
        "Liseuse / catalogue feuilletable hébergé sur agrégateur",
        "Bannière avec redirection vers catalogue agrégateur",
        "Catalogue intégré liste de courses",
      ),
      dataSources: ids("Donnée géolocalisée propriétaire régie", "CRM / Programme de fidélité enseigne", "Data shopper 1st party agrégateur"),
      otherSpecified: { mainKpi: "Nombre de consultations et temps passé" },
    },
    challenge: "Comment médiatiser le catalogue digital au bon moment du parcours d'achat, afin de créer du trafic en points de vente ?",
    context: {
      situation: "Catalogue papier hebdomadaire comme levier principal, sous pression Stop Pub / OuiPub.",
      trigger: "Montée en puissance du Stop Pub / OuiPub : nécessité de trouver une alternative digitale au prospectus.",
      constraints: "Garantir une diffusion autour des magasins sélectionnés.",
    },
    levers: [
      {
        title: "Ciblage fidélité / ciblage recrutement + géoloc PDV",
        format: "Push aux encartés ou non encartés sur la zone.",
        environments: ids("Agrégateur catalogue"),
        data: "Data shopper 1st party Fidme",
        kpis: ["Visites magasin"],
        howItWorks: ["Pushs sponsorisés géociblés sur les zones de chalandise des magasins."],
      },
      {
        title: "Catalogue digital par magasin en avant-première",
        environments: ids("Agrégateur catalogue"),
        data: "Data 1st party Fidme + sélection magasin préféré",
        kpis: ["Lecture catalogues et temps passé"],
        howItWorks: ["Consultation en avant-première des offres du magasin préféré. Personnalisation à l'échelle d'un encarté et/ou du PDV."],
      },
      {
        title: "Intégration liste de courses + carte fidélité + onglet catalogues + espace dédié à l'enseigne",
        environments: ids("Agrégateur catalogue"),
        data: "Données comportementales d'achat + carte fidélité + recrutement autour des zones de chalandise",
        kpis: ["Ouvertures cartes Fid U"],
        howItWorks: ["Détection automatique des promos catalogue dans la liste de courses (Fidme Courses) + créditement fidélité en caisse."],
      },
    ],
    keyFigure: {
      value: "+14 %",
      sentence: "de visites en magasin par rapport à la période sans campagne, sur 70 % du parc et sur un an.",
      source: "Fidme. Données app Fidme et Fidme Courses (SDK propriétaire).",
    },
    results: [
      { value: "+14 %", label: "de visites en magasin" },
      { value: "+13 %", label: "d'ouvertures de cartes Fid U" },
    ],
    method: { type: "simple_comparison", detail: "Données app Fidme et Fidme Courses (SDK propriétaire). Visites en magasin comparées à la période sans campagne ; ouvertures de cartes comparées à la période précédant la campagne et à la même période de l'année précédente (notamment pour Noël). Périmètre : 70 % du parc, sur un an. Comparatif vs catalogue papier non disponible." },
    nextSteps: "Installer un mesureur tiers pour appuyer la performance de l'appli sur les visites en magasin auprès du réseau.",
    creatives: [
      { label: "Planche des créas : pop-up, notification push, bannière et espace prospectus Fidme Courses, catalogue par point de vente, bannière sous carte U", ratio: "auto", src: "/cases/cooperative-u-fidme/creas.jpg" },
    ],
  },
  {
    // Fidme pour JouéClub (classeur reçu le 15/12). Mêmes lectures que le cas Coopérative U (KPI « Autre » sans chiffre, leviers dans
    // l'application Fidme). Situation de départ saisie « catalogue papier hebdomadaire » (texte repris du cas Coopérative U) :
    // « hebdomadaire » retiré en attendant la confirmation du contributeur. « JC » écrit en toutes lettres. « (KPI à compléter) » retiré.
    // Planche des créas : nom du titulaire de la carte masqué.
    slug: "joueclub",
    brand: "JouéClub",
    partners: [],
    contributor: "Fidme",
    period: "Fil rouge 2025",
    tags: {
      pdvType: ids("GSS"), scale: slugify("National"), pdvCount: "Intégralité du parc",
      frequency: slugify("Fil rouge"), mainKpi: slugify("Autre"),
      environments: ids("Agrégateur catalogue", "Display / Programmatique"),
      formats: ids("Liseuse / catalogue feuilletable hébergé sur agrégateur", "Bannière avec redirection vers catalogue agrégateur"),
      dataSources: ids("Donnée géolocalisée propriétaire régie", "Data shopper 1st party agrégateur"),
      otherSpecified: { mainKpi: "Nombre de consultations et temps passé" },
    },
    challenge: "Comment atteindre les bonnes audiences shoppers et générer du trafic en magasin via le catalogue digital ?",
    context: {
      situation: "Catalogue papier comme levier principal, sous pression Stop Pub / OuiPub.",
      trigger: "Montée en puissance du Stop Pub / OuiPub : nécessité de trouver une alternative digitale au prospectus.",
    },
    levers: [
      {
        title: "Ciblage national 1st party Fidme (fidélité et recrutement)",
        environments: ids("Agrégateur catalogue"),
        data: "Data shopper 1st party Fidme",
        kpis: ["Nouvelles cartes JouéClub ajoutées"],
        howItWorks: ["Pushs sponsorisés saisonniers ciblés selon le profil JouéClub."],
      },
      {
        title: "Catalogue digital par PDV + alertes promos",
        environments: ids("Agrégateur catalogue"),
        data: "Sélection magasin préféré",
        kpis: ["Lecture catalogue"],
        howItWorks: ["Consultation du catalogue du magasin préféré sélectionné en amont + alertes à chaque sortie de catalogue."],
      },
      {
        title: "Carte de fidélité digitalisée + onglet catalogues + espace dédié à l'enseigne",
        environments: ids("Agrégateur catalogue"),
        data: "Carte de fidélité JouéClub + recrutement autour des zones",
        kpis: ["Ouvertures cartes JouéClub", "Rétention à 1 mois"],
        howItWorks: ["Créditement du programme fidélité en caisse + catalogues accessibles sous la carte pour maintenir le lien avec l'enseigne."],
      },
    ],
    keyFigure: {
      value: "+50 %",
      sentence: "de nouvelles cartes JouéClub ajoutées par mois, sur l'intégralité du parc, par rapport à l'année précédente.",
      source: "Fidme. Comparatif annuel vs N-1.",
    },
    results: [
      { value: "+50 %", label: "de nouvelles cartes JouéClub ajoutées par mois" },
      { value: "+10 %", label: "d'ouvertures de cartes JouéClub" },
      { value: "+11 %", label: "d'utilisateurs de cartes concurrentes" },
      { value: "40,75 %", label: "de rétention à 1 mois" },
    ],
    method: { type: "simple_comparison", detail: "Comparatif annuel vs N-1, mesuré avec le SDK propriétaire de Fidme. Ouvertures de cartes comparées à la période précédant la campagne et à la même période de l'année précédente (notamment pour Noël). Périmètre : intégralité du parc, sur un an. Comparatif vs catalogue papier non disponible." },
    creatives: [
      { label: "Planche des créas : bannière home page, onglet Promotions, espace enseigne, bannière sous carte de fidélité, catalogue", ratio: "auto", src: "/cases/joueclub/creas.jpg" },
    ],
  },
];

export const CASES: CaseStudy[] = deepTypo(raw);
export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
export const displayBrand = (c: CaseStudy) => (c.anonymous ? "Enseigne anonymisée" : c.brand);

/** « Zenith (agence média) » → { name: "Zenith", role: "agence média" } ; sans parenthèse finale, pas de rôle. */
export const splitPartner = (p: string): { name: string; role?: string } => {
  const m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(p);
  return m ? { name: m[1]!, role: m[2]! } : { name: p.trim() };
};
