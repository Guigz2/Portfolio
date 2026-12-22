export type Formation = {
  slug: string
  school: string
  degree: string       
  period: string       
  location?: string
  description?: string
  details?: string[]   
  link?: string
  /** Titre court et phrase affichés dans Parcours. */
  short: string
  summary: string
  tech?: string[]
}

const formations: Formation[] = [
  {
    slug: 'cpge',
    short: "Classe préparatoire PSI*",
    summary: "Lycée Jean-Baptiste Say, Paris. Maths, physique et sciences de l'ingénieur.",
    school: 'Lycée Jean-Baptiste SAY',
    degree: "Classe Préparatoire aux Grandes Ecoles - Physique Science de l'ingénieur (PSI*)",
    period: '2020-2022',
    location: 'Paris, FR',
    details: [
      'Maths avancées : algèbre linéaire, probas/statistiques',
      'Physique & SI : modélisation, systèmes et méthodes numériques',
      'Algorithmique et résolution de problèmes (logique, complexité)',
      'Initiation à la programmation scientifique (Python/Matlab)',
    ],
    tech: [
      'Python', 'Matlab', 'Algorithmique', 'Statistiques'
    ],
  },
  {
    slug: 'ecole',
    short: "Diplôme d'ingénieur généraliste",
    summary: "IMT Nord Europe, Douai. Spécialisation data, BI et machine learning.",
    school: 'IMT Nord Europe (école issue de la fusion des Mines de Douai et de Télécom Lille)',
    degree: 'Diplôme d’ingénieur généraliste',
    location: 'Douai, FR',
    period: '2022-2025',
    description: "Spécialisation en analyses de données avancées, outils BI, base de données, Machine Learning",
    details: [
      'Bases data : Python, SQL, data viz',
      'Statistiques descriptives & probas',
      'Intro ML : régression, arbres, k-means',
      'Outils d’ingénieur : Git, Linux, gestion de projet',
    ],
    tech: [
      'Python', 'Java', 'Git', 'Linux', 'C','MatLab', 'SQL'
    ],
    link: "https://imt-nord-europe.fr/",
  },
  {
    slug: 'master-ds',
    short: "Semestre de master Data Science",
    summary: "University of West Scotland, Glasgow. Deep learning, NLP et IA générative, en anglais.",
    school: 'University of West Scotland',
    degree: 'Master Data Science',
    period: '2024',
    location: 'Glasgow, UK',
    description: "Etudes en anglais sur : Data Mining, Machine Learning, Deep Learning, IA générative et Business Intelligence",
    details: [
      'Deep Learning (PyTorch/TensorFlow) : CNN, RNN/Transformers',
      'NLP : embeddings, fine-tuning (BERT/DistilBERT), évaluation (F1, ROC-AUC)',
      'IA générative & LLMs (notions), éthique et biais',
      'Feature engineering, sélection de variables, Data Mining avancé',
      'Projet de fin d’études en NLP',
    ],
    tech: [                     
      'PyTorch', 'TensorFlow', 'Scikit-learn', 'Git'
    ],
    link: 'https://www.uws.ac.uk/',
  },
]

export default formations
