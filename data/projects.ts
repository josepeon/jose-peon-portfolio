import { Project } from '@/types/project';

// Facts here follow JOSE/jobs/project-portfolio.md and voice-and-facts.md.
// Rules: the showroom was LED (an OH team built parts), the NOOON theme was
// built with AI coding agents under Jose's spec, no cloud-streaming claims,
// no "Converse collaboration". Keep each `description` short enough to fit
// the first screen; detail goes in `caseStudy`.

export const projects: Project[] = [
  {
    id: '1',
    title: 'OH SYSTEMS',
    description:
      "OH's company site and O-OH, the voice agent that lives on it. I designed the site as eight scroll-driven sections with Spline 3D and built it in Next.js, then designed O-OH's voice experience: you talk, it answers out loud, and the reply starts in about 2.5 seconds.",
    technologies: ['Next.js 16', 'React 19', 'Spline', 'GSAP', 'FastAPI', 'Groq', 'WebSocket', 'Sentry'],
    liveUrl: 'https://o-h.systems',
    embedUrl: 'https://o-h.systems',
    handle: 'scene_1',
    topLeftText: ['PRODUCT + WEB DESIGN', 'VOICE UX', 'FRONTEND ENGINEERING', 'AGENT BACKEND', 'TECHNICAL LEAD'],
    bottomLeftText: 'OH SYSTEMS',
    year: '2026',
    created: 'Feb 2026',
    slug: 'oh-systems',
    caseStudy: {
      problem:
        'OH needed one place that explains what the company does, gets people into the NOOON Showroom, and shows the agent work instead of describing it. A page about AI would say nothing. The site had to be the demo.',
      role:
        'Design and build, end to end: information architecture, interaction and motion design, the frontend, and the O-OH Companion backend that powers the voice agent.',
      design: [
        'One full-screen page of eight sections in four groups: Overview, Space, O-OH and Information. Scrolling moves one section at a time, and a card-stack index jumps between groups.',
        'Every section has one job: explain, download the showroom, or talk to O-OH. None asks for more than one decision.',
        'O-OH is designed around silence. A pause before speech feels broken, so the reply streams sentence by sentence, and a short filler sound only covers a genuinely slow turn.',
        'Mobile gets its own layouts and push-to-talk instead of a shrunken desktop.',
      ],
      engineering: [
        'Next.js 16 and React 19 with Spline scenes and GSAP transitions on Vercel. API routes proxy to the backend, so keys never reach the browser.',
        'The O-OH Companion backend on Railway: Whisper transcription, a Groq-hosted LLM, streamed text to speech, 5-layer Redis memory and 560+ tests.',
        'Streaming replies over a WebSocket cut time to first audio by 50 to 70%. First reply audio now lands in about 2.2 to 2.7 seconds.',
        'Sentry on both ends and a key-gated analytics dashboard. A performance pass took 123 MB off the site, with audio going from 96 MB to 5.4 MB.',
      ],
      outcome: [
        'Live at o-h.systems, with NOOON Showroom downloads for Windows and macOS.',
        'Visitors talk to O-OH by voice in the browser, on desktop and mobile.',
        'The same agent stack now runs the NOOON Representative and Talk to Jose.',
      ],
      images: [
        { src: '/images/case/oh-landing.webp', alt: 'o-h.systems overview section', caption: 'Overview, the first of eight scroll-driven sections' },
        { src: '/images/case/oh-o-oh.webp', alt: 'O-OH section on o-h.systems', caption: 'O-OH: tap, talk, and the answer streams back as audio' },
      ],
      links: [{ label: 'o-h.systems', url: 'https://o-h.systems' }],
    },
  },
  {
    id: '12',
    title: 'NOOON REPRESENTATIVE',
    description:
      'The AI customer representative on nooon.online, live since October 2026. I designed the conversation and the hand-off to a person, and built the agent: it answers product, sizing, stock, shipping, returns and verified order questions in English and Spanish, and drafts an escalation when someone needs the team.',
    technologies: ['Python', 'FastAPI', 'Groq', 'Shopify Admin API', 'Liquid', 'SQLite', 'Railway'],
    liveUrl: 'https://nooon.online',
    handle: 'scene_14',
    topLeftText: ['CONVERSATION DESIGN', 'CHAT UI', 'AGENT ENGINEERING', 'EVALS', 'SECURITY'],
    bottomLeftText: 'NOOON REPRESENTATIVE',
    year: '2026',
    created: 'Oct 2026',
    slug: 'nooon-representative',
    caseStudy: {
      problem:
        'NOOON is a small team. Questions about sizing, stock, returns and orders waited for a person, even though most answers were already on the site. Customers just could not find them fast.',
      role:
        'Design and build: the conversation design, the chat widget in the store theme, the agent service, the Shopify integration and the test suite.',
      design: [
        "Trust over cleverness. The agent says what it knows, says plainly when it doesn't, and hands off. Product facts come from the live catalog, never from the model's memory.",
        'Replies read like a person texting: short, plain sentences and no tables, because the chat window is narrow and nobody should have to decode an answer.',
        "The hand-off is a draft, not a dead end. When something needs a human, the agent writes the whole request as an editable message in the customer's language, with a reference code, so the team never has to ask again.",
        "A frosted-glass panel styled after the store's product info panel, opened from a line on every page in all the site's languages.",
      ],
      engineering: [
        'A FastAPI service on Railway with server-side tools for catalog, stock, recommendations, policies, order status and escalation. The model never gets raw API access.',
        'Least privilege: a dedicated Shopify app with read-only orders and products, short-lived Admin tokens, and order lookups that need both the order number and the email.',
        'No keys in the browser: an anonymous signed session token, an origin allowlist, rate limits, and message and turn caps.',
        'An eval suite that grew from 79 to 148 scenarios, each run three times. The final rounds passed 442 of 444, plus a held-out set of 20. Median reply under a second.',
      ],
      outcome: [
        'Live on nooon.online since Oct 20, 2026, in English and Spanish.',
        'Stock, policy and order answers arrive in about a second, and edge cases reach the team as complete messages.',
        'The first client-facing agent OH shipped, and the pattern for the next ones.',
      ],
      images: [
        { src: '/images/case/rep-site.webp', alt: 'NOOON Representative chat open on nooon.online', caption: "On nooon.online, in the store's own visual language" },
        { src: '/images/case/rep-chat.webp', alt: 'NOOON Representative answering a returns and stock question', caption: 'Answers from live data: policy text and real stock' },
      ],
      links: [{ label: 'nooon.online', url: 'https://nooon.online' }],
    },
  },
  {
    id: '15',
    title: 'HANDS OFF',
    description:
      'Voice browsing for nooon.online. You talk, the NOOON representative answers out loud, and the screen shows what you asked for: pieces, on-model looks, campaigns, size and fit, store policies. I designed the room, the sound and the conversation, and built it on the Representative\'s agent. Replies start in under a second.',
    technologies: ['JavaScript', 'Web Audio', 'Python', 'FastAPI', 'Groq', 'ElevenLabs', 'MediaPipe', 'Shopify Admin API', 'Railway'],
    handle: 'scene_19',
    topLeftText: ['VOICE UX', 'INTERACTION + SOUND DESIGN', 'AGENT ENGINEERING', 'EYE TRACKING', 'EVALS'],
    bottomLeftText: 'HANDS OFF',
    year: '2026',
    created: 'Dec 2026',
    slug: 'hands-off',
    caseStudy: {
      problem:
        'Online stores are built for scrolling and tapping. NOOON wanted a way to shop by asking: say what you want and see it, the way you would in a showroom with someone who knows every piece. The hard parts were making it feel like a conversation instead of voice commands, and never letting the AI show or say something that is not true.',
      role:
        "Design and build: the room, the interaction and sound design, the voice layer on top of the NOOON Representative's agent, the in-browser experience, and the evals and browser tests.",
      design: [
        'The screen answers, the voice explains. Ask for the hoodies and the grid appears; ask about the first one and it opens. Lists, product detail, on-model looks, campaigns, size and fit, and store policies each have their own layout.',
        'A quiet room instead of a chat window: mineral white with slow, blurred shadows, one presence that speaks, and the words captioned as they are said.',
        'Talking over it works like talking to a person. Your voice lowers the representative at once and stops it in about half a second; a cough or a knock does not.',
        'Sound is designed, not added: the voice comes from where the presence sits, a soft glass tone marks the piece being talked about, and a score plays underneath and dips when it speaks.',
        'A spoken tutorial on the first visit, "continue on my phone" through a QR code that carries the conversation over, and a kiosk mode for the showroom.',
        'Vision, opt-in: choose a piece by looking at it. Eye tracking runs on the device and never uploads a frame.',
      ],
      engineering: [
        'The model never writes what is on screen. It names pieces or a campaign; the server looks them up in the live Shopify catalog and builds the screen itself, so prices, sizes and sold-out state are always real.',
        'Guards around the model: a piece shows only if its name matches the catalog, headings only if their words come from the catalog, and a grid of one garment holds only that garment.',
        'Speed: the screen updates before the words, and the answer is prepared from a draft of what you said while the browser finishes hearing it. Replies start 0.4 to 1.1 seconds after you stop talking.',
        "Barge-in built on OH's own audio library, which compares the microphone with what the page is playing, so it hears a person over its own voice.",
        '36 voice scenarios, each run three times (108 of 108 on the latest run), plus browser tests in Chrome with a fake microphone and camera.',
      ],
      outcome: [
        'In testing on nooon.online since December 19, 2026.',
        'Built on the same agent as the NOOON Representative, so text and voice share one set of rules and one source of truth.',
      ],
      images: [
        { src: '/images/case/ho-grid.webp', alt: 'HANDS OFF showing two hoodies after a spoken request', caption: '"Show me the hoodies": the grid appears and the representative answers out loud' },
        { src: '/images/case/ho-detail.webp', alt: 'HANDS OFF product detail for the Double Hood Hoodie', caption: '"Tell me about the first one": detail from the live catalog' },
        { src: '/images/case/ho-size.webp', alt: 'HANDS OFF size and fit card for the Embossed Hoodie', caption: 'Size and fit, from the public product description only' },
        { src: '/images/case/ho-room.webp', alt: 'The HANDS OFF room with the representative waiting', caption: 'The room, before the first question' },
      ],
    },
  },
  {
    id: '11',
    title: 'OH DIRECTORY',
    description:
      "OH's work as one zoomable board: 28 projects for 6 brands, from cover clusters down to full galleries, with 145 AI motion loops so every cover moves. I designed the interaction model and built it from scratch in vanilla JavaScript. It's the link OH sends to clients.",
    technologies: ['JavaScript', 'Vite', 'HTML5 Canvas', 'CSS', 'Higgsfield', 'Kling', 'Vercel'],
    liveUrl: 'https://directory.o-h.systems',
    embedUrl: 'https://directory.o-h.systems',
    handle: 'scene_16',
    topLeftText: ['INTERACTION DESIGN', 'ART DIRECTION', 'CREATIVE DEVELOPMENT', 'AI MOTION PIPELINE'],
    bottomLeftText: 'OH DIRECTORY',
    year: '2026',
    created: 'Aug 2026',
    slug: 'oh-directory',
    caseStudy: {
      problem:
        'A grid of thumbnails flattens four years of work into identical boxes. OH needed a portfolio that feels like standing in front of a wall of work: see everything at once, then go deep on one project without losing your place.',
      role:
        'Design and build: the interaction model, the visual system, the camera and layout engine, and the motion pipeline.',
      design: [
        "Three levels on one surface: the board, a divided view where each cover's images fan out around it, and a gallery row. Zoom is never locked; thresholds only change what is shown.",
        'Two ways in at every level, scroll or click, so nobody depends on a gesture they might not know.',
        'No copy except the name and a small info block in the gallery. The work carries the page.',
        '145 AI motion loops on the covers keep the board alive, while the galleries keep the untouched originals.',
      ],
      engineering: [
        'Vanilla JavaScript and Vite, no framework: a custom camera with zoom toward the cursor, a layout engine, and a canvas dot grid that stays the same size at every zoom.',
        'An import script that copies images byte for byte, re-encodes video to web copies and records each aspect ratio in a manifest.',
        'A preload gate and link-preview cards, deployed on Vercel at directory.o-h.systems.',
      ],
      outcome: [
        '28 projects for NOOON, Badson, Grailed, GOAT, Heliot Emil and Post Archive Faction, 2023 to 2026.',
        'The link OH sends to clients.',
      ],
      images: [
        { src: '/images/case/dir-board.webp', alt: 'OH Directory board view', caption: 'The board: every project at once' },
        { src: '/images/case/dir-divided.webp', alt: 'OH Directory divided view', caption: "Divided: a project's images fan out around its cover" },
      ],
      links: [{ label: 'directory.o-h.systems', url: 'https://directory.o-h.systems' }],
    },
  },
  {
    id: '14',
    title: 'FINESSE APP',
    description:
      "FINESSE's iOS app, where customers design clothes with AI and the community votes on what gets made. I designed Create, Vote and Profile around three decisions: start from words, make the result a reveal, and give every result a clear next step. The screens shown are today's app; the team has redesigned these flows since.",
    technologies: ['iOS', 'Figma', 'Generative AI'],
    sampleGifs: [
      { src: '/images/finesse/fin-1.webp', label: 'Create' },
      { src: '/images/finesse/fin-2.webp', label: 'Prompt' },
      { src: '/images/finesse/fin-3.webp', label: 'Generating' },
      { src: '/images/finesse/fin-4.webp', label: 'Result' },
      { src: '/images/finesse/fin-5.webp', label: 'Vote' },
      { src: '/images/finesse/fin-6.webp', label: 'Profile' },
    ],
    handle: 'scene_18',
    topLeftText: ['PRODUCT DESIGN', 'AI CREATION FLOW', 'COMMUNITY VOTING', 'CREATOR PROFILES'],
    bottomLeftText: 'FINESSE APP',
    year: '2026',
    created: 'Mar 2026',
    slug: 'finesse-app',
    caseStudy: {
      problem:
        'FINESSE makes the clothes its community asks for. Every week the most-liked customer design wins $100 and goes into production, and its creator earns 10% of profits. That only works if designing a garment feels easy and exciting to someone who has never designed anything, and if voting and profiles give people a reason to come back.',
      role:
        "Product design for the customer side of the app: the Create tab and the full flow for customers creating their own clothes, the Vote tab, and everything in Profile. I also worked on the engineering that turns a customer's design into something the factory can make.",
      design: [
        'Start from words, not tools. A blank prompt or a suggestion card is all it takes: the customer describes the piece the way they would to a friend.',
        'The generation is the moment. In my version it played out as a reveal: the whole experience built up to the outfit arriving, so making something felt exciting instead of like waiting on a loading bar.',
        'Every result has a next step: edit the description to try a variation, start over, or post it for the vote.',
        "Vote: posted designs fill a full-screen feed to like, comment on and share, and Explore ranks the week's top designs and creators, so the vote that decides production happens in the open.",
        "Profile: followers, a design count, and every design sortable by newest or most liked, so a creator's best work leads. Wallet, votes, wishlist and order history live in the same place.",
      ],
      engineering: [
        "A generated design is the start of production, not the end. I worked on the pipeline that turns a customer's design into patterns and spec sheets and packages it for the factory, so it can be made and shipped.",
        'Applied AI across the business beyond the app, including a sample-room tracker where an LLM matched about 4,000 item photos to their descriptions at about 98% accuracy.',
      ],
      outcome: [
        'Create, Vote and Profile are the core of the FINESSE iOS app.',
        "The community is active on it: the week's top creator has 569 designs and 155 followers, and top designs draw close to 100 likes and their own comment threads.",
        'The screens here are the app as it is live today. The team has redesigned these flows since I worked on them.',
      ],
      images: [
        { src: '/images/case/fin-create-flow.webp', alt: 'FINESSE Create flow: prompt, generating, generated two-piece set', caption: 'Create: describe it, watch it generate, then edit, start over or post' },
        { src: '/images/case/fin-vote.webp', alt: 'FINESSE Vote tab: For You feed, Explore ranking and comments', caption: 'Vote: the feed, the weekly ranking and the conversation around a design' },
        { src: '/images/case/fin-profile.webp', alt: 'FINESSE creator profiles sorted by most liked', caption: 'Profile: top creators, sorted by most liked' },
        { src: '/images/case/fin-loop.webp', alt: 'FINESSE create home, similar styles and product remix', caption: 'The loop back to the store: similar styles and remixing a product' },
      ],
    },
  },
  {
    id: '2',
    title: 'NOOON SHOWROOM',
    description:
      'IMMRSV SHWRM: a multiplayer Unreal Engine store where you explore, inspect and buy without leaving the world, with Shopify checkout inside the engine against live stock. I led the concept, the spatial and experience design and the architecture, and directed the team that built it. Shipped February 2026.',
    technologies: ['Unreal Engine 5', 'Shopify Storefront API', 'UMG UI', 'Multiplayer server', 'WebView'],
    liveUrl: 'https://o-h.systems/download',
    handle: 'scene_2',
    topLeftText: ['CONCEPT + CREATIVE DIRECTION', 'SPATIAL + EXPERIENCE DESIGN', 'ARCHITECTURE', 'TEAM LEAD'],
    bottomLeftText: 'NOOON SHOWROOM',
    year: '2026',
    created: 'Feb 2026',
    slug: 'nooon-showroom',
    caseStudy: {
      problem:
        'Online shopping sends you to a page. Immersive brand experiences exist, but buying in them usually means leaving for a web checkout, which breaks the point of being there. The question: can the store be the experience?',
      role:
        'I led it: the concept, the spatial and interaction design, the system architecture and the environments. An OH team built parts of it with me, including technical direction on the environments and the commerce API.',
      design: [
        'Commerce stays in the world: inspect a piece in 3D, add it to a cart and check out, without a page change.',
        'Seven spaces with their own environments and installations, including a digital revisit of the NOOON ComplexCon booth.',
        'Seven avatars, nine outfit sets and eight emotes, so a visit with friends feels social, not like browsing a catalog.',
        'Lighting, layout and set design done in the engine, so what we designed is exactly what people walk through.',
      ],
      engineering: [
        'Unreal Engine 5 with UMG interfaces and a dedicated multiplayer server, tested with six players.',
        'Shopify Storefront API inside the engine: live stock, cart and checkout through an in-engine WebView.',
        'Native downloads for Windows and macOS, linked from o-h.systems.',
      ],
      outcome: [
        'Shipped Feb 4, 2026 and launched at a fully booked event in New York on Feb 16.',
        'A full editorial in Highsnobiety, plus coverage in VZN, AVNT and Korean outlets.',
        'Proof that native checkout inside a game engine works against a real store.',
      ],
      images: [
        { src: '/images/case/sr-crowd.webp', alt: 'A space inside the NOOON Showroom', caption: 'One of seven spaces' },
        { src: '/images/case/sr-rail.webp', alt: 'Browsing pieces inside the showroom', caption: 'Inspect and buy without leaving the world' },
        { src: '/images/case/sr-installation.webp', alt: 'ComplexCon installation revisited in the showroom', caption: 'The ComplexCon booth, revisited in the engine' },
        { src: '/images/case/sr-event.webp', alt: 'A guest playing the showroom at the launch event', caption: 'Launch night in New York' },
      ],
      links: [{ label: 'Download', url: 'https://o-h.systems/download' }],
    },
  },
  {
    id: '4',
    title: 'DIGITAL TWIN',
    description:
      'Talk to Jose: an AI twin that writes and speaks like me, in English and Cuban Spanish. Retrieval over my real messages primes the model, and two voice clones speak the reply. 46 of 46 on its identity eval, 202 tests, live on Railway. Try it here.',
    technologies: ['Python', 'FastAPI', 'Groq', 'ChromaDB', 'ElevenLabs', 'RAG', 'Railway'],
    digitalTwin: true,
    handle: 'scene_4',
    topLeftText: ['PERSONA DESIGN', 'VOICE UX', 'RAG ENGINEERING', 'EVALS'],
    bottomLeftText: 'DIGITAL TWIN',
    year: '2026',
    created: 'Mar 2026',
    slug: 'digital-twin',
  },
  {
    id: '3',
    title: 'O-OH COMPANION',
    description:
      'The voice and memory engine behind O-OH: speech in, speech out. Whisper transcription, a Groq-hosted LLM and streamed text to speech behind a FastAPI service, with 5-layer Redis memory, 39+ endpoints, WebSocket streaming and 560+ tests. Streaming each sentence as it completes cut time to first audio by 50 to 70%.',
    technologies: ['Python', 'FastAPI', 'Groq', 'Whisper', 'Orpheus + Edge TTS', 'Redis', 'WebSocket', 'Sentry'],
    splineScene: '/spline/o-oh/scene.splinecode',
    handle: 'scene_3',
    topLeftText: ['VOICE PIPELINE', 'MEMORY SYSTEM', 'REAL-TIME STREAMING', 'API DESIGN', 'OBSERVABILITY'],
    bottomLeftText: 'O-OH COMPANION',
    year: '2026',
    created: 'Dec 2025',
    slug: 'o-oh-companion',
  },
  {
    id: '10',
    title: 'NOOON WEBSITE',
    description:
      'nooon.online, designed by me and built with AI coding agents under my spec and review: a custom Shopify theme in 8 languages, editorial campaign layouts, custom product templates, a branded checkout and emails, and the chat for the NOOON Representative. 616 commits; open to the public since April 2026.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Shopify CLI', 'Claude Code'],
    liveUrl: 'https://nooon.online',
    embedVideo: { src: '/videos/nooon-website.mp4', poster: '/videos/nooon-website-poster.jpg' },
    handle: 'scene_10',
    topLeftText: ['WEB + UX DESIGN', 'ART DIRECTION', 'SHOPIFY THEME', 'AI-AGENT DEVELOPMENT'],
    bottomLeftText: 'NOOON WEBSITE',
    year: '2026',
    created: 'Mar 2026',
    slug: 'nooon-website',
  },
  {
    id: '13',
    title: 'BADSON WEBSITE',
    description:
      'badson.us, the store for Bad Son, an outerwear and denim label from Utah. Client work through OH: I did it end to end, from art direction and UX to a fully custom Shopify theme built with AI coding agents under my spec. Campaign-led home, collection archive, product pages, cart drawer and a live production tracker the team runs. Delivered April 2026.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Shopify CLI', 'Claude Code'],
    liveUrl: 'https://www.badson.us',
    embedVideo: { src: '/videos/badson-website.mp4', poster: '/videos/badson-website-poster.jpg' },
    handle: 'scene_17',
    topLeftText: ['ART DIRECTION', 'WEB + UX DESIGN', 'SHOPIFY THEME', 'FRONTEND'],
    bottomLeftText: 'BADSON WEBSITE',
    year: '2026',
    created: 'Apr 2026',
    slug: 'badson-website',
    caseStudy: {
      problem:
        'Bad Son sells in drops: a new collection lands, sells through, and the next one follows. The store had to carry each campaign\'s look on every page, keep past collections findable, and answer the question every drop brings: where is my order?',
      role:
        'Client work through OH, end to end: art direction, UX and layouts, the custom Shopify theme, launch and handover. No template underneath.',
      design: [
        'Campaign-first home. Each drop opens on full-bleed campaign images with the collection name set large, so the store reads like the lookbook.',
        'Product grids with no card chrome: edge-to-edge images on a flat ground, so the garments carry the page.',
        'A collections archive with season tabs (Salt, Core, Oxygen), so older drops stay a click away instead of disappearing.',
        'Product pages pair one full-height look with a short purchase column: size, add to cart, and details, fit guide and shipping folded away until asked for.',
        'A Status page that turns production into a progress bar per item, from design to production to shipping, so customers check it instead of emailing.',
      ],
      engineering: [
        'A fully custom Shopify theme, built with AI coding agents under my spec and review, not a modified theme-store theme. It is still the store\'s main theme.',
        'Templates are built from editable sections, so the team swaps campaigns, grids and collections from the Shopify editor without touching code.',
        'Cart drawer with Shop Pay and PayPal express checkout, so buying never leaves the page until checkout.',
        'Status entries are content the team edits themselves: each item has a stage, a note, a date and a percentage, rendered as a progress bar.',
      ],
      outcome: [
        'Live at badson.us since April 2026 and still running on this theme.',
        'The Bad Son team runs the store themselves: they change campaigns in the Shopify editor and keep the Status page current, with updates as recent as December 2026.',
        'OH\'s first paid client website.',
      ],
      images: [
        { src: '/images/case/bw-home.webp', alt: 'Bad Son home page with the Salt 2026 campaign', caption: 'Home, Salt 2026 campaign' },
        { src: '/images/case/bw-pdp.webp', alt: 'Bad Son product page for the Healer paneled jacket', caption: 'Product page' },
        { src: '/images/case/bw-archive.webp', alt: 'Bad Son collections archive with season tabs', caption: 'Collections archive' },
        { src: '/images/case/bw-status.webp', alt: 'Bad Son status page with production progress per item', caption: 'Status, live production tracker' },
      ],
      links: [{ label: 'badson.us', url: 'https://www.badson.us' }],
    },
  },
  {
    id: '5',
    title: 'SELF-IMPROVING AGENT',
    description:
      "A local fine-tuning loop for OH's agents: Llama 3.1 8B trained with LoRA on Apple Silicon (MLX) from self-play conversations that a judge ensemble filters, with RAG, a model registry and an OpenAI-compatible inference server. 2,496 training pairs, final loss 0.091, 291+ tests.",
    technologies: ['Python', 'MLX', 'LoRA', 'Llama 3.1 8B', 'ChromaDB', 'FastAPI', 'Pytest'],
    handle: 'scene_5',
    topLeftText: ['FINE-TUNING PIPELINE', 'SELF-PLAY TRAINING', 'EVALUATION', 'INFERENCE SERVER'],
    bottomLeftText: 'SELF-IMPROVING AGENT',
    year: '2026',
    created: 'Feb 2026',
    slug: 'self-improving-agent',
  },
  {
    id: '6',
    title: 'MULTI-AGENT PLANNER',
    description:
      'Eight agents turn a plain-language request into working, tested code: a DAG pipeline that builds modules in parallel, human approval gates, sandboxed execution (E2B), best-of-N generation with a critic, and a live timeline of every agent step. 312 tests.',
    technologies: ['Python', 'Groq', 'FastAPI', 'DAG executor', 'Server-Sent Events', 'Docker', 'E2B', 'Pytest'],
    handle: 'scene_6',
    topLeftText: ['AGENT ORCHESTRATION', 'HUMAN-IN-THE-LOOP', 'CODE GENERATION', 'SANDBOXING'],
    bottomLeftText: 'MULTI-AGENT PLANNER',
    year: '2025',
    created: 'Jul 2025',
    slug: 'multi-agent-planner',
    hideFromHome: true,
  },
  {
    id: '7',
    title: 'FASHION ITEM GENERATOR',
    description:
      'A PyTorch toolkit: a CNN classifier at 95.1% accuracy on Fashion-MNIST and a conditional VAE that generates new items and morphs between classes through the latent space. Live Streamlit demo with classify, generate, interpolate and style-transfer modes.',
    technologies: ['Python', 'PyTorch', 'CNN', 'Conditional VAE', 'FastAPI', 'Streamlit'],
    liveUrl: 'https://fashionitem.streamlit.app',
    sampleGifs: [
      { src: '/images/fashion/morph_Pullover_Coat.gif', label: 'Pullover → Coat' },
      { src: '/images/fashion/morph_T-shirt_top_Dress.gif', label: 'T-shirt → Dress' },
      { src: '/images/fashion/morph_Sneaker_Coat.gif', label: 'Sneaker → Coat' },
    ],
    handle: 'scene_7',
    topLeftText: ['DEEP LEARNING', 'GENERATIVE MODELS', 'MODEL DEPLOYMENT'],
    bottomLeftText: 'FASHION ITEM GENERATOR',
    year: '2025',
    created: 'Sep 2025',
    slug: 'fashion-item-generator',
    hideFromHome: true,
  },
  {
    id: '8',
    title: '3D SCAN PROCESSOR',
    description:
      'A web tool for 3D mesh inspection and simplification: upload a mesh, get its geometry and topology (curvature, watertightness, non-manifold edges), and an XGBoost model recommends how far to simplify it. Interactive 3D view and export, deployed on Streamlit.',
    technologies: ['Python', 'Streamlit', 'Open3D', 'Trimesh', 'XGBoost', 'Plotly'],
    liveUrl: 'https://scanalyzer.streamlit.app',
    handle: 'scene_8',
    topLeftText: ['3D GEOMETRY', 'ML CLASSIFICATION', 'DATA VISUALIZATION'],
    bottomLeftText: '3D SCAN PROCESSOR',
    year: '2025',
    created: 'Jul 2025',
    slug: '3d-scan-processor',
    hideFromHome: true,
  },
  {
    id: '9',
    title: 'RESUME',
    description: '',
    technologies: [],
    handle: 'scene_9',
    topLeftText: [],
    bottomLeftText: 'RESUME',
    year: '2026',
    slug: 'resume',
  },
];
