export type SolutionBlock = {
  label?: string
  heading?: string
  description?: string
  modulesLabel?: string
  modules?: string[]
}

export type ProjectDetailContent = {
  heroTitle: string
  techStack?: string[]
  videoUrl?: string
  overview: string
  solution: SolutionBlock[]
  callout?: string
  impact: string[]
}

export type Project = {
  slug: string
  title: string
  bullets: string[]
  cardImage?: string
  images: string[]
  // Hides the thumbnail strip under the carousel (e.g. for phone-shaped screenshots).
  hideThumbnails?: boolean
  // Removes the white card behind the carousel image.
  transparentCarousel?: boolean
  detail?: ProjectDetailContent
}

// Auto-discovers every image dropped in src/assets/projects/<slug>/ — add a
// project's real screenshots there (any of .png/.jpg/.jpeg/.webp/.svg) and
// they show up automatically, no import/code changes needed. Files sort by
// filename, so name them "01-...", "02-..." to control order.
//
// A file named "card.*" is the home-page card's laptop-mockup thumbnail and
// is excluded from the detail page's carousel, which only shows the plain
// screenshots. Without a "card.*" file, the first screenshot doubles as both.
const projectImageModules = import.meta.glob<{ default: string }>(
  "/src/assets/projects/*/*.{png,jpg,jpeg,webp,svg}",
  { eager: true }
)

function getProjectAssets(slug: string): { cardImage?: string; images: string[] } {
  // Case-insensitive so a slug like "AMS" still finds its "ams/" folder.
  const folder = `/projects/${slug}/`.toLowerCase()
  const paths = Object.keys(projectImageModules)
    .filter((path) => path.toLowerCase().includes(folder))
    // Compare without the extension so "Dashboard.svg" sorts ahead of
    // "Dashboard-1.svg" ("." would otherwise sort after "-"), and numerically
    // so "-2" comes before "-10".
    .sort((a, b) =>
      a
        .replace(/\.[^./]+$/, "")
        .localeCompare(b.replace(/\.[^./]+$/, ""), undefined, { numeric: true })
    )

  const cardPath = paths.find((path) => /\/card\.[^/]+$/i.test(path))
  const screenshotPaths = paths.filter((path) => path !== cardPath)

  return {
    cardImage: cardPath
      ? projectImageModules[cardPath].default
      : screenshotPaths[0] && projectImageModules[screenshotPaths[0]].default,
    images: screenshotPaths.map((path) => projectImageModules[path].default),
  }
}

const RAW_PROJECTS: Omit<Project, "images">[] = [
  {
    slug: "xero",
    title: "Xero / QuickBooks Cashflow",
    bullets: [
      "Connects external accounting platforms (Xero, QuickBooks) with a centralized backend for cashflow analysis & forecasting.",
      "Built data normalization layers, FastAPI services, SQLAlchemy models & business-rule processing.",
      "Reduced manual collection of financial data, creating a unified, scalable data layer.",
    ],
    detail: {
      heroTitle: "Xero / QuickBooks Cashflow\nForecasting Platform",
      techStack: [
        "Python",
        "Fast API",
        "SQLAlchemy",
        "Alembic",
        "Xero APIs",
        "QuickBooks APIs",
        "PostgreSQL",
      ],
      overview:
        "The Xero and QuickBooks cashflow project is a financial data integration platform designed to connect accounting information with a centralized backend for cashflow analysis and forecasting. The system integrates external accounting platforms and converts their financial information into a consistent internal data structure. This allows the application to work with financial information from different sources without requiring each forecasting feature to understand the individual API structure of Xero or QuickBooks.\n\nThe project combines API integration, backend services, database design, financial data processing, and forecasting-related business logic.",
      solution: [
        {
          label: "Platform 01",
          heading: "Accounting Platform Integrations",
          description:
            "Dedicated integrations connect external accounting systems with the application.",
          modules: [
            "Xero API integration",
            "QuickBooks API integration",
            "Authentication handling",
            "Financial data retrieval",
            "External API response processing",
            "Data normalization",
            "Integration error handling",
          ],
        },
        {
          label: "Platform 02",
          heading: "Financial Data Processing",
          description:
            "External accounting information is transformed into application-level structures that can be used by the forecasting system.",
          modules: [
            "Financial record processing",
            "Data normalization",
            "Transaction handling",
            "Consistent internal data models",
            "Database persistence",
            "Business-rule processing",
          ],
        },
        {
          label: "Platform 03",
          heading: "Cashflow Forecasting Backend",
          description:
            "The backend provides the infrastructure required to process financial information and support cashflow forecasting workflows.",
          modules: [
            "FastAPI services",
            "SQLAlchemy models",
            "PostgreSQL database",
            "Alembic migrations",
            "Forecasting-related business logic",
            "API endpoints for financial workflows",
          ],
        },
      ],
      impact: [
        "Connected multiple accounting platforms through a unified backend",
        "Reduced manual collection and preparation of accounting information",
        "Created a consistent data layer across Xero and QuickBooks",
        "Provided a scalable backend foundation for cashflow forecasting",
        "Separated third-party accounting integrations from application business logic",
        "Made the financial platform easier to extend with additional accounting providers and forecasting features",
      ],
    },
  },
  {
    slug: "procore-mcp-pilot",
    title: "Procore MCP Pilot",
    bullets: [
      "Explores AI to retrieve & organize construction data while keeping actions under human control.",
      "Connected Procore project data with Outlook context; built AI draft workflows for RFIs & variations.",
      "Accelerated response drafting while keeping external systems completely read-only and safe.",
    ],
    detail: {
      heroTitle: "Procore MCP Pilot\nAI-Assisted Construction Information",
      techStack: ["Python", "MCP", "Procore", "Microsoft Outlook", "APIs", "AI"],
      overview:
        "The Procore MCP pilot explores how AI can be used to retrieve and organize information from construction project systems while keeping project data and external actions under human control. The solution connects Procore project information with Outlook communication context and provides an AI-assisted workflow for finding relevant information and preparing drafts for construction-related responses. The initial pilot was designed as a controlled, read-only environment using sandbox, mock, or redacted project data. The objective was to demonstrate how AI could support project teams without automatically modifying project records or sending communications.",
      solution: [
        {
          label: "Platform 01",
          heading: "Project Information Retrieval",
          description:
            "The system provides AI-assisted access to information stored within the construction project environment.",
          modules: [
            "Procore project information retrieval",
            "Project data search",
            "Relevant information aggregation",
            "Financial data retrieval",
            "Structured project context",
            "Source-linked information retrieval",
          ],
        },
        {
          label: "Platform 02",
          heading: "Communication Context",
          description:
            "Outlook information can be used alongside project information to provide broader context for project-related workflows.",
          modules: [
            "Outlook information retrieval",
            "Email context",
            "Project communication analysis",
            "Cross-source information gathering",
            "Relevant communication identification",
          ],
        },
        {
          label: "Platform 03",
          heading: "AI-Assisted Drafting",
          description:
            "The retrieved information can be used to prepare draft responses for common construction workflows.",
          modules: [
            "RFI response drafting",
            "Variation-related drafting",
            "Delay response drafting",
            "Contract response support",
            "Source-linked draft information",
            "Human review workflow",
          ],
        },
        {
          label: "Platform 04",
          heading: "Controlled Enterprise AI",
          description:
            "The pilot maintains strict boundaries around external system actions.",
          modules: [
            "Read-only Procore access",
            "No automatic Procore modifications",
            "No automatic email sending",
            "Sandbox/mock/redacted data",
            "Single-project pilot workflow",
            "Human approval before external action",
          ],
        },
      ],
      impact: [
        "Demonstrated how AI can assist construction teams with project information retrieval",
        "Reduced manual searching across project-management and communication systems",
        "Accelerated preparation of project-related responses",
        "Kept external systems read-only during the pilot",
        "Maintained source context for generated drafts",
        "Provided a controlled foundation for future enterprise AI and MCP integrations",
      ],
    },
  },
  {
    slug: "williams-stanley-co",
    title: "Williams Stanley & Co",
    bullets: [
      "Corporate digital platform and client portal designed for financial management, automated reporting, and account operations.",
      "Architected secure backend architecture for managing client workflows and high-precision transaction data with zero latency.",
      "Streamlined enterprise service workflows and data accessibility for cross-functional financial teams.",
    ],
    detail: {
      heroTitle: "Williams Stanley & Co\nAccounting, Payroll & Advisory Platform",
      techStack: ["Accounting", "Payroll", "Business Advisory", "Compliance", "Hospitality"],
      overview:
        "Williams Stanley and Co partnered with WhiteBox to improve accounting, payroll, and business advisory operations for its hospitality work. The project focused on connecting financial processes and business information so teams could spend less time handling repetitive administrative tasks and more time working with accurate business information.\n\nThe solution brought accounting, payroll, reporting, compliance, and advisory information into more structured workflows, giving the business better visibility into its financial and operational data.",
      solution: [
         {
          label: "Platform 01",
          heading: "Accounting and Payroll",
          description:
            "Connected accounting and payroll workflows reduce repeated financial administration and improve consistency across financial processes.",
          modules: [
            "Organized accounting processes",
            "Integrated payroll workflows",
            "Financial data organization",
            "Reduced manual data handling",
            "Structured financial records",
          ],
        },
         {
          label: "Platform 02",
          heading: "Business Data and Reporting",
          description:
            "Integrated business information provides faster access to financial reporting and operating data.",
          modules: [
            "Business data integration",
            "Financial reporting",
            "Operational data visibility",
            "Structured reporting workflows",
            "Information for business decisions",
          ],
        },
         {
          label: "Platform 03",
          heading: "Compliance and Advisory Support",
          description:
            "Structured financial records and reporting workflows support compliance requirements and business advisory activities.",
          modules: [
            "Compliance support",
            "Accurate financial information",
            "Structured business records",
            "Advisory information",
            "Financial and operational visibility",
          ],
        },

      ],
      impact: [
        "Improved financial accuracy and compliance",
        "Reduced manual financial administration",
        "Reduced operating errors caused by repetitive data handling",
        "Accelerated access to financial reports",
        "Improved visibility into business performance",
        "Improved efficiency across accounting and business teams",

      ],
    },
  },
  {
    slug: "curation-ai",
    title: "Curation AI",
    bullets: [
      "AI platform to identify manipulated content / deepfakes across media & track public sentiment.",
      "Built detection for images, video, text & audio; aggregated social discourse for opinion analysis.",
      "Enabled enterprise, legal & media teams to verify content authenticity at scale.",
    ],
    detail: {
      heroTitle: "Curation AI\nMultimedia Authentication Platform",
      techStack: [
        "Curation AI",
        "Multimedia Authentication",
        "Deepfake Detection",
        "Opinion Intelligence",
        "Sentiment Analysis",
      ],
      overview:
        "Curation AI is an AI-powered platform designed to analyze different types of digital content and identify potentially manipulated or AI-generated material.The platform works across images, video, text, audio, and documents to support multimedia authentication and deepfake detection. In addition to content analysis, the platform collects online conversations and analyzes public sentiment to help organizations understand current discussions and opinions.The solution is designed for use cases including media, legal, policy, and enterprise research where organizations need to evaluate digital content and understand information being discussed across online sources.",
      solution: [
         {
          label: "Platform 01",
          heading: "Multimedia Authentication",
          description:
            "The platform analyzes different forms of digital media to identify signs of manipulation and AI generation.",
          modules: [
            "Image analysis",
            "Video analysis",
            "Text analysis",
            "Audio analysis",
            "Document analysis",
            "Deepfake detection",
            "Manipulation detection",
            "AI-generated content identification",
          ],
        },
        {
          label: "Platform 02",
          heading: "Opinion Intelligence",
          description:
            "The platform collects conversations from online sources and processes them to identify public sentiment and emerging discussions.",
          modules: [
            "Online conversation collection",
            "Source-based content gathering",
            "Public sentiment analysis",
            "Opinion classification",
            "Current discussion analysis",
            "Opinion reporting",
          ],
        },
        {
          label: "Platform 03",
          heading: "Enterprise Intelligence",
          description:
            "The combination of content authentication and opinion analysis provides organizations with a broader view of digital information.",
          modules: [
            "Evidence-based content analysis",
            "SQLAlchemy models",
            "Public opinion insights",
            "Current-source information",
            "Media research workflows",
            "Enterprise intelligence workflows",
          ],
        },
      ],
      impact: [
         "Enabled analysis of multiple forms of digital media through one platform",
        "Supported detection of manipulated and AI-generated content",
        "Helped organizations evaluate the authenticity of digital information",
        "Provided large-scale analysis of online conversations",
        "Improved access to current public opinion and discussion trends",
        "Supported media, legal, policy, and enterprise research workflows",
        "Provided additional evidence for content and policy-related decisions",

      ],
    },
  },
  {
    slug: "element-education",
    title: "Element Education",
    bullets: [
      "Centralized platform for online assessment, attendance tracking, & student evaluation.",
      "Django backend assessment engine, real-time teacher feedback, & student progress dashboards.",
      "Replaced fragmented paper evaluation with structured real-time student insights.",
    ],
    detail: {
      heroTitle: "Element Education\nEducation Performance Tracking Platform",
      techStack: ["Python", "Django", "React", "React"],
      overview:
        "Element Education provides teachers and administrators with a centralized platform for managing online assessments, attendance, teacher evaluation, and student progress.\n\nWhiteBox delivered the backend assessment and tracking infrastructure using Python and Django, supported by a React-based interface.",
      solution: [
        {
          label: "Platform 01",
          heading: "Student Assessments",
          description:
            "Dedicated integrations connect external accounting systems with the application.",
          modules: [
            "Online assessment workflows",
            "Student assessment records",
            "Real-time teacher feedback",
            "Individual performance tracking",
            "Assessment history",
            "Structured assessment information",
          ],
        },
        {
          label: "Platform 02",
          heading: "Attendance and Teacher Evaluation",
          description:
            "External accounting information is transformed into application-level structures that can be used by the forecasting system.",
          modules: [
            "Student attendance tracking",
            "Teacher attendance tracking",
            "Teacher effectiveness evaluation",
            "Attendance history",
            "Evaluation reporting",
            "Centralized administrative information",
          ],
        },
        {
          label: "Platform 03",
          heading: "Student Progress Dashboard",
          description:
            "The backend provides the infrastructure required to process financial information and support cashflow forecasting workflows.",
          modules: [
            "Student progress tracking",
            "Historical performance information",
            "Administrator dashboards",
            "Educator dashboards",
            "Classroom performance visibility",
            "Teacher collaboration",
          ],
        },
      ],
      impact: [
        "Improved visibility into individual student performance",
        "Reduced manual assessment and attendance processes",
        "Enabled teachers to provide feedback during assessments",
        "Centralized student, teacher, attendance, and evaluation information",
        "Supported administrators with structured performance information",
        "Improved collaboration between educators",
        "Provided a stronger foundation for identifying student and classroom performance patterns",
      ],
    },
  },
  {
    slug: "crewdog-ai-chatbot",
    title: "CrewDog AI Chatbot",
    bullets: [
      "Conversational AI chatbot connecting job seekers, employers, and recruiters dynamically.",
      "Natural-language search engine, ML matching algorithms, and automated candidate/job discovery workflows.",
      "Accelerated talent discovery and simplified job application workflows for all parties.",
    ],
    detail: {
      heroTitle: "AI Recruitment & Talent Matching Platform\nCrewDog AI Recruitment Chatbot",
      techStack: ["Python", "Django", "Machine Learning", "Natural Language Processing", "AI"],
      overview:
        "CrewDog is an AI-powered recruitment chatbot designed to connect job seekers, employers, and recruiters through a conversational recruitment experience.The Django-based platform combines machine learning and natural language processing with traditional recruitment workflows. Candidates can search for opportunities using natural language, employers can publish and manage job opportunities, and recruiters can search for relevant candidates and jobs through intelligent matching workflows.The platform brings job discovery, candidate discovery, recommendations, applications, and recruitment activity into a centralized system.",
      solution: [
         {
          label: "Platform 01",
          heading: "Job Seeker Experience",
          description:
            "Candidates can interact with the platform conversationally instead of relying only on traditional keyword-based recruitment searches.",
          modules: [
            "Natural-language job search",
            "Candidate profile information",
            "Job recommendations",
            "Personalized opportunity discovery",
            "Direct job applications",
            "Conversational recruitment workflows",
          ],
        },
         {
          label: "Platform 02",
          heading: "Employer Workflows",
          description:
            "Employers can publish opportunities and manage the information required to attract suitable candidates.",
          modules: [
            "Job listing creation",
            "Job publishing",
            "Job description management",
            "Job requirements management",
            "Candidate discovery support",
            "Recruitment workflow management",
          ],
        },
         {
          label: "Platform 03",
          heading: "Recruiter Matching",
          description:
            "Recruiters can search for jobs and candidates using natural-language inputs and intelligent matching capabilities.",
          modules: [
            "Candidate search",
            "Opportunity search",
            "Machine-learning-based matching",
            "Natural-language search",
            "Candidate discovery",
            "Centralized recruitment activity",
          ],
        },
         {
          label: "Platform 04",
          heading: "AI Recruitment Experience",
          description:
            "AI and natural-language processing are used to make recruitment interactions more conversational and relevant.",
          modules: [
            "Natural-language processing",
            "Conversational search",
            "Recommendation workflows",
            "Recommendation workflows",
            "AI-assisted candidate discovery",
          ],
        },
      ],
      impact: [
         "Accelerated discovery of relevant job opportunities",
        "Improved the way candidates and employers search for relevant matches",
        "Simplified job posting and application workflows",
        "Reduced repetitive manual searching for recruiters",
        "Created a conversational recruitment experience",
        "Connected candidates, employers, and recruiters through one platform",
        "Provided an extensible foundation for AI-powered recruitment workflows",

      ],
    },
  },
  {
    slug: "glide-retirement-planning",
    title: "Glide Retirement Planning",
    bullets: [
      "Investment simulation & retirement engine tailored for Korean corporate employees.",
      "Backend projection models for DC/IRP accounts, TDF age allocations, and ETF return scenarios.",
      "Empowered users to project long-term retirement readiness with integrated financial simulations.",
    ],
    detail: {
      heroTitle: "Glide Retirement Planning & Investment Simulation Platform",
      techStack: ["Next.js", "Tailwind CSS", "Chart.js", "Supabase", "Kakao"],
      overview:
        "Glide is a retirement planning and investment simulation platform designed for Korean employees. The platform helps users understand their potential retirement position by combining information such as salary, age, pension contributions, savings, investment preferences, and financial goals.The platform provides retirement projections, investment simulations, and retirement account tracking so users can explore different financial scenarios and understand how different investment approaches may affect their long-term planning.WhiteBox contributed backend engineering for retirement projections, investment modules, and DC and IRP account tracking.",
      solution: [
             {
          label: "Platform 01",
          heading: "Retirement Simulator",
          description:
            "The investment modules allow users to compare different investment approaches and explore potential long-term outcomes.",
          modules: [
            "Salary and age data processing",
            "Pension contribution processing",
            "Current savings analysis",
            "Retirement goal inputs",
            "Retirement savings projections",
            "Retirement gap analysis",
            "Scenario-based comparisons",
            "Automated retirement calculations",
          ],
        },
        {
          label: "Platform 02",
          heading: "Investment Simulation",
          description:
            "The platform connects retirement account information with the broader planning experience, allowing users to understand contributions and fund performance.",
          modules: [
            "Age-based TDF allocation",
            "Risk-based investment allocation",
            "ETF market-rate simulations",
            "ETF return projections",
            "Mutual fund portfolio construction",
            "Investment scenario comparisons",
            "Long-term return projections",
          ],
        },
        {
          label: "Platform 03",
          heading: "Retirement Account Tracking",
          description:
            "The different modules work together to provide a more complete retirement planning workflow rather than treating retirement projections and investments as separate features.",
          modules: [
            "DC account tracking",
            "IRP account tracking",
            "Contribution history",
            "Fund performance tracking",
            "Retirement account analysis",
            "Account-based financial insights",
          ],
        },
        {
          label: "Platform 04",
          heading: "Financial Planning Experience",
          description:
            "AI and natural-language processing are used to make recruitment interactions more conversational and relevant.",
          modules: [
            "Integrated retirement and investment information",
            "Financial scenario comparison",
            "Projection-based planning",
            "Contribution and performance visibility",
            "Interactive financial dashboards",
          ],
        },
        

      ],
      impact: [
          "Simplified retirement forecasting for Korean employees",
        "Enabled users to explore different retirement scenarios using their financial information",
        "Enabled comparisons across TDF, ETF, and mutual fund strategies",
        "Improved visibility into retirement contributions and projected outcomes",
        "Connected investment simulations with retirement planning",
        "Reduced manual calculations across retirement and investment scenarios",
        "Improved visibility into DC and IRP account information",
        "Provided a centralized experience for retirement planning and investment analysis",
      ],
    },
  },
  {
    slug: "travelcompositor",
    title: "TravelCompositor + KLI",
    bullets: [
      "Enterprise API integration bridge connecting travel booking engines with the Kangaroo Rewards and Loyalty ecosystem.",
      "Engineered real-time points redemption, dynamic member reward tiers, and automated booking synchronization via custom webhooks.",
      "Boosted user retention and reward engagement through seamless customer checkout and automated transaction tracking.",
    ],
    hideThumbnails: true,
    transparentCarousel: true,
    detail: {
      heroTitle: "TravelCompositor + Kangaroo Loyalty\nIntegration Architecture",
      techStack: ["Python", "REST APIs", "TravelCompositor APIs", "Kangaroo APIs", "Scheduled Jobs"],
      overview:
        "The TravelCompositor and Kangaroo integration connects a travel booking platform with a dedicated loyalty platform to automate customer registration, existing-user migration, booking synchronization, and loyalty transactions.The travel platform already contained customer and booking information, while Kangaroo provided the loyalty infrastructure for customer accounts, balances, and transactions. The project required building the integration layer between both systems while handling differences in data formats, API requirements, validation rules, pagination, and operational limits.The solution was also designed to support an existing customer base, requiring migration and synchronization of thousands of users while avoiding duplicate customer records and minimizing unnecessary manual work.",
      solution: [
            {
          label: "Platform 01",
          heading: "Customer Synchronization",
          description:
            "The integration automatically creates and maintains customer records between the travel platform and Kangaroo.",
          modules: [
            "Automatic Kangaroo customer creation",
            "Customer matching using email and phone",
            "Country-code validation",
            "Duplicate customer handling",
            "Customer synchronization workflows",
             "API response validation",
              "Error handling for invalid customer records",
          ],
        },
         {
          label: "Platform 02",
          heading: "Existing User Migration",
          description:
            "A dedicated migration workflow processes existing TravelCompositor users and creates the corresponding loyalty customers.",
          modules: [
            "Paginated TravelCompositor API processing",
            "Large-scale user migration",
            "Batch processing",
            "Success and failure logging",
            "Individual-user error handling",
            "Retry-friendly processing design",
            "Consideration of Kangaroo email sending limits",
          ],
        },
         {
          label: "Platform 03",
          heading: "Booking and Loyalty Synchronization",
          description:
            "The integration connects completed travel bookings with loyalty transactions.",
          modules: [
            "TravelCompositor booking retrieval",
            "Booking status validation",
            "Customer identification",
            "Completed-booking processing",
            "Loyalty transaction creation",
            "Points/spend-rule integration",
            "Transaction verification",
          ],
        },
         {
          label: "Platform 04",
          heading: "Operational Reliability",
          description:
            "The integration accounts for failures and limitations that can occur when working with multiple external APIs.",
          modules: [
            "API error handling",
            "Request validation",
            "Pagination handling",
            "Rate-limit awareness",
            "Logging and monitoring",
          ],
        },
      ],
      impact: [
        "Automated customer onboarding between the travel booking and loyalty platforms",
        "Created a repeatable migration process for a large existing customer base",
        "Reduced manual customer registration and synchronization work",
        "Improved consistency between customer records across external platforms",
        "Connected completed travel bookings with loyalty transactions",
        "Provided structured handling for API validation errors and failed synchronization attempts",
        "Created a scalable foundation for future loyalty rules, rewards, and customer engagement workflows",
      ],
    },
  },
  {
    slug: "sql server",
    title: "SQL Server → PostgreSQL",
    bullets: [
      "Modernized legacy SQL Server environment into PostgreSQL / Amazon Aurora with zero data loss.",
      "Executed schema mapping, type conversions, AWS DMS pipelines, and app compatibility tests.",
      "Reduced infrastructure costs & modernized data architecture for future scalability.",
    ],
    detail: {
      heroTitle: "SQL Server → PostgreSQL / Aurora\nDatabase Migration",
      techStack: ["SQL Server", "Amazon Aurora", "AWS DMS", "Python", "SQL", "PostgreSQL"],
      overview:
        "The database migration project focused on modernizing an existing SQL Server environment by moving application data into PostgreSQL/Amazon Aurora.\n\nThe migration required more than simply transferring records. Existing schemas, relationships, data types, application dependencies, and target database requirements needed to be evaluated to ensure the migrated database could support the application correctly.\n\nAWS Database Migration Service was used as part of the migration workflow to support the movement of data between environments.",
      solution: [
        {
          label: "Platform 01",
          heading: "Database Analysis",
          description:
            "The existing database was analyzed before migration to understand its structure and application dependencies.",
          modules: [
            "Source database analysis",
            "Table and relationship analysis",
            "Data-type evaluation",
            "Target schema planning",
            "Application dependency analysis",
          ],
        },
        {
          label: "Platform 02",
          heading: "Data Migration",
          description:
            "The migration process moves data from SQL Server into PostgreSQL/Aurora.",
          modules: [
            "AWS Database Migration Service",
            "Data mapping",
            "Data transformation",
            "Migration execution",
            "Migration monitoring",
            "Data validation",
          ],
        },
        {
          label: "Platform 03",
          heading: "Application Compatibility",
          description:
            "The migration also required ensuring the application could work correctly with the new database environment.",
          modules: [
            "PostgreSQL compatibility checks",
            "Query and data-access validation",
            "Application integration testing",
            "Migration issue investigation",
            "Production-readiness validation",
          ],
        },
      ],
      impact: [
        "Modernized the application's database infrastructure",
        "Supported migration from SQL Server to PostgreSQL/Aurora",
        "Reduced manual migration effort through AWS DMS",
        "Provided a scalable backend foundation for cashflow forecasting",
        "Improved understanding and control of database dependencies during migration",
        "Reduced migration risk through structured validation and compatibility checks",
      ],
    },
  },
]
export const PROJECTS: Project[] = RAW_PROJECTS.map((project) => ({
  ...project,
  ...getProjectAssets(project.slug),
}))

export function getProjectBySlug(slug: string | undefined) {
  return PROJECTS.find((project) => project.slug === slug)
}
