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
  resumeFile: "./M_Sanjay_DotNet_Resume_v10.pdf",
  resumeDownloadName: "M_Sanjay_DotNet_Resume_v10.pdf",
  heroIntro:
    "Entry-level .NET Full Stack Developer (B.E. ECE, 2026) with project experience in C#, ASP.NET Core (MVC, Web API), Entity Framework Core, SQL Server and React. Passionate about building responsive, user-friendly applications and solving real-world problems.",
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

// Add `githubUrl` and `liveUrl` later once your projects are pushed to GitHub.
export const PROJECTS = [
  {
    id: "muthu-medical",
    title: "Muthu Medical & Stores",
    subtitle: "Cloud Pharmacy Inventory & Medicine Finder",
    filterGroup: "fullstack",
    categoryLabel: "Full Stack",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "live-token",
    title: "LiveToken",
    subtitle: "Real-Time Queue & Token Management System",
    filterGroup: "fullstack",
    categoryLabel: "Full Stack",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "student-ms",
    title: "StudentMS",
    subtitle: "Student Records Management System",
    filterGroup: "desktop",
    categoryLabel: "Desktop",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "tech-path",
    title: "TechPath",
    subtitle: "Career Resource & Learning Hub",
    filterGroup: "frontend",
    categoryLabel: "Frontend",
    githubUrl: null,
    liveUrl: null,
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
