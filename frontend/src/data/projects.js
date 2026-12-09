export const projects = [
  {
    id: "01",
    slug: "io-workload-classifier",
    title: "Autonomous Storage Control Plane",
    short: "Storage Control Plane",
    category: "Real Time Systems / ML",
    org: "HPE", // line under the title on the Work list (optional)
    kind: "Team Project", // optional, shown after the org
    description:
      "A closed-loop platform that classifies storage workloads, detects hotspots, forecasts risk and rebalances volumes on its own, with guardrails that roll back anything that makes things worse.",
    stack: ["Kafka", "Redis", "FastAPI", "LightGBM", "PyTorch", "Docker", "Prometheus", "Grafana"],
    github: "https://github.com/hpe-cpp2026-vit-vellore/IO-Workload-Pattern-Classification-Hotspot-Detection",
    live: "", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "bars",
    warmAccent: "navy",
  },
  {
    id: "02",
    slug: "illiquid-bond-valuation",
    title: "Illiquid Bond Valuation & Uncertainty Calibration Engine",
    short: "Bond Valuation",
    category: "ML / Quant Finance",
    kind: "Personal Project",
    description:
      "An engine that prices rarely traded bonds, giving each one a price range and a confidence flag that sends uncertain valuations to a human.",
    stack: ["Python", "LightGBM", "NumPy", "pandas", "Docker"],
    github: "https://github.com/Devvv118/illiquid-bond-valuation",
    live: "", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "wave",
    warmAccent: "navy",
  },
  {
    id: "03",
    slug: "drone-security-agent",
    title: "Drone Security Analyst Agent",
    short: "Drone Security Agent",
    category: "AI Agents / Vision",
    kind: "Personal Project",
    description:
      "Turns drone video and telemetry into searchable events and severity-ranked alerts, with an agent that answers plain-English questions about the day.",
    stack: ["Python", "VLM", "LangChain", "SQLite", "OpenCV", "Streamlit"],
    github: "https://github.com/Devvv118/drone-security-agent",
    live: "", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "network",
    warmAccent: "navy",
  },
  {
    id: "04",
    slug: "portfolio-intelligence-platform",
    title: "Portfolio Intelligence & Cloud Monitoring Platform",
    short: "Intelligence & Monitoring",
    category: "Cloud / AI",
    kind: "Personal Project",
    description:
      "A serverless AWS system that turns Gmail into job and incident reports with Gemini, monitors my deployed services, and tracks portfolio traffic in one dashboard.",
    stack: ["AWS Lambda", "DynamoDB", "EventBridge", "S3 / SNS", "Gemini API", "React", "Express"],
    github: "https://github.com/Devvv118/email-dashboard",
    live: "https://career-dashboard-tau.vercel.app/", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "network",
    warmAccent: "navy",
  },
  {
    id: "05",
    slug: "data-analyst-agent",
    title: "Data Analyst Agent",
    short: "Data Analyst Agent",
    category: "AI Agents",
    org: "IITM",
    description:
      "LLM agent that uses light weight models to solve complex tasks.",
    stack: ["Sandbox","Prompt Engineering", "Chain of Thought", "FastAPI", "Python"],
    github: "https://github.com/Devvv118/data-analyst-agent",
    live: "https://data-analyst-agent-rho-self.vercel.app/", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "network",
    warmAccent: "navy",
  },
  {
    id: "06",
    slug: "virtual-teaching-assistant",
    title: "Virtual Teaching Assistant",
    short: "Teaching Assistant",
    category: "AI / RAG",
    org: "IITM",
    description: "RAG-based teaching assistant that answers questions for an IITM course.",
    stack: ["RAG", "Typesense", "PostgreSQL", "Gemini/GPT API", "FastAPI", "Python", "React"],
    github: "https://github.com/Devvv118/virtual-teaching-assistant",
    live: "https://virtual-teaching-assistant-pink.vercel.app/", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "wave",
    warmAccent: "gold",
  },
  {
    id: "07",
    slug: "vehicle-rental-system",
    title: "Vehicle Rental System",
    short: "Vehicle Rental",
    category: "Full Stack",
    kind: "Personal Project",
    description:
      "My first full stack project.",
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy"],
    github: "https://github.com/Devvv118/vehicle-rental-system",
    live: "https://vehicle-rental-system-phi-three.vercel.app/dashboard", // deployment URL (leave empty until it exists)
    demo: "", // demo video: YouTube/Vimeo link or .mp4 path (empty = "coming soon")
    variant: "bars",
    warmAccent: "gold",
  },
];

export const profile = {
  name: "Dev Arun",
  role: "Full Stack Developer",
  tagline: "AI/ML Engineer & Backend Developer",
  bio: "Computer Science undergrad specializing in Full Stack Systems and AI/ML engineering, with hands-on experience building autonomous control planes, LLM-powered applications, and serverless cloud monitoring platforms. Experienced in Python, Kafka, Docker, and AWS, with a focus on developing reliable, scalable systems that combine intelligent decision-making with practical infrastructure.",
  location: "Bengaluru, IN",
  email: "dev.socials181@gmail.com",
  phone: "8971293837",
  socials: [
    { label: "GitHub", href: "https://github.com/Devvv118" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dev-arun-a64598358/" },
    { label: "Resume", href: "https://drive.google.com/file/d/1q0uMUIdGBynFBFk4l-sRaZCZUyMa2AvI/view?usp=sharing" },
  ],
  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "C/C++", "SQL", "Java (Basics)", "Rust (Basics)"] },
    { group: "ML & Data", items: ["PyTorch", "Keras", "Pandas", "NumPy", "scikit-learn"] },
    { group: "Backend, Frontend & Database", items: ["FastAPI", "Node.js", "Express.js", "React", "MongoDB", "PostgreSQL"] },
    { group: "Cloud & DevOps", items: ["Docker", "AWS", "Prometheus", "Grafana"] },
    { group: "Tools", items: ["Git", "GitHub", "Postman"] },
  ],
};