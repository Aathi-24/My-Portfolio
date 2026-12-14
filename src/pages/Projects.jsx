import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedText";
import resumeValidatorImage from "@/assets/resume-validator.jpg";
import emailLabellingImage from "@/assets/email-labelling-agent.jpg";
import lailaChatbotImage from "@/assets/laila-chatbot.jpg";
import portfolioImage from "@/assets/portfolio-project.jpg";
import smartSpendImage from "@/assets/smart-spend.svg";
import coinCollectorImage from "@/assets/coin-collector-game.jpg";
import collegeAdmissionImage from "@/assets/college-admission-form.jpg";
import onlinePurchaseImage from "@/assets/online-purchase-system.jpg";
import fileOrganizerImage from "@/assets/file-organizer.jpg";
import collegeCulturalEventImage from "@/assets/college-cultural-event.jpg";
import collegeRegistrationImage from "@/assets/college-registration.jpg";
import qrCodeGeneratorImage from "@/assets/qr-code-generator.jpg";
import ipThreatScopeImage from "@/assets/ip-threatscope.jpg";
import medbedImage from "@/assets/medbed.jpg";
import razorGuardImage from "@/assets/razorguard-ai.jpg";

const projects = [
  {
    title: "Smart Spend - Advanced Expense Tracker",
    description: "A full-stack expense tracker with Google Sheets syncing, loan management, automated email reminders, JWT auth, and a polished 3D glassmorphism dashboard built with React, Node.js, Express, and MongoDB.",
    image: smartSpendImage,
    tags: ["React", "Node.js", "MongoDB", "Google Sheets", "JWT"],
    liveUrl: "https://github.com/Aathi-24/Smart-Spend/tree/main/expense-tracker",
    githubUrl: "https://github.com/Aathi-24/Smart-Spend/tree/main/expense-tracker",
    linkedinUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_fullstackdevelopment-reactjs-nodejs-ugcPost-7459096052340637696-assW/",
    featured: true,
  },
  {
    title: "MedBed — Smart Hospital Bed Management",
    description: "A Coimbatore-focused hospital operations platform that brings live bed availability, emergency ward capacity, operating theatre slots, and on-duty specialist rosters into one place. Patients and 108 ambulance crews can find nearby hospitals and get directions, while administrators manage hospital updates.",
    image: medbedImage,
    tags: ["React", "Node.js", "MongoDB", "Three.js", "OpenStreetMap"],
    liveUrl: "https://github.com/Aathi-24/MedBed",
    githubUrl: "https://github.com/Aathi-24/MedBed",
    featured: true,
  },
  {
    title: "IP ThreatScope - IP Reputation Checker",
    description: "A full-stack IP Reputation Intelligence Platform that scans IPs across 15+ threat vendors (AbuseIPDB, VirusTotal, GreyNoise, Shodan, IPQualityScore, and more). Features role-based dashboards, scheduled automated email reports, batch scanning with CSV export, and a missed-check watchdog for continuous monitoring.",
    image: ipThreatScopeImage,
    tags: ["Python", "Flask", "APScheduler", "Bootstrap", "Chart.js"],
    liveUrl: "https://github.com/Aathi-24/IP-Threatscope",
    githubUrl: "https://github.com/Aathi-24/IP-Threatscope",
    featured: true,
  },
  {
    title: "RazorGuard AI",
    description: "An AI-assisted payment risk investigation platform that combines deterministic transaction scoring with Gemini’s evidence-based analysis. It reviews customer history, payment velocity, device reuse, failed payments, and location changes to produce explainable reports, clear Allow / Review / Block recommendations, and an audit trail.",
    image: razorGuardImage,
    tags: ["FastAPI", "Gemini", "Razorpay", "React", "TypeScript"],
    liveUrl: "https://github.com/Aathi-24/Razorguard-AI",
    githubUrl: "https://github.com/Aathi-24/Razorguard-AI",
    featured: true,
  },
  {
    title: "Resume Validator",
    description: "An AI-powered resume screening automation built with n8n workflow. Automatically extracts resume data from emails, validates content, scores candidate fit using AI, and stores structured insights in Google Sheets for data-driven recruitment.",
    image: resumeValidatorImage,
    tags: ["n8n", "AI", "Automation", "Google Sheets", "Gmail"],
    liveUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-automation-n8n-ugcPost-7413470766299545600-WxIl",
    linkedinUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-automation-n8n-ugcPost-7413470766299545600-WxIl",
    featured: true,
  },
  {
    title: "My Portfolio",
    description: "A modern, interactive portfolio website built with React, TypeScript, and Three.js. Features stunning 3D elements, particle animations, and smooth page transitions.",
    image: portfolioImage,
    tags: ["React", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/My_PortFolio",
    featured: true,
  },
  {
    title: "Email Labelling Agent",
    description: "An intelligent n8n automation that monitors Gmail in real time and uses AI to classify incoming emails into categories like Advertisements, Education, Login Alerts, Personal, and Work. Automatically applies the right Gmail labels for a perfectly organized inbox—zero manual sorting.",
    image: emailLabellingImage,
    tags: ["n8n", "AI", "Gmail", "Automation", "Workflow"],
    liveUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-automation-n8n-activity-7436259480381722624-3KAY",
    githubUrl: "https://github.com/Aathi-24/N8N-Projects/blob/main/Email%20Labelling%20Agent.json",
    linkedinUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-automation-n8n-activity-7436259480381722624-3KAY",
    featured: true,
  },
  {
    title: "AI Chat Bot - LAILA",
    description: "An intelligent conversational AI agent built in n8n using LangChain, powered by Groq's GPT-OSS-20B model. LAILA combines persistent memory, real-time web search via SerpAPI, and a calculator tool to deliver context-aware answers, live information, and instant computations through a seamless chat experience.",
    image: lailaChatbotImage,
    tags: ["n8n", "AI", "LangChain", "Groq", "Chatbot"],
    liveUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-n8n-automation-activity-7429834874615685120-cjxp",
    githubUrl: "https://github.com/Aathi-24/N8N-Projects/blob/main/Chat%20Bot.json",
    linkedinUrl: "https://www.linkedin.com/posts/aadithya-vettrivel_ai-n8n-automation-activity-7429834874615685120-cjxp",
    featured: true,
  },
  {
    title: "Coin Collector Game",
    description: "An exciting 2D platformer game developed in Unity. Players navigate through levels collecting coins while avoiding obstacles. Features fun gameplay mechanics and colorful visuals.",
    image: coinCollectorImage,
    tags: ["Unity", "C#", "2D Game Dev", "Game Design"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/Coin_Collector_game_Unity_2D",
    featured: true,
  },
  {
    title: "College Admission Form",
    description: "A Python-based college admission form application that handles student registration, course selection, and data management. Features form validation and database integration for storing applicant information.",
    image: collegeAdmissionImage,
    tags: ["Python", "Forms", "Data Management", "College Project"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/Mini-Projects-/blob/main/College%20Admission%20Form",
    featured: false,
  },
  {
    title: "File Organizer",
    description: "A Python automation script that intelligently sorts and organizes files in your Downloads folder by type. Automatically categorizes files into Images, Videos, Documents, Music, Archives, Programs, and Code folders for a clutter-free workspace.",
    image: fileOrganizerImage,
    tags: ["Python", "Automation", "File Management", "Scripting"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/Mini-Projects-/blob/main/File%20Organizer/Code",
    featured: false,
  },
  {
    title: "College Cultural Event",
    description: "A vibrant and interactive college cultural festival webpage built with pure HTML and CSS. Features event schedules, performance highlights, registration sections, and a visually engaging design to promote campus cultural activities.",
    image: collegeCulturalEventImage,
    tags: ["HTML", "CSS", "Frontend", "Event Website"],
    liveUrl: "https://aadithyavettrivel.neocities.org/College_Cultural_Event/event",
    githubUrl: "https://github.com/Aathi-24/FrontEnd-Projects/tree/main/College%20Cultural%20Event%20Webpage",
    featured: false,
  },
  {
    title: "College Registration Portal",
    description: "A responsive college registration form webpage created with HTML and CSS. Includes student enrollment forms, course selection options, and a clean user interface for streamlined admission processes.",
    image: collegeRegistrationImage,
    tags: ["HTML", "CSS", "Frontend", "Forms"],
    liveUrl: "https://aadithyavettrivel.neocities.org/College_Registration/",
    githubUrl: "https://github.com/Aathi-24/FrontEnd-Projects/tree/main/College%20Registration%20Webpage",
    featured: false,
  },
  {
    title: "QR Code Generator",
    description: "A Python-based QR code generator that creates custom QR codes from any text or URL input. Features a clean interface for generating and saving QR codes instantly for sharing links, contact info, or any data.",
    image: qrCodeGeneratorImage,
    tags: ["Python", "QR Code", "Automation", "Utility"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/Mini-Projects/tree/main/QR%20Code%20Generator",
    featured: false,
  },
  {
    title: "Online Purchase System",
    description: "A Python-based e-commerce simulation system featuring product catalog, shopping cart functionality, and order processing. Demonstrates object-oriented programming and basic transaction handling.",
    image: onlinePurchaseImage,
    tags: ["Python", "E-Commerce", "OOP", "College Project"],
    liveUrl: "#",
    githubUrl: "https://github.com/Aathi-24/Mini-Projects-/tree/main/Online_Purchase",
    featured: false,
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative glass rounded-2xl overflow-hidden h-full"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-primary/10 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-primary text-primary-foreground rounded-xl"
          >
            <ExternalLink className="w-5 h-5" />
          </motion.a>
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass-strong rounded-xl"
            >
              <Github className="w-5 h-5" />
            </motion.a>
          )}
          {project.linkedinUrl && (
            <motion.a
              href={project.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass-strong rounded-xl"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-full border border-border/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8">
      <div className="container-custom max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <motion.span className="inline-block glass px-4 py-2 rounded-full text-sm font-medium text-primary mb-6">
            Featured Work
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            <span className="text-foreground">My </span>
            <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for development
          </p>
        </AnimatedSection>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.a
            href="https://github.com/Aathi-24"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl font-display font-semibold text-foreground hover:border-primary/50 hover:shadow-[0_0_20px_hsl(186_100%_50%/0.3)] transition-all duration-300"
          >
            View All on GitHub
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
