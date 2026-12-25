import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

const skillGroups = [
  {
    name: "Languages",
    skills: ["TypeScript", "Node.js", "Go", "Rust"],
  },
  {
    name: "Data and Messaging",
    skills: ["Postgres", "Redis", "MongoDB", "Kafka", "RabbitMQ", "AWS SQS"],
  },
  {
    name: "Systems and Cloud",
    skills: [
      "AWS",
      "Terraform",
      "microservices",
      "event-driven architecture",
      "distributed systems",
      "concurrency",
      "CI/CD",
      "WebSockets",
    ],
  },
  {
    name: "Observability",
    skills: ["Grafana Cloud", "Prometheus", "OpenTelemetry", "Grafana Alloy"],
  },
  {
    name: "AI Systems",
    skills: [
      "RAG pipelines",
      "MCP",
      "LLM evals",
      "prompt caching",
      "LLM integration (Anthropic and OpenAI SDKs)",
      "tool calling",
      "Qdrant",
      "agentic workflows",
      "context engineering",
      "structured outputs",
      "multi-tenant AI platforms",
      "Claude Code",
    ],
  },
] as const;

export const RESUME_DATA = {
  name: "Bhargav Kacharla",
  initials: "BK",
  location: "Bengaluru, India",
  locationLink: "",
  about: "Staff backend engineer",
  summary:
    "Staff backend engineer with 10 years of experience owning production distributed systems end to end, from low-latency APIs and Kafka event pipelines to on-call. Also built OrgGPT, a multi-tenant RAG platform used by about 150 users that serves grounded, cited context to coding agents over MCP. At Nunchi, owned the live trading stack with p99 matching latency under 50 ms and 99% uptime. At Oddz, led and mentored 4 engineers and drove a transaction pipeline from 100 to 1,000 TPS. Works across TypeScript, Node.js, Go, Rust, Postgres, Redis and Kafka.",
  avatarUrl: "",
  personalWebsiteUrl: "https://bhargav55.github.io",
  contact: {
    email: "kacharlabhargav21@gmail.com",
    tel: "+91-9146703115",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/bhargav55",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/bhargav-kacharla-9a4b3552/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/K_Bhargav21",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "SASTRA University, Thanjavur, India",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      start: "2011",
      end: "2015",
    },
  ],
  work: [
    {
      company: "Nunchi",
      link: "https://nunchi.trade/",
      badges: ["Kafka", "Redis", "Grafana Cloud"],
      title: "Staff Engineer",
      logo: "/images/logos/nunchiLogo.png",
      start: "Jul 2025",
      end: "May 2026",
      description: [
        "Owned the trading stack end to end, from architecture and design through production and on-call, maintaining 99% uptime with downtime limited to planned infrastructure upgrades, and set up observability on Grafana Cloud with Prometheus metrics and EC2 logs shipped through Grafana Alloy.",
        "Architected the central limit order book and matching engine, holding p99 matching latency under 50 ms, and designed the clearing and settlement flow that keeps balance and position ledgers consistent across 200 orders/min.",
        "Defined the platform's event-driven architecture, with an event bus over Kafka that fans out events to notifications, position updates and analytics and keeps downstream consumers off the core path.",
        "Designed and built a real-time Kafka indexer that processes 500+ events/min and streams them into low-latency state for the exchange.",
        "Owned the core services for order matching, risk and automated settlement, with Redis as the low-latency store for live state.",
        "Built an internal AI agent that uses Slack, GitHub and Notion as its knowledge base, reads logs and metrics from Grafana, and posts daily product usage reports to Slack.",
      ].join("\n"),
    },
    {
      company: "Oddz",
      link: "https://www.oddz.fi/",
      badges: ["TypeScript", "MongoDB", "MPC"],
      title: "Founding Engineer",
      logo: "/images/logos/OddzLogo.png",
      start: "Jan 2021",
      end: "Jun 2025",
      description: [
        "Led a team of 4 engineers and owned the architecture of the data indexing platform in TypeScript and MongoDB, which ingests high-throughput transaction data and serves it through scalable REST APIs, and mentored all 4.",
        "Drove the transaction pipeline from 100 to 1,000 TPS by designing backend worker services for reliable execution across distributed systems, with job scheduling, safe retries, failure recovery and batching.",
        "Owned the in-house MPC signing service end to end, signing transactions for 50k users with distributed key shares so no single private key was ever reconstructed.",
        "Led smart contract development for the Oddz options protocol, shipping audited contracts on BNB Chain and Avalanche and a staking platform holding $15M in TVL, with automated expiry, reward and risk workflows that kept 100% production uptime.",
      ].join("\n"),
    },
    {
      company: "Rakuten",
      link: "https://www.rakuten.com/",
      badges: ["Data Lake"],
      title: "Data Engineer",
      logo: "/images/logos/RakutenLogo.png",
      start: "Oct 2020",
      end: "Jan 2021",
      description: [
        "Architected a data lake for the telecom division so data scientists could build models on large datasets.",
        "Evaluated MinIO and YugabyteDB for data lake infrastructure capable of petabyte-scale workloads.",
      ].join("\n"),
    },
    {
      company: "OpenText",
      link: "https://www.opentext.com/",
      badges: [".NET", "TypeScript", "Angular"],
      title: "Senior Software Engineer",
      logo: "/images/logos/OpenTextLogo.png",
      start: "Jul 2018",
      end: "Sep 2020",
      description: [
        "Developed REST services and enterprise web applications with .NET MVC, TypeScript and Angular.",
        "Built services that automated processing of thousands of events, with alerting on abnormal system behaviour.",
      ].join("\n"),
    },
    {
      company: "Tata Consultancy Services",
      link: "https://www.tcs.com/",
      badges: ["C#", ".NET", "SQL Server"],
      title: "Software Engineer",
      logo: "/images/logos/TcsLogo.png",
      start: "May 2015",
      end: "Jun 2018",
      description: [
        "Developed enterprise web applications for banking and telecom clients using C#, .NET, JavaScript and SQL Server, and cut report generation time by 40%.",
        "Built a workflow orchestration tool that automated 80% of the team's daily tasks.",
      ].join("\n"),
    },
  ],
  skillGroups,
  skills: skillGroups.flatMap((group) => [...group.skills]),
  projects: [
    {
      title: "OrgGPT",
      subtitle: "Independent product",
      techStack: [
        "RAG",
        "MCP",
        "Qdrant",
        "LLM Evals",
        "Prompt Caching",
        "OpenTelemetry",
        "Context Engineering",
        "Tool Calling",
        "Anthropic SDK",
        "OpenAI SDK",
        "TypeScript",
        "Node.js",
      ],
      description: [
        "Built OrgGPT, a live multi-tenant RAG product used by about 150 users, with Node backends and a web UI that unifies GitHub, Notion, Slack and docs and serves grounded, cited answers to coding agents through an MCP server that supports Claude and Codex.",
        "Developed the full RAG pipeline with durable ingestion, OpenAI embeddings over Qdrant, and an agentic retrieve-then-answer loop with enforced citations; replaced basic chunking with structured heading- and code-aware chunking and added reranking, improving retrieval precision and lifting Recall@10 from 65% to 90% on internal evals.",
        "Added prompt caching, context-window pruning, and OpenTelemetry tracing for token usage and latency, cutting input token costs by 40% while holding p95 retrieval latency under 400 ms and time to first token under 1 s.",
      ].join("\n"),
      link: {
        label: "orggpt.app",
        href: "https://orggpt.app/",
      },
    },
  ],
} as const;
