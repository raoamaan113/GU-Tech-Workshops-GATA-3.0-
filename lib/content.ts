import resume from "../resume.json";

// Edit resume.json for core content. Add public URLs and dates here when available.
export const profile = {
  name: resume.name,
  initials: "RMA",
  location: "Karachi, Pakistan",
  university: resume.education[0].institution,
  degree: resume.education[0].degree,
  objective: resume.objective,
  // Contact details remain unpublished until explicitly enabled.
  email: "",
  linkedin: "",
  github: "",
  // Place an approved portrait in public/ and set its path here.
  portrait: "",
};

export const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type ProjectExtra = { title: string; category: string; stack: string[]; contribution: string; problem: string; repo?: string; demo?: string };
const projectDetails: ProjectExtra[] = [
  { title: "ML Navigator", category: "Machine Learning", stack: ["Python", "FastAPI", "SQL Server", "Flutter"], contribution: "Final year project group lead. App design is in progress.", problem: "Make the end-to-end machine learning workflow easier to navigate." },
  { title: "AI-Powered Space Mission Briefing Agent", category: "Agentic AI", stack: ["Python", "CrewAI", "Ollama", "Llama 3"], contribution: "Built an autonomous research and report-generation agent.", problem: "Organize research into structured mission briefings." },
  { title: "Pakistan Tourism RAG Chatbot", category: "Agentic AI", stack: ["RAG", "LLMs"], contribution: "Team project for a Generative AI course.", problem: "Answer tourism questions using retrieved information." },
  { title: "Plant Disease Detection System", category: "Machine Learning", stack: ["Computer Vision", "AI"], contribution: "AI course project.", problem: "Identify plant diseases from uploaded photos and recommend treatments." },
  { title: "Personal Portfolio Website", category: "Software Engineering", stack: ["HTML", "CSS", "JavaScript", "Three.js", "GSAP", "Supabase"], contribution: "Built a responsive portfolio website.", problem: "Present professional work in an interactive format." },
  { title: "Academic Projects", category: "Software Engineering", stack: ["C++", "OOP", "DSA", "UML"], contribution: "University management, parking management and railway management systems.", problem: "Apply programming and modeling concepts to management systems." },
];
const resumeProjects = resume.projects.map((p, i) => ({
  ...p, ...projectDetails[i], slug: slugify(projectDetails[i]?.title ?? p.title),
}));
// These projects were named in the supplied brief. Details remain limited to that brief.
const briefProjects = [
  { title: "University Student Facilitation Center Bot", category: "Agentic AI", stack: ["Agentic AI"], description: "An offline agentic AI system for student facilitation.", problem: "Provide offline access to student support information.", contribution: "Contribution details pending." },
  { title: "Customer Service AI Agent", category: "Agentic AI", stack: ["AI Agents", "Intent Classification"], description: "An AI agent for intent classification and automated customer support.", problem: "Route customer enquiries by intent.", contribution: "Contribution details pending." },
  { title: "Concrete Strength Prediction", category: "Data Science", stack: ["Regression"], description: "A machine learning regression project for predicting concrete strength.", problem: "Estimate concrete strength from input features.", contribution: "Contribution details pending." },
  { title: "Heart Disease Prediction", category: "Machine Learning", stack: ["Classification"], description: "A classification model for exploring heart disease prediction.", problem: "Classify patterns in a heart disease dataset for learning purposes.", contribution: "Contribution details pending." },
  { title: "Fertilizer Recommendation System", category: "Machine Learning", stack: ["Decision Tree"], description: "A decision tree model for fertilizer recommendations.", problem: "Explore fertilizer recommendations from input conditions.", contribution: "Contribution details pending." },
  { title: "Warehouse Robot Simulation", category: "Software Engineering", stack: ["Python", "OOP"], description: "A warehouse robot simulation using Python and object-oriented programming.", problem: "Model warehouse robot behavior in a simulation.", contribution: "Contribution details pending." },
];
export const projects: (ProjectExtra & { slug: string; description: string })[] = [
  ...resumeProjects,
  ...briefProjects.map(p => ({ ...p, slug: slugify(p.title) })),
];
export const skills = [
  { name: "AI & Machine Learning", items: resume.skills.ai_and_data.slice(0, 6), icon: "brain" },
  { name: "Agentic AI", items: resume.skills.ai_and_data.slice(6, 13), icon: "layers" },
  { name: "Programming", items: resume.skills.languages, icon: "code" },
  { name: "Development", items: resume.skills.web, icon: "box" },
  { name: "Tools", items: resume.skills.tools, icon: "terminal" },
  { name: "Data Libraries", items: resume.skills.ai_and_data.slice(13), icon: "grid" },
];
export const experiences = [
  ...resume.experience,
  { role: "Machine Learning Intern", organization: "FlyRank.ai" },
];
export const certifications = [...resume.certifications, ...resume.training];
// Optional public gallery information, keyed by the exact credential title.
export const credentialDetails: Record<string, { image?: string; issued?: string; verification?: string }> = {};

export const articles = [
  {
    slug: "how-agentic-workflows-work", title: "How agentic workflows work", topic: "Agentic AI", minutes: 4,
    summary: "A practical introduction to agents, tools, state and the decisions that connect them.",
    sections: [
      { heading: "Start with a clear task", body: "An agentic workflow combines a model with a set of actions and a goal. A useful design starts by defining the input, the expected output and the conditions under which the workflow should stop." },
      { heading: "Give each step a purpose", body: "A research workflow might retrieve source material, organize the findings and draft a report. Keeping these steps explicit makes it easier to inspect the state and understand where an answer came from." },
      { heading: "Keep people in the loop", body: "For consequential decisions, let a person review the output. Evaluate the workflow with representative examples and record where it fails before expanding its responsibilities." },
    ],
  },
  {
    slug: "vibe-coding-with-intention", title: "Vibe coding with intention", topic: "Vibe Coding", minutes: 3,
    summary: "How to turn quick AI-assisted experiments into software you can understand and maintain.",
    sections: [
      { heading: "Make the intent visible", body: "Describe the user, the task and the constraints before asking an assistant to generate a prototype. Small, specific requests make it easier to judge whether the result matches the idea." },
      { heading: "Review the result", body: "Run the application, inspect the changes and test the important paths. If a piece of code is difficult to explain, simplify it before adding another feature." },
      { heading: "Iterate deliberately", body: "Keep changes small and use version control. AI assistance can speed up exploration while the developer remains responsible for the decisions and the finished experience." },
    ],
  },
  {
    slug: "rag-from-question-to-answer", title: "RAG, from question to answer", topic: "Machine Learning", minutes: 4,
    summary: "A walkthrough of retrieval, context and generation in a knowledge-grounded assistant.",
    sections: [
      { heading: "Retrieve relevant context", body: "Retrieval-augmented generation begins by finding material related to a question. Documents can be divided into passages and indexed so the system can select useful context at query time." },
      { heading: "Generate with evidence", body: "The retrieved passages accompany the question when the model produces an answer. Showing the source passages helps readers check the response and identify missing context." },
      { heading: "Evaluate both stages", body: "Check whether retrieval found the right information and whether the answer is supported by it. A small set of representative questions can reveal gaps in either stage." },
    ],
  },
];

export const navigation = [
  { label: "Home", href: "/" }, { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" }, { label: "Experience", href: "/experience" },
  { label: "Lab", href: "/lab" }, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" },
];
