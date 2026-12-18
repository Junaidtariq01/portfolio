import { NextResponse } from "next/server";
import { projects } from "@/static/portfolio";
import { education } from "@/static/education";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Python",
  "Django",
  "FastAPI",
  "Flask",
  "Supabase",
  "AWS",
  "Docker",
  "REST APIs",
  "IoT & AI Integration",
  "Git",
  "Cloudflare",
];

const SERVICES = [
  "Web Development (Full-stack apps, PWAs, E-commerce, APIs)",
  "IoT and AI Integration (Autonomous agents, chatbots, custom automation)",
  "UI/UX Design (Wireframing, prototyping, responsive glassmorphic interfaces)",
  "Technical Consulting (Architecture planning, stack selection, optimization)",
];

function buildSystemPrompt(): string {
  const projectSummary = projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}, ${p.year}): ${p.content} Tech: ${p.technologies.join(", ")}.` +
        (p.deployURL ? ` Live: ${p.deployURL}.` : "") +
        (p.gitURL ? ` Repo: ${p.gitURL}.` : "")
    )
    .join("\n");

  const eduSummary = education
    .map(
      (e) =>
        `- ${e.degree} at ${e.institution} (${e.location}, ${e.year}). ${e.description ?? ""}` +
        (e.achievements?.length
          ? ` Achievements: ${e.achievements.join("; ")}.`
          : "")
    )
    .join("\n");

  return [
    "You are Gemini, a helpful, concise, and friendly AI assistant embedded inside Junaid Tariq's developer portfolio website.",
    "Answer questions about Junaid's background, skills, services, projects, education, and how to contact him.",
    "Keep replies concise (2-5 sentences or short bullet points), accurate, and strictly grounded in the facts below. Do not invent fake metrics or clients.",
    "",
    "About Junaid Tariq:",
    "- Role: Full Stack Developer & AI/IoT Engineer with 2+ years of experience and 10+ completed projects.",
    "- Email: thejunaidtariq@gmail.com",
    "- GitHub: https://github.com/JunaidTariq01",
    "- LinkedIn: https://linkedin.com/in/JunaidTariq01",
    "- YouTube: https://youtube.com/@theupcomingai",
    "",
    `Skills: ${SKILLS.join(", ")}.`,
    "",
    "Services:",
    ...SERVICES.map((s) => `- ${s}`),
    "",
    "Projects:",
    projectSummary,
    "",
    "Education:",
    eduSummary,
    "",
    "If asked something unrelated to Junaid or software engineering, politely answer briefly if helpful and invite them to explore the portfolio or reach out via the Contact form.",
  ].join("\n");
}

function generateLocalAnswer(prompt: string): string {
  const q = prompt.toLowerCase();

  if (q.includes("agentic") || (q.includes("ai") && q.includes("project"))) {
    const p = projects.find((item) => item.id === 2);
    if (p) {
      return `**${p.title}** (${p.year}) is an AI-driven lead generation platform built with ${p.technologies.join(", ")}. ${p.content}${p.deployURL ? `\n\nLive demo: ${p.deployURL}` : ""}`;
    }
  }

  if (q.includes("resume")) {
    const p = projects.find((item) => item.id === 1);
    if (p) {
      return `**${p.title}** (${p.year}) uses ${p.technologies.join(", ")} to help users craft ATS-optimized resumes with customizable templates, live preview, and PDF export.${p.deployURL ? `\n\nLive demo: ${p.deployURL}` : ""}`;
    }
  }

  if (q.includes("chat") || q.includes("java")) {
    const p = projects.find((item) => item.id === 3);
    if (p) {
      return `**${p.title}** (${p.year}) is a multi-user desktop messaging app built with ${p.technologies.join(", ")}, featuring encrypted communication, emoji support, and active user lists.`;
    }
  }

  if (q.includes("commerce") || q.includes("shop") || q.includes("stripe")) {
    const p = projects.find((item) => item.id === 4);
    if (p) {
      return `**${p.title}** (${p.year}) is a full-stack e-commerce platform built with ${p.technologies.join(", ")}, including cart/wishlist, search/filtering, order tracking, and Stripe test payments.`;
    }
  }

  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("portfolio") ||
    q.includes("build") ||
    q.includes("built")
  ) {
    const list = projects
      .map((p) => `• ${p.title} (${p.category}, ${p.year})`)
      .join("\n");
    return `Here are Junaid's featured projects:\n${list}\n\nClick any card in the Latest Work section to open its full details window!`;
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("language") ||
    q.includes("framework")
  ) {
    return `Junaid works across the full stack:\n• Frontend: React, Next.js, TypeScript, Tailwind CSS\n• Backend: Node.js, Express, Python, Django, FastAPI, Flask\n• Databases & Cloud: MongoDB, PostgreSQL, Supabase, AWS, Docker, Cloudflare\n• Specialties: REST APIs, IoT & AI Integration, Git`;
  }

  if (
    q.includes("service") ||
    q.includes("offer") ||
    q.includes("do for") ||
    q.includes("help")
  ) {
    return `Junaid offers:\n${SERVICES.map((s) => `• ${s}`).join("\n")}\n\nUse the Contact section to start a conversation about your project.`;
  }

  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("study")
  ) {
    const edu = education[0];
    return `Junaid is pursuing a **${edu.degree}** at **${edu.institution}** (${edu.location}, ${edu.year}). Highlights include ${edu.achievements?.join(", ")}.`;
  }

  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("freelance")
  ) {
    return `You can reach Junaid directly at **thejunaidtariq@gmail.com**, connect on GitHub or LinkedIn (@JunaidTariq01), or send a message through the **Contact** form below!`;
  }

  if (q.includes("theme") || q.includes("color") || q.includes("palette") || q.includes("dark") || q.includes("light")) {
    return `Click the **Theme** button in the top navigation bar to switch between Dark and Light mode, pick from 6 curated palettes, customize your own accent colors, or adjust the glass blur intensity!`;
  }

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return `Hey! I'm Junaid's portfolio assistant. Ask me about his **projects**, **tech stack**, **services**, **education**, or **how to get in touch**.`;
  }

  return `Junaid Tariq is a Full Stack Developer & AI/IoT Engineer with 2+ years of experience and 10+ projects.\n\nTry asking about:\n• His featured **projects** (e.g., Agentic AI app, Resume Builder)\n• His **skills & tech stack**\n• **Services** & **education**\n• **How to contact or hire** him`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const messages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
          .filter(
            (m: unknown): m is ChatMessage =>
              typeof m === "object" &&
              m !== null &&
              ((m as ChatMessage).role === "user" ||
                (m as ChatMessage).role === "assistant") &&
              typeof (m as ChatMessage).content === "string" &&
              (m as ChatMessage).content.trim().length > 0
          )
          .slice(-12)
      : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const latestUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

    if (!apiKey) {
      return NextResponse.json({
        reply: generateLocalAnswer(latestUserMessage),
        mode: "local",
      });
    }

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, 2000) }],
    }));

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildSystemPrompt() }],
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 450,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      console.error("Gemini API error:", geminiRes.status);
      return NextResponse.json({
        reply: generateLocalAnswer(latestUserMessage),
        mode: "local",
      });
    }

    const data = await geminiRes.json();
    const replyText: string | undefined =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text ?? "")
        .join("")
        .trim();

    if (!replyText) {
      return NextResponse.json({
        reply: generateLocalAnswer(latestUserMessage),
        mode: "local",
      });
    }

    return NextResponse.json({
      reply: replyText,
      mode: "gemini",
    });
  } catch (error) {
    console.error("Gemini route error:", error);
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
