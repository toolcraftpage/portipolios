export const portfolio = {
  profile: {
    name: "Mitiku Regassa",
    initials: "MR",
    role: "Product Engineer & AI-Assisted Developer",
    status: "Available for freelance & interesting projects",
    location: "Remote / Global",
    email: "mitikuregassa08@gmail.com",
    bio: "I design and build fast, modern, scalable web experiences using modern technologies, AI-assisted development, and product-focused engineering.",
    resume: "",
  },
  social: {
    github: "https://github.com/toolcraftpage",
    linkedin: "https://www.linkedin.com/in/yourusername",
    twitter: "https://x.com/yourusername",
  },
  trustSkills: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "Node.js", "Git", "GitHub", "AI Tools", "UI/UX", "SEO"],
  skillGroups: [
    { title: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
    { title: "Backend / APIs", items: ["Node.js", "REST APIs", "Serverless functions", "API integration"] },
    { title: "Engineering", items: ["Performance", "SEO", "Accessibility", "Component Architecture", "State Management"] },
    { title: "Design & Tools", items: ["UI/UX", "Responsive Design", "Design Systems", "Prototyping", "Git", "GitHub", "AI coding tools"] },
  ],
  services: [
    { icon: "PanelsTopLeft", title: "Web Application Development", description: "Modern, responsive web applications built around real user needs.", deliverable: "Production-ready product", category: "Web Apps" },
    { icon: "PenTool", title: "UI Implementation", description: "Thoughtful designs translated into polished, accessible interfaces.", deliverable: "Responsive interface system", category: "UI/UX" },
    { icon: "Sparkles", title: "AI-Assisted Development", description: "Faster product cycles using AI without outsourcing engineering judgment.", deliverable: "Validated working prototype", category: "AI" },
    { icon: "Globe2", title: "Website Development", description: "Fast, expressive, SEO-friendly websites designed to convert.", deliverable: "Launch-ready website", category: "Web Apps" },
    { icon: "FileImage", title: "Image & File Tools", description: "Private, responsive browser utilities for everyday workflows.", deliverable: "Focused web utility", category: "Tools" },
    { icon: "Boxes", title: "Product Prototyping", description: "Ideas shaped into functional experiences for testing and learning.", deliverable: "Interactive product prototype", category: "Experiments" },
  ],
  experience: [
    { date: "Ongoing", role: "Independent Product Builder", project: "Personal Product Development", detail: "Designing and shipping browser-based tools from first principles, with attention to architecture, UX, and performance.", tech: ["React", "TypeScript", "Product Design"] },
    { date: "Ongoing", role: "Independent Developer", project: "Learning & Experimentation", detail: "Exploring modern browser capabilities, AI-assisted workflows, and reusable interface systems through practical builds.", tech: ["AI Tools", "Web APIs", "Prototyping"] },
  ],
};

export const projects = [
  {
    id: "imagecraft-01", slug: "imagecraft", title: "ImageCraft", year: "2024", category: "Tools", status: "Live", featured: true,
    description: "A focused home for practical browser-based image utilities.", longDescription: "A modular image utility platform designed to bring common image workflows into one coherent, privacy-conscious browser experience.",
    image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/32abba018_generated_78e5d8e8.png", technologies: ["React", "TypeScript", "Canvas API"],
    problem: "Image tasks are often split across slow, ad-heavy tools with inconsistent interfaces.", solution: "Create a shared tool architecture with consistent controls, local-first processing where possible, and clear task-specific flows.",
    role: "Product design, interface architecture, and frontend engineering.", architecture: "A modular React shell where each tool owns its processing logic while sharing upload, preview, export, and feedback primitives.",
    decisions: ["Keep tool flows isolated and composable", "Process locally where browser capabilities allow", "Use shared image and export primitives"],
    challenges: ["Balancing powerful controls with approachable defaults", "Managing large media without blocking the interface"],
    ui: "Progressive controls keep the first action obvious while preserving depth for advanced use.", performance: "Designed around lazy-loaded tools, bounded previews, and work moved away from critical interaction paths.", seo: "Each utility is structured as a focused, indexable destination with descriptive content.",
    features: ["Unified utility workspace", "Local-first processing strategy", "Consistent export flow", "Responsive tool layouts"], gallery: [], liveUrl: "https://imagecrafttool.vercel.app/", githubUrl: "https://github.com/toolcraftpage/imagecraft",
  },
  {
    id: "editor-02", slug: "advanced-image-editor", title: "Advanced Image Editor", year: "Concept", category: "Web Apps", status: "Architecture prepared", featured: true,
    description: "A capable editing workspace designed for the browser.", longDescription: "A layered editing experience balancing familiar creative controls with fast browser-native interactions.",
    image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/cf58ea614_generated_92fd2844.png", technologies: ["React", "Canvas API", "Web Workers"],
    problem: "Browser editors can become either too simple to be useful or too dense to learn quickly.", solution: "Build around a focused canvas, contextual controls, and an explicit editing history.", role: "Product architecture and interaction design.",
    architecture: "A command-based editor model separates document state, render operations, and interface controls.", decisions: ["Command history for undo and redo", "Contextual tools over permanent clutter", "Worker-ready processing boundaries"], challenges: ["Predictable state across complex edits", "Keeping the canvas responsive"], ui: "The canvas stays central; secondary panels reveal detail only when needed.", performance: "Prepared for off-main-thread transforms and viewport-scaled previews.", seo: "Supporting documentation is designed to explain workflows without hiding the tool.", features: ["Layer-ready document model", "Non-destructive history", "Contextual controls", "Keyboard-first workflow"], gallery: [], liveUrl: "", githubUrl: "",
  },
  {
    id: "meme-03", slug: "meme-generator", title: "Meme Generator", year: "Concept", category: "Tools", status: "Planned", featured: true,
    description: "A fast, modern canvas for visual jokes and shareable ideas.", longDescription: "A streamlined meme creation product emphasizing direct manipulation, typography, and quick export.",
    image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/a50390d3d_generated_09464c8e.png", technologies: ["React", "Canvas API", "File APIs"], problem: "Many meme tools interrupt a simple creative task with clutter and friction.", solution: "Prioritize upload, text placement, preview, and export in one direct flow.", role: "Interface design and frontend implementation.", architecture: "A compact scene model maps text and media layers to canvas rendering and export.", decisions: ["Direct canvas manipulation", "Mobile-first text controls", "Export parity with preview"], challenges: ["Readable text on varied imagery", "Touch-friendly positioning"], ui: "Large canvas, direct controls, and clear export hierarchy.", performance: "Image decoding and preview dimensions are bounded before rendering.", seo: "The tool page is paired with clear usage guidance and semantic controls.", features: ["Direct text placement", "Mobile editing", "Template-ready structure", "High-quality export"], gallery: [], liveUrl: "", githubUrl: "",
  },
  {
    id: "collage-04", slug: "collage-maker", title: "Collage Maker", year: "Concept", category: "UI/UX", status: "Planned", featured: true,
    description: "A flexible composition tool with calm, precise controls.", longDescription: "A browser collage workspace for arranging images through grid-based and freeform composition.", image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/df58510db_generated_71138376.png", technologies: ["React", "Drag & Drop", "Canvas API"], problem: "Collage tools often make layout experimentation cumbersome on smaller screens.", solution: "Combine smart starting layouts with fluid reordering and considered touch targets.", role: "Product and interaction design.", architecture: "Normalized layout data drives both the editing surface and deterministic export renderer.", decisions: ["Layout data as source of truth", "Smart defaults with manual escape hatches", "Same geometry for preview and export"], challenges: ["Responsive composition geometry", "Natural drag behavior across input types"], ui: "The interface gives the artwork room while keeping layout controls close to context.", performance: "Thumbnails are sized to their rendered bounds and full assets are reserved for export.", seo: "A focused product description supports discoverability without keyword stuffing.", features: ["Grid and freeform modes", "Responsive editing", "Spacing and radius controls", "Deterministic export"], gallery: [], liveUrl: "", githubUrl: "",
  },
  {
    id: "palette-05", slug: "color-palette-generator", title: "Color Palette Generator", year: "Concept", category: "Experiments", status: "Planned", featured: true,
    description: "A considered space for discovering and refining color systems.", longDescription: "A color exploration tool built to move from inspiration to usable, accessible palette tokens.", image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/b87e025c8_generated_3e1ee159.png", technologies: ["React", "Color APIs", "Accessibility"], problem: "Generated palettes are often visually appealing but disconnected from real interface use.", solution: "Evaluate colors in roles, pairs, and contrast contexts rather than as isolated swatches.", role: "Product concept, design system thinking, and implementation.", architecture: "Color tokens, relationships, and contrast results share a serializable palette model.", decisions: ["Role-based color naming", "Contrast feedback in context", "Portable token export"], challenges: ["Useful suggestions without hiding constraints", "Clear contrast communication"], ui: "Swatches are paired with realistic interface roles and readable technical values.", performance: "Color calculations are lightweight, memoized, and immediate.", seo: "Educational context explains accessible palette design naturally.", features: ["Role-based palettes", "Contrast checks", "Token export", "Visual context previews"], gallery: [], liveUrl: "", githubUrl: "",
  },
  {
    id: "favicon-06", slug: "favicon-generator", title: "Favicon Generator", year: "Concept", category: "Open Source", status: "Planned", featured: true,
    description: "A tiny-asset workflow designed with unusually high care.", longDescription: "A focused generator for previewing and exporting the favicon assets modern sites need.", image: "https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/110dd026e_generated_438f8040.png", technologies: ["React", "Image APIs", "PWA"], problem: "Producing correct favicon sets still involves obscure formats, sizes, and markup.", solution: "Turn one source asset into a transparent preview, validation, and export workflow.", role: "Workflow design and frontend engineering.", architecture: "A single normalized source feeds size-specific rendering and a manifest-aware export package.", decisions: ["Preview at actual browser sizes", "Validate transparent padding", "Generate implementation guidance with assets"], challenges: ["Preserving clarity at tiny sizes", "Communicating format requirements simply"], ui: "Actual-size previews make quality visible before download.", performance: "Small bounded render targets keep generation fast and predictable.", seo: "Implementation guidance provides useful context around the working tool.", features: ["Multi-size generation", "Browser-context previews", "Asset validation", "Implementation checklist"], gallery: [], liveUrl: "", githubUrl: "",
  },
];

export const buildPrinciples = ["Understand the problem first", "Design before over-engineering", "Build with reusable systems", "Prioritize user experience", "Optimize performance", "Test real interactions", "Ship and iterate", "Keep learning"];