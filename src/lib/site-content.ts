import { education } from "@/static/education";

export const contentSections = [
  "hero", "about", "services", "education", "skills", "contact", "footer", "privacy", "terms", "theme",
] as const;
export type ContentSection = (typeof contentSections)[number];

export const defaultSiteContent: Record<ContentSection, Record<string, unknown>> = {
  hero: {
    name: "Junaid Tariq", availability: "Available for freelance & full-time roles",
    headlineStart: "Building", headlineAccent: "Digital Products", headlineEnd: "That Stand Out",
    roles: ["Full Stack Developer", "AI & IoT Engineer", "UI/UX Architect", "Cloud & API Builder"],
    introduction: "I create seamless, scalable, and user-centric digital experiences, from interactive frontends to intelligent AI-powered backend architectures.",
    primaryButton: "See My Work", secondaryButton: "Let's Talk", image: "/images/hero-desktop.webp",
    badges: [{ title: "Full Stack", subtitle: "Next.js • Node • Python" }, { title: "AI & IoT", subtitle: "Autonomous Agents" }],
  },
  about: {
    heading: "Engineering with Precision & Creativity",
    description: "From UI/UX design to server logic and databases, I architect and develop end-to-end solutions that are performant, maintainable, and user-focused—bridging creative interfaces with rock-solid technical foundations.",
    traits: ["Clean Architecture", "Responsive UX", "AI Workflows", "Fast APIs"], button: "Let's Collaborate",
    image: "/images/about-desktop.webp",
    stats: [
      { id: "years-of-experience", value: 2, suffix: "+", label: "Years of experience", description: "Shipping full-stack web apps & AI integrations" },
      { id: "projects-done", value: 10, suffix: "+", label: "Projects completed", description: "From MERN platforms to agentic AI workflows" },
    ],
  },
  services: {
    heading: "What I Can Do For You", description: "From concept to deployment, I offer comprehensive solutions to help bring your digital ideas to life.",
    items: [
      { title: "Web Development", description: "Building responsive, performant, and scalable web applications using modern technologies and best practices.", icon: "code", features: ["Full-stack Development", "Progressive Web Apps", "E-commerce Solutions", "API Development"] },
      { title: "IoT and AI Integration", description: "Combining connected smart devices with artificial intelligence to analyze real-time data and enable intelligent automation.", icon: "laptop", features: ["Intelligent task & process automation", "Custom chatbot integrations", "Tailored AI models & agent workflows", "Cross-device mobile & desktop control"] },
      { title: "UI/UX Design", description: "Designing intuitive and engaging user interfaces that elevate user experience and drive meaningful engagement.", icon: "palette", features: ["User Interface Design", "User Experience Design", "Wireframing", "Prototyping"] },
      { title: "Technical Consulting", description: "Providing expert guidance on technology solutions, scalable architecture, and digital transformation.", icon: "idea", features: ["Architecture Planning", "Technology Stack Selection", "Performance Optimization", "Best Practices Implementation"] },
    ],
  },
  education: { heading: "My Learning Journey", description: "My academic foundation and continuous exploration across software engineering, AI systems, and IoT architecture.", items: education },
  skills: { items: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Express", "MongoDB", "PostgreSQL", "Python", "Django", "FastAPI", "AWS", "Docker", "REST API", "IoT", "Git", "Cloudflare"] },
  contact: { email: "thejunaidtariq@gmail.com", phone: "", location: "", description: "Prefer email or social DMs? Reach out anytime—I typically respond within 24 hours.", availability: "Open to freelance web apps, AI agent integrations, and engineering collaborations.", socials: [{ name: "GitHub", url: "https://github.com/JunaidTariq01" }, { name: "LinkedIn", url: "https://linkedin.com/in/JunaidTariq01" }, { name: "YouTube", url: "https://youtube.com/@theupcomingai" }] },
  footer: { name: "Junaid Tariq", description: "Creating seamless, scalable, and user-centric digital experiences, from interactive frontends to intelligent backend architectures.", copyright: "All rights reserved.", navigation: [{ title: "Navigation", links: [{ name: "Home", href: "/#hero" }, { name: "About", href: "/#about" }, { name: "Services", href: "/#services" }, { name: "Portfolio", href: "/#portfolio" }] }, { title: "Services", links: [{ name: "Web Development", href: "/#services" }, { name: "IoT & AI Integration", href: "/#services" }, { name: "UI/UX Design", href: "/#services" }, { name: "Consulting", href: "/#services" }] }, { title: "Legal", links: [{ name: "Privacy Policy", href: "/privacy" }, { name: "Terms of Service", href: "/terms" }, { name: "Contact", href: "/#contact" }] }] },
  privacy: { title: "Privacy Policy", updated: "December 2026", contactEmail: "thejunaidtariq@gmail.com", sections: [
    { title: "1. Information You Provide", paragraphs: ["When you submit a message through the Contact form, you voluntarily share your name, email address, phone number, and message content. This information is used solely to respond to your inquiry or discuss potential project collaborations.", "Messages sent through the floating Gemini Assistant are processed solely to generate a reply during your browsing session and are not stored permanently by this website."] },
    { title: "2. Email Delivery & Third-Party Services", paragraphs: ["Contact form submissions are delivered using Brevo transactional email services. When live AI mode is enabled for the Gemini Assistant, your chat prompt is sent to Google's Gemini API strictly to generate a response.", "Anonymous, privacy-friendly traffic metrics may be collected using Vercel Analytics to understand general site performance and page visits."] },
    { title: "3. Local Storage & Theme Preferences", paragraphs: ["This portfolio stores your selected color palette, dark/light mode, and glass blur intensity in your browser's localStorage so your visual preferences persist across visits. No advertising or cross-site tracking cookies are used."] },
    { title: "4. Data Retention & Your Rights", paragraphs: ["Your contact information is never sold, rented, or shared with third-party marketers. If you would like any email correspondence or contact details removed, simply email thejunaidtariq@gmail.com and your request will be honored promptly."] },
    { title: "5. External Links", paragraphs: ["This portfolio includes links to external websites such as GitHub, LinkedIn, YouTube, and live project demos. Those sites operate under their own privacy policies, and you are encouraged to review them when visiting."] },
    { title: "6. Updates to This Policy", paragraphs: ["This Privacy Policy may be updated occasionally as new features are added to the portfolio. Changes take effect immediately upon being posted on this page."] },
  ] },
  terms: { title: "Terms of Service", updated: "December 2026", contactEmail: "thejunaidtariq@gmail.com", sections: [
    { title: "1. Acceptance of Terms", paragraphs: ["By accessing or browsing Junaid Tariq's portfolio website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the site."] },
    { title: "2. Intellectual Property", paragraphs: ["All original content displayed on this portfolio—including text, custom illustrations, design systems, UI components, branding, and project descriptions—is the property of Junaid Tariq unless otherwise attributed. You may not reproduce, redistribute, or claim ownership of this content without prior written permission."] },
    { title: "3. Project Demos & Open-Source Code", paragraphs: ["Linked repositories on GitHub are governed by the respective license file included in each repository. Live demo applications are provided for showcase and evaluation purposes only and should not be used for production workloads or sensitive data."] },
    { title: "4. Acceptable Use & AI Assistant", paragraphs: ["You agree to use the contact form and the embedded Gemini Assistant lawfully and respectfully. Spam, automated abuse, or attempts to disrupt the website or underlying APIs are prohibited.", "Responses generated by the Gemini Assistant are provided for informational convenience and may occasionally contain inaccuracies; please confirm critical project or availability details directly via email."] },
    { title: "5. Disclaimer & Limitation of Liability", paragraphs: ["This website and its contents are provided on an \"as is\" basis without warranties of any kind. Junaid Tariq is not liable for any direct or indirect damages arising from your use of this website or any linked external sites."] },
    { title: "6. Changes to These Terms", paragraphs: ["These Terms of Service may be revised from time to time. Continued use of the website after updates are published constitutes acceptance of the revised terms."] },
  ] },
  theme: { mode: "dark", presetId: "aurora" },
};

function matchesShape(example: unknown, value: unknown): boolean {
  if (Array.isArray(example)) {
    if (!Array.isArray(value)) return false;
    return example.length === 0 || value.every((item) => matchesShape(example[0], item));
  }
  if (example && typeof example === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const expected = example as Record<string, unknown>;
    const candidate = value as Record<string, unknown>;
    return Object.keys(candidate).every((key) => key in expected) &&
      Object.entries(expected).every(([key, shape]) => key in candidate && matchesShape(shape, candidate[key]));
  }
  if (typeof example === "number") return typeof value === "number" && Number.isFinite(value);
  return typeof value === typeof example;
}

export function isValidContent(section: ContentSection, value: unknown): value is Record<string, unknown> {
  if (!matchesShape(defaultSiteContent[section], value)) return false;
  if (section === "theme") {
    const theme = value as { mode: string; presetId: string };
    return ["dark", "light"].includes(theme.mode) && ["aurora", "ocean", "emerald", "sunset", "gold", "crimson"].includes(theme.presetId);
  }
  return true;
}

function mergeContent(defaults: Record<string, unknown>, saved: Record<string, unknown>) {
  const merged = { ...defaults };
  for (const [key, value] of Object.entries(saved)) {
    const fallback = defaults[key];
    if (fallback && typeof fallback === "object" && !Array.isArray(fallback) && value && typeof value === "object" && !Array.isArray(value)) {
      merged[key] = mergeContent(fallback as Record<string, unknown>, value as Record<string, unknown>);
    } else if (fallback === undefined || matchesShape(fallback, value)) {
      merged[key] = value;
    }
  }
  return merged;
}

export async function getSiteContent(): Promise<Record<ContentSection, Record<string, unknown>>> {
  const content = structuredClone(defaultSiteContent);
  try {
    const { getMongoDatabase } = await import("@/lib/mongodb");
    const database = await getMongoDatabase();
    const collection = database.collection<{
      _id: ContentSection;
      content?: unknown;
      createdAt?: Date;
      updatedAt?: Date;
    }>("siteContent");
    const settings = database.collection<{ _id: string }>("settings");
    const seedMarker = await settings.findOne({ _id: "siteContentSeeded" });

    if (!seedMarker) {
      for (const section of contentSections) {
        await collection.updateOne(
          { _id: section },
          { $setOnInsert: { content: defaultSiteContent[section], createdAt: new Date() } },
          { upsert: true }
        );
      }
      await settings.updateOne(
        { _id: "siteContentSeeded" },
        { $set: { seededAt: new Date() } },
        { upsert: true }
      );
    }

    const stored = await collection.find().toArray();
    for (const row of stored) {
      const key = row._id;
      if (content[key] && row.content && typeof row.content === "object") {
        content[key] = mergeContent(content[key], row.content as Record<string, unknown>);
      }
    }
  } catch {
    // Keep the built-in content available if MongoDB is not configured.
  }
  return content;
}
