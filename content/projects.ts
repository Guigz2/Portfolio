import type { ChartName } from '@/lib/charts'

export type Metric = { value: number; decimals?: number; suffix?: string; label: string; tone?: 'cyan' | 'rose' | 'plain' }

/** Ce que la refonte affiche en plus ; tous les chiffres viennent du notebook du projet. */
export type CaseStudy = {
  headline: string
  lead: string
  cover: ChartName | 'vision'
  /** Grand dessin de la page projet, si différent de la vignette. */
  hero?: 'test'
  heroNote: string
  metric: Metric
  figures: Metric[]
  method: { title: string; text: string }[]
  result: { title: string; note?: string; columns: string[]; rows: string[][]; best: number }
}

export type Project = {
  slug: string
  title: string
  role: string
  year?: number
  tags?: string[]
  image: string
  gallery?: string[]
  summary?: string
  client?: string
  link?: string
  repo?: string
  notebookHtml?: string
  /** Taille du notebook en Mo, affichée quand il est lourd. */
  notebookMb?: number
  study?: CaseStudy
}

const projects: Project[] = [
  {
    slug: 'projet-sncf-eda',
    title: 'Analyse exploratoire des données de la SNCF',
    role: 'EDA & Data Viz',
    year: 2025,
    tags: ['Python', 'Pandas', 'Plotly', 'Numpy', 'matplotlib','Seaborn','Sklearn'],
    image: '/images/logo_SNCF.png',
    summary: "Ce projet se concentre sur une analyse exploratoire des données (EDA) et une modélisation prédictive simple à partir des données de fréquentation des passagers du réseau Transilien (SNCF). Le jeu de données contient des enregistrements quotidiens du trafic de passagers à travers différentes gares, lignes et plages horaires. L’objectif est de mettre en évidence des schémas temporels clairs et de comprendre ce jeu de données le plus en profondeur possible.",
    client: 'Projet académique',
    repo:"https://github.com/Guigz2/EDA_SNCF",
    notebookHtml: '/notebooks/EDA_SNCF.html',
    study: {
      headline: 'Explorer le trafic du Transilien',
      lead: 'Qui voyage, où et quand : 7 328 relevés de fréquentation croisés par gare, ligne, jour et tranche horaire.',
      cover: 'sncf',
      heroNote: 'Une ligne par jour, du lundi au dimanche ; une colonne par tranche horaire, de « avant 6h » à « après 20h ». Plus il y a de pixels, plus le trafic cumulé est fort.',
      metric: { value: 7328, suffix: ' relevés', label: 'croisés par gare, ligne, jour et tranche horaire.' },
      figures: [
        { value: 434, label: 'gares', tone: 'cyan' },
        { value: 17, label: 'lignes' },
        { value: 5, label: 'tranches horaires' },
      ],
      method: [
        { title: 'Contrôler', text: 'Types, valeurs uniques, valeurs manquantes : le jeu de données est complet, sans trou à combler.' },
        { title: 'Explorer', text: 'Trafic par gare, par ligne, par tranche horaire, et comparaison entre semaine et week-end.' },
        { title: 'Modéliser', text: 'Une première régression sur le trafic quotidien par gare, avec le calendrier et les jours précédents.' },
      ],
      result: {
        title: 'Un premier modèle explique 31 % des variations',
        note: "Il a appris sur 55 observations seulement. Pour aller plus loin, il faudrait plus de données et des facteurs absents ici : météo, vacances, événements.",
        columns: ['Mesure', 'Valeur'],
        rows: [
          ['Variance expliquée (R²)', '0,31'],
          ['Erreur moyenne (MAE)', '9 452 voyageurs'],
        ],
        best: 0,
      },
    },
  },
  {
    slug: 'projet-regression-electrique',
    title: 'Prédiction supervisée de la consommation électrique',
    role: 'Régression & time series',
    year: 2025,
     tags: ['Python', 'Pandas', 'Plotly', 'Numpy', 'matplotlib', 'Seaborn', 'Sklearn'],
     image: '/images/logo_EDF.png',
     summary: "Ce projet porte sur la prédiction supervisée de la consommation électrique à partir de séries temporelles et de données de consommation. L'objectif est d'explorer les schémas de consommation, de réaliser une analyse exploratoire approfondie et de mettre en œuvre des modèles de régression pour anticiper la demande électrique. Le jeu de données comprend des mesures quotidiennes ou horaires, permettant d'étudier les tendances, les variations saisonnières et les facteurs influençant la consommation.",
     repo:"https://github.com/Guigz2/SP_Electrical_consumption",
     notebookHtml: "/notebooks/SP_electrical.html",
    study: {
      headline: 'Prédire la consommation électrique',
      lead: "Anticiper la demande d'électricité en France, demi-heure par demi-heure, à partir de douze ans de données RTE.",
      cover: 'load',
      heroNote: "Consommation du 1er au 7 janvier 2020, de 54 à 78 GW. En cyan, les pointes de la semaine de reprise.",
      metric: { value: 7.4, decimals: 1, suffix: '\u00a0%', label: "d'erreur moyenne avec Prophet, le meilleur des 7 essais, sur les données de RTE." },
      figures: [
        { value: 7.4, decimals: 1, suffix: '\u00a0%', label: "d'erreur moyenne (MAPE)", tone: 'cyan' },
        { value: 7, label: 'modèles et réglages comparés' },
        { value: 5068, suffix: '\u00a0MW', label: "d'erreur quadratique (RMSE)" },
      ],
      method: [
        { title: 'Lire les saisons', text: "Effet de l'heure, du jour, du mois et des jours fériés sur la demande." },
        { title: 'Découper le temps', text: "Validation croisée adaptée aux séries temporelles : on n'entraîne jamais sur le futur." },
        { title: 'Comparer', text: 'XGBoost, Prophet et deux réseaux LSTM, jugés sur la même période de test.' },
      ],
      result: {
        title: 'Les jours fériés donnent un léger avantage à Prophet',
        note: "XGBoost reste très proche, pour un entraînement bien plus rapide.",
        columns: ['Modèle', 'Erreur moyenne (MAPE)', 'RMSE'],
        rows: [
          ['Prophet avec jours fériés', '7,4 %', '5 068 MW'],
          ['Prophet avec recherche de réglages', '7,4 %', '5 068 MW'],
          ['Prophet simple', '7,4 %', '5 097 MW'],
          ['XGBoost avec recherche de réglages', '7,6 %', '5 221 MW'],
          ['LSTM', '7,6 %', '5 190 MW'],
          ['LSTM profond', '7,9 %', '5 787 MW'],
          ['XGBoost simple', '8,2 %', '5 233 MW'],
        ],
        best: 0,
      },
    },
  },
  {
    slug: 'projet-regression-churn',
    title: 'Prédiction supervisée de la résiliation client',
    role: 'Classification',
    year: 2025,
     tags: ['Python', 'Pandas', 'Plotly', 'Numpy', 'matplotlib', 'Seaborn', 'Sklearn'],
     image: '/images/logo_TELCO.jpg',
     summary: "Ce projet vise à prédire la résiliation client (churn) à partir de données historiques d'abonnés d'un opérateur télécom. L'objectif est d'identifier les facteurs influençant la résiliation, d'explorer les schémas de comportement et de mettre en œuvre des modèles de classification supervisée pour anticiper le churn. Le jeu de données comprend des informations sur les clients, leur historique d'utilisation et des variables explicatives permettant d'analyser les tendances et d'améliorer la fidélisation.",
     repo:"https://github.com/Guigz2/SP_churn",
     notebookHtml:"/notebooks/SP_Churn.html",
    study: {
      headline: 'Anticiper la résiliation client',
      lead: "Repérer les abonnés d'un opérateur télécom qui risquent de partir, avant qu'ils ne partent.",
      cover: 'churn',
      heroNote: "Une ligne par modèle, 40 pixels pour 100 % d'exactitude. En blanc, les données d'origine ; en cyan, le gain après rééquilibrage.",
      metric: { value: 9, suffix: ' modèles', label: 'comparés sur 7 043 abonnés télécom, avant et après rééquilibrage.' },
      figures: [
        { value: 80, suffix: '\u00a0%', label: 'des clients bien classés par la régression logistique', tone: 'cyan' },
        { value: 7043, label: 'abonnés étudiés' },
        { value: 9, label: 'modèles comparés' },
      ],
      method: [
        { title: 'Comprendre', text: "L'ancienneté et les montants facturés ressortent comme les signaux les plus parlants." },
        { title: 'Rééquilibrer', text: 'SMOTEENN corrige le déséquilibre entre clients fidèles et clients partis.' },
        { title: 'Comparer', text: 'Neuf classifieurs réglés puis évalués dans les mêmes conditions.' },
      ],
      result: {
        title: 'La régression logistique tient tête aux modèles plus lourds',
        note: "Les scores après rééquilibrage portent sur un jeu de test lui aussi rééquilibré : ils sont optimistes, 80 % reste le chiffre à retenir.",
        columns: ['Modèle', "Données d'origine", 'Après rééquilibrage'],
        rows: [
          ['Régression logistique', '80,2 %', '91,9 %'],
          ['XGBoost', '79,6 %', '96,2 %'],
          ['Gradient Boosting', '79,3 %', '96,5 %'],
          ['AdaBoost', '79,3 %', '95,1 %'],
          ['Random Forest', '79,1 %', '94,7 %'],
          ['SVC', '79,0 %', '93,8 %'],
          ['Arbre de décision', '77,8 %', '93,4 %'],
          ['K plus proches voisins', '75,8 %', '88,6 %'],
          ['Naive Bayes', '68,2 %', '88,6 %'],
        ],
        best: 0,
      },
    },
  },
  {
    slug: 'projet-nlp',
    title: 'Détection de spam SMS par traitement du langage naturel (NLP)',
    role: 'NLP',
    year: 2025,
     tags: ['Python', 'Pandas', 'Numpy', 'NLTK', 'Scikit-learn', 'matplotlib', 'Seaborn'],
     image: '/images/logo_spam.png',
     summary: "Ce projet porte sur la détection de messages SMS indésirables (spam) à l'aide de techniques de traitement du langage naturel (NLP). L'objectif est d'explorer les caractéristiques textuelles, de prétraiter les données, d'extraire des features pertinentes et de mettre en œuvre des modèles de classification pour distinguer les spams des messages légitimes. Le jeu de données comprend des SMS annotés, permettant d'analyser les schémas linguistiques et d'améliorer la détection automatique.",
     repo:"https://github.com/Guigz2/NLP-Spam",
     notebookHtml:"/notebooks/NLP_Spam.html",
    study: {
      headline: 'Repérer les SMS indésirables',
      lead: "Un modèle qui lit un SMS et décide s'il s'agit d'un spam, construit à partir de 5 572 messages annotés.",
      cover: 'spam',
      hero: 'test',
      heroNote: 'Un pixel par message du jeu de test, avec le modèle Random Forest.',
      metric: { value: 112, suffix: ' sur 136', label: 'spams attrapés, sans bloquer un seul message légitime.' },
      figures: [
        { value: 112, label: 'spams repérés', tone: 'cyan' },
        { value: 24, label: 'spams passés entre les mailles', tone: 'rose' },
        { value: 974, label: 'messages légitimes, aucun bloqué par erreur' },
      ],
      method: [
        { title: 'Nettoyer', text: 'Découpage en mots, retrait des mots vides, retour à la forme de base (lemmatisation).' },
        { title: 'Traduire en chiffres', text: "TF-IDF donne plus de poids aux mots qui distinguent vraiment un message d'un autre." },
        { title: 'Comparer', text: 'Quatre modèles entraînés sur les mêmes messages, avec une validation croisée en 10 parties.' },
      ],
      result: {
        title: 'Random Forest repère 16 spams de plus que Naive Bayes',
        columns: ['Modèle', 'Spams repérés', 'Légitimes bloqués', 'Score F1'],
        rows: [
          ['Random Forest', '112 sur 136', '0', '0,90'],
          ['SVC', '109 sur 136', '1', '0,89'],
          ['Naive Bayes', '96 sur 136', '0', '0,83'],
          ['K plus proches voisins', '44 sur 136', '1', '0,49'],
        ],
        best: 0,
      },
    },
  },
  {
    slug: 'projet-vision',
    title: "Détection d'objets sur des photos de rue",
    role: 'Vision par ordinateur',
    year: 2025,
    tags: ['Python', 'PyTorch', 'YOLOv11', 'Computer Vision', 'Object Detection'],
    image: '/images/logo_detection.png',
    summary: "Mise en place d'une chaîne complète de détection d'objets sur scènes urbaines (voitures, piétons, panneaux, feux) avec YOLOv11. Le projet couvre la préparation des données, le fine-tuning via transfert d'apprentissage, l'évaluation (mAP, précision/rappel) et l'inférence temps réel sur images avec NMS et visualisation des bounding boxes.",
    repo:"https://github.com/Guigz2/Computer_vision",
    notebookHtml:"/notebooks/Computer_Vision.html",
    notebookMb: 37,
    study: {
      headline: 'Détecter les véhicules dans la rue',
      lead: 'Apprendre à YOLOv11 à reconnaître cinq types de véhicules sur des photos de rue.',
      cover: 'vision',
      heroNote: 'Exemple de détection : seules les zones reconnues redeviennent nettes.',
      metric: { value: 0.95, decimals: 2, label: 'de score mAP50 sur les ambulances, 0,68 en moyenne sur 5 types de véhicules, avec YOLOv11.' },
      figures: [
        { value: 0.68, decimals: 2, label: 'de score mAP50 en moyenne', tone: 'cyan' },
        { value: 5, label: 'types de véhicules' },
        { value: 126, label: 'photos de test jamais vues' },
      ],
      method: [
        { title: 'Préparer', text: 'Photos annotées de cinq classes : ambulance, bus, voiture, moto, camion.' },
        { title: 'Spécialiser', text: "Le modèle YOLOv11 nano, déjà entraîné, est affiné pendant 20 passages sur ces photos." },
        { title: 'Évaluer', text: 'Précision, rappel et mAP mesurés sur des photos mises de côté dès le départ.' },
      ],
      result: {
        title: 'Les ambulances sont presque toujours reconnues, les motos restent difficiles',
        columns: ['Classe', 'mAP50', 'Précision', 'Rappel'],
        rows: [
          ['Ambulance', '0,95', '0,87', '1,00'],
          ['Bus', '0,83', '0,83', '0,79'],
          ['Voiture', '0,66', '0,71', '0,61'],
          ['Camion', '0,52', '0,53', '0,50'],
          ['Moto', '0,44', '0,39', '0,44'],
        ],
        best: 0,
      },
    },
  },
  {
    slug: 'projet-reco',
    title: 'Système de recommandation musicale',
    role: 'Embeddings & similarité cosinus',
    year: 2025,
    tags: ['WIP'],
    image: '/images/logo_reco.jpg',
    summary: 'Work in Progress',
  },
  {
    slug: 'projet-IA',
    title: 'Génération de mélodies par IA générative',
    role: 'IA générative',
    year: 2025,
    tags: ['WIP'],
    image: '/images/logo_gen.png',
    summary: 'Work in Progress',
  },
]

/** Projets terminés, dans l'ordre d'affichage. */
const ORDER = ['projet-regression-electrique', 'projet-vision', 'projet-nlp', 'projet-regression-churn', 'projet-sncf-eda']
export type FinishedProject = Project & { study: CaseStudy }
export const finished = ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter((p): p is FinishedProject => !!p?.study)
export const inProgress = projects.filter((p) => !p.study)

export default projects
