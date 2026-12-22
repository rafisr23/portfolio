export const personalInfo = {
  name: "Abdur Rafi Syach Ridwan",
  shortName: "Rafi",
  title: "Full Stack Developer",
  experienceYears: "2+",
  location: "Jakarta, Indonesia",
  email: "rafiridwan23@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafisr/",
  instagram: "https://www.instagram.com/rafisr_",
  status: "Full Stack Developer at HIGO"
};

export const skills = {
  hardSkills: [
    {
      category: "Programming Languages",
      items: ["TypeScript", "JavaScript", "PHP", "SQL"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "Bun", "Elysia.js", "Laravel", "REST APIs", "Webhooks", "Payment Integrations (SNAP, QRIS)"]
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "Angular", "Tailwind CSS", "Bootstrap", "HTML", "CSS"]
    },
    {
      category: "Databases & Caching",
      items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Valkey (Redis-compatible)"]
    },
    {
      category: "DevOps & Tools",
      items: ["Docker", "Jenkins (CI/CD)", "Linux", "Nginx", "PM2", "AWS S3", "Git", "Postman"]
    },
    {
      category: "Spoken Languages",
      items: ["Indonesian (Native)", "English (TOEFL ITP 540, 2025)"]
    }
  ]
};

export const curatedExperience = [
  {
    role: "Full Stack Developer",
    company: "HIGO",
    period: "Sep 2025 – Present",
    location: "Jakarta, Indonesia",
    skills: ["TypeScript", "Express.js", "Next.js", "React", "Laravel", "MongoDB", "SQLite", "Docker", "Jenkins"],
    summary: "On a Wi-Fi portal serving 800K+ sessions a month, I brought three payment gateways into a single voucher checkout flow. I also built software for three recycling kiosks that saves transactions locally during outages and syncs them automatically when the connection returns."
  },
  {
    role: "Full Stack Developer",
    company: "Paramarta Cardiovascular Hospital",
    period: "Sep 2024 – Sep 2025",
    location: "Bandung, Indonesia",
    skills: ["Laravel", "PHP", "MySQL", "JavaScript", "SIMRS"],
    summary: "As the hospital's sole developer, I built an online booking and queue system for 200–300 patients a day. Typical waits fell from 30–40 minutes to 10–20. In the pharmacy, I cut printing time for each patient's claim from 5–7 minutes to under 15 seconds."
  },
  {
    role: "Full Stack Developer Intern",
    company: "ICT Unit (UPT TIK), Itenas",
    period: "Dec 2022 – Aug 2024",
    location: "Bandung, Indonesia",
    skills: ["PHP", "Laravel", "MySQL", "JavaScript"],
    summary: "Campus security tracked 30+ daily deliveries with a paper log and WhatsApp. I built and deployed a Laravel app that looks up recipients in the staff directory, emails them when a parcel arrives, and tracks pickups."
  }
];

export const curatedProjects = [
  {
    id: "foomlab",
    title: "FOOM Lab Global Website & CMS",
    client: "FOOM Lab Global",
    category: "Full Stack",
    year: "2026",
    image: "/images/foomlab.png",
    overview: "A multilingual website and custom CMS for four regions, with local product catalogs, pages, and regulatory content.",
    description: "I built the website and CMS with Next.js, Material UI, Express.js, and PostgreSQL. The application reads Cloudflare geolocation headers to select the Indonesian, Japanese, UAE, or global edition. Visitors from unsupported countries see the global site. Missing translations and regional content also fall back to the global version. I added AWS S3 support so the client can configure media storage through environment variables.",
    tech: ["Next.js", "Material UI", "Express.js", "PostgreSQL", "AWS S3", "Cloudflare"],
    link: "https://foomlab.com/en-id"
  },
  {
    id: "sircle",
    title: "SirCle RVM Interactive Kiosk",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/sircle.png",
    overview: "An offline-first kiosk app that lets people recycle packaging and claim rewards at three reverse vending machines.",
    description: "I built the Next.js interface that guides users through accepted packaging, recycling, and reward collection. Each session has a transaction ID. The kiosk saves progress in SQLite first and syncs with MongoDB every five minutes. If the network drops, it logs failed attempts and retries automatically. Matching records by transaction ID lets the app update existing entries without duplicating them.",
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
    description: "I built a dashboard for operators to review transactions, claim times, peak hours, and completion rates across three machines. Operators can inspect packaging photos and manually verify results when the detection model is uncertain.",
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
    overview: "A Wi-Fi captive portal serving 800K+ monthly sessions across free and voucher-based access.",
    description: "I worked with the tech lead to maintain the portal and improve the sign-in flow. I added token-based tracking so the business team could follow the journey from the Wi-Fi portal to the voucher store. I also fixed the media selection logic to prefer WebP and WebM assets when available.",
    tech: ["PHP", "JavaScript", "Tailwind CSS", "MongoDB"],
    link: null
  },
  {
    id: "wifivoucher-captive",
    title: "HIGOspot Wi-Fi Voucher Portal",
    client: "HIGO",
    category: "Full Stack",
    year: "2026",
    image: "/images/wifivoucher-captive.png",
    overview: "A one-click connection from the purchase confirmation page or email, without manually reconnecting to Wi-Fi or entering a code.",
    description: "I integrated Xendit, Pivot, and PVS into the purchase flow using a shared payment interface. PVS uses the SNAP API. I verified webhook signatures and checked transaction status before processing repeat notifications. After purchase, a link redirects the customer to the MikroTik hotspot login page to activate the voucher.",
    tech: ["PHP", "JavaScript", "TypeScript", "React", "Elysia.js", "Express.js", "MongoDB"],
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
    tech: ["JavaScript", "PHP", "CSS", "MongoDB"],
    link: null
  }
];

export const educationAndLeadership = {
  education: {
    institution: "Institut Teknologi Nasional Bandung",
    degree: "Bachelor of Computer Science (S.Kom.), Informatics",
    period: "Sep 2020 – Aug 2024",
    honor: "Cum Laude · GPA 3.86/4.00"
  },
  scholarship: {
    title: "Djarum Beasiswa Plus Awardee 2022",
    issuer: "Djarum Foundation",
    note: "National merit-based scholarship awarded by the Djarum Foundation."
  },
  leadership: {
    role: "Chairperson",
    org: "Himpunan Mahasiswa Informatika Itenas",
    period: "Aug 2023 – May 2024",
    note: "Led 50 staff and 100+ members. Our association won “HMJ of the Year” in 2023 among 14 departmental student associations."
  },
  research: {
    title: "Application of Self-Organizing Map and K-Means to Cluster Bandwidth Usage Patterns in Campus Environment",
    journal: "Jurnal Online Informatika (JOIN)",
    accreditation: "SINTA 1",
    volume: "Vol. 10 No. 1 (2025)",
    url: "https://join.if.uinsgd.ac.id/index.php/join/article/view/1438"
  },
  award: {
    title: "Best Capstone Project",
    issuer: "Dicoding × MSIB Batch 5"
  }
};
