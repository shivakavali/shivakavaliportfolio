// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "K Shiva Kumar",
  location: "Navi Mumbai, India",
  availability: "Open to Remote",
  headline: "Software Engineer — Full-Stack, AI-Native Systems & Platform Engineering",
  intro:
    "I build strongly typed, low-latency web platforms, real-time analytics dashboards, and AI-native MCP workflows, owning delivery end to end from UI architecture to backend integrations.",
  email: "shivakavali4991@gmail.com",
  phone: "+91-9381155692",
  github: "https://github.com/shivakavali",
  linkedin: "https://linkedin.com/in/shivakavali4991",
  resumeUrl: "#", // Replace with your resume link
};

export const metrics = [
  { value: "400+", label: "DSA problems solved" },
  { value: "5★", label: "Java on HackerRank" },
  { value: "Databricks", label: "Certified Data Engineer" },
  { value: "Accenture", label: "Associate Software Engineer" },
];

export const projects = [
  {
    title: "AgentFlow",
    status: "In progress",
    tagline: "AI-native workflow & MCP integration platform",
    summary:
      "Multi-tenant, AI-native operations platform replacing manual spreadsheet workflows with structured entities, RBAC, and automated agentic actions.",
    stack: ["TypeScript", "Node.js", "React", "MCP", "OAuth2", "MongoDB"],
    link: "https://github.com/shivakavali/agentflow-mcp",
  },
  {
    title: "Used Bikes Analytics",
    tagline: "Interactive analytics & automated reporting platform",
    summary:
      "Full-stack analytics app processing large-scale automotive datasets with live KPIs, multi-dimensional drill-downs, and one-click Excel and PowerPoint exports.",
    stack: ["React", "TypeScript", "Highcharts", "ExcelJS", "PptxGenJS", "PySpark"],
    link: "https://github.com/shivakavali/Used_Bikes_Data_Analysis",
  },
  {
    title: "DoBojanam",
    tagline: "Full-stack e-commerce platform",
    summary:
      "Responsive cross-device e-commerce platform with real-time inventory tracking, RESTful CRUD APIs, JWT auth, and checkout workflows.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    link: "https://github.com/shivakavali/DoBojanam",
  },
  {
    title: "Daily-Dose",
    tagline: "Multi-source API aggregator & content sync app",
    summary:
      "News web app ingesting and normalizing live multi-category APIs with low-latency retrieval, Bcrypt/JWT auth, and personalized views.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "REST APIs"],
    link: "https://github.com/shivakavali/Daily-Dose-News-App",
  },
];

export const experience = [
  {
    period: "Feb 2026 – Present",
    role: "Associate Software Engineer, Front-End & Platform Engineering",
    company: "Accenture",
    points: [
      "Own end-to-end delivery of an enterprise analytics web platform using React, TypeScript, Redux Toolkit, and Highcharts.",
      "Architect reusable, strongly typed UI components and state workflows for complex operational datasets.",
      "Build automated reporting and export pipelines using Node.js, ExcelJS, and PptxGenJS directly from live dashboard metrics.",
      "Integrate backend REST APIs with error handling, pagination, and validation guardrails; accelerate delivery with GitHub Copilot.",
    ],
  },
  {
    period: "Dec 2025 – Feb 2026",
    role: "Data Annotator & Quality Reviewer (Remote Contract)",
    company: "Innodata Inc.",
    points: [
      "Evaluated structured and text datasets for AI/ML pipelines against strict multi-level rubrics under NDA compliance.",
      "Reviewed peer-annotated submissions for technical consistency and enforced objective quality criteria.",
    ],
  },
];

export const skills = [
  { category: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "Python", "Java", "SQL (MySQL, BigQuery)", "HTML5", "CSS3"] },
  { category: "Frontend & analytics", items: ["React.js", "Vite", "Redux Toolkit", "Highcharts", "Tailwind CSS", "ExcelJS", "PptxGenJS"] },
  { category: "Backend & integrations", items: ["Node.js", "Express.js", "REST APIs", "OAuth2", "Webhooks", "Pagination", "JWT & Bcrypt"] },
  { category: "AI-native & evaluation", items: ["MCP architecture", "Tool registries & JSON schemas", "RAG (LangChain, Hugging Face)", "Rubric-based evaluation"] },
  { category: "Data & tooling", items: ["MongoDB", "MySQL", "BigQuery", "PySpark", "Databricks", "Git & GitHub", "Automated testing"] },
];

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "Lovely Professional University, Punjab",
    period: "Aug 2022 – Jun 2025",
    score: "CGPA 7.83",
  },
  {
    degree: "Diploma in Electronics & Communication Engineering",
    school: "Government Institute of Electronics, Hyderabad",
    period: "Jun 2018 – Feb 2022",
    score: "76.22%",
  },
];

export const certifications = [
  { name: "Databricks Certified Data Engineer Associate", date: "Jun 2026" },
  { name: "Scaler Data Science & Machine Learning Program", date: "Ongoing" },
];
