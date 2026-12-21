export const IDENTITY = {
  name: "Priyanka Pandiyan",
  shortName: "Priyanka",
  email: "priyankasuresh857@gmail.com",
  phone: "+91 8807906395",
  phoneHref: "tel:+918807906395",
  location: "Coimbatore, Tamil Nadu",
  status: "Available for Full-Stack Roles & Freelance Projects • Coimbatore, India",
  roles: "MERN Stack Developer • Full-Stack Developer • C++ Tutor • Freelancer",
  github: "https://github.com/priyanka857",
  linkedin: "https://linkedin.com/in/priyanka-s-a830a4301",
  resumeUrl: "/assets/PriyankaMern.pdf",
  logo: "/assets/priyanka-logo.png",
  portrait: "/assets/formal.jpeg",
  aboutPhoto: "/assets/mainabout.jpg",
};

export const MARQUEE_ROW_1 = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "MySQL",
];

export const MARQUEE_ROW_2 = [
  "C",
  "C++",
  "Java",
  "Python",
  "PHP",
  "SQL",
  "Git",
  "GitHub",
  "VS Code",
  "Netlify",
  "Render",
];

export const TECH_STACK = [
  {
    index: "01",
    group: "Languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "PHP", "SQL"],
  },
  {
    index: "02",
    group: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    index: "03",
    group: "Backend & DB",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    index: "04",
    group: "Tools & Cloud",
    items: ["Git", "GitHub", "VS Code", "Netlify", "Render"],
  },
];

export const EXPERIENCE = [
  {
    role: "C++ Tutor",
    org: "Cybernaut Ed Tech, Karur",
    period: "March 2026 – Present",
    bullets: [
      "Teaching C++ programming fundamentals, OOP, and logic building to school & college students.",
      "Guiding learners through coding practice, debugging, and structured problem-solving.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "MCA",
    institution: "RVS College of Engineering and Technology, Coimbatore",
    period: "2025–2027 • Pursuing",
  },
  {
    degree: "BCA",
    institution: "Madurai Kamaraj University",
    period: "2022–2025 • 8.5/10 CGPA",
  },
];

export const CORE_PROJECTS = [
  {
    id: "ecommerce",
    index: "01",
    category: "Commerce • Full-Stack",
    title: "Full-Stack E-Commerce Platform",
    image: "/assets/ecommerce.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    summary:
      "Online store with responsive frontend, cart flows, backend REST APIs, and MongoDB data handling.",
    liveUrl: "https://major-project-1-1-wpcw.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/Major-Project-1.git",
    deepDive: {
      problem:
        "Small retail businesses need a responsive storefront backed by real server-side product, cart, and order management instead of static pages.",
      architecture: [
        "Component-driven React UI structured for crisp mobile and desktop storefront layouts.",
        "Node.js and Express.js REST APIs handling catalog reads and server-side functionality.",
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
    image: "/assets/Socialmedia.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    summary:
      "Full-stack social web application with authentication, user profiles, feeds, and backend integration.",
    liveUrl: "https://socialmedia-frontend-jkwq.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/Major-Project-2",
    deepDive: {
      problem:
        "Interactive social applications require tight coordination across authentication, profiles, dynamic feeds, and reliable server-side persistence.",
      architecture: [
        "React frontend built around user profiles, content feeds, and interactive views.",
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
    image: "/assets/Ddos.png",
    tags: ["Python", "CNN", "LSTM", "Streamlit"],
    summary:
      "Deep ensemble IoT network DDoS detection pipeline paired with an interactive Streamlit app.",
    liveUrl: "https://ddos-project-9ssg.onrender.com",
    sourceUrl: "https://github.com/priyanka857/DDos-Project",
    deepDive: {
      problem:
        "IoT networks face distributed denial-of-service floods that overwhelm constrained endpoints and demand intelligent deep-learning detection.",
      architecture: [
        "Deep ensemble pipeline uniting CNN spatial extraction with LSTM sequential modeling.",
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
    image: "/assets/Car.png",
    tags: ["MERN Stack", "Authentication", "REST API"],
    summary:
      "MERN car booking web application unifying user auth, vehicle management, and admin workflows.",
    liveUrl: "https://carfsd1.onrender.com/",
    sourceUrl: "https://github.com/priyanka857/CarFSD.git",
    deepDive: {
      problem:
        "Manual car booking leads to unorganized scheduling, fragmented fleet visibility, and slow turnaround across customers and admins.",
      architecture: [
        "Full-stack MERN separation linking a responsive React client with Express/Node.js APIs.",
        "Authentication-protected routes separating customer bookings from admin operations.",
        "Structured MongoDB persistence backing vehicle management and reservation records.",
      ],
      outcome:
        "Shipped as a live MERN booking application streamlining authentication, fleet management, and reservation workflows.",
    },
  },
];

export const MINI_PROJECTS = [
  { index: "01", title: "Bookstore CRUD", type: "CRUD APP", url: "https://bookstore-kk1x.onrender.com/" },
  { index: "02", title: "Weather App", type: "API APP", url: "https://weather-app-cnl9.onrender.com/" },
  { index: "03", title: "Gym Website", type: "WEB UI", url: "https://gym-pfvh.onrender.com/" },
  { index: "04", title: "To-do App", type: "UTILITY", url: "https://mini-project-5-dkn9.onrender.com/" },
  { index: "05", title: "News App", type: "FEED UI", url: "https://news-rpqk.onrender.com/" },
  { index: "06", title: "Movie Search", type: "SEARCH UI", url: "https://movie-app-ql1l.onrender.com/" },
];

export const CREDENTIALS = [
  {
    index: "01",
    kind: "Certification",
    title: "Guvi Full-Stack",
    issuer: "GUVI Geeks Network",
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
    desc: "Highest NCC certificate reflecting discipline, leadership, and collaborative execution.",
  },
];
