// All site copy lives here. Edit this file to update the portfolio.

export const person = {
  name: "Parth Shirke",
  role: "Machine Learning & AI Engineer · Full-Stack Developer",
  email: "parthpshirke1811@gmail.com",
  linkedin: "https://www.linkedin.com/in/parth-shirke-700290289/",
  github: "https://github.com/Parth18Shirke",
  resume: "/Parth_Shirke_Resume.pdf",
  location: "Kolhapur, India",
};

export const intro =
  "I'm a final-year Computer Science Engineering student at GCOE Kolhapur who builds machine learning systems people can trust, from the model to the product around it. Curious and self-driven, I've led a technical club, taught machine learning to juniors, and worked in two industry internships.";

export const featured = {
  name: "VittaBodha 2.0",
  subtitle: "Explainable AI loan-risk platform",
  summary:
    "A full-stack platform that predicts loan default risk and then explains the decision in plain language, so an applicant or an analyst can see exactly why a score came out the way it did.",
  stack: ["Python", "TensorFlow / Keras", "Flask", "Firebase", "Ollama", "Chart.js"],
  // The pipeline drawn on the sheet, left to right.
  pipeline: [
    { id: "in", label: "Loan application", note: "25 fields · Firebase Auth" },
    { id: "pre", label: "Preprocessing", note: "encoding · scaling" },
    { id: "dnn", label: "Deep neural network", note: "trained on 20,000 records" },
    { id: "elrs", label: "ELRS score", note: "5 pillars · 0–100" },
    { id: "ig", label: "Integrated Gradients", note: "feature attribution" },
    { id: "llm", label: "Local LLM", note: "plain-language reasoning" },
  ],
  pillars: [
    "Credit health",
    "Income & stability",
    "Assets & collateral",
    "Debt burden",
    "Profile risk",
  ],
  // Add a screenshot later: put the file in public/img/ and set e.g. image: "/img/vittabodha.png"
  image: null,
  points: [
    "Upgraded an earlier Gradient Boosting model to a deep neural network.",
    "Replaced SHAP KernelExplainer with Integrated Gradients, so explanations arrive in well under a second.",
    "Email and Google sign-in, role-based admin access in Firestore, dashboards and PDF reports.",
  ],
};

// Key projects shown in the parts list.
// Optional per project: image: "/img/name.png" (screenshot) and repo: "https://github.com/..." (code link)
export const projects = [
  {
    no: 2,
    name: "AI Anvesha",
    what: "Multimodal AI that analyses unknown software and writes its documentation automatically. Final-year major project, team of three.",
    stack: "Python · Gemini API",
    status: "In progress",
  },
  {
    no: 3,
    name: "AI Mentorship Management System",
    what: "Parses student resumes and matches each student with a suitable mentor.",
    stack: "Python · FastAPI",
    status: "Built",
  },
  {
    no: 4,
    name: "AI Career Guidance Agent",
    what: "An LLM-powered agent that turns a student's goals into a personalised career roadmap, with a web interface.",
    stack: "LLM · Web frontend",
    status: "Prototype",
  },
];

// Smaller projects, listed in one line each.
export const otherProjects = [
  { name: "TwinSeg AI", what: "Customer segmentation with digital-twin modelling", status: "In progress" },
  { name: "StocksGrow", what: "Stock price forecasting with a Streamlit dashboard" },
  { name: "Attrition & Sentiment Analysis", what: "Employee churn classifier and review-sentiment NLP model" },
  { name: "Blog Master", what: "Full-stack blogging app in PHP and JavaScript" },
];

export const experience = [
  {
    when: "Jul – Aug 2026",
    role: "Software Development Intern",
    org: "Twinkle IT Solutions Pvt. Ltd.",
    detail:
      "Built an Automated Timetable Management System in a team of four and coordinated the team's submissions and mentor reviews. Completed weekly development tasks, each documented in a technical report reviewed by managers.",
  },
  {
    when: "Jul 2024",
    role: "Web Development Intern",
    org: "Vinayak IT Solutions",
    detail:
      "Built responsive pages and UI components for client projects in HTML, CSS, JavaScript and Bootstrap.",
  },
];

export const leadership = [
  {
    when: "Mar 2025 – Aug 2026",
    role: "Secretary, AlgoBot Club",
    org: "Government College of Engineering, Kolhapur",
    detail:
      "Organised IoT and Generative AI workshops and project competitions, and brought in industry experts for guest sessions.",
  },
  {
    when: "Independent",
    role: "Machine Learning Workshop",
    org: "Co-led with a classmate",
    detail: "Designed and taught a hands-on machine learning workshop for junior students.",
  },
  {
    when: "Past role",
    role: "Technical Member, CSESA",
    org: "Computer Science & Engineering Students' Association, GCOE Kolhapur",
    detail: "",
  },
];

export const education = [
  {
    what: "B.Tech, Computer Science & Engineering",
    where: "Government College of Engineering, Kolhapur (DBATU)",
    when: "2023 – present",
    score: "CGPA 7.87",
  },
  {
    what: "HSC, Science",
    where: "The Private Highschool and Jr. College, Kolhapur",
    when: "2023",
    score: "73.50%",
  },
  {
    what: "SSC",
    where: "Ajara Highschool, Ajara",
    when: "2021",
    score: "91.40%",
  },
];

export const skills = [
  {
    group: "Machine learning & AI",
    items: "TensorFlow, Keras, Scikit-learn, deep neural networks, NLP, K-Means, explainable AI (SHAP, Integrated Gradients), LLM integration (Gemini API, Ollama)",
  },
  {
    group: "Backend & web",
    items: "Flask, FastAPI, Django REST Framework, HTML, CSS, JavaScript, Bootstrap, Chart.js, Streamlit",
  },
  {
    group: "Data",
    items: "Pandas, NumPy, EDA, feature engineering, data visualisation, SQL, Firebase (Auth, Firestore)",
  },
  {
    group: "Languages & tools",
    items: "Python, C, JavaScript, SQL, PHP, R · Git, GitHub, Docker, Linux, LaTeX",
  },
];

export const certifications = [
  "IBM Machine Learning Specialization, Coursera",
  "AI with Machine Learning & Deep Learning, Oak Academy",
  "Data Science and AI Masterclass, Satyajit Pattnaik",
  "Statistics for Data Science using R, Sandeep Kumar",
  "Complete Guide to HTML, CSS and JavaScript",
  "Leadership Training Program, M. R. Pai Foundation",
];
