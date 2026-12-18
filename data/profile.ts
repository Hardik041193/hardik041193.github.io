export type IconName =
  | "database"
  | "monitor"
  | "sparkles"
  | "award"
  | "team"
  | "graduation"
  | "terminal";

export const site = {
  url: "https://hardik041193.github.io",
  name: "Hardik Patel",
  title: "Hardik Patel | Senior Full Stack Engineer and Senior Frontend Engineer",
  description:
    "Hardik Patel: senior full stack and frontend engineer with 9 years of experience in React, Next.js, TypeScript, Node.js, Laravel and CakePHP. Lead Developer for a team of 7. Open to remote and relocation roles.",
  email: "hardikpatel.hp2810@gmail.com",
  phoneDisplay: "+91 63528 17666",
  phoneHref: "tel:+916352817666",
  linkedin: "https://www.linkedin.com/in/hardik-patel-904767181z",
  github: "https://github.com/Hardik041193",
  location: "Ahmedabad, Gujarat, India",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const roles = [
  "Senior Full Stack Engineer",
  "Senior Frontend Engineer",
  "Lead Developer",
  "AI-Assisted Developer",
];

export const stats = [
  { value: "9", label: "Years of production experience" },
  { value: "7", label: "Engineers led as Lead Developer" },
  { value: "5+", label: "Client products sharing my component libraries" },
  { value: "4", label: "Company awards, 2023 to 2025" },
];

export const about = [
  [
    "I started in 2017 as a PHP developer building WordPress and Drupal sites, moved into government and enterprise portals on Drupal and CakePHP, and for the last several years have been building typed React and Next.js applications with Node.js and PHP back ends at Biztech Consultancy.",
    "That path means I am comfortable on both sides of the API. I design the schema, build and document the REST endpoints, wire up payments and third-party services, and then build the interface that customers actually use.",
  ],
  [
    "As Lead Developer on the Proofed platform I ran a team of 7 for 3.5 years: task analysis and planning, technical direction, deployments, code review, mentoring, and daily communication with the client through JIRA and Slack.",
    "I care about clean, testable code (SOLID, Jest, PHPUnit, ESLint, Prettier) and about proposing feasible options to clients instead of only executing tickets.",
  ],
];

export const expertise: {
  icon: IconName;
  title: string;
  summary: string;
  points: string[];
}[] = [
  {
    icon: "database",
    title: "Senior Full Stack Engineer",
    summary: "APIs, data and UI delivered together, from schema to deployment.",
    points: [
      "Laravel and CakePHP back ends, Node.js via Next.js API routes",
      "REST API design with JWT, Swagger and queue jobs",
      "PostgreSQL, MySQL and MariaDB with Prisma schema design and migrations",
      "Drupal 7 and 8, WordPress themes and plugins, Strapi headless CMS",
      "AWS (EC2, S3), Azure and Docker",
    ],
  },
  {
    icon: "monitor",
    title: "Senior Frontend Engineer",
    summary: "Typed, tested, reusable interfaces that stay consistent across products.",
    points: [
      "React, Next.js and TypeScript, plus Vue.js",
      "Atomic-design component libraries reused across 5+ products",
      "Redux, React Query and Formik for state and complex forms",
      "Admin panels and data-dense internal UI",
      "Jest unit tests, ESLint, Prettier, responsive and cross-browser builds",
    ],
  },
  {
    icon: "sparkles",
    title: "AI-Assisted Development",
    summary: "AI-assisted engineering that ships faster without lowering the quality bar.",
    points: [
      "Agentic coding workflows with Claude Code in day-to-day delivery",
      "Custom agent skills and prompts for repeatable engineering tasks",
      "MCP tool integrations connecting AI agents to real systems",
      "Scheduled, automated agent runs for recurring work",
      "Human review, tests and linting on every AI-assisted change",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Vue.js", "Redux", "React Query", "Formik", "HTML5", "CSS3", "jQuery", "Atomic design"],
  },
  {
    title: "Backend",
    items: ["Node.js", "PHP", "Laravel", "CakePHP", "Core PHP (custom MVC)", "REST API design", "JWT", "Swagger", "Queue jobs"],
  },
  {
    title: "CMS",
    items: ["Drupal 7 and 8", "WordPress themes", "WordPress plugins", "Strapi headless CMS"],
  },
  {
    title: "Databases and ORM",
    items: ["PostgreSQL", "MySQL", "MariaDB", "Prisma", "Schema design", "Migrations"],
  },
  {
    title: "Integrations",
    items: ["Stripe", "Xero", "Customer.io", "Google OAuth2", "Google Drive API", "Google Maps API", "CloudConvert", "Sentry"],
  },
  {
    title: "Quality, cloud and tooling",
    items: ["Jest", "PHPUnit", "SOLID", "ESLint", "Prettier", "AWS EC2 and S3", "Azure", "Docker", "Git", "Claude Code", "MCP", "JIRA"],
  },
];

export const jobs = [
  {
    title: "Senior Software Engineer / Lead Developer",
    company: "Biztech Consultancy, Ahmedabad",
    period: "2021 to Present",
    points: [
      "Lead Developer on the Proofed platform for 3.5 years, heading a team of 7: task analysis and planning, technical direction, algorithm implementation, deployment and daily client communication.",
      "Build client-facing front ends in React, Next.js and TypeScript, with atomic-design component libraries carried across 5+ client products.",
      "Design and build REST APIs with JWT authentication, Swagger documentation and queue jobs for asynchronous processing.",
      "Integrated 7+ third-party services end to end, including Stripe, Xero, Customer.io, Google OAuth2, Google Drive, Google Maps and CloudConvert.",
      "Enforce quality through ESLint, Prettier, Sentry monitoring and code review, and mentor junior developers.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Laravel", "CakePHP", "Vue.js", "PostgreSQL", "MySQL"],
  },
  {
    title: "Software Engineer",
    company: "SilverTouch Technologies, Ahmedabad",
    period: "2019 to 2021",
    points: [
      "Developed and maintained high-traffic government and enterprise web portals on Drupal, CakePHP, WordPress and a custom PHP MVC framework.",
      "Portals included Software Technology Parks of India (STPI), NITIE and Pravasi Bharatiya Divas.",
      "Built the front ends with HTML5, CSS3, JavaScript, jQuery and Ajax, and handled enhancements and production support after launch.",
    ],
    stack: ["Drupal 7 and 8", "CakePHP", "WordPress", "Custom PHP MVC", "jQuery", "MySQL"],
  },
  {
    title: "Software Engineer",
    company: "Artifex Online, Ahmedabad",
    period: "2017 to 2019",
    points: [
      "Started as a PHP developer delivering client websites on WordPress and Drupal, building WordPress themes and plugins from scratch.",
      "Converted PSD designs into pixel-accurate, fully responsive websites.",
      "Delivered e-commerce and insurance builds for clients in the UK, Kenya and India.",
    ],
    stack: ["PHP", "WordPress", "Drupal", "HTML5", "CSS3", "jQuery"],
  },
];

export const projects = [
  {
    tag: "Lead Developer, team of 7",
    name: "Proofed 1.0",
    description:
      "Proofreading and editing platform for documents. Led the full lifecycle for 3.5 years. Built a file-conversion plugin, an activity log and a public Business API documented with Swagger and secured with JWT, plus Stripe, Xero, Customer.io, Google OAuth2 and CloudConvert integrations on queue jobs.",
    stack: ["CakePHP", "MySQL", "REST API", "JWT", "Swagger", "Stripe"],
  },
  {
    tag: "Frontend rebuild",
    name: "Proofed 2.0",
    description:
      "Rebuild of the platform on a typed React and Next.js front end consuming a .NET REST API. Atomic-design component layer with Redux, React Query and Formik, covered by Jest unit tests as it replaced the 1.0 feature set.",
    stack: ["React", "Next.js", "TypeScript", "Redux", "Jest"],
  },
  {
    tag: "Full stack, US mortgage",
    name: "HELOC",
    description:
      "Home equity line of credit product. Strapi-managed content pages plus a custom authenticated admin panel in Next.js, with the server side in Next.js API routes (Node.js) and a Prisma and PostgreSQL data layer I designed and migrated.",
    stack: ["Next.js", "Node.js", "TypeScript", "Prisma", "PostgreSQL", "Strapi"],
  },
  {
    tag: "Headless CMS site, Brussels",
    name: "Neybor",
    description:
      "Public site for a coliving and private-apartment brand. Property catalogue with filtering by category and neighbourhood, dynamic per-property pages, SEO landing pages per district, and video-led hero and gallery components.",
    stack: ["Next.js", "React", "Strapi CMS", "REST APIs"],
  },
  {
    tag: "Client products",
    name: "Calibre Scientific and Biozol",
    description:
      "Feature delivery, enhancements and ongoing production support across two client products built on Laravel and CakePHP with Vue.js front ends.",
    stack: ["Laravel", "CakePHP", "Vue.js", "MySQL"],
  },
  {
    tag: "Government and CMS, 2017 to 2021",
    name: "Public-sector portals",
    description:
      "10+ client websites and portals, including Software Technology Parks of India (STPI), NITIE and Pravasi Bharatiya Divas, alongside e-commerce and insurance builds for clients in the UK, Kenya and India.",
    stack: ["Drupal", "WordPress", "CakePHP", "Custom PHP MVC"],
  },
];

export const recognition: { icon: IconName; title: string; detail: string }[] = [
  {
    icon: "award",
    title: "Appreciation Award, Biztech Consultancy",
    detail: "2023, 2024 and 2025, for delivery quality and client impact.",
  },
  {
    icon: "team",
    title: "Team Spirit Award, Biztech Consultancy",
    detail: "2025, for collaboration and support across project teams.",
  },
  {
    icon: "graduation",
    title: "Bachelor of Business Administration",
    detail: "Apollo Institute of Engineering, Ahmedabad, 2016.",
  },
  {
    icon: "terminal",
    title: "Diploma in Information Technology",
    detail: "Government Polytechnic, Gandhinagar, 2013.",
  },
];

export const resumes = [
  {
    title: "Senior Full Stack Engineer",
    summary:
      "Laravel, CakePHP, Node.js, Drupal, WordPress, React and Next.js. Backend, CMS and API work first.",
    href: "/assets/Hardik_Patel_Senior_Full_Stack_Engineer_CV.pdf",
    cta: "Download full stack CV (PDF)",
  },
  {
    title: "Senior Frontend Engineer",
    summary:
      "React, Next.js and TypeScript. Component libraries, state management and frontend quality first.",
    href: "/assets/Hardik_Patel_Senior_Frontend_Engineer_CV.pdf",
    cta: "Download frontend CV (PDF)",
  },
];
