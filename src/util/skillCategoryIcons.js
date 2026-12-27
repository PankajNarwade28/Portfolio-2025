import {
  BarChart3,
  Bot,
  Briefcase,
  Bug,
  Cloud,
  Code,
  Database,
  DollarSign,
  GraduationCap,
  Headphones,
  Kanban,
  Languages,
  Layout,
  Megaphone,
  Palette,
  PenLine,
  PenTool,
  Rocket,
  Scale,
  Server,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  Video,
} from "lucide-react";

const option = (name, label, shortName, Icon) => ({
  name,
  label,
  shortName,
  Icon,
});

export const skillCategoryIconOptions = [
  option("Code", "Software Engineering", "Software Eng.", Code),
  option("Layout", "Frontend Development", "Frontend Dev.", Layout),
  option("Server", "Backend Development", "Backend Dev.", Server),
  option("Smartphone", "Mobile Development", "Mobile Dev.", Smartphone),
  option("Database", "Databases & Storage", "Databases", Database),
  option("Cloud", "Cloud & Infrastructure", "Cloud & Infra", Cloud),
  option("Rocket", "DevOps & CI/CD", "DevOps", Rocket),
  option("ShieldCheck", "Cybersecurity", "Cybersecurity", ShieldCheck),
  option("Bug", "QA & Testing", "QA & Testing", Bug),
  option("Bot", "Artificial Intelligence", "AI", Bot),
  option("BarChart3", "Data Science & Analytics", "Data Science", BarChart3),
  option("Palette", "UI/UX & Product Design", "UI/UX Design", Palette),
  option("PenTool", "Graphic & Brand Design", "Graphic Design", PenTool),
  option("Video", "Video & Motion", "Video & Motion", Video),
  option("Headphones", "Audio & Music Production", "Audio & Music", Headphones),
  option("PenLine", "Writing & Content", "Writing", PenLine),
  option("Languages", "Languages & Translation", "Languages", Languages),
  option("Target", "Product Management", "Product Mgmt.", Target),
  option("Kanban", "Project Management", "Project Mgmt.", Kanban),
  option("Megaphone", "Marketing & Growth", "Marketing", Megaphone),
  option(
    "Briefcase",
    "Sales & Business Development",
    "Sales & Business",
    Briefcase,
  ),
  option("DollarSign", "Finance & Accounting", "Finance", DollarSign),
  option("Scale", "Legal & Compliance", "Legal & Compliance", Scale),
  option(
    "Users",
    "Leadership & Team Management",
    "Leadership",
    Users,
  ),
  option("GraduationCap", "Teaching & Mentoring", "Teaching", GraduationCap),
];

const iconsByName = skillCategoryIconOptions.reduce((icons, { name, Icon }) => {
  icons[name] = Icon;
  return icons;
}, {});

const iconNamesByTitle = {
  "software engineering": "Code",
  "frontend development": "Layout",
  "backend development": "Server",
  "mobile development": "Smartphone",
  "databases & storage": "Database",
  "cloud & infrastructure": "Cloud",
  "devops & ci/cd": "Rocket",
  cybersecurity: "ShieldCheck",
  "qa & testing": "Bug",
  "artificial intelligence": "Bot",
  "data science & analytics": "BarChart3",
  "ui/ux & product design": "Palette",
  "graphic & brand design": "PenTool",
  "video & motion": "Video",
  "audio & music production": "Headphones",
  "writing & content": "PenLine",
  "languages & translation": "Languages",
  "product management": "Target",
  "project management": "Kanban",
  "marketing & growth": "Megaphone",
  "sales & business development": "Briefcase",
  "finance & accounting": "DollarSign",
  "legal & compliance": "Scale",
  "leadership & team management": "Users",
  "teaching & mentoring": "GraduationCap",
  programming: "Code",
  frontend: "Layout",
  backend: "Server",
  database: "Database",
  tools: "Rocket",
  utilities: "Target",
  "mainframe system": "Server",
};

const legacyIconNames = {
  CodeXml: "Code",
  Monitor: "Layout",
  Wrench: "Rocket",
  Settings: "Target",
  Cpu: "Server",
};

export const getSkillCategoryIconName = (iconName, title) => {
  if (typeof iconName === "string") {
    const trimmedName = iconName.trim();
    if (Object.prototype.hasOwnProperty.call(iconsByName, trimmedName)) {
      return trimmedName;
    }
  }

  const normalizedTitle =
    typeof title === "string" ? title.trim().toLowerCase() : "";
  if (Object.prototype.hasOwnProperty.call(iconNamesByTitle, normalizedTitle)) {
    return iconNamesByTitle[normalizedTitle];
  }

  return legacyIconNames[iconName] || "Code";
};

export const getSkillCategoryIcon = (iconName, title) =>
  iconsByName[getSkillCategoryIconName(iconName, title)];

export const getSkillCategoryIconOption = (iconName, title) =>
  skillCategoryIconOptions.find(
    (option) => option.name === getSkillCategoryIconName(iconName, title),
  );
