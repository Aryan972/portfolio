/**
 * Portfolio & Resume Configuration File
 * Update all your personal information and resume details here.
 * The home page (app/page.tsx) reads everything from this file.
 */

// ==================== PERSONAL INFO ====================
export const personalInfo = {
  fullName: "ABHISHEK NIGAM",
  profileName: "Abhishek Nigam",
  role: "SDE II at Skypoint",
  location: "Bengaluru, India",
  footerDisplayName: ["Abhishek Nigam", "SDE II", "Cross-platform app engineer"],
  email: "nigamabhishek1502@gmail.com",
  profileImage: "/profile.jpg",
  resume: "/resume.pdf",
  currentYear: new Date().getFullYear(),
  contactNumber: "+91 9716905836",
};

// ==================== HERO ====================
export const hero = {
  headline: "I build apps that ship to every screen.",
  summary:
    "SDE II at Skypoint, building cross-platform mobile, desktop and web apps for an agentic AI healthcare platform. 3+ years of experience, previously at IBM.",
  proof: [
    { value: "4+", label: "apps shipped at Skypoint" },
    { value: "2,000+", label: "active users on skyNote" },
    { value: "4", label: "app stores I release to" },
    { value: "200K+", label: "users on IBM Cloud platforms" },
  ],
};

// ==================== SOCIAL LINKS ====================
export const socialLinks = [
  {
    name: "GitHub",
    link: "https://github.com/Aryan972",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/abhishek-nigam-8a5643190/",
    icon: "Linkedin",
  },
  {
    name: "LeetCode",
    link: "https://leetcode.com/u/aryan972/",
    icon: "LeetCode",
  },
];

// ==================== APPS SHIPPED ====================
export type Platform = "iOS" | "Android" | "macOS" | "Windows" | "Desktop" | "Web";

export const apps: {
  name: string;
  tagline: string;
  role: string;
  status: "Live" | "In progress" | "Handed over";
  platforms: { name: Platform; link?: string }[];
  stat?: string;
  featured?: boolean;
}[] = [
  {
    name: "skyNote",
    tagline: "Agentic AI notetaker that records a conversation and writes the transcript, summary and action items.",
    role: "Built the mobile and desktop apps from scratch, set up their release pipeline and shipped them to four stores.",
    status: "Live",
    stat: "2,000+ active users",
    featured: true,
    platforms: [
      { name: "iOS", link: "https://lnkd.in/dWnn4V3r" },
      { name: "Android", link: "https://lnkd.in/dEZHsmAc" },
      { name: "macOS", link: "https://lnkd.in/dSZugtjf" },
      { name: "Windows" },
    ],
  },
  {
    name: "skySchedule",
    tagline: "Workforce app that tracks employee check-in, check-out, punch-in/out and daily activities.",
    role: "Built and shipped the mobile, desktop and web apps from one shared codebase.",
    status: "Live",
    platforms: [
      { name: "iOS", link: "https://apps.apple.com/sa/app/skyschedule-ai/id6801462211" },
      { name: "Android", link: "https://play.google.com/store/apps/details?id=ai.skypoint.skyschedule" },
      { name: "Desktop" },
      { name: "Web" },
    ],
  },
  {
    name: "skyCommand",
    tagline: "AI assistant app with Claude-like capabilities, built for the Skypoint environment.",
    role: "Built the app end to end, then handed it over to the owning team.",
    status: "Handed over",
    platforms: [{ name: "Web" }],
  },
  {
    name: "Employee Experience",
    tagline: "Mobile app for employees, on the Skypoint platform.",
    role: "Building the mobile app now.",
    status: "In progress",
    platforms: [{ name: "iOS" }, { name: "Android" }],
  },
];

// ==================== ABOUT ME (used by older components) ====================
export const aboutMe = {
  creatorProject: {
    name: "skyNote",
    link: "https://lnkd.in/dWnn4V3r",
  },
  intro:
    "SDE II with 3+ years of experience building production apps across mobile, desktop and web with React Native, Electron, React.js and TypeScript.",
  focusArea: "Cross-platform apps",
  focusDescription:
    "At Skypoint I've built 4+ apps end to end, including skyNote with 2,000+ active users. Before that I built cloud platforms and LLM-RAG chatbots at IBM. M.Tech CSE from IIIT Delhi and inventor on a U.S. patent application.",
  keyTechs: [
    { name: "React Native", url: "/technologies/react.svg" },
    { name: "React", url: "/technologies/react.svg" },
    { name: "TypeScript", url: "/technologies/typescript.svg" },
    { name: "NodeJS", url: "/technologies/nodejs.svg" },
    { name: "NextJS", url: "/technologies/nextjs.svg" },
  ],
};

// ==================== EXPERIENCE ====================
export const experience = [
  {
    company: "Skypoint",
    position: "Software Development Engineer II",
    startDate: "Jun 2026",
    endDate: "Present",
    location: "Remote, India",
    companyWebsite: "https://www.linkedin.com/company/skypoint-ai/",
    companyLogo: "",
    status: "Working",
    technologies: [
      { name: "React Native", url: "/technologies/react.svg" },
      { name: "TypeScript", url: "/technologies/typescript.svg" },
      { name: "React", url: "/technologies/react.svg" },
      { name: "NodeJS", url: "/technologies/nodejs.svg" },
    ],
    stack: ["React Native", "Electron", "Expo", "React.js", "TypeScript", "Microsoft Azure", "Claude Code"],
    achievements: [
      "Built 4+ production apps end to end for Skypoint's agentic AI platform for healthcare and senior living, across iOS, Android, macOS, Windows and web.",
      "Built the skyNote mobile and desktop apps from scratch and shipped them to the App Store, Google Play, Mac and Windows. skyNote now has 2,000+ active users.",
      "Shipped skySchedule on mobile, desktop and web from a shared cross-platform codebase, and built skyCommand end to end.",
      "Set up the company's mobile and desktop release pipeline from scratch with Expo and BrowserStack, shipping to 4 app stores.",
      "Built an hourly EHR data restore pipeline for skyData, using Microsoft Azure for backend data storage.",
    ],
  },
  {
    company: "IBM",
    position: "Software Engineer",
    startDate: "Jan 2024",
    endDate: "Jun 2026",
    location: "Bengaluru",
    companyWebsite: "https://www.ibm.com",
    companyLogo: "/companies/ibm.svg",
    status: "Completed",
    technologies: [
      { name: "React", url: "/technologies/react.svg" },
      { name: "NextJS", url: "/technologies/nextjs.svg" },
      { name: "TypeScript", url: "/technologies/typescript.svg" },
      { name: "NodeJS", url: "/technologies/nodejs.svg" },
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "Redux", "LLM-RAG", "Cypress", "AWS", "IBM Cloud"],
    achievements: [
      "Built full-stack enterprise apps for IBM Cloud serving 200K+ users, cutting VM restart time from 2 hours to 25 minutes.",
      "Cut page latency by 50% (4s to 2s) with React Query and Redux, and secured services with JWT, OAuth and RBAC, reducing downtime by 40%.",
      "Built WatsonX AI chatbots on LLM-RAG architectures, improving response accuracy by 30%.",
      "Automated UI testing with Cypress and CI/CD, cutting production bugs by 30%, and resolved 20+ production issues.",
      "Filed a U.S. patent application on AI-driven adaptive VM placement.",
    ],
  },
  {
    company: "IIIT Delhi",
    position: "AI/ML Intern",
    startDate: "Jul 2023",
    endDate: "Dec 2023",
    location: "New Delhi",
    companyWebsite: "https://www.iiitd.ac.in/",
    companyLogo: "/companies/IIITD.jpg",
    status: "Completed",
    technologies: [
      { name: "Generative AI", url: "/technologies/gen_ai.png" },
      { name: "GPT 2", url: "/technologies/GPT.png" },
    ],
    stack: ["GPT-2", "Prompt engineering", "Python"],
    achievements: [
      "Built an AI recipe generator on a fine-tuned GPT-2, improving output relevance by 60% and cutting manual effort by 70%.",
    ],
  },
];

// ==================== PROJECTS ====================
export const projects = [
  {
    name: "Collab Canvas",
    image: "/projects/collab-canvas.png",
    description:
      "A real-time collaborative whiteboard for 10+ users per room, with an event-driven WebSocket backend handling 1,000+ drawing events per session.",
    tools: [
      { name: "React", url: "/technologies/react.svg" },
      { name: "TypeScript", url: "/technologies/typescript.svg" },
      { name: "NodeJS", url: "/technologies/nodejs.svg" },
      { name: "WebSocket", url: "/technologies/websocket.svg" },
    ],
    website: "https://collab-canvas-weld.vercel.app/",
    github: "https://github.com/Aryan972/collab-canvas",
    status: "Completed",
  },
  {
    name: "Infra Optimizer",
    image: "/technologies/resource-cleanup-img.jpeg",
    description:
      "An AI-driven dashboard that finds underused cloud VMs, with Slack alerts and approval steps built into a Jenkins CI/CD pipeline.",
    tools: [
      { name: "NextJS", url: "/technologies/nextjs.svg" },
      { name: "JavaScript", url: "/technologies/javascript.svg" },
      { name: "MongoDB", url: "/technologies/mongodb.svg" },
      { name: "NodeJS", url: "/technologies/nodejs.svg" },
    ],
    website: "",
    github: "",
    status: "Completed",
  },
];

export const totalProjects = projects.length;

// ==================== TECH STACK ====================
export const techStack = [
  {
    category: "Mobile & desktop",
    items: [
      { name: "React Native", path: "react" },
      { name: "Expo", path: "" },
      { name: "Electron", path: "" },
      { name: "iOS & Android releases", path: "" },
      { name: "BrowserStack", path: "" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", path: "react" },
      { name: "Next.js", path: "nextjs" },
      { name: "TypeScript", path: "typescript" },
      { name: "Redux", path: "" },
      { name: "React Query", path: "tanstack" },
      { name: "Tailwind CSS", path: "tailwind" },
    ],
  },
  {
    category: "Backend & data",
    items: [
      { name: "Node.js", path: "nodejs" },
      { name: "REST & GraphQL", path: "" },
      { name: "MongoDB", path: "mongodb" },
      { name: "MySQL", path: "mysql" },
      { name: "Redis", path: "redis" },
      { name: "WebSockets", path: "websocket" },
    ],
  },
  {
    category: "Cloud & tooling",
    items: [
      { name: "Microsoft Azure", path: "" },
      { name: "AWS", path: "" },
      { name: "Docker", path: "" },
      { name: "CI/CD", path: "" },
      { name: "Cypress", path: "cypress" },
      { name: "Git", path: "github" },
    ],
  },
  {
    category: "AI",
    items: [
      { name: "Claude Code", path: "" },
      { name: "Agentic AI", path: "" },
      { name: "LLMs & RAG", path: "gen_ai" },
      { name: "Prompt engineering", path: "" },
    ],
  },
];

// ==================== ACHIEVEMENTS ====================
export const achievements = [
  {
    title: "U.S. patent application",
    detail: "AI-driven adaptive virtual machine placement, proposing 30–40% cloud resource optimization",
    subDetail: "Application No. 19-350188",
    link: "https://github.com/Aryan972/ai-adaptive-vm-placement-patent",
    type: "github",
  },
  {
    title: "Certifications",
    detail: "Salesforce AI Associate, Microsoft Azure Data Fundamentals (DP-900)",
    subDetail: "Verified professional certifications",
    link: "https://drive.google.com/file/d/1FqcLdPp-kwovpJ-hrCw0z1UICbO1G98y/view?usp=sharing",
    type: "drive",
  },
  {
    title: "GATE CSE",
    detail: "AIR 2075 in GATE CSE 2022, qualified in 2021 and 2022",
    subDetail: "Computer Science & Engineering",
    link: "https://drive.google.com/file/d/1EtLjj1PqFHKbsp1bTkNaI0FtLXy5i1L0/view?usp=drive_link",
    type: "drive",
  },
];

// ==================== EDUCATION ====================
export const education = [
  { school: "IIIT Delhi", degree: "M.Tech, Computer Science and Engineering", years: "2022 – 2024", grade: "CGPA 8.62" },
  { school: "REVA University, Bengaluru", degree: "B.Tech, Computer Science and Engineering", years: "2017 – 2021", grade: "CGPA 9.59" },
];

// ==================== GITHUB ====================
export const githubUsername = "Aryan972";

// ==================== FOOTER ====================
export const footerConfig = {
  designCredits: [
    { name: "Chanh Dai", link: "https://chanhdai.com/" },
    { name: "Ramxcodes", link: "https://ramx.in/" },
  ],
  copyrightText: "All rights reserved.",
};
