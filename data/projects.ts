export type Project = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  tags: string[];
  stack: string[];
  status: string;
  accent: "cyan" | "violet" | "amber" | "slate";
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "aircraft-digital-disassembly",
    index: "01",
    title: "Extraction de connaissances par IA pour le désassemblage aéronautique",
    shortTitle: "Désassemblage numérique d’aéronefs",
    eyebrow: "Recherche doctorale · IA · Ingénierie des connaissances",
    summary:
      "Une chaîne de traitement de bout en bout qui transforme des manuels de maintenance aéronautique historiques en connaissances structurées et traçables pour accompagner intelligemment les opérations de fin de vie.",
    tags: ["IA", "Logiciel", "Recherche"],
    stack: ["Python", "OCR", "LayoutLMv3", "Faster R-CNN", "PostgreSQL", "Docker", "OWL"],
    status: "Recherche en cours",
    accent: "cyan",
    featured: true,
  },
  {
    slug: "sisyfbots",
    index: "02",
    title: "Sisyfbots — Système robotique d’assistance pour la construction",
    shortTitle: "Sisyfbots",
    eyebrow: "AXL Technologies · Robotique · Systèmes embarqués",
    summary:
      "Un prototype robotique complet réunissant mécanique, cartes électroniques, commande embarquée, vision par ordinateur et supervision Python pour des opérations de construction.",
    tags: ["Robotique", "Embarqué", "Vision par ordinateur"],
    stack: ["C", "C++", "Python", "PCB", "Commande moteur", "Communication série", "Vision par ordinateur"],
    status: "R&D industrielle",
    accent: "amber",
    featured: true,
  },
  {
    slug: "robotic-laser-inspection",
    index: "03",
    title: "Inspection robotisée de surfaces par laser",
    shortTitle: "Inspection de surfaces par laser",
    eyebrow: "Vision par ordinateur · Robotique · Métrologie",
    summary:
      "Un concept de mesure par lumière structurée pour cartographier la planéité d’un mur à partir de la déformation d’un motif laser, sur une plateforme robotique cartésienne.",
    tags: ["Vision par ordinateur", "Robotique", "Recherche"],
    stack: ["Python", "OpenCV", "Calibration", "Géométrie", "Triangulation", "Métrologie"],
    status: "Étude ciblée",
    accent: "violet",
    featured: true,
  },
  {
    slug: "gaussian-splatting",
    index: "04",
    title: "Expérimentations Gaussian Splatting & visualisation 3D",
    shortTitle: "Laboratoire Gaussian Splatting",
    eyebrow: "R&D expérimentale · 3D · Visualisation GPU",
    summary:
      "Des expérimentations autour des représentations gaussiennes 3D, des données PLY, de la covariance, des harmoniques sphériques et du rendu GPU interactif.",
    tags: ["3D", "IA", "Logiciel"],
    stack: ["Python", "PyTorch", "OpenGL", "GLFW", "ImGui", "PLY"],
    status: "Laboratoire expérimental",
    accent: "slate",
    featured: false,
  },
  {
    slug: "optimisation-catapultage-aeronef",
    index: "05",
    title: "Optimisation du lancement d’un aéronef par catapulte",
    shortTitle: "Catapulte aéronautique",
    eyebrow: "TIPE · CPGE TSI · Mécanique expérimentale",
    summary:
      "Conception d’une catapulte instrumentée et confrontation d’un modèle aérodynamique à la chronophotographie pour identifier le meilleur angle de lancement parmi trois configurations testées.",
    tags: ["Mécanique", "Embarqué", "Logiciel", "Recherche"],
    stack: ["Python", "C / Arduino", "CAO 3D", "Chronophotographie", "Capteur ultrason", "Simulation numérique"],
    status: "TIPE · 2021—2022",
    accent: "cyan",
    featured: false,
  },
];

export const categories = ["Tous", "Robotique", "IA", "Vision par ordinateur", "Mécanique", "Embarqué", "Logiciel", "Recherche", "3D"];
