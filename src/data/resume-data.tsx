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
      "Anthropic SDK",
      "OpenAI SDK",
      "tool calling",
      "vector databases",
      "RAG pipelines",
      "agentic workflows",
      "context engineering",
      "structured outputs",
      "eval frameworks",
    ],
  },
] as const;

export const RESUME_DATA = {
  name: "Bhargav Kacharla",
  initials: "BK",
  location: "Bengaluru, India",
  locationLink: "",
  about: "Staff backend engineer with 10 years of experience",
  summary:
    "Staff backend engineer with 10 years of experience building distributed, event-driven systems. Recent work centres on high-throughput trading and transaction platforms, including a Kafka-based real-time indexer, an order matching engine with settlement, and a transaction pipeline scaled from 100 to 1,000 TPS. Works across TypeScript, Node.js, Go, Rust, Postgres, Redis and Kafka, with a focus on reliability and observability. Also built OrgGPT, a multi-tenant RAG platform that serves grounded answers to AI coding agents.",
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
        "Built a real-time indexer that processes 500+ events/min through Kafka and streams trading events into low-latency state for the exchange.",
        "Built the central limit order book and matching engine at the core of the exchange with p99 matching latency under 50 ms, along with clearing and settlement that keeps balance and position ledgers consistent across 200 orders/min.",
        "Built an event bus over Kafka that fans out trading events to notifications, position updates and leaderboard analytics.",
        "Owned core trading services for order matching, risk and automated settlement, using Redis as the low-latency store for order and position state.",
        "Served as on-call owner for the trading stack, maintaining 99% uptime with downtime limited to planned infrastructure upgrades, and set up observability on Grafana Cloud with Prometheus metrics and EC2 logs shipped through Grafana Alloy.",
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
        "Led a team of 4 engineers to architect and build a data indexing platform in TypeScript and MongoDB that ingests high-throughput transaction data and serves it through scalable REST APIs, and mentored all 4.",
        "Built backend worker services that coordinate reliable transaction execution across distributed systems with job scheduling, safe retries, failure recovery and batching, raising throughput 10x from 100 to 1,000 TPS.",
        "Owned an in-house MPC signing service that signed transactions for 50k users using distributed key shares, so no single private key was ever reconstructed.",
        "Led smart contract development for the Oddz options protocol, with audited contracts on BNB Chain and Avalanche, a staking platform holding $15M in TVL, and automated expiry, reward and risk workflows that kept 100% production uptime.",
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
        "Evaluated big data technologies, including MinIO and YugabyteDB, for data lake infrastructure capable of petabyte-scale workloads.",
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
        "Developed REST services and enterprise web applications with .NET MVC, TypeScript and Angular, integrating content management systems with third-party APIs.",
        "Built services that automated processing of thousands of events across content management systems, with alerting on abnormal system behaviour.",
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
        "Developed enterprise web applications for banking and telecom clients using C#, .NET, JavaScript and SQL Server, and optimised stored procedures to cut report generation time by 40%.",
        "Built a workflow orchestration tool that automated 80% of the team's daily tasks.",
      ].join("\n"),
    },
  ],
  skillGroups,
  skills: skillGroups.flatMap((group) => [...group.skills]),
  projects: [
    {
      title: "OrgGPT",
      techStack: ["RAG", "Qdrant", "OpenAI"],
      description:
        "Built OrgGPT, a multi-tenant context-graph SaaS that unifies a company's GitHub, Notion, Slack and docs into one always-fresh knowledge graph and serves grounded, cited answers to AI coding agents. Developed the full RAG pipeline, covering durable ingestion, heading- and code-aware chunking, OpenAI embeddings over a Qdrant vector store, and an agentic retrieve-then-answer loop with enforced citations.",
      link: {
        label: "orggpt.app",
        href: "https://orggpt.app/",
      },
    },
  ],
} as const;
