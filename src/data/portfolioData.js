export const personalInfo = {
  name: "Abdur Rafi Syach Ridwan",
  shortName: "Rafi",
  title: "Full Stack Developer",
  experienceYears: "2+",
  tagline: "Building scalable web applications, robust backends, and high-performance digital products.",
  location: "Bandung / Jakarta, Indonesia",
  email: "rafiridwan23@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafisr/",
  instagram: "https://www.instagram.com/rafisr_",
  status: "Full Stack Developer at HIGO",
  about: "I am a Full Stack Developer with over 2 years of professional experience building scalable backend architectures and modern web applications. Graduated from Institut Teknologi Nasional (Itenas) Bandung in 2024 with Cum Laude honors (GPA 3.86/4.00) and selected as a Djarum Beasiswa Plus Awardee. I specialize in developing resilient API services, high-throughput systems, and clean user interfaces using React, Next.js, Node.js, and Laravel.",
  highlights: [
    "Over 2+ years of experience delivering production web platforms & systems",
    "Bachelor of Informatics from Itenas Bandung (Graduated 2024 with Cum Laude, GPA 3.86/4.00)",
    "Djarum Beasiswa Plus Awardee (Selected out of 10,000+ candidates across Indonesia)",
    "The Best Project Capstone Awardee — Dicoding MSIB Batch 5",
    "Former Chief Executive (Ketua Himpunan) Informatics Department Itenas"
  ]
};

export const skills = {
  hardSkills: [
    { name: "TypeScript", category: "Language" },
    { name: "JavaScript", category: "Language" },
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "PHP", category: "Backend" },
    { name: "Laravel", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MySQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "RESTful APIs", category: "Architecture" },
    { name: "Docker", category: "DevOps" },
    { name: "Git", category: "Tools" }
  ],
  softSkills: [
    "Leadership & Team Coordination",
    "Analytical & Critical Thinking",
    "Fast Adaptability & Growth Mindset",
    "Effective Communication",
    "Problem Solving",
    "Cross-functional Collaboration"
  ]
};

// Curated top experiences
export const curatedExperience = [
  {
    role: "Full Stack Developer",
    company: "HIGO",
    period: "Sep 2025 – Present",
    location: "Jakarta, Indonesia",
    summary: "Developing programmatic advertising solutions, high-throughput ad delivery scripts, API services, captive portal campaigns, and Reverse Vending Machine (RVM) smart waste web platforms.",
    skills: ["Node.js", "React", "Express.js", "PostgreSQL", "Tailwind CSS"]
  },
  {
    role: "Full Stack Developer",
    company: "Paramarta Cardiovascular Hospital",
    period: "Sep 2024 – Sep 2025",
    location: "Bandung, Indonesia",
    summary: "Engineered SIMRS (Hospital Information Management System), transformed the patient queue into a 100% paperless workflow, and built automated BPJS reimbursement data export cutting manual report time by >70%.",
    skills: ["Laravel", "PHP", "MySQL", "JavaScript", "SIMRS"]
  },
  {
    role: "Full Stack Developer Intern",
    company: "UPT TIK Itenas",
    period: "Dec 2022 – Aug 2024",
    location: "Bandung, Indonesia",
    summary: "Developed tailored campus web systems and maintained academic platforms for institutional operations.",
    skills: ["PHP", "Laravel", "MySQL", "JavaScript"]
  }
];

// Curated top projects with overview & detailed description
export const curatedProjects = [
  {
    id: "sircle",
    title: "SirCle RVM Interactive Kiosk",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/sircle.png",
    overview: "Interactive web application powering the SirCle Reverse Vending Machine (RVM), enabling users to interact with the machine, learn about accepted recyclable packaging, and complete waste-to-reward transactions.",
    description: "Developed a kiosk-based web application that serves as the primary user interface for RVM machines. The application provides information on accepted packaging, machine usage instructions, promotional content, and a seamless flow for submitting recyclable waste and claiming reward points. Integrated with backend APIs and databases to process transactions and synchronize user and recycling data.",
    tech: ["Next.js", "SQLite", "MongoDB"],
    link: "https://dev-sirsak.higo.id/"
  },
  {
    id: "rvm-dashboard",
    title: "RVM HIGO Monitoring & Analytics Dashboard",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/rvm-dashboard.png",
    overview: "Comprehensive monitoring and analytics dashboard for managing RVM transactions, user activity, machine interactions, waste detection performance, and recyclable packaging verification.",
    description: "Developed a full-stack dashboard to monitor and analyze data generated across RVM machines. The platform provides detailed transaction logs, user activity records, packaging images, machine usage statistics, detection model accuracy, average user session duration, and packaging trends through interactive visualizations. Also implemented a verification workflow that allows operators to manually review and validate packaging when the detection model produces low-confidence or inaccurate results.",
    tech: ["Next.js", "Express.js", "MongoDB"],
    link: null
  },
  {
    id: "higospot-captive",
    title: "HIGOspot Captive Portal",
    client: "HIGO",
    category: "Full Stack",
    year: "2025 - 2026",
    image: "/images/higospot-captive.png",
    overview: "Web-based captive portal powering the HIGOspot Wi-Fi experience, handling user authentication, campaign and advertising content, and seamless internet access.",
    description: "Enhanced and maintained the existing HIGOspot captive portal across its frontend and backend layers. Improved the user interface, application performance, authentication flow, and backend logic while resolving bugs and implementing new requirements. The portal manages the complete user journey from authentication and campaign or advertising content delivery to successful internet access, including support for internal content and advertising campaigns.",
    tech: ["PHP", "Tailwind CSS", "MongoDB"],
    link: null
  },
  {
    id: "wifivoucher-captive",
    title: "HIGOspot WiFi Voucher Redeem Portal",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/wifivoucher-captive.png",
    overview: "Voucher-based authentication portal for HIGOspot, enabling users to access Wi-Fi using unique voucher codes obtained through an external purchase flow.",
    description: "Developed and enhanced a dedicated authentication experience for HIGOspot Wi-Fi voucher users. Redesigned the authentication interface and adapted the existing captive portal flow to support voucher-based access instead of email authentication. Integrated the voucher redemption process with the existing backend and database infrastructure to validate codes and provide users with seamless internet access.",
    tech: ["PHP", "Tailwind CSS", "MongoDB"],
    link: null
  },
  {
    id: "programmatic",
    title: "HIGO Programmatic Advertising System",
    client: "HIGO",
    category: "Full Stack",
    year: "2025",
    image: "/images/programmatic.png",
    overview: "JavaScript-based advertising system that dynamically injects, serves, and tracks digital advertisements across websites while providing detailed user interaction and campaign performance data.",
    description: "Developed a lightweight JavaScript advertising script capable of dynamically identifying available ad slots, selecting and displaying appropriate advertisements, and tracking user interactions throughout the ad lifecycle. Implemented detailed event logging for impressions, clicks, and ad closures, with data integrated into the backend for monitoring and analysis. Also managed the advertisement airing process to ensure campaigns were properly configured, scheduled, and delivered across supported websites.",
    tech: ["Javascript", "PHP", "CSS", "MongoDB"],
    link: null
  },
];

export const educationAndLeadership = {
  education: {
    institution: "Institut Teknologi Nasional (Itenas) Bandung",
    degree: "Bachelor of Informatics (S.Kom)",
    period: "2020 – 2024",
    honor: "Graduated Cum Laude (GPA 3.86 / 4.00)"
  },
  scholarship: {
    title: "Djarum Beasiswa Plus Awardee 2022",
    issuer: "Djarum Foundation",
    note: "Nationwide merit & leadership scholarship selected out of 10,000+ university applicants."
  },
  leadership: {
    role: "Chief Executive (Ketua Himpunan)",
    org: "Himpunan Mahasiswa Informatika Itenas",
    period: "2023 – 2024",
    note: "Led 50+ committee staff members and 100+ active members in strategic department programs and campus initiatives."
  },
  research: {
    title: "Application of Self-Organizing Map and K-Means to Cluster Bandwidth Usage Patterns in Campus Environment",
    journal: "Jurnal Online Informatika (JOIN)",
    accreditation: "SINTA 1",
    volume: "Vol. 10 No. 1 (2025)",
    url: "https://join.if.uinsgd.ac.id/index.php/join/article/view/1438",
    description: "Undergraduate thesis research optimizing campus network allocation through hybrid machine learning clustering (Self-Organizing Map & K-Means), successfully peer-reviewed and published in an accredited SINTA 1 national journal."
  }
};
