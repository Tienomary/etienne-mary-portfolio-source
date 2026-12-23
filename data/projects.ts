export type Project = {
  slug: string;
  image: string;
  label: string;
  shortTitle: string;
  title: string;
  summary: string;
  tags: string[];
  tools: string[];
  featured?: boolean;
  sections: { title: string; paragraphs: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "aircraft-digital-disassembly",
    image: "aeronef",
    label: "Doctorat · Aéronautique",
    title: "Démantèlement des petits aéronefs",
    shortTitle: "Aéronefs en fin de vie",
    summary: "Comment aider les équipes à retrouver les consignes utiles pour déposer une pièce en vue de son réemploi ?",
    tags: ["IA", "Recherche", "Logiciel"],
    tools: ["Arts et Métiers", "I2M Bordeaux", "Doctorat en cours"],
    featured: true,
    sections: [
      {
        title: "Pourquoi les petits aéronefs ?",
        paragraphs: [
          "Une fois l’appareil au sol pour de bon, le sort de chaque pièce reste à décider. Certaines peuvent encore avoir de la valeur, à condition de pouvoir les démonter sans les endommager.",
          "Lorsqu’on cherche à récupérer un composant précis, il faut comprendre ce qui le maintient en place, ce qui en bloque l’accès et quelles précautions prendre. Une grande partie de ce savoir se trouve déjà dans les manuels de maintenance.",
        ],
      },
      {
        title: "Ma question de recherche",
        paragraphs: [
          "Ces manuels ont été rédigés pour entretenir un appareil en service. Comment en tirer parti lorsqu’on prépare son démantèlement ? C’est la question qui guide ma thèse à Arts et Métiers.",
          "Je m’intéresse au rôle de l’intelligence artificielle dans la lecture de ces documents et à la façon dont les équipes pourraient consulter les informations utiles dans l’atelier.",
        ],
      },
    ],
  },
  {
    slug: "sisyfbots",
    image: "portique",
    label: "Robotique · AXL Technologies",
    title: "Sisyfbots, un robot pour la construction",
    shortTitle: "Sisyfbots",
    summary: "De la carte électronique aux essais de mouvement, j’ai participé à la conception d’un robot d’assistance pour la construction.",
    tags: ["Robotique", "Embarqué", "Vision par ordinateur"],
    tools: ["C", "C++", "Python", "Cartes électroniques", "Commande moteur"],
    featured: true,
    sections: [
      {
        title: "Faire bouger le prototype",
        paragraphs: [
          "Chez AXL Technologies, j’ai travaillé comme ingénieur R&D sur un robot cartésien. J’ai intégré les moteurs et les capteurs, conçu les cartes électroniques et programmé la commande des mouvements sur microcontrôleur.",
          "Pour piloter les essais, j’ai aussi développé des outils Python et une interface web. Les commandes transitent par une liaison série entre l’ordinateur et l’électronique embarquée.",
        ],
      },
      {
        title: "Comprendre un écart de mouvement",
        paragraphs: [
          "Quand le mouvement observé ne correspond pas à la consigne, plusieurs causes sont possibles. J’ai travaillé sur le diagnostic du matériel, les tests du logiciel embarqué et l’analyse des images pour mieux estimer l’état du robot.",
          "J’ai également participé à l’intégration des organes de sécurité dans le cadre de la démarche de certification CE. La conception détaillée du prototype reste confidentielle.",
        ],
      },
    ],
  },
  {
    slug: "robotic-laser-inspection",
    image: "laser",
    label: "Vision par ordinateur · Métrologie",
    title: "Inspection de surfaces par laser",
    shortTitle: "Inspection laser",
    summary: "J’étudie la déformation d’un motif laser pour mesurer les écarts de planéité d’un mur.",
    tags: ["Robotique", "Vision par ordinateur", "Recherche"],
    tools: ["Python", "OpenCV", "Calibration", "Triangulation"],
    featured: true,
    sections: [
      {
        title: "Mesurer un mur de 10 m sur 3",
        paragraphs: [
          "Le principe que j’étudie consiste à déplacer une tête optique sur un robot cartésien. Le laser projette un motif d’environ 10 cm sur 3 cm. La caméra observe comment il se déforme lorsque la surface s’écarte du plan de référence.",
          "La difficulté est de passer de cette petite zone de mesure à une carte du mur entier. Chaque observation doit être replacée dans le même repère, en tenant compte de la position du robot.",
        ],
      },
      {
        title: "Quelle précision peut-on garantir ?",
        paragraphs: [
          "Un léger décalage entre la caméra et le laser peut faire apparaître un défaut sur un mur parfaitement plat. La calibration de l’ensemble est donc au centre de cette étude.",
          "Pour valider le principe, il reste à mesurer la répétabilité sur une surface de référence et à vérifier l’influence de la lumière et de la réflectivité du matériau.",
        ],
      },
    ],
  },
  {
    slug: "gaussian-splatting",
    image: "nuage",
    label: "Rendu 3D · Expérimentation",
    title: "Explorer le Gaussian Splatting",
    shortTitle: "Gaussian Splatting",
    summary: "Je teste la façon dont des milliers de petites formes translucides peuvent restituer une scène en trois dimensions.",
    tags: ["3D", "IA", "Logiciel"],
    tools: ["Python", "PyTorch", "OpenGL", "GLFW", "ImGui", "PLY"],
    sections: [
      {
        title: "Que contient une scène ?",
        paragraphs: [
          "En ouvrant un fichier PLY, j’ai voulu comprendre ce qui distingue un simple nuage de points d’une scène en Gaussian Splatting. Chaque élément possède une position, une orientation, des dimensions et une opacité. Sa couleur peut aussi varier selon le point de vue.",
          "Mes expériences portent sur la façon dont ces données se traduisent à l’écran, notamment lorsque la caméra se déplace.",
        ],
      },
      {
        title: "Du fichier à l’image",
        paragraphs: [
          "J’explore la lecture des données et la projection des gaussiennes sur le GPU avec OpenGL. Une visionneuse interactive me permet d’étudier le rôle de l’échelle et de la rotation sur la forme projetée.",
          "Je m’intéresse aussi aux harmoniques sphériques, qui décrivent les variations de couleur en fonction de la direction d’observation.",
        ],
      },
    ],
  },
  {
    slug: "optimisation-catapultage-aeronef",
    image: "catapulte",
    label: "TIPE · 2021–2022",
    title: "À quel angle lancer un planeur ?",
    shortTitle: "Catapulte aéronautique",
    summary: "En prépa, j’ai construit une catapulte instrumentée et comparé trois angles de lancement par chronophotographie et simulation.",
    tags: ["Mécanique", "Embarqué", "Logiciel", "Recherche"],
    tools: ["Python", "Arduino", "CAO 3D", "Chronophotographie"],
    sections: [
      {
        title: "Une catapulte à l’échelle d’une maquette",
        paragraphs: [
          "L’idée vient des aéronefs qui livrent du matériel médical. Pour mon TIPE en prépa TSI, j’ai reproduit le lancement à l’échelle d’un planeur. Le rail en inox découpé au laser et soudé au TIG guide un coulisseau imprimé en 3D. Un ressort et des poulies fournissent l’impulsion.",
          "J’ai modélisé le vol sous Python en tenant compte de la portance et de la traînée, puis comparé les trajectoires calculées aux images du vol.",
        ],
      },
      {
        title: "Un capteur pris en défaut",
        paragraphs: [
          "À 45°, le capteur à ultrasons indiquait une vitesse de sortie de 4,3 m/s. La chronophotographie donnait 5,2 m/s, très proche des 5,13 m/s prévus par le bilan énergétique.",
          "L’accéléromètre saturait lui aussi. J’ai donc retenu la mesure optique pour comparer les trois configurations.",
        ],
      },
    ],
  },
];

export const categories = ["Tous", "Robotique", "IA", "Vision par ordinateur", "Mécanique", "Embarqué", "Logiciel", "Recherche", "3D"];
