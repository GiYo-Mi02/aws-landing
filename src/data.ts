import { Department, Mascot, Officer, Event, PastEvent, Milestone, Office, FaqItem, Testimonial } from './types';

export const ABOUT_PREVIEW_TILES = [
  {
    title: "Mission",
    description: "To build a vibrant student community that bridges the gap between classroom theory and industry-grade cloud technology through hand-on AWS workshops and projects.",
    emoji: "🚀"
  },
  {
    title: "Vision",
    description: "To be the leading student hub for cloud learning and cloud-native innovations, empowering every member to soar into their prime cloud engineering careers.",
    emoji: "🌅"
  },
  {
    title: "Community",
    description: "A collaborative, warm, and highly supportive space where student builders of all backgrounds learn together, ask questions freely, and thrive collectively.",
    emoji: "🤝"
  },
  {
    title: "Impact",
    description: "Developing tangible, real-world solutions that serve local communities and help student businesses scale efficiently with enterprise AWS architecture.",
    emoji: "⚓"
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: "cloud",
    name: "Cloud & Infra",
    emoji: "☁️",
    description: "The backbone of cloud computing.",
    longDescription: "Deploy, scale, and manage scalable cloud architecture. You'll master core infrastructure components, continuous integration patterns, and absolute best practices for security and resource optimization using pure Amazon Web Services environments.",
    skills: ["Amazon EC2 & VPC", "AWS Lambda & Serverless", "Docker & Kubernetes Tools", "Terraform Infrastructure as Code"],
    whoItIsFor: "System thinkers, aspiring DevOps engineers, and students obsessed with high availability and scalable system reliability.",
    accentColor: "cyan"
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    emoji: "🤖",
    description: "Build the future of intellect.",
    longDescription: "Integrate powerful cognitive features and build tailored model logic. Members deep dive into machine learning models, neural pipelines, specialized data preparation patterns, and seamless system integrations using the Amazon SageMaker ecosystem.",
    skills: ["Supervised & Unsupervised ML", "Amazon SageMaker Pipelines", "Generative AI & LLM tuning", "Computer Vision & NLP tools"],
    whoItIsFor: "Math lovers, data scientists, and builders who want to engineer systems that think, predict, and automate tasks intelligently.",
    accentColor: "purple"
  },
  {
    id: "web",
    name: "Web Development",
    emoji: "💻",
    description: "Craft state-of-the-art experiences.",
    longDescription: "Construct highly responsive, modern full-stack web applications. Focus on reactive frontend patterns, reliable API architecture, database access patterns, and rapid server-side processing using serverless hosting and static deployments.",
    skills: ["React & Modern TypeScript", "AWS Amplify & Cognito", "Node.js & GraphQL APIs", "Tailwind CSS & Motion Libraries"],
    whoItIsFor: "Visual creatives, UI/UX perfectionists, and full-stack software builders seeking to manifest raw logic into gorgeous web apps.",
    accentColor: "gold"
  },
  {
    id: "data",
    name: "Data Engineering",
    emoji: "📊",
    description: "Tame the infinite ocean of data.",
    longDescription: "Establish robust, high-throughput pipelines to aggregate, clean, and process big data. Learn database normalization, real-time event streaming architectures, and distributed analytics configurations to transform raw logs into actionable intelligence.",
    skills: ["Amazon RDS & DynamoDB", "AWS Glue ETL Services", "Amazon Athena & Redshift", "Kafka & Kinesis Event Streaming"],
    whoItIsFor: "Logicians, query optimizers, and analysts who love organizing chaos into neat, structured, and fast relational systems.",
    accentColor: "green"
  },
  {
    id: "iot",
    name: "Internet of Things",
    emoji: "🔌",
    description: "Connect hardware with the sky.",
    longDescription: "Bridge physical devices with cloud processing. Program smart edge microcontrollers, construct automated sensor arrays, and direct telemetry streams safely to storage vaults using event-driven serverless computing structures.",
    skills: ["Microcontrollers & ESP32 Programming", "AWS IoT Core Protocols", "MQTT & WebSocket Telemetry", "Asynchronous Event Triggers"],
    whoItIsFor: "Hardware tinkerers, makers, Raspberry Pi enthusiasts, and engineers excited about sensory feedback and smart-grid devices.",
    accentColor: "orange"
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    emoji: "💡",
    description: "Translate code into enterprise.",
    longDescription: "Learn what it takes to convert software prototypes into real, scalable startup ventures. Deep dive into product-market fit exercises, user acquisition models, capital pitching, and AWS cost-optimizations for early budget management.",
    skills: ["Product Validation Frameworks", "AWS Cost Optimization Strategies", "Agile Product Management", "Pitch Deck Design & Delivery"],
    whoItIsFor: "Startup founders, team leads, business analysts, and developers looking to lead cross-functional builders into market launches.",
    accentColor: "pink"
  }
];

export const EVENTS: Event[] = [
  {
    id: "evt-f-1",
    title: "AWS Cloud Catalyst Hackathon 2026",
    type: "Hackathon",
    date: "Jun 27",
    day: "27",
    month: "JUN",
    year: "2026",
    time: "9:00 AM - 6:00 PM EST",
    location: "Main Science Hall, Room 402 & Online Zoom",
    description: "Our signature annual hackathon! Build, deploy, and pitch a cloud-native solution utilizing AWS AI & Serverless services. Over $2,000 in AWS credits and real prizes to be won! Teams of 1-4. Mentors from AWS and premium local engineering companies will guide you all day.",
    speaker: {
      name: "Dianne Torres",
      role: "Senior Developer Advocate at AWS",
      avatarInitials: "DT"
    },
    link: "#register",
    departmentId: "cloud"
  },
  {
    id: "evt-u-1",
    title: "Intro to Serverless Programming with AWS Lambda",
    type: "Workshop",
    date: "Jun 12",
    day: "12",
    month: "JUN",
    year: "2026",
    time: "2:00 PM - 4:00 PM EST",
    location: "IT Laboratory B & Discord Stream",
    description: "Write your first AWS Lambda function from scratch. We will walk through event triggers, environment variables, API Gateway setups, and cost safety guards.",
    speaker: {
      name: "Marcus Aurel",
      role: "Lead Cloud Architect (Heron Admin)",
      avatarInitials: "MA"
    }
  },
  {
    id: "evt-u-2",
    title: "Generative AI on AWS: Prompts to Production Models",
    type: "Webinar",
    date: "Jun 16",
    day: "16",
    month: "JUN",
    year: "2026",
    time: "5:00 PM - 6:30 PM EST",
    location: "Online Zoom & YouTube Live",
    description: "Understand foundation model fine-tuning and deployment pipelines using Amazon Bedrock. Perfect for beginners entering AI software integrations.",
    speaker: {
      name: "Dr. Sarah Chen",
      role: "Principal AI Researcher",
      avatarInitials: "SC"
    }
  },
  {
    id: "evt-u-3",
    title: "AWS Learning Club General Assembly & Tech Mixer",
    type: "General Assembly",
    date: "Jun 22",
    day: "22",
    month: "JUN",
    year: "2026",
    time: "3:00 PM - 5:00 PM EST",
    location: "University Amphitheater & Gardens",
    description: "Connect with all department leads, meet your fellow student members, enjoy pizza/networking, and get a sneak peek at the upcoming projects for our Summer cohort.",
    speaker: {
      name: "Executive Committee",
      role: "AWS Learning Club - Heron Officers",
      avatarInitials: "EC"
    }
  }
];

export const PAST_EVENTS: PastEvent[] = [
  {
    id: "past-1",
    title: "Cloud Migration Bootcamp: Legacy to AWS S3 & EC2",
    date: "May 18, 2026",
    recapUrl: "#recap-bootcamp"
  },
  {
    id: "past-2",
    title: "SBD Cohort 3 Graduation & Demo Day Showcase",
    date: "Apr 29, 2026",
    recapUrl: "#recap-demoday"
  },
  {
    id: "past-3",
    title: "IoT Hackathon: Building Smart Campus Sensor Hubs",
    date: "Mar 14, 2026",
    recapUrl: "#recap-iothack"
  },
  {
    id: "past-4",
    title: "Fireside Chat: Scaling Web Apps to 1M+ Active Users",
    date: "Feb 22, 2026",
    recapUrl: "#recap-fireside"
  }
];

export const MASCOTS: Mascot[] = [
  {
    name: "Nimbus the Cloud Heron",
    department: "Cloud & Infrastructure Mascot",
    bio: "Soaring at altitudes above 30,000 feet, Nimbus possesses absolute omnidirectional view over all servers. No packet drop or latency spike goes unnoticed under his watch.",
    avatarLetter: "☁️"
  },
  {
    name: "Ada the Cyber Heron",
    department: "AI & Data Engineering Mascot",
    bio: "Powered by deep reinforcement learning models, Ada filters millions of telemetry parameters in milliseconds. She loves optimizing raw database locks at night.",
    avatarLetter: "🤖"
  },
  {
    name: "Pixel the Flight Pilot",
    department: "Web Dev & Creative Design Mascot",
    bio: "Armed with neat styling specs and high-aspect ocean wings, Pixel paints the sky in gradients of cyan (#4AADCF). He spends mornings crafting reactive UI canvas frameworks.",
    avatarLetter: "🎨"
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: "2024",
    title: "The First Ascent",
    description: "Founded by a small group of 5 engineering undergraduates determined to introduce enterprise cloud resources to campus. Officially became an AWS-Recognized Student Org."
  },
  {
    year: "2024",
    title: "First Hackathon: Heron Launchpad",
    description: "Gathered 120+ participants in our first weekend hackathon. 15 custom cloud-deployed prototypes were delivered to real community charities, raising $1K in server grants."
  },
  {
    year: "2025",
    title: "The Skill Builder Department System",
    description: "Overhauled our structure into 6 distinct SBD tracks: Cloud, AI, Web, Data, IoT, and Business. Allowed members to undergo intensive niche workshops with peer mentors."
  },
  {
    year: "2025",
    title: "Officer Cohort & Regional Expansion",
    description: "Expanded the core leadership team to 15 executive members. Forged strong mentorship ties directly with local AWS Cloud Solution Architects and technology firms."
  },
  {
    year: "2026",
    title: "Reaching New Skies",
    description: "Surpassed 450+ student members across all active departments, hosting regular webinars and community projects, with alumni entering Google, AWS, and leading startups."
  }
];

export const OFFICES: Office[] = [
  {
    name: "Office of the President",
    description: "Steers the club's high-level academic vision, aligns strategies, and leads communication channels with AWS and university faculty partners.",
    iconName: "Compass"
  },
  {
    name: "Office of Internal Affairs",
    description: "Coordinates internal workshop logistics, manages room allocations on campus, and designs our collaborative, supportive peer mentoring schedules.",
    iconName: "ShieldAlert"
  },
  {
    name: "Office of Communications",
    description: "Crafts beautiful visual infographics, runs social media campaign feeds, and ensures clear outreach announcements for upcoming meetups.",
    iconName: "Megaphone"
  },
  {
    name: "Office of Technology & SBD",
    description: "Manages SBD training curriculums, validates technology exercises/sandboxes, and ensures smooth operation of our technical code labs.",
    iconName: "Cpu"
  },
  {
    name: "Office of Finance & Logistics",
    description: "Manages the club budget, procures event refreshments, and secures cloud testing subsidies and regional hackathon prize pools.",
    iconName: "Wallet"
  },
  {
    name: "Office of Student Outreach",
    description: "Welcomes non-traditional students, aligns beginner-friendly workshops, and runs our community networks and campus student hubs.",
    iconName: "Users"
  }
];

export const OFFICERS: Officer[] = [
  { name: "Joshua Garcia", role: "President", department: "Executive Committee", initials: "JG" },
  { name: "Arianne Vance", role: "VP Internal Affairs", department: "Executive Committee", initials: "AV" },
  { name: "Lucas Vance", role: "VP External Relations", department: "Executive Committee", initials: "LV" },
  { name: "Kaitlyn Ross", role: "Head of Communications", department: "Marketing & Media", initials: "KR" },
  { name: "Brandon Vance", role: "Chief Technology Officer", department: "SBD Operations", initials: "BV" },
  { name: "Elaina Vance", role: "Head of Finance", department: "Finance & Logistics", initials: "EV" },
  { name: "Sophia Miller", role: "Student Coordinator", department: "Outreach & Community", initials: "SM" },
  { name: "Tyler Vance", role: "Education Lead", department: "Cloud Infrastructure Specialist", initials: "TV" }
];

export const FAQS: FaqItem[] = [
  {
    question: "Who can join AWS Learning Club – Heron?",
    answer: "Absolutely any active student registered at our university! We welcome all degrees, including Computer Science, Information Technology, Business, Design, Engineering, and liberal arts. Cloud technology is multidisciplinary, and so are we.",
    category: "membership"
  },
  {
    question: "Is there a membership fee?",
    answer: "No, membership is 100% free! Thanks to our sponsorship agreements and direct AWS resources, all of our workshops, software labs, webinars, and hackathons are completely expense-free for our members.",
    category: "membership"
  },
  {
    question: "What is the Skill Builder Department (SBD)?",
    answer: "The Skill Builder Department is a specialized, 8-week cohort track within the club. When you apply, you choose one distinct track (e.g., Cloud, AI, or Web Dev) where you attend twice-weekly labs, build real-world project portfolios, and receive professional peer-to-peer mentorship.",
    category: "membership"
  },
  {
    question: "How do I apply to a specific department?",
    answer: "You can apply through our application form on the Join page! Simply specify your first and second choices of Skill Builder Department. Applications open near the beginning of every quarter.",
    category: "membership"
  },
  {
    question: "Do I need prior AWS or coding experience?",
    answer: "No prior experience is necessary! Our curriculums are designed in vertical tracks starting directly from 'Day One' fundamentals, guiding you incrementally toward deploying enterprise workloads. Passion and consistency are the only prerequisites.",
    category: "membership"
  },
  {
    question: "How often are events held?",
    answer: "We host bi-weekly core workshops/webinars, monthly physical community code jams, and one large-scale hackathon series in each academic term. Check out our Events board and Meetup link for specific schedules.",
    category: "events"
  },
  {
    question: "Are events free to attend?",
    answer: "Yes! Every single workshop, expert-led webinars, and design mixer we schedule is provided fully free-of-charge, with cloud sandboxes provided for active hands-on labs.",
    category: "events"
  },
  {
    question: "Can non-members attend events?",
    answer: "Absolutely! Our general webinars, hackathons, and mixer gatherings are open to all university students and tech enthusiasts. However, SBD core lab cohorts, Discord coding forums, and physical team kits are reserved exclusively for registered members.",
    category: "events"
  },
  {
    question: "How do I become an officer?",
    answer: "Officer elections and committee search alignments take place annually in the Spring term. Active general members who demonstrate consistent participation and project leadership in SBD divisions are strongly prioritized.",
    category: "membership"
  },
  {
    question: "Where are you based?",
    answer: "Our physical headquarters is situated inside the Science and Information Technology Building on our main campus. Our online meetups run on our official Discord ecosystem and Zoom classrooms.",
    category: "membership"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Christian Vance",
    details: "BS Computer Science, Year 3",
    quote: "Joining the Cloud & Infra division changed everything. I went from having zero network deployment knowledge to setting up fully automated CI/CD load-balanced architectures! The SBD peer mentors became my closest friends.",
    departmentTag: "Cloud & Infra"
  },
  {
    name: "Althea Vance",
    details: "BS Data Science, Year 2",
    quote: "Before joining the AI track, cloud-level machine learning felt incredibly intimidating. The hands-on labs with Amazon SageMaker broke complex mathematical schemas down into extremely logical building blocks. I landed an internship!",
    departmentTag: "Artificial Intel"
  },
  {
    name: "Mikhail Vance",
    details: "BS Information Systems, Year 4",
    quote: "I was part of the Entrepreneurship track when we built our AWS-backed student solution. SBD and business officers helped us budget our server resources so we could present to venture angels without spending a penny.",
    departmentTag: "Entrepreneurship"
  }
];
