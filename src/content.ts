// Contenu du portfolio, en français (fr) et en anglais (en).
// Modifie le texte ici ; garde la même structure dans les deux langues.
// Les applications, astuces et tutoriels sont dans src/posts (français) et src/posts/en (anglais).

export type Lang = 'fr' | 'en'

// Informations communes aux deux langues.
export const links = {
  name: 'Elhadj Diallo',
  email: 'elhadj.saidou69@gmail.com',
  linkedin: '', // ex. 'https://www.linkedin.com/in/ton-profil'
  cvUrl: '', // CV français, ex. '/cv-elhadj-diallo.pdf' (dépose le fichier dans public/)
  cvUrlEn: '', // CV anglais (facultatif), ex. '/cv-elhadj-diallo-en.pdf' ; à défaut, le CV français est proposé
  photoUrl: '', // ex. '/photo.jpg' (dépose la photo dans public/)
  siteUrl: 'https://elhadj-diallo.pages.dev', // à remplacer par ton domaine quand il sera branché
}

// Certifications : ajoute-les ici, la section apparaîtra automatiquement (dans les deux langues).
// ex. { code: 'PL-200', title: 'Power Platform Functional Consultant Associate', year: '2025', url: 'https://learn.microsoft.com/...' }
export const certifications: { code: string; title: string; year: string; url?: string }[] = []

// Recommandations : copie ici des recommandations LinkedIn réelles, la section apparaîtra automatiquement.
// ex. { quote: '…', author: 'Prénom Nom', role: 'Product Manager, Entreprise' }
export const testimonials: { quote: string; author: string; role: string }[] = []

const fr = {
  meta: {
    title: 'Elhadj Diallo — Consultant Power Platform & IA',
    description: 'Consultant Power Platform & IA : Power Apps, Power Automate, Power BI, Dataverse. Réalisations, compétences et ressources Power Platform.',
  },
  ui: {
    nav: { expertise: 'Expertise', realisations: 'Réalisations', ressources: 'Ressources', parcours: 'Parcours', contact: 'Contact' },
    skip: 'Aller au contenu',
    home: 'accueil',
    themeLight: 'Passer au thème clair',
    themeDark: 'Passer au thème sombre',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    langSwitch: 'Changer de langue',
    availabilityCta: 'Échangeons →',
    seeWork: 'Voir mes réalisations',
    readTips: 'Lire mes astuces',
    inBrief: 'En bref',
    portraitOf: 'Portrait de',
    screenshotOf: "Capture d'écran de",
    allResources: 'Toutes les ressources',
    emptyCategory: 'Aucun contenu dans cette catégorie pour le moment.',
    type: 'Type',
    technology: 'Technologie',
    all: 'Tout',
    allTech: 'Toutes',
    types: { application: 'Application', astuce: 'Astuce', tutoriel: 'Tutoriel' },
    typesPlural: { application: 'Applications', astuce: 'Astuces', tutoriel: 'Tutoriels' },
    search: 'Rechercher une ressource',
    searchPlaceholder: 'Rechercher (ex. Dataverse, délégation…)',
    noResult: 'Aucun contenu ne correspond à ta recherche.',
    count: (n: number) => `${n} contenu${n > 1 ? 's' : ''}`,
    readingTime: (n: number) => `${n} min de lecture`,
    minutes: (n: number) => `${n} min`,
    back: '← Toutes les ressources',
    demo: 'Voir la démo →',
    ctaQuestion: 'Un projet Power Platform à mener ?',
    contactMe: 'Me contacter',
    related: 'À lire aussi',
    translationMissing: "Ce contenu n'est pas encore traduit : il s'affiche dans sa langue d'origine.",
    notFound: { code: 'Erreur 404', title: "Cette page n'existe pas", text: 'Le lien est peut-être ancien, ou le contenu a été déplacé.', back: "Retour à l'accueil" },
    footerPlace: 'Pau, France',
    write: "M'écrire",
    downloadCv: 'Télécharger mon CV',
    microsoft: 'Microsoft',
    seeCase: 'Voir la fiche détaillée →',
  },
  profile: {
    role: 'Consultant Power Platform & IA · Pilotage de projets',
    headlineStart: 'Je transforme les processus métiers en applications',
    headlineAccent: 'qui font gagner du temps.',
    intro:
      "Titulaire d'un Master MIAGE et fort de plus de 3 ans d'expérience, je conçois et déploie des solutions Power Apps, Power Automate, Power BI et Dataverse, de l'analyse du besoin jusqu'à l'adoption par les utilisateurs.",
    location: 'Basé à Pau · Mobile France entière',
    availability: 'Ouvert à un CDI · Disponible pour échanger',
  },
  keyFigures: [
    { value: '250 h/an', label: "gagnées sur un seul processus d'achat" },
    { value: '1 000+', label: 'demandes par an traitées par une seule application' },
    { value: '40+ flux', label: 'Power Automate en production sur 4 solutions' },
    { value: '3+ ans', label: "d'expérience Power Platform et data" },
  ],
  sections: {
    expertise: { eyebrow: 'Expérience Power Platform', title: 'Toute la Power Platform, au service des métiers', text: "Je couvre le cycle complet d'une solution : recueil du besoin, architecture sur Dataverse, développement, déploiement maîtrisé et accompagnement des utilisateurs." },
    method: { eyebrow: 'Ma méthode', title: "Du besoin métier à l'adoption" },
    work: { eyebrow: 'Réalisations', title: 'Des solutions en production, mesurées', text: "Ce qu'elles changent au quotidien pour les équipes métiers." },
    side: { title: 'Projets personnels', text: 'En dehors de mes missions, je conçois et fais tourner des applications SaaS complètes, du code au déploiement.' },
    resources: { eyebrow: 'Ressources Power Platform', title: "Applications, astuces et retours d'expérience", text: "Les bonnes pratiques que j'applique au quotidien, partagées simplement.", pageTitle: 'Applications, astuces et tutoriels', pageText: "Mes applications de démonstration et les bonnes pratiques que j'applique au quotidien sur la Power Platform." },
    skills: { eyebrow: 'Compétences', title: 'Technique et pilotage', pmTitle: 'Profil chef de projet', pmText: "Au-delà du développement, je fais le lien entre les métiers, les équipes techniques et les prestataires pour amener chaque solution jusqu'à son adoption." },
    certifications: { title: 'Certifications' },
    timeline: { eyebrow: 'Parcours', title: 'Expériences et formation' },
    now: { title: 'En ce moment' },
    testimonials: { title: 'Ils ont travaillé avec moi' },
    contact: { eyebrow: 'Contact', title: 'Travaillons ensemble', text: 'Je recherche un CDI de consultant ou tech lead Power Platform. Disponible pour échanger sur vos projets de digitalisation.' },
  },
  expertise: [
    { title: 'Power Apps', text: "Applications canvas pour digitaliser des processus métiers : formulaires de demande, suivi des étapes, génération de PDF, composants réutilisables et interfaces pensées pour l'adoption." },
    { title: 'Power Automate', text: "Circuits d'approbation, notifications, flux planifiés, déclencheurs Dataverse et Office Scripts pour traiter des fichiers Excel : plus de 40 flux en production." },
    { title: 'Dataverse', text: "Modélisation des données au cœur de mes solutions, jusqu'à 24 tables pour une seule application : relations, profils et traçabilité jusqu'à la ligne budgétaire." },
    { title: 'Power BI', text: 'Tableaux de bord pour les équipes qualité, logistique, marketing et commerciales : préparation des données, DAX, langage M et règles de partage.' },
    { title: 'Power Pages & AI Builder', text: "Portails et briques d'IA intégrés aux solutions, pour ouvrir les processus et automatiser les tâches répétitives." },
    { title: 'ALM & gouvernance', text: 'Environnements DEV / TEST / PROD, versions et déploiements maîtrisés, intégration à Microsoft 365 et aux applications métiers comme Dynamics 365.' },
  ],
  transverse: [
    { title: 'Accompagnement', text: "Formation des utilisateurs, accompagnement d'alternants sur la Power Platform." },
    { title: 'Pilotage', text: 'Suivi des solutions déployées par des prestataires, support et maintenance.' },
    { title: 'Méthode', text: 'Agile, documentation technique et fonctionnelle, veille technologique.' },
  ],
  method: [
    { step: '01', title: 'Cadrer', text: 'Recueil du besoin avec les métiers, analyse du processus actuel et des irritants.' },
    { step: '02', title: 'Concevoir', text: 'Modèle de données Dataverse, parcours utilisateur et architecture de la solution.' },
    { step: '03', title: 'Construire', text: 'Applications, flux et rapports développés par itérations, testés avec les utilisateurs.' },
    { step: '04', title: 'Déployer', text: 'Solutions gérées, environnements DEV / TEST / PROD et mises en production maîtrisées.' },
    { step: '05', title: 'Faire adopter', text: 'Formation, documentation, support et amélioration continue après la mise en service.' },
  ],
  featured: {
    context: "Grand groupe de l'énergie · Mission Evolutec",
    title: "Digitalisation des demandes d'achat",
    link: '/ressources/app-outil-achats',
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
  },
  projects: [
    {
      context: "Grand groupe de l'énergie · Mission Evolutec",
      title: 'Application de demande de badge',
      text: "Plus de 200 demandes par an qui exigeaient chacune 3 à 5 mails manuels. Aujourd'hui : une saisie unique, des notifications automatiques et une visibilité claire sur l'étape en cours.",
      tags: ['Power Apps', 'Power Automate'],
      link: '/ressources/app-gestion-badges',
    },
    {
      context: "Grand groupe de l'énergie · Mission Evolutec",
      title: 'Demandes de plans techniques',
      text: 'Formulaires Excel reçus par e-mail lus par Office Scripts et transformés en demandes Dataverse, avec approbation, relances hebdomadaires et annulation automatique des retards.',
      tags: ['Power Automate', 'Office Scripts', 'Dataverse'],
      link: '/ressources/app-mouvements-plans',
    },
    {
      context: "Grand groupe de l'énergie · Mission Evolutec",
      title: 'Signalétique générée en PDF',
      text: 'Étiquettes de bureaux, locaux et salles aux formats A5 et A6 : prévisualisation, génération PDF depuis Power Apps et fusion de plusieurs étiquettes en un seul document.',
      tags: ['Power Apps', 'PDF', 'SharePoint'],
      link: '/ressources/app-gestion-etiquettes',
    },
    {
      context: 'Thermo Fisher Scientific · Consultant Data',
      title: 'Solution décisionnelle de bout en bout',
      text: 'Pour les services licensing et commercial : collecte des données par API avec des scripts Python, modélisation, tableaux de bord Power BI avec règles de partage, documentation et formation des utilisateurs.',
      tags: ['Python', 'API', 'Power BI'],
      link: '',
    },
    {
      context: 'Rougeline · Consultant Power Platform',
      title: 'Applications et reporting métiers',
      text: 'Applications low-code pour optimiser les processus, rapports Power BI pour les équipes qualité, logistique et marketing, et exploitation des données ERP (Navision / Dynamics 365).',
      tags: ['Power Apps', 'SharePoint', 'Power BI'],
      link: '',
    },
  ],
  sideProjects: [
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
  ],
  skills: [
    { title: 'Power Platform', text: 'Power Apps, Power Automate, Power BI, Dataverse, Power Pages, AI Builder, Plan designer, Office Scripts, SharePoint, intégrations Microsoft 365' },
    { title: 'ALM & gouvernance', text: 'Solutions et variables d\'environnement, environnements DEV / TEST / PROD, gestion des versions et des déploiements, documentation, respect du RGPD' },
    { title: 'Data', text: 'Python, SQL, DAX, langage M, Power Query, Snowflake, Talend, SQL Server, PostgreSQL' },
    { title: 'Web & IA', text: "React, TypeScript, JavaScript, Supabase, GitHub. En formation continue sur l'IA appliquée à l'automatisation." },
  ],
  projectManagement: [
    { title: 'Cadrage & analyse du besoin', text: 'Recueil des besoins métiers, analyse des processus et conception de la solution cible.' },
    { title: 'Pilotage & suivi', text: 'Suivi des projets déployés par des prestataires, planification des mises en production DEV / TEST / PROD.' },
    { title: 'Conduite du changement', text: "Formation des utilisateurs, accompagnement d'alternants, suivi de l'adoption et support." },
    { title: 'Méthode & qualité', text: "Méthode agile, documentation technique et fonctionnelle, respect du RGPD et exigences d'audit." },
  ],
  softSkills: ['Gestion de projet', 'Travail en équipe pluridisciplinaire', "Sens de l'organisation", 'Communication', 'Esprit analytique'],
  timeline: [
    { date: 'Depuis mars 2025', title: 'Consultant Power Platform & IA', org: 'Evolutec, en mission chez TotalEnergies' },
    { date: 'Avril – octobre 2024', title: 'Consultant Data', org: 'Thermo Fisher Scientific' },
    { date: 'Sept. 2022 – fév. 2024', title: 'Consultant Power Platform', org: 'Rougeline' },
    { date: '2019 – 2024', title: 'Licence et Master Informatique, parcours MIAGE', org: 'Université de Bordeaux' },
  ],
  now: [
    "Intégrer l'IA dans les solutions Power Platform de ma mission actuelle.",
    'Approfondir les agents IA et le protocole MCP pour automatiser des processus.',
    'Faire tourner mes deux SaaS, Gestion Stock Pro et TransaHub, en production.',
  ],
}

export type Content = typeof fr

const en: Content = {
  meta: {
    title: 'Elhadj Diallo — Power Platform & AI Consultant',
    description: 'Power Platform & AI consultant: Power Apps, Power Automate, Power BI, Dataverse. Projects, skills and Power Platform resources.',
  },
  ui: {
    nav: { expertise: 'Expertise', realisations: 'Work', ressources: 'Resources', parcours: 'Experience', contact: 'Contact' },
    skip: 'Skip to content',
    home: 'home',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitch: 'Change language',
    availabilityCta: "Let's talk →",
    seeWork: 'See my work',
    readTips: 'Read my tips',
    inBrief: 'At a glance',
    portraitOf: 'Portrait of',
    screenshotOf: 'Screenshot of',
    allResources: 'All resources',
    emptyCategory: 'Nothing in this category yet.',
    type: 'Type',
    technology: 'Technology',
    all: 'All',
    allTech: 'All',
    types: { application: 'App', astuce: 'Tip', tutoriel: 'Tutorial' },
    typesPlural: { application: 'Apps', astuce: 'Tips', tutoriel: 'Tutorials' },
    search: 'Search resources',
    searchPlaceholder: 'Search (e.g. Dataverse, delegation…)',
    noResult: 'No content matches your search.',
    count: (n: number) => `${n} item${n > 1 ? 's' : ''}`,
    readingTime: (n: number) => `${n} min read`,
    minutes: (n: number) => `${n} min`,
    back: '← All resources',
    demo: 'See the demo →',
    ctaQuestion: 'Have a Power Platform project in mind?',
    contactMe: 'Contact me',
    related: 'Read next',
    translationMissing: 'This content has not been translated yet, so it is shown in its original language (French).',
    notFound: { code: 'Error 404', title: 'This page does not exist', text: 'The link may be outdated, or the content has moved.', back: 'Back to home' },
    footerPlace: 'Pau, France',
    write: 'Email me',
    downloadCv: 'Download my resume',
    microsoft: 'Microsoft',
    seeCase: 'Read the case study →',
  },
  profile: {
    role: 'Power Platform & AI Consultant · Project delivery',
    headlineStart: 'I turn business processes into apps',
    headlineAccent: 'that save people time.',
    intro:
      "With a Master's degree in Information Systems (MIAGE) and over 3 years of experience, I design and deliver Power Apps, Power Automate, Power BI and Dataverse solutions, from requirements gathering through to user adoption.",
    location: 'Based in Pau · Open to relocation across France',
    availability: 'Open to a permanent role · Happy to talk',
  },
  keyFigures: [
    { value: '250 h/yr', label: 'saved on a single purchasing process' },
    { value: '1,000+', label: 'requests a year handled by one app' },
    { value: '40+ flows', label: 'Power Automate flows in production across 4 solutions' },
    { value: '3+ yrs', label: 'of Power Platform and data experience' },
  ],
  sections: {
    expertise: { eyebrow: 'Power Platform experience', title: 'The whole Power Platform, working for the business', text: 'I cover the full lifecycle of a solution: requirements, Dataverse architecture, development, controlled deployment and user support.' },
    method: { eyebrow: 'How I work', title: 'From business need to adoption' },
    work: { eyebrow: 'Work', title: 'Solutions in production, with measurable results', text: 'What they change day to day for business teams.' },
    side: { title: 'Side projects', text: 'Outside my assignments, I build and run complete SaaS applications, from code to deployment.' },
    resources: { eyebrow: 'Power Platform resources', title: 'Apps, tips and lessons learned', text: 'The good practices I apply every day, shared simply.', pageTitle: 'Apps, tips and tutorials', pageText: 'My demo apps and the good practices I apply every day on the Power Platform.' },
    skills: { eyebrow: 'Skills', title: 'Technical and delivery', pmTitle: 'Project management', pmText: 'Beyond development, I connect business teams, technical teams and vendors to carry each solution through to adoption.' },
    certifications: { title: 'Certifications' },
    timeline: { eyebrow: 'Experience', title: 'Experience and education' },
    now: { title: 'Right now' },
    testimonials: { title: 'What colleagues say' },
    contact: { eyebrow: 'Contact', title: "Let's work together", text: "I'm looking for a permanent role as a Power Platform consultant or tech lead. Happy to talk about your digital transformation projects." },
  },
  expertise: [
    { title: 'Power Apps', text: 'Canvas apps that digitise business processes: request forms, step tracking, PDF generation, reusable components and interfaces designed for adoption.' },
    { title: 'Power Automate', text: 'Approval workflows, notifications, scheduled flows, Dataverse triggers and Office Scripts to process Excel files: more than 40 flows in production.' },
    { title: 'Dataverse', text: 'Data modelling at the heart of my solutions, up to 24 tables for a single app: relationships, profiles and traceability down to the budget line.' },
    { title: 'Power BI', text: 'Dashboards for quality, logistics, marketing and sales teams: data preparation, DAX, M language and sharing rules.' },
    { title: 'Power Pages & AI Builder', text: 'Portals and AI building blocks built into solutions, to open up processes and automate repetitive tasks.' },
    { title: 'ALM & governance', text: 'DEV / TEST / PROD environments, controlled versions and deployments, integration with Microsoft 365 and business apps such as Dynamics 365.' },
  ],
  transverse: [
    { title: 'Support', text: 'User training and coaching of apprentices on the Power Platform.' },
    { title: 'Oversight', text: 'Follow-up of solutions delivered by vendors, support and maintenance.' },
    { title: 'Method', text: 'Agile, technical and functional documentation, technology watch.' },
  ],
  method: [
    { step: '01', title: 'Scope', text: 'Gather needs with business teams and analyse the current process and its pain points.' },
    { step: '02', title: 'Design', text: 'Dataverse data model, user journeys and solution architecture.' },
    { step: '03', title: 'Build', text: 'Apps, flows and reports built iteratively and tested with users.' },
    { step: '04', title: 'Deploy', text: 'Managed solutions, DEV / TEST / PROD environments and controlled releases.' },
    { step: '05', title: 'Drive adoption', text: 'Training, documentation, support and continuous improvement after go-live.' },
  ],
  featured: {
    context: 'Major energy group · Evolutec assignment',
    title: 'Digitising purchase requests',
    link: '/ressources/app-outil-achats',
    caseStudy: [
      { label: 'Context', text: 'Over 1,000 purchase requests a year, tracked by hand by a 20-person department.' },
      { label: 'Solution', text: 'A Power Apps app on Dataverse, orchestrated by 13 Power Automate flows, from request submission to the budget line.' },
      { label: 'Result', text: 'About 15 minutes saved per request, more than 250 hours a year, and traceability praised during the audit.' },
    ],
    tags: ['Power Apps', 'Dataverse', 'Power Automate'],
    stats: [
      { value: '1,000+', label: 'requests / year' },
      { value: '~15 min', label: 'saved per request' },
      { value: '250 h+', label: 'saved / year' },
      { value: '20', label: 'business users' },
    ],
  },
  projects: [
    {
      context: 'Major energy group · Evolutec assignment',
      title: 'Badge request app',
      text: 'Over 200 requests a year, each of which used to take 3 to 5 manual emails. Now: a single entry, automatic notifications and clear visibility of the current step.',
      tags: ['Power Apps', 'Power Automate'],
      link: '/ressources/app-gestion-badges',
    },
    {
      context: 'Major energy group · Evolutec assignment',
      title: 'Technical drawing requests',
      text: 'Excel forms received by email, read with Office Scripts and turned into Dataverse requests, with approval, weekly reminders and automatic cancellation of overdue requests.',
      tags: ['Power Automate', 'Office Scripts', 'Dataverse'],
      link: '/ressources/app-mouvements-plans',
    },
    {
      context: 'Major energy group · Evolutec assignment',
      title: 'Signage generated as PDF',
      text: 'Office, room and meeting-room labels in A5 and A6: preview, PDF generation from Power Apps and merging of several labels into one document.',
      tags: ['Power Apps', 'PDF', 'SharePoint'],
      link: '/ressources/app-gestion-etiquettes',
    },
    {
      context: 'Thermo Fisher Scientific · Data Consultant',
      title: 'End-to-end BI solution',
      text: 'For the licensing and sales teams: data collection through APIs with Python scripts, data modelling, Power BI dashboards with sharing rules, documentation and user training.',
      tags: ['Python', 'API', 'Power BI'],
      link: '',
    },
    {
      context: 'Rougeline · Power Platform Consultant',
      title: 'Business apps and reporting',
      text: 'Low-code apps to streamline processes, Power BI reports for quality, logistics and marketing teams, and use of ERP data (Navision / Dynamics 365).',
      tags: ['Power Apps', 'SharePoint', 'Power BI'],
      link: '',
    },
  ],
  sideProjects: [
    {
      title: 'Gestion Stock Pro',
      text: 'Multi-store inventory management SaaS and mobile app, in production for over a year with merchants in French-speaking Africa. Multi-tenant architecture with data isolation through PostgreSQL RLS.',
      tags: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
      url: 'https://gestionstockpro.com',
      urlLabel: 'gestionstockpro.com',
      imageUrl: '',
    },
    {
      title: 'TransaHub',
      text: 'Audit and management SaaS for money transfer agencies, built as a team with automatic deployment on every update.',
      tags: ['Supabase', 'Cloudflare', 'GitHub'],
      url: '',
      urlLabel: '',
      imageUrl: '',
    },
  ],
  skills: [
    { title: 'Power Platform', text: 'Power Apps, Power Automate, Power BI, Dataverse, Power Pages, AI Builder, Plan designer, Office Scripts, SharePoint, Microsoft 365 integrations' },
    { title: 'ALM & governance', text: 'Solutions and environment variables, DEV / TEST / PROD environments, version and release management, documentation, GDPR compliance' },
    { title: 'Data', text: 'Python, SQL, DAX, M language, Power Query, Snowflake, Talend, SQL Server, PostgreSQL' },
    { title: 'Web & AI', text: 'React, TypeScript, JavaScript, Supabase, GitHub. Continuously training in AI applied to automation.' },
  ],
  projectManagement: [
    { title: 'Scoping & requirements', text: 'Gathering business needs, process analysis and target solution design.' },
    { title: 'Oversight & follow-up', text: 'Following projects delivered by vendors and planning DEV / TEST / PROD releases.' },
    { title: 'Change management', text: 'User training, coaching apprentices, adoption follow-up and support.' },
    { title: 'Method & quality', text: 'Agile method, technical and functional documentation, GDPR compliance and audit requirements.' },
  ],
  softSkills: ['Project management', 'Cross-functional teamwork', 'Organisation', 'Communication', 'Analytical mindset'],
  timeline: [
    { date: 'Since March 2025', title: 'Power Platform & AI Consultant', org: 'Evolutec, on assignment at TotalEnergies' },
    { date: 'April – October 2024', title: 'Data Consultant', org: 'Thermo Fisher Scientific' },
    { date: 'Sept. 2022 – Feb. 2024', title: 'Power Platform Consultant', org: 'Rougeline' },
    { date: '2019 – 2024', title: "Bachelor's and Master's in Computer Science (MIAGE)", org: 'University of Bordeaux' },
  ],
  now: [
    'Bringing AI into the Power Platform solutions of my current assignment.',
    'Going deeper into AI agents and the MCP protocol to automate processes.',
    'Running my two SaaS products, Gestion Stock Pro and TransaHub, in production.',
  ],
}

export const content: Record<Lang, Content> = { fr, en }
