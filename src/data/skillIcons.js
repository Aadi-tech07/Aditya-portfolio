import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiThreedotjs,
  SiSass,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiC,
  SiHtml5,
} from "react-icons/si";
import { FaJava, FaCss3Alt, FaNetworkWired, FaPlug, FaEye, FaCode, FaDatabase } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const skillIcons = {
  Java: FaJava,
  Python: SiPython,
  C: SiC,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  HTML5: SiHtml5,
  CSS3: FaCss3Alt,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "RESTful APIs": FaNetworkWired,
  "API Integration": FaPlug,
  "Spring Boot": SiSpringboot,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  SQL: FaDatabase,
  "Three.js": SiThreedotjs,
  SCSS: SiSass,
  "Intersection Observer API": FaEye,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  "VS Code": VscVscode,
  Postman: SiPostman,
};

export const DefaultSkillIcon = FaCode;
export default skillIcons;
