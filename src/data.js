// Edit this file to update the whole site.
export const profile = {
  name: "Shashwathi",
  title: "Software Developer",
  lede: "I build AI, security and app projects, and I’m looking for a software role through 2027 placements.",
  college: "3rd-year B.Tech Information Technology, Kamaraj College of Engineering and Technology",
  // Optional: put a transparent PNG in the /public folder and set photo: "/me.png"
  photo: "",
  about:
    "I’m a third-year B.Tech Information Technology student at Kamaraj College of Engineering and Technology, Virudhunagar. I like turning ideas into working software, from voice assistants and RAG apps to mobile apps and security projects. I’m preparing for 2027 placements.",
  aboutCards: [
    { title: "Software development", text: "Web and mobile apps with React, Flutter, Android and Firebase." },
    { title: "AI and security", text: "Voice assistants, RAG apps and a security operations project." },
  ],
  ticker: ["AI", "Cybersecurity", "Software development", "Data structures and algorithms"],
};

// Add "live" and "code" links when ready. Empty links are hidden.
export const projects = [
  {
    name: "JARVIS",
    kind: "Desktop voice assistant",
    text: "A local-first voice assistant written in Python. It runs on your own machine, so commands and audio stay with you.",
    stack: ["Python"],
    live: "",
    code: "",
  },
  {
    name: "CyberShield SOC",
    kind: "Security operations project",
    text: "A security operations centre project built by a team of three and documented in a full project report, supervised by Mrs. G. Nivetha.",
    stack: ["Cybersecurity", "Team project"],
    live: "",
    code: "",
  },
  {
    name: "Infosys Financial RAG",
    kind: "AI question answering",
    text: "Ask questions about Infosys quarterly financial reports and get answers drawn from the reports themselves.",
    stack: ["Python", "Streamlit", "RAG"],
    live: "",
    code: "",
  },
  {
    name: "LicenseEase",
    kind: "Android app",
    text: "A production-grade Android portal for applying for and managing e-licenses.",
    stack: ["Android", "Firebase"],
    live: "",
    code: "",
  },
  {
    name: "Expense Tracker",
    kind: "Mobile app",
    text: "A Flutter app for tracking spending. I moved its storage from Hive to Firebase so data syncs across sessions.",
    stack: ["Flutter", "Dart", "Firebase"],
    live: "",
    code: "",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C", "JavaScript", "TypeScript", "Dart", "Kotlin", "PHP"] },
  { group: "Web and apps", items: ["React", "Node.js", "HTML and CSS", "Flutter", "Jetpack Compose"] },
  { group: "Data and cloud", items: ["MongoDB", "Firebase"] },
  { group: "Focus areas", items: ["AI", "Cybersecurity", "Data structures and algorithms"] },
];

export const hackathons = [
  { name: "IGNITRRON’26", text: "Project J.A.R.V.I.S., a 24-hour team hackathon at KPRIET." },
  { name: "PayPal AI Hackathon", text: "Micro-Task Escrow Agent, an agent that holds payment until a small task is done." },
];

export const contact = {
  email: "shashwathibalaguru@gmail.com",
  phone: "8778603474",
  github: "https://github.com/shashwathi-guru307",
  linkedin: "https://www.linkedin.com/in/shashwathi-balaguru",
};
