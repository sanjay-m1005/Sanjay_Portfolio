export const PROFILE = {
  brand: "SANJAY",
  initial: "S",
  name: "M. Sanjay",
  role: ".NET Full Stack Developer",
  typingRoles: [
    ".NET Full Stack Developer",
    "ASP.NET Core & Web API Developer",
    "React.js Frontend Developer",
  ],
  location: "Chennai, Tamil Nadu, India",
  shortLocation: "Chennai",
  email: "sanjaymohan1005@gmail.com",
  phone: "+91 63815 77443",
  phoneHref: "tel:+916381577443",
  whatsappHref: "https://wa.me/916381577443",
  linkedin: "https://www.linkedin.com/in/sanjaymohan10",
  github: "https://github.com/sanjay-m1005",
  profileImage: "./images/profile.jpg",
  resumeFile: "./M_SANJAY_DOTNET_RESUME.pdf",
  resumeDownloadName: "M_SANJAY_DOTNET_RESUME.pdf",
  heroIntro:
    "Entry-level .NET Full Stack Developer and B.E. ECE graduate (2026) with project experience in C#, ASP.NET Core (MVC and Web API), Entity Framework Core, SQL Server and React. Built and deployed a full-stack pharmacy inventory application with JWT-secured REST APIs and role-based access.",
  aboutSummary:
    "I am a B.E. ECE graduate (2026) from Rajalakshmi Engineering College, Thandalam, based in Chennai. I enjoy building responsive React interfaces, secure ASP.NET Core APIs, and database-driven SQL Server applications.",
  education: {
    degree: "Bachelor of Engineering (B.E.) — ECE",
    fullDegree: "Electronics & Communication Engineering",
    college: "Rajalakshmi Engineering College",
    location: "Thandalam, Chennai",
    duration: "2026 Graduate",
    score: "67%",
  },
  training: {
    title: ".NET Full Stack Developer Trainee",
    organization: "SLA Institute, Chennai",
    subtitle: "Professional Training",
    description:
      "Hands-on full stack development training covering C#, ASP.NET Core, SQL Server with stored procedures, and responsive web interfaces using HTML5, CSS3, Bootstrap, Tailwind CSS, JavaScript and React.",
    highlights: ["C# & ASP.NET Core", "SQL Server & T-SQL", "React & Modern CSS"],
  },
  softSkills: [
    "Problem-Solving",
    "Communication",
    "Teamwork",
    "Adaptability",
    "Continuous Learning",
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "training", label: "Training" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SKILLS = [
  { name: "C#", category: "Language", color: "#EF4444" },
  { name: "JavaScript", category: "Language", color: "#F97316" },
  { name: "SQL", category: "Language", color: "#FB923C" },
  { name: "ASP.NET Core MVC", category: "Backend", color: "#EF4444" },
  { name: "ASP.NET Core Web API", category: "Backend", color: "#F97316" },
  { name: "Entity Framework Core", category: "Backend", color: "#FB923C" },
  { name: "ADO.NET", category: "Backend", color: "#EF4444" },
  { name: "JWT", category: "Backend", color: "#F97316" },
  { name: "SignalR", category: "Backend", color: "#FB923C" },
  { name: "HTML5", category: "Frontend", color: "#F97316" },
  { name: "CSS3", category: "Frontend", color: "#EF4444" },
  { name: "React.js", category: "Frontend", color: "#FB923C" },
  { name: "Bootstrap", category: "Frontend", color: "#EF4444" },
  { name: "Tailwind CSS", category: "Frontend", color: "#F97316" },
  { name: "SQL Server", category: "Database", color: "#FB923C" },
  { name: "T-SQL & Stored Procs", category: "Database", color: "#EF4444" },
  { name: "OOP & Collections", category: "Core", color: "#F97316" },
  { name: "Git & GitHub", category: "Tools", color: "#FB923C" },
  { name: "Visual Studio", category: "Tools", color: "#EF4444" },
  { name: "VS Code & npm", category: "Tools", color: "#F97316" },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "desktop", label: "Desktop" },
];

export const PROJECTS = [
  {
    id: "muthu-medical",
    title: "MediTrack",
    subtitle: "Cloud Pharmacy Inventory & Medicine Finder",
    filterGroup: "fullstack",
    categoryLabel: "Full Stack",
    description:
      "Built and deployed a full-stack pharmacy inventory app for 2,000+ medicines with storage-box photo lookup, fast prefix search, and medicine alternatives.",
    highlights: [
      "JWT & role-based REST API security",
      "Compressed box images from 1.64 MB to ~93 KB",
      "EF Core migrations, indexing & Dockerized API",
    ],
    technologies: [
      "React.js",
      "ASP.NET Core Web API",
      "EF Core",
      "SQL Server",
      "Cloudinary",
      "JWT",
      "Docker",
    ],
    githubUrl: "https://github.com/sanjay-m1005/muthu-medical",
    liveUrl: "https://muthu-medical.vercel.app",
  },
  {
    id: "live-token",
    title: "QueueLess",
    subtitle: "Real-Time Queue & Token Management System",
    filterGroup: "fullstack",
    categoryLabel: "Full Stack",
    description:
      "A real-time digital queue and smart token booking platform with separate Admin and User portals across 10 service sectors to reduce waiting time.",
    highlights: [
      "Live token movement & alerts using SignalR",
      "Serializable transactions prevent double booking",
      "Leaflet map search, GPS & Haversine distance sorting",
    ],
    technologies: [
      "ASP.NET Core MVC",
      "EF Core",
      "SQL Server",
      "Identity",
      "SignalR",
      "Leaflet.js",
      "Bootstrap 5",
    ],
    githubUrl: "https://github.com/sanjay-m1005/Smart-Token-Booking-System",
    liveUrl: null,
  },
  {
    id: "student-ms",
    title: "Student Management System",
    subtitle: "WinForms Desktop Application • SQL Server",
    filterGroup: "desktop",
    categoryLabel: "Desktop",
    description:
      "A Windows desktop application to manage student records with dashboard analytics, search, filtering, and secure admin authentication.",
    highlights: [
      "Full CRUD built with the Repository Pattern",
      "Salted PBKDF2 (SHA-256) admin password hashing",
      "Parameterized queries preventing SQL injection",
    ],
    technologies: ["C#", ".NET 10", "WinForms", "ADO.NET", "SQL Server"],
    githubUrl: "https://github.com/sanjay-m1005/StudentMS",
    liveUrl: null,
  },
  {
    id: "tech-path",
    title: "TechPath",
    subtitle: "Career Resource & Learning Hub",
    filterGroup: "frontend",
    categoryLabel: "Frontend",
    description:
      "A React single-page app organizing 177 learning and career platforms across 10 categories with search, filtering, and personal study planning.",
    highlights: [
      "Task scheduling with reminders & calendar view",
      "Progress dashboard for student study tracking",
      "Global state via Context API, Hooks & LocalStorage",
    ],
    technologies: [
      "React.js",
      "Vite",
      "React Router",
      "Context API",
      "LocalStorage",
    ],
    githubUrl: "https://github.com/sanjay-m1005/Tech-Path-app-",
    liveUrl: "https://sanjay-m1005.github.io/Tech-Path-app-/",
  },
];

export const CERTIFICATE_CATEGORIES = [
  "All",
  "Achievement",
  "Web Development",
  "Cloud & IoT",
];

// Add `file`, `isPdf`, and `verifyUrl` later when you share your certificates.
export const CERTIFICATES = [
  {
    id: "startup-empire",
    title: "Startup Empire Competition — Second Place",
    subtitle: "Team Bridge • Project Talara",
    issuer: "SLA Institute",
    date: "Sep 2026",
    category: "Achievement",
    file: null,
    isPdf: false,
    verifyUrl: null,
  },
  {
    id: "sla-codeathon",
    title: "SLA Codeathon 2026",
    subtitle: "Certificate of Participation • Team Binary Brains",
    issuer: "SLA Institute",
    date: "2026",
    category: "Achievement",
    file: null,
    isPdf: false,
    verifyUrl: null,
  },
  {
    id: "ibm-html-css-js",
    title: "HTML, CSS, and JavaScript for Beginners",
    subtitle: "IBM SkillsNetwork Course",
    issuer: "IBM SkillsNetwork / SLA Institute",
    date: "Dec 2026",
    category: "Web Development",
    file: null,
    isPdf: false,
    verifyUrl: null,
  },
  {
    id: "nptel-swayam",
    title: "NPTEL (SWAYAM) Certifications",
    subtitle: "IoT • Cloud Computing • Entrepreneurship",
    issuer: "NPTEL / SWAYAM",
    date: "Verified Later",
    category: "Cloud & IoT",
    file: null,
    isPdf: false,
    verifyUrl: null,
  },
];
