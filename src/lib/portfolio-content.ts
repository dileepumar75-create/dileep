export type PortfolioSkill = {
  id: string;
  name: string;
  category: string;
};

export type PortfolioService = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  sourceUrl: string;
};

export type PortfolioExperience = {
  id: string;
  period: string;
  title: string;
  description: string;
};

export type PortfolioSocial = {
  id: string;
  platform: string;
  url: string;
};

export type PortfolioContent = {
  name: string;
  handle: string;
  title: string;
  introduction: string;
  profileImage: string;
  experience: string;
  email: string;
  location: string;
  about: {
    introduction: string;
    journey: string;
    vision: string;
  };
  skills: PortfolioSkill[];
  services: PortfolioService[];
  projects: PortfolioProject[];
  timeline: PortfolioExperience[];
  socials: PortfolioSocial[];
  theme: "dark" | "light";
};

export const defaultPortfolio: PortfolioContent = {
  name: "Mr. Dileep Kumar",
  handle: "SilentLegend",
  title: "AI Enthusiast | Digital Creator | Entrepreneur",
  introduction: "I turn bold ideas into thoughtful digital experiences, blending AI, web development, and creative storytelling.",
  profileImage: "/profile.jpg",
  experience: "3+ Years",
  email: "dileepumar75@gmail.com",
  location: "Pakistan",
  about: {
    introduction: "I'm Dileep Kumar, known online as SilentLegend — an AI enthusiast, digital creator, and entrepreneur who enjoys making technology useful, expressive, and accessible.",
    journey: "My journey brings together web development, digital content creation, and hands-on exploration of emerging AI tools. Each project is an opportunity to learn, build, and share something more useful than the last.",
    vision: "I want to build a lasting digital brand, launch thoughtful products, and help people use technology creatively as I grow as a developer and entrepreneur.",
  },
  skills: [
    { id: "html", name: "HTML", category: "Development" },
    { id: "css", name: "CSS", category: "Development" },
    { id: "javascript", name: "JavaScript", category: "Development" },
    { id: "python", name: "Python", category: "Development" },
    { id: "web-development", name: "Web Development", category: "Development" },
    { id: "artificial-intelligence", name: "Artificial Intelligence", category: "AI & Creative" },
    { id: "ai-tools", name: "AI Tools & Prompt Engineering", category: "AI & Creative" },
    { id: "video-editing", name: "Video Editing", category: "AI & Creative" },
    { id: "digital-branding", name: "Digital Branding", category: "AI & Creative" },
    { id: "content-creation", name: "Content Creation", category: "AI & Creative" },
  ],
  services: [
    { id: "website-development", title: "Website Development", description: "Responsive websites shaped around your brand, audience, and goals.", icon: "Code2" },
    { id: "ai-solutions", title: "AI Solutions", description: "Practical AI-assisted workflows and creative solutions for everyday work.", icon: "Sparkles" },
    { id: "video-editing", title: "Video Editing", description: "Polished edits for social content, explainers, and creator-led stories.", icon: "Clapperboard" },
    { id: "social-media-branding", title: "Social Media Branding", description: "Consistent visual direction that makes your profile recognizable.", icon: "PanelsTopLeft" },
    { id: "digital-content", title: "Digital Content Creation", description: "Useful, engaging content designed to connect with your community.", icon: "PenTool" },
    { id: "portfolio-development", title: "Portfolio Development", description: "A personal site that gives your best work room to shine.", icon: "BriefcaseBusiness" },
  ],
  projects: [
    { id: "portfolio-site", title: "Personal Brand Portfolio", description: "A refined portfolio for presenting services, selected work, and a distinct personal brand.", image: "/src/assets/project-portfolio.jpg", technologies: ["React", "Tailwind CSS", "Framer Motion"], liveUrl: "", sourceUrl: "" },
    { id: "cybersecurity", title: "Cybersecurity Learning", description: "A growing collection of hands-on security studies, notes, and practical experiments.", image: "/src/assets/project-cybersecurity.jpg", technologies: ["Linux", "Networking", "Web Security"], liveUrl: "", sourceUrl: "" },
    { id: "ai-creative", title: "AI Creative Studio", description: "Exploring AI-assisted design and new ways to bring visual ideas to life.", image: "/src/assets/project-ai-design.jpg", technologies: ["AI Tools", "Prompt Design", "Creative Direction"], liveUrl: "", sourceUrl: "" },
    { id: "landing-pages", title: "Launch Pages", description: "Clear, responsive landing pages for creators, products, and growing businesses.", image: "/src/assets/project-landing.jpg", technologies: ["React", "Responsive UI", "Web Design"], liveUrl: "", sourceUrl: "" },
    { id: "wordpress", title: "WordPress Builds", description: "Flexible websites designed for easy updates and a polished first impression.", image: "/src/assets/project-wordpress.jpg", technologies: ["WordPress", "SEO", "CMS"], liveUrl: "", sourceUrl: "" },
    { id: "interface-design", title: "Interface Explorations", description: "Product and website interfaces with considered layouts and modern visual details.", image: "/src/assets/project-ui-design.jpg", technologies: ["UI Design", "Prototyping", "Design Systems"], liveUrl: "", sourceUrl: "" },
  ],
  timeline: [
    { id: "web-development", period: "The beginning", title: "Web Development", description: "Started building for the web and grew a foundation in modern, responsive experiences." },
    { id: "content-creation", period: "Along the way", title: "Digital Content Creation", description: "Explored content, visual storytelling, and ways to share useful ideas online." },
    { id: "ai-exploration", period: "Today", title: "AI Exploration", description: "Learning how artificial intelligence can support new ideas and better workflows." },
    { id: "entrepreneurship", period: "Looking ahead", title: "Entrepreneurship", description: "Building a personal brand and working toward products and ventures with lasting value." },
  ],
  socials: [],
  theme: "dark",
};