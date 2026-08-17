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
    id: "higo-adtech",
    title: "Programmatic Ad Delivery & Logging Engine",
    client: "HIGO",
    category: "Full Stack / Backend",
    year: "2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    overview: "High-throughput programmatic advertising solution and real-time telemetry logging infrastructure integrated into enterprise captive portals.",
    description: "Engineered scalable ad serving delivery scripts and high-concurrency API endpoints to deliver dynamic ad campaigns with minimal latency. Built real-time telemetry logging pipelines to monitor impressions, click tracking, and performance analytics across enterprise captive network gateways.",
    tech: ["Node.js", "Express.js", "React", "PostgreSQL", "REST APIs"],
    link: "https://higo.id"
  },
  {
    id: "paramarta-simrs",
    title: "Cardiovascular SIMRS & Paperless Queue",
    client: "Paramarta Cardiovascular Hospital",
    category: "Healthcare / Enterprise",
    year: "2024 – 2025",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
    overview: "Hospital information system (SIMRS) enhancement featuring a 100% paperless patient queue workflow and automated BPJS reimbursement export.",
    description: "Maintained and enhanced clinical & administrative SIMRS operations across multiple hospital departments. Digitized the end-to-end patient queue system for faster service and paperless operations, and engineered an automated BPJS reimbursement data export module that reduced manual reporting time by over 70%.",
    tech: ["Laravel", "PHP", "MySQL", "JavaScript", "BPJS Integration"],
    link: "https://rsjantungparamarta.com"
  },
  {
    id: "rvm-waste",
    title: "Reverse Vending Machine (RVM) Smart Waste Platform",
    client: "HIGO",
    category: "Full Stack / IoT",
    year: "2025",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=1200&auto=format&fit=crop",
    overview: "IoT-connected smart web application for automated Reverse Vending Machines, tracking recycling deposits and managing real-time reward redemptions.",
    description: "Developed full-stack web applications connecting hardware recycling deposit machines to cloud dashboards. Enabled real-time machine capacity monitoring, waste data analytics, and seamless point calculation & reward redemptions for users.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "IoT APIs"],
    link: "https://higo.id"
  },
  {
    id: "dicoding-capstone",
    title: "Award-Winning Full-Stack Web Platform",
    client: "Dicoding MSIB Capstone",
    category: "Full Stack",
    year: "2024",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
    overview: "Award-winning full-stack web platform recognized as '#1 Best Project Capstone' in Dicoding Front-End & Back-End Cycle 5.",
    description: "Recognized as the top capstone project among hundreds of participants for clean code practices, modular architecture, comprehensive RESTful API design, robust automated unit and integration tests, and responsive UI design.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    link: null
  }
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
