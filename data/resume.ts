// Facts follow JOSE/jobs/voice-and-facts.md and project-portfolio.md.
export const resume = {
  name: 'JOSE PEON',
  title: 'Designer + AI Engineer',
  location: 'Miami, FL · Open to relocation',
  contact: '+1 786-521-5379',
  email: 'josepeon1803@gmail.com',
  github: 'github.com/josepeon',
  instagram: '@josepeoon',
  portfolio: 'josepeon.co',

  summary:
    'I design AI products and build them through to production. At OH, the applied-AI company I founded, I design and ship voice agents, customer-facing agents and interactive 3D experiences, and I led IMMRSV SHWRM, an Unreal Engine store with Shopify checkout inside the engine. Five years of design, including GOAT, Grailed and Badson; two years shipping software. Founder of NOOON.',

  skills: {
    'Design': [
      'Product and interaction design',
      'Conversation and voice UX',
      'Figma',
      'Motion design (After Effects)',
      'Brand identity and art direction',
      'Photoshop, Illustrator, InDesign',
      'Generative image and video',
    ],
    '3D / Real-time': [
      'Unreal Engine 5 (environments, lighting)',
      'Cinema 4D + Octane',
      'ZBrush',
      'Spline',
      'Three.js',
      '3D scanning',
    ],
    'Frontend': [
      'TypeScript',
      'React',
      'Next.js',
      'GSAP',
      'Tailwind CSS',
      'Shopify (Liquid, Storefront API)',
    ],
    'AI / Backend': [
      'Python',
      'FastAPI',
      'LLM agents with tools',
      'Voice AI (Whisper, TTS)',
      'RAG (ChromaDB)',
      'LoRA fine-tuning (MLX)',
      'Evals and scenario suites',
      'PyTorch',
    ],
    'Infrastructure': [
      'Redis',
      'WebSocket',
      'Docker',
      'GitHub Actions CI/CD',
      'Railway, Vercel',
      'Sentry',
      'Pytest',
    ],
  },

  experience: [
    {
      role: 'Creative and Technical Lead',
      company: 'OH',
      period: 'Feb 2025 – Present',
      location: 'New York, NY · Hybrid',
      highlights: [
        'Lead design and engineering at OH, the applied-AI company I founded. Designed and built o-h.systems and O-OH, the voice agent on it, and the OH Companion backend behind it: Whisper, a Groq-hosted LLM, streamed TTS, 5-layer Redis memory, 560+ tests. Streaming replies cut time to first audio by 50 to 70%.',
        'Designed and shipped the NOOON Representative, a customer-facing agent live on nooon.online since Oct 2026: conversation and hand-off design, least-privilege Shopify access, and a 148-scenario eval suite run three times (final rounds 442 of 444).',
        'Led IMMRSV SHWRM, a multiplayer Unreal Engine store with Shopify checkout inside the engine: concept, spatial design and architecture, directing the build team. Fully booked NYC launch and a full Highsnobiety editorial.',
        'Designed and built the OH Directory (28 projects for 6 brands, 145 AI motion loops). Client work for GOAT, Grailed, Badson, Heliot Emil and Post Archive Faction.',
      ],
    },
    {
      role: 'Founding AI and Brand Innovation',
      company: 'FINESSE',
      period: 'Mar 2026 – May 2026',
      location: 'New York, NY · Hybrid',
      highlights: [
        'Returned to build the company’s applied-AI layer, from model selection through product integration, and to lead brand and visual direction across web, mobile and physical surfaces.',
        'Built an AI inventory tool for about 3,000 items: an LLM wrote every item’s description and matched staff photos to the right item at about 95% accuracy. Built the engineering that connects a generative design pipeline, from a customer’s AI-made design to production-ready files.',
      ],
    },
    {
      role: 'Founder and Creative Director',
      company: 'NOOON',
      period: 'Sep 2024 – Present',
      location: 'New York, NY',
      highlights: [
        'Built the brand end to end: identity, campaigns, the nooon.online store in 8 languages (built with AI coding agents under my spec) and a full ComplexCon 2025 booth that Complex followed in a docu-series.',
        'Directed Stay Still (2026), a NOOON project built on Converse icons, including a two-day shoot with an 8-person crew. Press in Complex and Highsnobiety.',
      ],
    },
    {
      role: 'Product and Campaign Development',
      company: 'Badson',
      period: 'Jun 2024 – Jun 2025',
      location: 'Remote',
      highlights: [
        'Art direction and product and campaign development from concept to finished drop; work featured in Highsnobiety’s Best of 2024.',
      ],
    },
    {
      role: 'Campaign and Product Designer',
      company: 'Grailed',
      period: 'Sep 2023 – Apr 2025',
      location: 'New York, NY · Contract',
      highlights: [
        'Campaign and product design for SS24, SS25 and the Team Uniform program: 3D scanning, product visualization and social content.',
      ],
    },
    {
      role: '3D Designer',
      company: 'FINESSE',
      period: 'Feb 2023 – Apr 2024',
      location: 'New York, NY',
      highlights: [
        '3D design and digital product assets across the product lifecycle.',
      ],
    },
    {
      role: 'Digital Product Designer',
      company: 'GOAT',
      period: 'Jan 2022 – Jun 2023',
      location: 'New York, NY · Contract',
      highlights: [
        'Digital product design and 3D for GOAT Showroom, including Cybercore.',
      ],
    },
  ],

  projects: [
    {
      name: 'NOOON Representative',
      tech: 'Conversation design · FastAPI · Groq · Shopify Admin API · Evals',
      description:
        'Customer-facing AI agent on nooon.online since Oct 2026. Answers product, sizing, stock, policy and verified order questions in English and Spanish and drafts escalations to the team. 148 scenarios run three times; final rounds 442 of 444.',
    },
    {
      name: 'O-OH and o-h.systems',
      tech: 'Next.js · React · Spline · GSAP · FastAPI · Whisper · Groq · Redis',
      description:
        'OH’s site and the streaming voice agent on it. First reply audio in about 2.2 to 2.7 seconds; the Companion backend has 5-layer memory and 560+ tests.',
    },
    {
      name: 'IMMRSV SHWRM (NOOON Showroom)',
      tech: 'Unreal Engine 5 · Shopify Storefront API · UMG · Multiplayer',
      description:
        'Led a multiplayer Unreal Engine store with Shopify checkout inside the engine: 7 spaces, 7 avatars, live stock. Shipped Feb 2026; fully booked NYC launch.',
    },
    {
      name: 'OH Directory',
      tech: 'Interaction design · JavaScript · Vite · Canvas',
      description:
        'OH’s work as one zoomable board: 28 projects for 6 brands with 145 AI motion loops. Designed and built from scratch.',
    },
    {
      name: 'Talk to Jose (Digital Twin)',
      tech: 'Python · FastAPI · Groq · ChromaDB · ElevenLabs',
      description:
        'A voice twin in English and Cuban Spanish, built on retrieval over real messages. 46 of 46 on its identity eval; 202 tests.',
    },
    {
      name: 'Self-Improving Agent',
      tech: 'Python · MLX · LoRA · ChromaDB · FastAPI',
      description:
        'LoRA fine-tuning of Llama 3.1 8B on Apple Silicon from self-play data filtered by a judge ensemble. Final loss 0.091; 291+ tests.',
    },
    {
      name: 'Multi-Agent Planner',
      tech: 'Python · Groq · DAG executor · E2B · SSE',
      description:
        'Eight agents turn plain-language requests into tested code, with human approval gates and sandboxed execution. 312 tests.',
    },
  ],

  education: [
    {
      degree: 'M.S. Computer Science, Artificial Intelligence',
      institution: 'Georgia Institute of Technology (OMSCS)',
      period: 'Admitted Sep 2026',
    },
    {
      degree: 'BFA, Fashion Design',
      institution: 'Parsons School of Design, The New School',
      period: 'Sep 2022 – May 2026',
    },
    {
      degree: 'Phygital Designer of the Year · CFDA Design Scholar Award Finalist',
      institution: 'Parsons School of Design · CFDA',
      period: '2025 – 2026',
    },
  ],

  certifications: [
    'Harvard · Data Science: Building Machine Learning Models (2026)',
    'IBM AI Engineering (2026)',
    'Codecademy · Data and Programming Foundations for AI (2025)',
  ],
};
