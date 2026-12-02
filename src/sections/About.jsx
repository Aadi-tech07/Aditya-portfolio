import AnimatedCounter from "../components/AnimatedCounter.jsx";
import { RevealBlock, RevealText } from "../components/RevealText.jsx";
import "./About.css";

const stats = [
  { value: 300, decimals: 0, suffix: "+", label: "DSA Problems Solved" },
  { value: 6, decimals: 0, suffix: "+", label: "Projects Built" },
  { value: 8.91, decimals: 2, suffix: "", label: "B.Tech CGPA (8.91/10)" },
  { value: 5, decimals: 0, suffix: "+", label: "Certifications" },
];

const whatIDo = [
  {
    icon: "</>",
    title: "Full-Stack & MERN Engineering",
    description:
      "Responsive React.js & Vite frontends paired with Node.js, Express.js, and MongoDB/MySQL backends.",
  },
  {
    icon: "⚡",
    title: "RESTful APIs & Backend Systems",
    description:
      "Java, Spring Boot, and Express APIs with structured schemas, authentication, and persistent SQL/NoSQL storage.",
  },
  {
    icon: "◆",
    title: "Data Structures & AI Workflows",
    description:
      "Strong DSA foundation in Java & Python alongside hands-on AI/ML data interpretation and modeling.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="eyebrow">About_Me</p>
          <RevealText>
            <h2 className="section-title" data-cursor="text">
              The Developer
              <br />
              Behind The Screen.
            </h2>
          </RevealText>

          <RevealBlock delay={0.08}>
            <p className="about-p">
              I&apos;m <strong>Aditya Raj</strong>, a Computer Science undergraduate at
              Gandhi Engineering College (GEC Autonomous) from Bhubaneswar, Odisha, with
              hands-on experience building responsive web applications, RESTful
              APIs, and database-driven systems.
            </p>
            <p className="about-p">
              With a strong foundation in Data Structures and Algorithms and
              practical frontend and backend experience, I enjoy crafting
              interfaces where thoughtful motion, clean architecture, and
              reliable APIs come together.
            </p>
            <p className="about-p">
              Currently seeking opportunities as a{" "}
              <strong>Full Stack / MERN Stack Developer</strong> to build
              scalable, user-focused applications.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.16}>
            <div className="currently-building">
              <span className="status-dot status-dot-amber" />
              Currently Building <strong>Helios AI</strong> 
            </div>
          </RevealBlock>
        </div>

        <div className="about-side">
          <div className="stats-grid">
            {stats.map((s, idx) => (
              <RevealBlock key={s.label} delay={idx * 0.06}>
                <div className="stat-card">
                  <div className="stat-value">
                    <AnimatedCounter
                      value={s.value}
                      decimals={s.decimals}
                      suffix={s.suffix}
                    />
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </RevealBlock>
            ))}
          </div>

          <h3 className="what-i-do-title">What I Do</h3>
          <div className="do-list">
            {whatIDo.map((item, idx) => (
              <RevealBlock key={item.title} delay={0.12 + idx * 0.07}>
                <div className="do-card">
                  <div className="do-icon">{item.icon}</div>
                  <div>
                    <div className="do-title">{item.title}</div>
                    <div className="do-desc">{item.description}</div>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
