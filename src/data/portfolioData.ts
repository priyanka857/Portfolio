import type {
  Credential,
  EducationItem,
  ExperienceItem,
  Identity,
  MiniProject,
  Project,
  ResearchPublication,
  TechGroup,
} from "../types/portfolio";

export const IDENTITY: Identity = {
  name: "Priyanka Pandiyan",
  shortName: "Priyanka",
  email: "priyankasuresh857@gmail.com",
  phone: "+91 8807906395",
  phoneHref: "tel:+918807906395",
  location: "Coimbatore, Tamil Nadu",
  status: "Available for Full-Stack Roles & Freelance • Coimbatore, India",
  roles: "MERN Stack Developer • Full-Stack Developer • C++ Tutor • Freelancer",
  github: "https://github.com/priyanka857",
  linkedin: "https://linkedin.com/in/priyanka-s-a830a4301",
  resumeUrl: "/assets/PriyankaMern.pdf",
  logo: "/assets/priyanka-logo.png",
  portrait: "/assets/formal.jpeg",
  aboutPhoto: "/assets/mainabout.jpg",
};

export const CORE_PROJECTS: readonly Project[] = [
  {
    id: "ecommerce",
    index: "01",
    category: "Commerce • Full-Stack",
    title: "Full-Stack E-Commerce Platform",
    image: "/assets/ecommerce.webp",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    summary:
      "Online store built with responsive UI, product & cart flows, backend REST APIs, and MongoDB data handling.",
    liveUrl: "https://major-project-1-1-wpcw.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/Major-Project-1.git",
    deepDive: {
      problem:
        "Small retail businesses need a responsive storefront backed by real server-side product, cart, and order handling instead of static brochure pages.",
      architecture: [
        "Component-driven React UI structured for crisp mobile and desktop storefront layouts.",
        "Node.js and Express.js REST APIs powering catalog reads and server-side functionality.",
        "MongoDB schema design providing structured product and cart persistence.",
      ],
      outcome:
        "Shipped live on Render with open-source code on GitHub, demonstrating complete end-to-end MERN integration.",
    },
  },
  {
    id: "social",
    index: "02",
    category: "Social App • Full-Stack",
    title: "Social Media Platform",
    image: "/assets/Socialmedia.webp",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    summary:
      "Full-stack social web application combining authentication, user profiles, feeds, and backend integration.",
    liveUrl: "https://socialmedia-frontend-jkwq.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/Major-Project-2",
    deepDive: {
      problem:
        "Interactive social applications demand tight coordination between authentication, profiles, dynamic content feeds, and reliable server-side persistence.",
      architecture: [
        "React frontend structured around user profiles, content feeds, and interactive views.",
        "Node.js and Express.js backend APIs handling authenticated actions and data sync.",
        "MongoDB collections modeling user identity and feed content relationships.",
      ],
      outcome:
        "Deployed live on Render with clean frontend-to-backend integration and source code on GitHub.",
    },
  },
  {
    id: "ddos",
    index: "03",
    category: "AI Security • ISBN Research",
    title: "DDoS Attack Detection App",
    image: "/assets/Ddos.webp",
    tags: ["Python", "CNN", "LSTM", "Streamlit"],
    summary:
      "Deep ensemble IoT network DDoS detection pipeline paired with an interactive Streamlit application.",
    liveUrl: "https://ddos-project-9ssg.onrender.com",
    sourceUrl: "https://github.com/priyanka857/DDos-Project",
    deepDive: {
      problem:
        "IoT networks face distributed denial-of-service floods that exhaust constrained endpoints and require automated deep-learning detection.",
      architecture: [
        "Deep ensemble workflow uniting CNN spatial feature extraction with LSTM sequential modeling.",
        "Interactive Streamlit interface for transparent visual inspection and inference.",
        "Backed by published IoT security research carrying ISBN 978-93-90084-81-4.",
      ],
      outcome:
        "Published as Deep Ensemble IoT Security Research (ISBN: 978-93-90084-81-4) and deployed live on Render.",
    },
  },
  {
    id: "gotrip",
    index: "04",
    category: "Booking Platform • MERN",
    title: "GoTrip / Car Booking System",
    image: "/assets/Car.webp",
    tags: ["MERN Stack", "Authentication", "REST API"],
    summary:
      "MERN car booking web application unifying user authentication, vehicle management, and admin workflows.",
    liveUrl: "https://carfsd1.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/CarFSD.git",
    deepDive: {
      problem:
        "Manual car booking leads to unorganized scheduling, fragmented fleet visibility, and slow workflows across customers and admins.",
      architecture: [
        "Full-stack MERN separation linking a responsive React client with Express/Node.js APIs.",
        "Authentication-protected routes separating customer bookings from admin operations.",
        "Structured MongoDB persistence backing vehicle inventory and reservation records.",
      ],
      outcome:
        "Shipped as a live MERN booking application streamlining authentication, fleet management, and reservation workflows.",
    },
  },
];

export const MINI_PROJECTS: readonly MiniProject[] = [
  { index: "01", title: "Bookstore CRUD", type: "CRUD APP", url: "https://bookstore-kk1x.onrender.com/" },
  { index: "02", title: "Weather App", type: "API APP", url: "https://weather-app-cnl9.onrender.com/" },
  { index: "03", title: "Gym Website", type: "WEB UI", url: "https://gym-pfvh.onrender.com/" },
  { index: "04", title: "To-do App", type: "UTILITY", url: "https://mini-project-5-dkn9.onrender.com/" },
  { index: "05", title: "News App", type: "FEED UI", url: "https://news-rpqk.onrender.com/" },
  { index: "06", title: "Movie Search", type: "SEARCH UI", url: "https://movie-app-ql1l.onrender.com/" },
];

export const RESEARCH: ResearchPublication = {
  isbn: "978-93-90084-81-4",
  title: "DDoS Detection in IoT using Deep Ensemble Learning",
  summary:
    "Published Deep Ensemble IoT Security Research proposing an optimized CNN + LSTM deep ensemble architecture for accurate IoT DDoS attack detection, paired with an interactive Streamlit detection interface.",
  ensemble: "CNN + LSTM Deep Ensemble",
  domain: "IoT Network Security",
  liveUrl: "https://ddos-project-9ssg.onrender.com",
  repoUrl: "https://github.com/priyanka857/DDos-Project",
};

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    index: "01",
    role: "C++ Tutor",
    org: "Cybernaut Ed Tech, Karur",
    period: "March 2026 – Present",
    bullets: [
      "Teaching C++ programming concepts, OOP, and logic building to school & college students.",
      "Supporting learners through practical coding exercises, debugging, and problem-solving.",
    ],
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    index: "01",
    degree: "MCA",
    institution: "RVS College of Engineering and Technology, Coimbatore",
    period: "2025–2027 • Pursuing",
  },
  {
    index: "02",
    degree: "BCA",
    institution: "Madurai Kamaraj University",
    period: "2022–2025 • 8.5/10 CGPA",
  },
];

export const TECH_STACK: readonly TechGroup[] = [
  {
    key: "languages",
    index: "01",
    group: "Languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "PHP", "SQL"],
  },
  {
    key: "frontend",
    index: "02",
    group: "Frontend",
    items: ["React.js", "TypeScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    key: "backend",
    index: "03",
    group: "Backend & DB",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    key: "tools",
    index: "04",
    group: "Tools & Cloud",
    items: ["Git", "GitHub", "VS Code", "Netlify", "Render"],
  },
];

export const CREDENTIALS: readonly Credential[] = [
  {
    index: "01",
    kind: "Certification",
    title: "Full Stack Developer",
    issuer: "Guvi Geeks Network",
    desc: "Hands-on certification across frontend UI, Node.js/Express REST APIs, MongoDB, and deployment.",
  },
  {
    index: "02",
    kind: "Award",
    title: "State Level Debug Winner",
    issuer: "Intercollegiate Meet",
    desc: "Winner recognized for rapid code tracing, logic correction, and competitive debugging.",
  },
  {
    index: "03",
    kind: "Credential",
    title: "NCC 'C' Certificate",
    issuer: "National Cadet Corps",
    desc: "Highest NCC certificate reflecting discipline, leadership, and teamwork.",
  },
];
