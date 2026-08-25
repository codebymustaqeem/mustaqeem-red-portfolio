// portfolioData.js — Muhammad Mustaqeem Jan
export const personalInfo = {
  name: "Muhammad Mustaqeem Jan",
  firstName: "Mustaqeem",
  brandName: "Mustaqeem",
  title: "Frontend Developer",
  location: "Karachi, Pakistan",
  phone: "+92 349 237 6626",
  emails: { primary: "mustaqeem.codes@gmail.com", secondary: "mustaqeem.codes@gmail.com" },
  summary: "Frontend Developer from Karachi building modern web apps with React, Next.js & TypeScript.",
  resumeUrl: "/Mustaqeem_Resume.pdf",
};

export const socialLinks = {
  github:    "https://github.com/codebymustaqeem",
  linkedin:  "https://www.linkedin.com/in/m-mustaqeem-135b6b419/",
  instagram: "https://www.instagram.com/codebymustaqeem/",
  whatsapp:  "https://wa.me/923492376626",
};

export const heroContent = {
  greeting: "Hi, I'm",
  titleHighlight: "Frontend Developer",
  subtitle: "Building fast, responsive & modern web apps with React, Next.js & TypeScript. Also running e-commerce stores & doing digital marketing.",
  ctaPrimary:   { text: "View My Work",    href: "#projects" },
  ctaSecondary: { text: "Contact Me",      href: "#contact"  },
  ctaResume:    { text: "Download Resume", href: "/Mustaqeem_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Muhammad Mustaqeem Jan</span>, a frontend developer from Karachi, Pakistan dedicated to crafting clean, fast, and beautiful web experiences. I started coding in 2025 and I'm already building real, deployed applications used by real people.`,
  techStack: ["React", "Next.js", "TypeScript"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real web applications",
  description: "A structured, creative approach to building production-ready frontend applications.",
  cards: [
    { number: "01", title: "Research",  text: "Understanding the goal, the user, and the design before writing a single line of code." },
    { number: "02", title: "Design",    text: "Clean layouts, intuitive interfaces and pixel-perfect components that look great on every screen." },
    { number: "03", title: "Develop",   text: "Building responsive frontends with React, Next.js and TypeScript with clean, maintainable code." },
    { number: "04", title: "Deploy",    text: "Pushing to GitHub, deploying on Vercel or Netlify and making everything run fast in production." },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    { title: "Core Frontend",          skills: [{ name: "HTML5", level: 95 }, { name: "CSS3", level: 92 }, { name: "SCSS / Sass", level: 88 }, { name: "JavaScript ES6+", level: 85 }, { name: "TypeScript", level: 78 }] },
    { title: "Frameworks & Libraries", skills: [{ name: "React.js", level: 90 }, { name: "React + Vite", level: 88 }, { name: "Next.js", level: 83 }, { name: "Framer Motion", level: 75 }] },
    { title: "UI / Styling",           skills: [{ name: "Tailwind CSS", level: 90 }, { name: "Bootstrap", level: 92 }, { name: "Material UI (MUI)", level: 78 }, { name: "Responsive Design", level: 94 }] },
    { title: "Backend (Learning)",     skills: [{ name: "Node.js", level: 62 }, { name: "Express.js", level: 58 }, { name: "MongoDB", level: 60 }, { name: "Firebase", level: 65 }] },
    { title: "E-Commerce & Marketing", skills: [{ name: "Shopify", level: 85 }, { name: "Etsy Store Mgmt", level: 88 }, { name: "eBay Store Mgmt", level: 82 }, { name: "Digital Marketing", level: 78 }, { name: "SEO Optimization", level: 75 }] },
    { title: "Tools & Workflow",       skills: [{ name: "Git & GitHub", level: 90 }, { name: "VS Code", level: 96 }, { name: "Figma", level: 72 }, { name: "Vercel / Netlify", level: 88 }, { name: "Canva", level: 80 }] },
  ],
};

export const contentCreation = {
  badge: "What I Do",
  heading: "Beyond just writing code",
  description: "I build products, run stores, and market them — a rare mix of technical and business skills.",
  categories: [
    { title: "Live Web Apps",        description: "Production apps on Vercel and Netlify accessible to real users worldwide.",              stats: "3+ Live Projects", icon: "🚀" },
    { title: "E-Commerce Stores",    description: "Running Shopify, Etsy & eBay stores — I understand code AND the business side of web.", stats: "3 Active Stores",  icon: "🛍️" },
    { title: "Digital Marketing",    description: "Running product promotions, SEO optimization and social campaigns for my stores.",       stats: "Real Campaigns",   icon: "📣" },
    { title: "Open Source Projects", description: "All projects on GitHub with clean commits, proper READMEs and documented code.",        stats: "9+ Repos",         icon: "🐙" },
  ],
};

export const leadershipList = [
  { title: "Frontend Development Training",   description: "Intensive training at a local software house covering HTML, CSS, JavaScript, React, Bootstrap and SCSS with real project work.",          role: "Trainee Developer", badge: "Training"  },
  { title: "Self-Taught Full-Stack Journey",  description: "Learning Node.js, MongoDB and Firebase through real projects — building full-stack apps from scratch independently.",                      role: "Self-Learner",      badge: "Growth"    },
  { title: "E-Commerce Store Operator",       description: "Running live Shopify, Etsy and eBay stores — handling listings, SEO, customer support and store optimization simultaneously.",             role: "Store Operator",    badge: "Business"  },
  { title: "Digital Marketing Practitioner",  description: "Product promotions, keyword research and SEO campaigns for my own stores. I know what converts, not just what looks good.",               role: "Marketer",          badge: "Marketing" },
  { title: "ICS Computer Science Student",    description: "Studying Intermediate Computer Science at Jinnah Government College Karachi while building real commercial projects simultaneously.",      role: "Student",           badge: "Education" },
];

export const internshipsList = [
  { organization: "Local Software House, Karachi",       role: "Frontend Development Trainee",           duration: "2025 – Present", skills: ["Frontend Development", "Responsive Design", "Component Architecture", "Version Control"],               tech: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "SCSS"] },
  { organization: "Independent — Shopify / Etsy / eBay", role: "E-Commerce Operator & Digital Marketer", duration: "2025 – Present", skills: ["Store Management", "Product Research", "SEO Optimization", "Digital Marketing", "Customer Support"], tech: ["Shopify", "Etsy", "eBay", "Canva", "SEO Tools", "Analytics"] },
  { organization: "Freelance — Web Development",         role: "Frontend Developer (Freelance)",         duration: "2025 – Present", skills: ["Client Communication", "UI Development", "Deployment", "Project Delivery"],                             tech: ["React", "Next.js", "Tailwind CSS", "Vercel", "Netlify"] },
];

export const softSkillsList = [
  { name: "Fast Learner",      icon: "⚡", desc: "From zero to React, Next.js & TypeScript within a year through focused, disciplined self-study." },
  { name: "Detail-Oriented",   icon: "🎯", desc: "Pixel-perfect UI, clean code and responsive layouts — I notice what others miss." },
  { name: "Problem Solving",   icon: "🧩", desc: "Breaking down complex UI challenges into clean, modular, reusable components." },
  { name: "Business Thinking", icon: "💡", desc: "Running real stores teaches you what users actually want, not just what looks nice." },
  { name: "Communication",     icon: "💬", desc: "Clear, professional communication with clients and collaborators in fluent English." },
  { name: "Adaptability",      icon: "🌟", desc: "Quick to pick up new tools — currently learning Node.js, MongoDB, and Firebase." },
  { name: "Time Management",   icon: "⏰", desc: "Balancing ICS studies, freelance work, e-commerce and self-study simultaneously." },
  { name: "Remote-Ready",      icon: "🌍", desc: "Fluent in English, comfortable with async work and remote collaboration via GitHub." },
];

export const projects = [
  { id: "equran",    number: "01", badge: "🚀 Flagship Project", isFlagship: true,  title: "eQuran LMS Portal",              description: "Full Learning Management System for online Quran education — student enrollments, course tracking, progress dashboards and a clean admin interface. Built with Next.js, React 19, TypeScript and Tailwind. Deployed live on Vercel.", techTags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"], links: { github: "https://github.com/codebymustaqeem", demo: "https://equran-ten.vercel.app/" } },
  { id: "tekisky",   number: "02", badge: null, isFlagship: false, title: "Tekisky — Tech Company Website",  description: "Modern tech company landing page with services, portfolio and team sections. Premium UI with smooth animations and mobile-first responsive design. Live in production.",                                                                              techTags: ["React", "Next.js", "SCSS", "Framer Motion"],        links: { github: "https://github.com/codebymustaqeem", demo: "https://tekisky.com/" } },
  { id: "speedline", number: "03", badge: null, isFlagship: false, title: "Speedline Auto Parts",            description: "Complete e-commerce storefront for auto parts — product catalogue, search, cart and checkout. Deployed live on Netlify.",                                                                                                                         techTags: ["React", "JavaScript", "Bootstrap", "CSS3"],         links: { github: "https://github.com/codebymustaqeem", frontendDemo: "https://speedlineautoparts.netlify.app/" } },
  { id: "chat",      number: "04", badge: null, isFlagship: false, title: "Real-Time Group Chat",            description: "WhatsApp-style group chat with password-protected rooms, live user lists and real-time messaging. Built with Express and Socket.io — my first Node.js backend project.",                                                                          techTags: ["Node.js", "Express", "Socket.io", "JavaScript"],    links: { github: "https://github.com/codebymustaqeem/ChatBox" } },
  { id: "kitchen",   number: "05", badge: null, isFlagship: false, title: "Home Kitchen — Food Ordering",    description: "React food ordering app with category filters, search, location selector and WhatsApp-based cart checkout. Built using Context API for state management.",                                                                                           techTags: ["React", "Context API", "SCSS", "Vite"],             links: { github: "https://github.com/codebymustaqeem/Home-Kitchen" } },
  { id: "gitfinder", number: "06", badge: null, isFlagship: false, title: "GitFinder — GitHub Profile Search", description: "Search any GitHub username and see their full profile, repos, stars, forks and language breakdown. Uses the GitHub public API — no key needed.",                                                                                               techTags: ["React", "GitHub API", "Axios", "Vite"],             links: { github: "https://github.com/codebymustaqeem/GitFinder" } },
];

export const certificates = {
  featured: [
    { name: "Frontend Development Training",  issuer: "Local Software House, Karachi", icon: "🎓" },
    { name: "React & Next.js Development",    issuer: "Self-Study / Docs & YouTube",   icon: "⚛️" },
    { name: "Responsive Web Design",          issuer: "freeCodeCamp",                  icon: "📱" },
    { name: "JavaScript Algorithms",          issuer: "freeCodeCamp",                  icon: "⚡" },
    { name: "Shopify Store Management",       issuer: "Shopify Learn",                 icon: "🛍️" },
    { name: "Git & GitHub Fundamentals",      issuer: "GitHub / Self-Study",           icon: "🐙" },
  ],
  viewAllUrl: "https://github.com/codebymustaqeem",
};

export const education = {
  degree: "Intermediate – ICS (Computer Science)",
  institution: "Jinnah Government College, Karachi",
  cgpa: "In Progress",
  graduation: "2027",
  twelfth: "ICS Computer Science – In Progress",
  tenth: "Matric (Science) – Completed 2024",
};

export const footerContent = {
  taglines: ["Frontend Development", "React · Next.js · TypeScript", "Available for Freelance Work"],
  credential: "Frontend Developer · Karachi 🇵🇰",
  copyright: "© 2025 Muhammad Mustaqeem Jan. All rights reserved.",
};

export const emailjsConfig = {
  serviceId:  import.meta.env.VITE_EMAILJS_SERVICE_ID  || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey:  import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || "YOUR_EMAILJS_PUBLIC_KEY",
};
