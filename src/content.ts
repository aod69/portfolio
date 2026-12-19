// Contenu fixe du portfolio. Modifie ce fichier pour mettre à jour le texte du site.
// Les applications, astuces et tutoriels se gèrent depuis /admin.

export const profile = {
  name: 'Elhadj Diallo',
  role: 'Consultant Power Platform & IA · Pilotage de projets',
  headline: 'Je transforme les processus métiers en applications qui font gagner du temps.',
  intro:
    "Titulaire d'un Master MIAGE et fort de plus de 3 ans d'expérience, je conçois et déploie des solutions Power Apps, Power Automate, Power BI et Dataverse, de l'analyse du besoin jusqu'à l'adoption par les utilisateurs.",
  location: 'Basé à Pau · Mobile France entière',
  email: 'elhadj.saidou69@gmail.com',
  linkedin: '', // ex. 'https://www.linkedin.com/in/ton-profil'
  cvUrl: '', // ex. '/cv-elhadj-diallo.pdf' (dépose ton CV dans public/)
  photoUrl: '', // ex. '/photo.jpg' (dépose la photo dans public/)
  availability: 'Ouvert à un CDI · Disponible pour échanger',
  siteUrl: 'https://elhadj-diallo.pages.dev', // à remplacer par ton domaine quand il sera branché
}

// Ma façon de mener un projet Power Platform.
export const method = [
  { step: '01', title: 'Cadrer', text: 'Recueil du besoin avec les métiers, analyse du processus actuel et des irritants.' },
  { step: '02', title: 'Concevoir', text: 'Modèle de données Dataverse, parcours utilisateur et architecture de la solution.' },
  { step: '03', title: 'Construire', text: 'Applications, flux et rapports développés par itérations, testés avec les utilisateurs.' },
  { step: '04', title: 'Déployer', text: 'Solutions gérées, environnements DEV / TEST / PROD et mises en production maîtrisées.' },
  { step: '05', title: 'Faire adopter', text: 'Formation, documentation, support et amélioration continue après la mise en service.' },
]

// Ce sur quoi je travaille ou que j'apprends en ce moment.
export const now = [
  "Intégrer l'IA dans les solutions Power Platform de ma mission actuelle.",
  "Approfondir les agents IA et le protocole MCP pour automatiser des processus.",
  'Faire tourner mes deux SaaS, Gestion Stock Pro et TransaHub, en production.',
]

// Certifications : ajoute-les ici, la section apparaîtra automatiquement.
// ex. { code: 'PL-200', title: 'Power Platform Functional Consultant Associate', year: '2025', url: 'https://learn.microsoft.com/...' }
export const certifications: { code: string; title: string; year: string; url?: string }[] = []

// Recommandations : copie ici des recommandations LinkedIn réelles, la section apparaîtra automatiquement.
// ex. { quote: '…', author: 'Prénom Nom', role: 'Product Manager, Entreprise' }
export const testimonials: { quote: string; author: string; role: string }[] = []

export const keyFigures = [
  { value: '250 h/an', label: "gagnées sur un seul processus d'achat" },
  { value: '1 000+', label: 'demandes par an traitées par une seule application' },
  { value: '13 flux', label: 'Power Automate orchestrés dans une même solution' },
  { value: '3+ ans', label: "d'expérience Power Platform et data" },
]

export const expertise = [
  { title: 'Power Apps', text: "Applications canvas pour digitaliser des processus métiers : formulaires de demande, suivi des étapes, saisie unique et interfaces pensées pour l'adoption." },
  { title: 'Power Automate', text: "Flux d'approbation, notifications automatiques et orchestration de processus complexes, jusqu'à 13 flux coordonnés dans une même solution." },
  { title: 'Dataverse', text: "Modélisation des données au cœur de mes solutions : tables, relations et traçabilité, jusqu'au rattachement à la ligne budgétaire." },
  { title: 'Power BI', text: 'Tableaux de bord pour les équipes qualité, logistique, marketing et commerciales : préparation des données, DAX, langage M et règles de partage.' },
  { title: 'Power Pages & AI Builder', text: "Portails et briques d'IA intégrés aux solutions, pour ouvrir les processus et automatiser les tâches répétitives." },
  { title: 'ALM & gouvernance', text: 'Environnements DEV / TEST / PROD, versions et déploiements maîtrisés, intégration à Microsoft 365 et aux applications métiers comme Dynamics 365.' },
]

export const transverse = [
  { title: 'Accompagnement', text: "Formation des utilisateurs, accompagnement d'alternants sur la Power Platform." },
  { title: 'Pilotage', text: 'Suivi des solutions déployées par des prestataires, support et maintenance.' },
  { title: 'Méthode', text: 'Agile, documentation technique et fonctionnelle, veille technologique.' },
]

export const featured = {
  context: "Grand groupe de l'énergie · Mission Evolutec",
  title: "Digitalisation des demandes d'achat",
  text: "Application Power Apps sur Dataverse et 13 flux Power Automate pour un département de 20 personnes. Chaque demande est suivie de bout en bout, avec une traçabilité jusqu'à la ligne budgétaire, un point bien accueilli lors de l'audit.",
  caseStudy: [
    { label: 'Contexte', text: "Plus de 1 000 demandes d'achat par an, suivies à la main par un département de 20 personnes." },
    { label: 'Solution', text: 'Une application Power Apps sur Dataverse, orchestrée par 13 flux Power Automate, du dépôt de la demande à la ligne budgétaire.' },
    { label: 'Résultat', text: "Environ 15 minutes gagnées par demande, plus de 250 heures par an, et une traçabilité saluée lors de l'audit." },
  ],
  tags: ['Power Apps', 'Dataverse', 'Power Automate'],
  stats: [
    { value: '1 000+', label: 'demandes / an' },
    { value: '~15 min', label: 'gagnées par demande' },
    { value: '250 h+', label: 'économisées / an' },
    { value: '20', label: 'utilisateurs métiers' },
  ],
}

export const projects = [
  {
    context: "Grand groupe de l'énergie · Mission Evolutec",
    title: 'Application de demande de badge',
    text: "Plus de 200 demandes par an qui exigeaient chacune 3 à 5 mails manuels. Aujourd'hui : une saisie unique, des notifications automatiques et une visibilité claire sur l'étape en cours.",
    tags: ['Power Apps', 'Power Automate'],
  },
  {
    context: 'Thermo Fisher Scientific · Consultant Data',
    title: 'Solution décisionnelle de bout en bout',
    text: 'Pour les services licensing et commercial : collecte des données par API avec des scripts Python, modélisation, tableaux de bord Power BI avec règles de partage, documentation et formation des utilisateurs.',
    tags: ['Python', 'API', 'Power BI'],
  },
  {
    context: 'Rougeline · Consultant Power Platform',
    title: 'Applications et reporting métiers',
    text: 'Applications low-code pour optimiser les processus, rapports Power BI pour les équipes qualité, logistique et marketing, et exploitation des données ERP (Navision / Dynamics 365).',
    tags: ['Power Apps', 'SharePoint', 'Power BI'],
  },
]

export const sideProjects = [
  {
    title: 'Gestion Stock Pro',
    text: "SaaS et application mobile de gestion de stock multi-boutiques, en production depuis plus d'un an avec des commerçants en Afrique francophone. Architecture multi-tenant avec isolation des données par RLS PostgreSQL.",
    tags: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
    url: 'https://gestionstockpro.com',
    urlLabel: 'gestionstockpro.com',
    imageUrl: '', // ex. '/gestion-stock-pro.png'
  },
  {
    title: 'TransaHub',
    text: "SaaS d'audit et de pilotage pour les agences de transfert d'argent, développé en équipe avec un déploiement automatique à chaque mise à jour.",
    tags: ['Supabase', 'Cloudflare', 'GitHub'],
    url: '',
    urlLabel: '',
    imageUrl: '',
  },
]

export const skills = [
  { title: 'Power Platform', text: 'Power Apps, Power Automate, Power BI, Dataverse, Power Pages, AI Builder, SharePoint, intégrations Microsoft 365' },
  { title: 'ALM & gouvernance', text: 'Environnements DEV / TEST / PROD, gestion des versions et des déploiements, documentation, respect du RGPD' },
  { title: 'Data', text: 'Python, SQL, DAX, langage M, Power Query, Snowflake, Talend, SQL Server, PostgreSQL' },
  { title: 'Web & IA', text: "React, TypeScript, JavaScript, Supabase, GitHub. En formation continue sur l'IA appliquée à l'automatisation." },
]

export const projectManagement = [
  { title: 'Cadrage & analyse du besoin', text: 'Recueil des besoins métiers, analyse des processus et conception de la solution cible.' },
  { title: 'Pilotage & suivi', text: 'Suivi des projets déployés par des prestataires, planification des mises en production DEV / TEST / PROD.' },
  { title: 'Conduite du changement', text: "Formation des utilisateurs, accompagnement d'alternants, suivi de l'adoption et support." },
  { title: 'Méthode & qualité', text: "Méthode agile, documentation technique et fonctionnelle, respect du RGPD et exigences d'audit." },
]

export const softSkills = ['Gestion de projet', 'Travail en équipe pluridisciplinaire', "Sens de l'organisation", 'Communication', 'Esprit analytique']

export const timeline = [
  { date: 'Depuis mars 2025', title: 'Consultant Power Platform & IA', org: 'Evolutec, en mission chez TotalEnergies' },
  { date: 'Avril – octobre 2024', title: 'Consultant Data', org: 'Thermo Fisher Scientific' },
  { date: 'Sept. 2022 – fév. 2024', title: 'Consultant Power Platform', org: 'Rougeline' },
  { date: '2019 – 2024', title: 'Licence et Master Informatique, parcours MIAGE', org: 'Université de Bordeaux' },
]
