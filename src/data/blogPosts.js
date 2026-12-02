const posts = [
  {
    slug: "building-realtime-watch-party-socketio-react",
    title: "Building a Real-Time Watch Party with Socket.IO and React",
    excerpt:
      "How SyncParty handles room-based playback synchronization, token-authenticated sessions, and separate participant vs stream-viewer modes without drift.",
    tags: ["React", "TypeScript", "Socket.IO", "Node.js"],
    readTime: "6 min",
    date: "Nov 2026",
    coverGradient: "linear-gradient(135deg, rgba(61,220,132,0.18), rgba(56,189,248,0.12))",
    content: `## Why Playback Sync Is Harder Than It Looks

When you start building a watch-party app like **SyncParty**, it is tempting to broadcast \`play\` and \`pause\` events and call it a day. In practice, network latency, buffering, and late joiners immediately break the illusion. If two friends are watching the same stream and one person's video pauses for 800 milliseconds to buffer, everyone drifts out of sync.

The fix is treating the room server as the single source of truth for playback state: not just whether the video is playing, but *what timestamp it should be at right now* based on the server clock.

## Room Architecture & Participant Modes

In SyncParty, every session is scoped to a room ID and protected with token-based login and registration. Once authenticated, a user joins as either a **Room Participant** (who can interact in live chat and trigger host/shared controls depending on permissions) or a **Stream Viewer** (a lightweight read-only mode focused on watching and reacting without clutter).

Separating these roles on both the React client and the Socket.IO server keeps state transitions clean:

\`\`\`ts
interface RoomPlaybackState {
  roomId: string;
  isPlaying: boolean;
  mediaTime: number;      // seconds at last state update
  updatedAt: number;      // server epoch ms
  hostId: string;
}

function getExpectedTime(state: RoomPlaybackState): number {
  if (!state.isPlaying) return state.mediaTime;
  const elapsedSec = (Date.now() - state.updatedAt) / 1000;
  return state.mediaTime + elapsedSec;
}
\`\`\`

## Preventing Event Echo Loops

One classic Socket.IO bug happens when Client A pauses the video, emits \`sync:pause\`, the server broadcasts \`sync:state\` back to the room, and Client A's \`<video>\` element fires \`onPause\` again — creating an infinite feedback loop.

To prevent this, we guard local event handlers with a short \`isRemoteSyncRef\` flag before mutating \`videoRef.current.currentTime\` or calling \`.play()\` / \`.pause()\`. We also apply a **drift threshold** (around \`0.6s\`): if a client's playback position is within 600ms of \`getExpectedTime(state)\`, we leave it alone instead of micro-seeking and causing audio stutter.

## Live Chat & Reconnection Resilience

Live chat runs alongside the playback channel on the same authenticated socket connection, with optimistic UI updates on the React + Vite frontend and server-assigned timestamps so messages stay ordered even on flaky mobile connections. When a socket reconnects, the client emits \`room:rejoin\`, receives the latest \`RoomPlaybackState\`, and snaps right back to the live moment.

Building SyncParty taught me that real-time apps are mostly about **handling edge cases gracefully** — late joiners, echo loops, and network jitter — rather than just wiring up WebSockets.`,
  },
  {
    slug: "ai-agents-vs-workflows-automation",
    title: "AI Agents vs Workflows: What Actually Works in Automation",
    excerpt:
      "When should you let an LLM decide the next tool call, and when is a deterministic pipeline faster, cheaper, and far more reliable?",
    tags: ["AI", "Automation", "LLM", "Architecture"],
    readTime: "5 min",
    date: "Nov 2026",
    coverGradient: "linear-gradient(135deg, rgba(245,158,11,0.18), rgba(61,220,132,0.12))",
    content: `## The Trap of Making Everything an Agent

With tool-calling models everywhere, it is easy to reach for an autonomous agent for every automation problem. Give the model ten tools, write a system prompt, and let it loop until done.

In practice, open-ended agent loops fail in predictable ways: unnecessary tool calls, runaway token costs, silent schema drift, and inconsistent outputs when the same task runs twice.

## Deterministic Workflows First

A **workflow** is an explicit graph of steps written in code. You can still call an LLM inside a step — for example, to classify an email, extract structured JSON, or summarize a document — while keeping control flow deterministic.

\`\`\`js
// Deterministic pipeline with targeted LLM steps
export async function triageSupportTicket(ticket) {
  const category = await classifyWithLLM(ticket.body); // bounded enum output
  const context = await fetchAccountSnapshot(ticket.userId);

  if (category === "BILLING") {
    return routeToQueue("billing", { ticket, context });
  }
  const draft = await generateReplyDraft(ticket, context);
  return saveForReview(ticket.id, draft);
}
\`\`\`

Notice what is predictable here: latency, cost, error handling, and logging. Every branch can be unit tested without mocking a ten-step reasoning loop.

## Where Agents Actually Shine

Agents earn their complexity when the **input space is genuinely open-ended** and you cannot pre-enumerate the steps:

1. **Repository exploration & debugging** — searching files, reading stack traces, and iterating on a failing test.
2. **Multi-source research** — deciding which follow-up queries to run based on what the previous search returned.
3. **Adaptive data analysis** — writing a query, inspecting the schema mismatch, and fixing it on the next turn.

## The Hybrid Pattern That Ships

The most reliable AI systems I have studied and experimented with combine both: a **deterministic outer workflow** for authentication, permissions, retries, and persistence, with **bounded agentic sub-steps** (strict step budgets, validated tool arguments, and structured outputs) only where dynamic reasoning is actually needed.

Start with a workflow. Upgrade individual nodes to agents only when static branching breaks down.`,
  },
  {
    slug: "designing-rest-apis-spring-boot-banking",
    title: "Designing REST APIs with Spring Boot: Lessons from a Banking Project",
    excerpt:
      "Practical takeaways from building a User Registration and Banking System REST API with Java, Spring Boot, and MySQL.",
    tags: ["Java", "Spring Boot", "MySQL", "REST API"],
    readTime: "6 min",
    date: "Oct 2026",
    coverGradient: "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(99,102,241,0.14))",
    content: `## Clean Boundaries Matter More Than Boilerplate

When building the **User Registration & Banking System REST API** in Java and Spring Boot, the biggest lesson was keeping controller, service, and repository responsibilities strictly separated. Controllers should only validate HTTP input, delegate to a service, and map domain results to clear HTTP status codes.

Putting SQL or business rules directly inside a controller feels fast on day one, but becomes painful the moment you add authentication or transactional checks.

## Structuring DTOs and Validation

Never expose your JPA entity directly in request or response bodies. Using dedicated Request/Response DTOs with Bean Validation (\`@Valid\`, \`@NotBlank\`, \`@Email\`) ensures sensitive fields like password hashes never leak in JSON responses.

\`\`\`java
@PostMapping("/api/users/register")
public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest req) {
    UserResponse created = userService.registerUser(req);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
}
\`\`\`

## Transactional Integrity in MySQL

Banking operations cannot afford partial writes. If a balance update succeeds while the audit log insert fails, the database is immediately inconsistent. Wrapping multi-step mutations in \`@Transactional\` guarantees that either every SQL statement commits together or the entire operation rolls back cleanly.

Equally important is returning consistent error shapes:

\`\`\`json
{
  "timestamp": "2026-10-14T10:22:00Z",
  "status": 409,
  "error": "Conflict",
  "message": "An account with this email already exists."
}
\`\`\`

Using a \`@RestControllerAdvice\` global exception handler keeps error handling uniform across every endpoint, making frontend integration and Postman testing effortless.`,
  },
  {
    slug: "making-portfolio-feel-alive-framer-motion-threejs",
    title: "Making a Portfolio Feel Alive: Motion Design with Framer Motion and Three.js",
    excerpt:
      "How to combine Lenis smooth scroll, GPU-only Framer Motion transforms, and a lazy-loaded Three.js scene while keeping 60fps and accessibility intact.",
    tags: ["Framer Motion", "Three.js", "UX", "Performance"],
    readTime: "5 min",
    date: "Nov 2026",
    coverGradient: "linear-gradient(135deg, rgba(61,220,132,0.2), rgba(255,255,255,0.06))",
    content: `## Motion With Purpose, Not Noise

Great portfolio motion should feel like physical craft: responsive to the pointer, tied to scroll position, and completely out of the way when you just want to read. Achieving 60fps on mid-range phones comes down to one rule: **animate \`transform\` and \`opacity\` only**, and never trigger layout recalculations on every frame.

## Lazy-Loading Heavy 3D

Three.js is powerful, but bundling WebGL setup into the critical path slows down First Contentful Paint. By wrapping the hero canvas in \`React.lazy\` and \`<Suspense fallback={null}>\`, the headline, role typewriter, and primary CTAs render immediately while the interactive wireframe icosahedron and particle field stream in asynchronously.

\`\`\`jsx
const HeroCanvas = lazy(() => import("../components/HeroCanvas.jsx"));

<Suspense fallback={null}>
  <HeroCanvas />
</Suspense>
\`\`\`

## Respecting Reduced Motion & Touch Devices

Not everyone wants parallax, smooth-scroll inertia, or a custom cursor:

- **\`prefers-reduced-motion: reduce\`**: Every Framer Motion component checks \`useReducedMotion()\` and falls back to instant or simple opacity fades, while Lenis and the Three.js animation loop skip frame-by-frame motion.
- **Touch devices (\`pointer: coarse\`)**: Custom cursors and 3D hover tilts are disabled automatically so tapping and scrolling feel native.

When motion respects the user's device and preferences, the whole site feels sharper and more intentional.`,
  },
];

export default posts;
