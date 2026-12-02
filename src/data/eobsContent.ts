import { SectionDetail, StepDefinition } from '../types/eobs';

export const JOURNEY_STEPS: StepDefinition[] = [
  {
    number: 1,
    shortTitle: 'Bienvenue',
    title: "Bienvenue dans E-OBS'BLUE",
    subtitle: 'Découvrez à quoi sert cet espace.',
  },
  {
    number: 2,
    shortTitle: 'Observateurs Bleus',
    title: 'Découvrir les Observateurs Bleus',
    subtitle: 'Notre rôle, notre vision et nos objectifs.',
  },
  {
    number: 3,
    shortTitle: 'Charte',
    title: 'Charte de communication',
    subtitle: 'Comment travaille l’équipe et la charte PDF.',
  },
  {
    number: 4,
    shortTitle: 'Règlement',
    title: 'Règlement intérieur',
    subtitle: 'Les règles à suivre et les conditions.',
  },
  {
    number: 5,
    shortTitle: 'Cinq sections',
    title: 'Découvrir les cinq sections',
    subtitle: 'Le travail et les compétences de chaque section.',
  },
  {
    number: 6,
    shortTitle: 'Formulaire',
    title: "Formulaire d'engagement",
    subtitle: 'Vos informations et votre choix de section.',
  },
  {
    number: 7,
    shortTitle: 'Soumission',
    title: 'Envoi du dossier',
    subtitle: 'Vérifiez vos réponses et envoyez votre dossier.',
  },
];

export const IDENTITY_PILLARS = [
  {
    index: '01',
    label: 'Identité',
    title: 'Qui sommes-nous ?',
    body: "Les Observateurs Bleus forment l'équipe média de la communication régionale. Nous suivons et mettons en valeur les activités des unités, des dix districts et de la région avec sérieux.",
  },
  {
    index: '02',
    label: 'Vision',
    title: 'Notre vision',
    body: "Créer dans les dix districts un réseau bien organisé. Chaque action de terrain doit pouvoir être partagée avec des textes, photos et vidéos de qualité.",
  },
  {
    index: '03',
    label: 'Mission',
    title: 'Notre mission',
    body: "Couvrir les activités de la région : rédiger, photographier, filmer, créer les visuels et gérer le matériel sous la conduite du Chef d'équipe.",
  },
  {
    index: '04',
    label: 'Objectifs',
    title: 'Nos objectifs',
    body: "Couvrir les dix districts, garder une image claire, répondre aux besoins du terrain et aider chaque membre à progresser.",
  },
];

export const TEAM_WORKFLOW_POINTS = [
  {
    index: '01',
    title: "Organisation de l'équipe",
    description:
      "Chaque membre travaille dans une section précise. Le Chef d'équipe coordonne les missions, valide les publications et décide de votre section finale.",
  },
  {
    index: '02',
    title: 'Partage des informations',
    description:
      'Quand un district organise une activité, il publie en premier et nous relayons ses liens. Quand la région organise, nous publions d’abord : les districts peuvent ensuite relayer nos publications et communiquer à leur manière.',
  },
  {
    index: '03',
    title: 'Travail entre sections',
    description:
      'Pour les grands événements, les cinq sections travaillent ensemble. Rédaction, Photographie, Vidéo, Graphisme et Logistique suivent le même plan.',
  },
  {
    index: '04',
    title: 'Ponctualité et discrétion',
    description:
      "Les fichiers, badges et matériels confiés appartiennent à l'équipe. Chacun respecte les délais donnés et garde les échanges internes confidentiels.",
  },
];

export const TECHNICAL_SECTION_DETAILS: SectionDetail[] = [
  {
    id: 'Rédaction',
    title: 'Section Rédaction',
    tagline: 'Articles, comptes rendus et textes officiels',
    imageUrl: '/assets/aistudio/image_4f194b3d.png',
    imageAlt:
      'Maquette ouverte de la Section Rédaction avec le logo des Observateurs Bleus et le logo des Navigateurs de San Pedro',
    mission:
      'Prépare les textes de publications, comptes rendus, speech interviews.',
    attributions: [
      'Prépare les textes de publications.',
      'Comptes rendus.',
      'Speech interviews.',
    ],
    competencesRequises: [
      'Savoir bien écrire en français, sans fautes.',
      'Savoir écouter, résumer vite et vérifier les faits.',
      'Rester fidèle à ce qui s’est vraiment passé sur le terrain.',
    ],
    engagements: [
      'Rendre les textes dans les délais fixés après chaque activité.',
      'Faire relire chaque texte avant sa publication.',
      'Garder confidentielles les notes de travail internes.',
    ],
  },
  {
    id: 'Photographie',
    title: 'Section Photographie',
    tagline: 'Photos d’activités, cadrage et archives',
    imageUrl: '/assets/aistudio/image_050b6463.png',
    imageAlt:
      'Membre tenant un appareil photo Canon affichant le logo officiel de la Région de San Pedro – Les Navigateurs sur son écran',
    imagePositionClass: 'object-[center_56%]',
    mission:
      'Couvre les activités en photo, sélectionne les images et les classe, les transmettre aux graphistes pour traitement et archiver.',
    attributions: [
      'Couvre les activités en photo.',
      'Sélectionne les images et les classe.',
      'Les transmettre aux graphistes pour traitement et archiver.',
    ],
    competencesRequises: [
      'Connaître les bases du cadrage, de la lumière et de la mise au point.',
      'Savoir observer avec discrétion et réagir au bon moment.',
      'Savoir faire une retouche simple (recadrage, lumière, contraste).',
    ],
    engagements: [
      'Envoyer les photos triées selon les consignes données.',
      'Prendre soin du matériel utilisé.',
      'Ne jamais publier pour soi-même des photos réservées à LA COM RÉGIONALE.',
    ],
  },
  {
    id: 'Vidéo',
    title: 'Section Vidéo',
    tagline: 'Tournage, prise de son et montage vidéo',
    imageUrl: '/assets/aistudio/image_df06849c.png',
    imageAlt:
      "Appareil vidéo professionnel sur trépied affichant à l'écran une équipe de scouts en uniforme bleu",
    imagePositionClass: 'object-[center_48%]',
    mission:
      'Filme les activités, réalise les interviews et monte les vidéos demandées.',
    attributions: [
      'Filme les activités.',
      'Réalise les interviews.',
      'Monte les vidéos demandées.',
    ],
    competencesRequises: [
      'Savoir filmer de façon stable avec un bon son et une bonne lumière.',
      'Savoir utiliser un logiciel ou une application de montage vidéo.',
      'Travailler facilement avec la Rédaction et le Graphisme.',
    ],
    engagements: [
      'Respecter la durée, le format et les délais demandés.',
      'Sauvegarder les fichiers en double pour ne rien perdre.',
      'Attendre la validation du Chef d’équipe avant toute diffusion.',
    ],
  },
  {
    id: 'Graphisme',
    title: 'Section Graphisme',
    tagline: 'Affiches, visuels numériques et mise en page',
    imageUrl: '/assets/aistudio/image_3c38aee6.png',
    imageAlt:
      "Écran d'ordinateur affichant Photoshop avec l'affiche Largage des Amarres 2026 des Scouts de la Région de San Pedro",
    imagePositionClass: 'object-[center_42%]',
    mission:
      'Crée les affiches, visuels, supports et déclinaisons graphiques.',
    attributions: [
      'Crée les affiches, visuels, supports et déclinaisons graphiques.',
    ],
    competencesRequises: [
      'Savoir utiliser au moins un outil de création graphique.',
      'Avoir le sens de l’ordre, des couleurs et de la lisibilité.',
      'Bien classer ses fichiers de travail pour pouvoir les modifier.',
    ],
    engagements: [
      'Respecter la maquette et l’image des Observateurs Bleus.',
      'Appliquer rapidement les corrections demandées.',
      'Transmettre les fichiers modifiables à l’équipe.',
    ],
  },
  {
    id: 'Logistique',
    title: 'Section Logistique',
    tagline: 'Matériel, préparation terrain et organisation',
    imageUrl: '/assets/aistudio/image_c418bfd1.png',
    imageAlt:
      'Mallette de matériel ouverte contenant un appareil photo Canon et une casquette bleue des Observateurs Bleus',
    imagePositionClass: 'object-[center_36%]',
    mission:
      'Prépare les besoins matériels et pratiques liés aux missions de communication, et suit les moyens validés, veille à la protection des équipements de la communication et s’assure d’être toujours le premier sur les lieux de l’activité pour d’éventuelles installations.',
    attributions: [
      'Prépare les besoins matériels et pratiques liés aux missions de communication.',
      'Suit les moyens validés.',
      'Veille à la protection des équipements de la communication.',
      'S’assure d’être toujours le premier sur les lieux de l’activité pour d’éventuelles installations.',
    ],
    competencesRequises: [
      'Être très organisé, prévoyant et fiable.',
      'Garder son calme face aux imprévus techniques.',
      'Être disponible un peu avant le début et après la fin des activités.',
    ],
    engagements: [
      'Signaler tout problème de matériel sans attendre.',
      'Être prêt sur le terrain avant l’arrivée des autres sections.',
      'Veiller à la sécurité des équipements pendant toute la mission.',
    ],
  },
];
