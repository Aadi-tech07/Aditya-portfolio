// ============================================
// PROJECT DATA
// Add or update projects here.
// `image` points to /public/images/projects/ (or a custom cover).
// ============================================
const projects = [
  {
    title: "Helios AI",
    // TODO: Replace this placeholder with your final Helios AI description, liveUrl, and codeUrl.
    description:
      "Currently working on an AI model website — in progress, more details coming soon. [TODO: Add final Helios AI overview]",
    tags: ["AI", "React", "Node.js"],
    categories: ["AI", "Full Stack"],
    status: "In Progress",
    statusLabel: "Building",
    image: "/images/projects/Helios-Ai.png",
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "SyncParty — Real-Time Watch Party App",
    description:
      "Real-time watch party platform featuring synchronized playback, room-based communication, live chat, token-based login/registration, and separate room-participant and stream-viewer modes.",
    tags: ["React", "TypeScript", "Vite", "Node.js", "Socket.IO"],
    categories: ["Full Stack", "Frontend", "Backend"],
    status: "In Progress",
    statusLabel: "Building",
    image: "/images/projects/Watch-party.png",
    liveUrl: "https://watch-party-system-cf3w.onrender.com",
    codeUrl: "https://github.com/Aadi-tech07/watch_party_system",
  },
  {
    title: "Instagram Reels UI",
    description:
      "Mobile-first reel feed with scroll-snapping and automatic play/pause driven by viewport visibility using the Intersection Observer API.",
    tags: ["HTML5", "CSS3", "JavaScript", "Intersection Observer API"],
    categories: ["Frontend"],
    image: "/images/projects/instagram-reels.png",
    liveUrl: "",
    codeUrl: "https://github.com/Aadi-tech07/Reels",
  },
  {
    title: "Interactive Birthday Website",
    description:
      "A PIN-locked, fully offline multi-page gift site with a 3D gift-box reveal, live age counter, photo carousel, and a synced background soundtrack.",
    tags: ["React", "Three.js", "Web Audio API", "CSS 3D"],
    categories: ["Frontend"],
    image: "/images/projects/birthday-website.png",
    liveUrl: "",
    codeUrl: "",
  },
  {
    title: "User Registration & Banking System REST API",
    description:
      "Secure backend service for user registration and banking operations with full CRUD endpoints, persistent SQL storage, structured data handling, and authentication.",
    tags: ["Java", "Spring Boot", "REST API", "MySQL", "SQL"],
    categories: ["Backend", "Full Stack"],
    image: "/images/projects/banking-system.png",
    liveUrl: "",
    codeUrl: "",
  },
  
  // {
  //   title: "ZenNxt AI",
  //   description:
  //     "Existing featured AI web concept from the earlier portfolio build — kept here for continuity (see checklist if Helios AI supersedes it).",
  //   tags: ["AI", "In Progress"],
  //   categories: ["AI"],
  //   status: "In Progress",
  //   statusLabel: "Building",
  //   image: "/images/projects/zennxt-ai.jpg",
  //   liveUrl: "",
  //   codeUrl: "",
  // },
];

export default projects;
