// Source of truth: public/cv.pdf. Keep this file in sync when the CV changes.

export const personalInfo = {
  name: "Abdur Rafi Syach Ridwan",
  shortName: "Rafi",
  title: "Full Stack Developer",
  location: "Jakarta, Indonesia",
  email: "rafiridwan23@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafisr/",
  linkedinLabel: "linkedin.com/in/rafisr",
  instagram: "https://www.instagram.com/rafisr_",
  instagramLabel: "@rafisr_",
  status: "Full Stack Developer at HIGO",
  tagline: "I build the backends, payment flows, and interfaces behind Wi-Fi portals, recycling kiosks, and hospital systems.",
  about: [
    "I'm a Full Stack Developer with 2+ years of experience building web applications end to end, from database design and APIs to the interfaces people use every day. I like turning complex business processes into systems that are simple to use, reliable in production, and easy for the next developer to maintain."
  ],
  coreStack: ["Node.js", "TypeScript", "Express", "Laravel", "React", "Next.js", "PostgreSQL", "MongoDB", "Valkey"],
  // `kind` picks the icon shown next to each highlight.
  highlights: [
    { kind: "work", text: "2+ years delivering production systems in ad-tech and healthcare" },
    { kind: "degree", text: "Bachelor of Computer Science (Informatics) from Itenas Bandung, Cum Laude, GPA 3.86/4.00" },
    { kind: "scholarship", text: "Djarum Beasiswa Plus Awardee (2022), national merit-based scholarship" },
    { kind: "award", text: "The Best Project Capstone Awardee, Dicoding MSIB Batch 5" },
    { kind: "leadership", text: "Chairperson of Himpunan Mahasiswa Informatika Itenas, named HMJ of the Year 2023" }
  ],
  contactNote: "I am always open to discussing new opportunities, full-stack engineering roles, or technical collaborations. Feel free to reach out via Email or LinkedIn."
};

export const skills = {
  groups: [
    { name: "Programming languages", items: ["JavaScript", "TypeScript", "PHP", "SQL"] },
    { name: "Backend", items: ["Node.js", "Bun", "Express.js", "Elysia", "Laravel", "RESTful APIs", "Payment gateways"] },
    { name: "Frontend", items: ["React.js", "Next.js", "Angular", "Tailwind CSS", "Bootstrap"] },
    { name: "Databases & caching", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Valkey (Redis-compatible)"] },
    { name: "DevOps, tools & practices", items: ["Linux", "Docker", "Nginx", "PM2", "Jenkins (CI/CD)", "Git", "Postman", "Agile/Scrum"] }
  ],
  softSkills: [
    "Leadership & Team Coordination",
    "Analytical & Critical Thinking",
    "Fast Adaptability & Growth Mindset",
    "Effective Communication",
    "Problem Solving",
    "Cross-functional Collaboration"
  ],
  spokenLanguages: ["Indonesian (Native)", "English (TOEFL ITP 540, 2025)"]
};

// `summary` is a short description condensed from the CV bullets. The full detail lives in the CV.
export const curatedExperience = [
  {
    company: "HIGO",
    role: "Full Stack Developer",
    period: "Sep 2025 – Present",
    location: "Jakarta, Indonesia",
    summary: "I'm the PIC for the HIGOspot Wi-Fi captive portal, which serves 800K–1M+ sessions a month. I also integrated 3 payment gateways via SNAP API for a Wi-Fi voucher product handling 4,000–6,000 transactions a month, and built the recycling-machine kiosk and its dashboard on my own.",
    skills: ["Node.js", "Express.js", "React", "Next.js", "PHP", "PostgreSQL", "MongoDB", "SQLite", "Tailwind CSS"]
  },
  {
    company: "Paramarta Cardiovascular Hospital",
    role: "Full Stack Developer",
    period: "Sep 2024 – Sep 2025",
    location: "Bandung, Indonesia",
    summary: "As the sole developer in a two-person IT team, I automated BPJS claim preparation for 150–250 claims a day, cutting turnaround from 2–3 days to next-day. I also brought pharmacy claim printing down to under 15 seconds per patient and built an online patient queue that cut typical waits to 10–20 minutes.",
    skills: ["Laravel", "PHP", "MySQL", "JavaScript", "SIMRS"]
  },
  {
    company: "ICT Unit (UPT TIK), Itenas",
    role: "Full Stack Developer Intern",
    period: "Dec 2022 – Aug 2024",
    location: "Bandung, Indonesia",
    summary: "I built a parcel-tracking web app for campus security that digitized intake for 30+ parcels a day and emailed 60+ lecturers and staff when their packages arrived.",
    skills: ["PHP", "Laravel", "MySQL", "JavaScript"]
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "Jul 2022 – Jul 2024",
    location: "Bandung, Indonesia",
    summary: "I built a Laravel staff-activity and archiving platform for Puskesmas Sekeloa, used by 8+ staff, and landing pages with SEO improvements for 5+ client brands.",
    skills: ["Laravel", "PHP"]
  }
];

// Curated top projects with overview & detailed description.
// The first project is shown as the wide featured card. `wide: true` = the screenshot is a wide crop,
// so the details modal gives it a wider frame. `gallery` names a folder in design-assets/projects/
// whose UI screens are shown in the details modal (run `npm run galleries` after adding screenshots).
export const curatedProjects = [
  {
    id: "sircle",
    gallery: "rvm",
    title: "SirCle RVM Interactive Kiosk",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/projects/rvm/step-1.webp",
    overview: "Interactive web application powering the SirCle Reverse Vending Machine (RVM), enabling users to interact with the machine, learn about accepted recyclable packaging, and complete waste-to-reward transactions.",
    description: "Developed a kiosk-based web application that serves as the primary user interface for RVM machines. The application provides information on accepted packaging, machine usage instructions, promotional content, and a seamless flow for submitting recyclable waste and claiming reward points. Integrated with backend APIs and databases to process transactions and synchronize user and recycling data.",
    tech: ["Next.js", "SQLite", "MongoDB"],
    link: "https://dev-sirsak.higo.id/"
  },
  {
    id: "rvm-dashboard",
    gallery: "rvmdb",
    wide: true,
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
    year: "2025 – 2026",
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
    wide: true,
    title: "HIGO Programmatic Advertising System",
    client: "HIGO",
    category: "Full Stack",
    year: "2025",
    image: "/images/programmatic.png",
    overview: "JavaScript-based advertising system that dynamically injects, serves, and tracks digital advertisements across websites while providing detailed user interaction and campaign performance data.",
    description: "Developed a lightweight JavaScript advertising script capable of dynamically identifying available ad slots, selecting and displaying appropriate advertisements, and tracking user interactions throughout the ad lifecycle. Implemented detailed event logging for impressions, clicks, and ad closures, with data integrated into the backend for monitoring and analysis. Also managed the advertisement airing process to ensure campaigns were properly configured, scheduled, and delivered across supported websites.",
    tech: ["JavaScript", "PHP", "CSS", "MongoDB"],
    link: null
  }
];

export const educationAndLeadership = {
  education: {
    institution: "Institut Teknologi Nasional Bandung",
    degree: "Bachelor of Computer Science (S.Kom.), Informatics",
    period: "Sep 2020 – Aug 2024",
    honor: "Cum Laude",
    gpa: "3.86",
    gpaScale: "4.00",
    highlights: [
      "Djarum Beasiswa Plus Awardee (2022), national merit-based scholarship.",
      "Teaching Assistant (Oct 2022 – Jan 2024): taught 130+ students in programming fundamentals, image processing, and IoT labs."
    ]
  },
  leadership: {
    role: "Chairperson",
    org: "Himpunan Mahasiswa Informatika Itenas",
    period: "Aug 2023 – May 2024",
    award: "HMJ of the Year 2023",
    highlights: [
      "Led the association to the \"HMJ of the Year\" award (2023), ranked best among 14 departmental student associations.",
      "Restructured the organization into 3 departments and 12 divisions, leading 50 staff and 100+ members."
    ]
  },
  research: {
    title: "Application of Self-Organizing Map and K-Means to Cluster Bandwidth Usage Patterns in Campus Environment",
    journal: "Jurnal Online Informatika (JOIN)",
    accreditation: "SINTA 1",
    volume: "Vol. 10 No. 1 (2025)",
    year: "2025",
    url: "https://join.if.uinsgd.ac.id/index.php/join/article/view/1438",
    description: "Undergraduate thesis research optimizing campus network allocation through hybrid machine learning clustering (Self-Organizing Map & K-Means), successfully peer-reviewed and published in an accredited SINTA 1 national journal."
  }
};
