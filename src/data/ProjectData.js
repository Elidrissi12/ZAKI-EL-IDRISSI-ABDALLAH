// --------------------------------------- Project List
export const ProjectList = [
  {
    img: "/images/plant.png",
    title: "PlantGuard",
    description: "Une photo de plante est analysée par un modèle TensorFlow. L’API FastAPI transmet la prédiction à une interface React qui présente le résultat.",
    tech_stack: ["React", "Python", "FastAPI", "TensorFlow"],
    github_url: "https://github.com/Elidrissi12/plant-pfa",
    demo_url: "https://plant-app-elidrissi.vercel.app/",
    featured: true,
  },
  {
    title: "GreenFund",
    category: "Financement de projets",
    description: "L’interface Angular permet à un administrateur de passer en revue les projets en attente et de consulter les transactions. L’API Spring Boot gère les projets et les investissements. Des tests Selenium couvrent la connexion, les routes protégées et la validation d’un projet.",
    tech_stack: ["Java", "Spring Boot", "Angular", "Selenium"],
    github_url: "https://github.com/Elidrissi12/greenfund-backend",
    source_label: "API",
    related_sources: [
      { label: "Interface Angular", url: "https://github.com/Elidrissi12/GreenFund-angular" },
      { label: "Tests Selenium", url: "https://github.com/Elidrissi12/greenfund-selenium-tests" },
    ],
  },
  {
    title: "SmartSupportAI",
    category: "Assistance mobile",
    description: "Une application mobile pour se connecter et consulter ses tickets d’assistance. L’interface en TypeScript s’accompagne d’une API .NET dont le code sépare les règles métier, la logique applicative et l’infrastructure.",
    tech_stack: ["TypeScript", ".NET", "C#"],
    github_url: "https://github.com/Elidrissi12/SmartSupportAI",
    source_label: "API .NET",
    related_sources: [
      { label: "Application mobile", url: "https://github.com/Elidrissi12/SmartSupportAI-front" },
    ],
  },
  {
    title: "BookMyCut",
    category: "Réservation en salon",
    description: "Une API de prise de rendez-vous qui relie salons, coiffeurs, prestations et horaires de travail. Elle gère les réservations et leur statut, avec une authentification par jeton JWT.",
    tech_stack: ["Java", "Spring Boot", "JWT"],
    github_url: "https://github.com/Elidrissi12/BookMyCut",
  },
  {
    img: "/images/homework.png",
    title: "Gestion des devoirs",
    description: "Un espace partagé où les enseignants publient les devoirs et où les élèves déposent leurs réponses. Les notifications facilitent le suivi des remises.",
    tech_stack: ["React", "Node.js", "Express", "MongoDB"],
    github_url: "https://github.com/Elidrissi12/devoir-backend",
    demo_url: "",
    
  },
  {
    img: "/images/umlap.png",
    title: "Éditeur de diagrammes UML",
    description: "Un éditeur pour définir des classes, leurs attributs et leurs méthodes, puis générer le code correspondant en Python, PHP ou Java.",
    tech_stack: ["React"],
    github_url: "https://github.com/Elidrissi12/front-uml",
    demo_url: "https://front-uml-zaki.vercel.app/",
  },
  {
    img: "/images/dalwali.png",
    title: "Clinident",
    description: "Une application de bureau qui réunit dossiers patients, rendez-vous, soins et facturation pour un cabinet dentaire.",
    tech_stack: ["Java", "JavaFX", "MySQL"],
    github_url: "https://github.com/Elidrissi12/clinique",
    demo_url: "",
  },
  {
    img: "/images/IMAR.jpg",
    title: "IMAR HOTEL",
    description: "Une application web et de bureau pour gérer les chambres, les clients, les paiements et les rapports d’un hôtel.",
    tech_stack: ["C#", ".NET", "ASP.NET Core", "WPF/WinForms", "SQL Server"],
    github_url: "https://github.com/Elidrissi12/hotel",
    demo_url: "",
  },
];

// --------------------------------------- Skills

export const stackList = [
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
    name: "HTML",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
    name: "CSS",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
    name: "JavaScript",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
    name: "ReactJS",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg",
    name: "Bootstrap",
  },
  {
    img: "https://www.svgrepo.com/show/372833/django.svg",
    name: "django",
  },
  {
    img: "https://www.svgrepo.com/show/452088/php.svg",
    name: "PHP",
  },
  {
    img: "https://www.svgrepo.com/show/354380/spring-icon.svg",
    name: "Spring boot",
  },
  
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
    name: "Git",
  },
  
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
    name: "NodeJS",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/c/c-original.svg",
    name: "C",
  },
  {
    img: "https://www.svgrepo.com/show/373528/cpp3.svg",
    name: "C++",
  },
  {
    img: "https://www.svgrepo.com/show/452184/csharp.svg",
    name: "C#",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
    name: "Python",
  },
 
  
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
    name: "Java",
  },
  {
    img: "https://www.svgrepo.com/show/354381/sqlite.svg",
    name: "SQLlite",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
    name: "MySQL",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
    name: "MongoDB",
  },
  {
    img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg",
    name: "VS Code",
  },
];
