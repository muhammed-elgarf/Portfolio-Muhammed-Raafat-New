export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  domain: string;
  responsibilities: string[];
}

export type ProjectCategory = 'All' | 'UI Automation' | 'Manual Testing' | 'API Testing' | 'Mobile QA';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  repoSlug: string;
  blueprint: {
    architectureLabel: string;
    layers: { label: string; detail: string }[];
    scopeLine: string;
  };
}

export type CertificateCategory = 'All' | 'QA & Automation' | 'SQL & Web' | 'AI & Prompting';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'All'>;
  image: string;
  credentialNote: string;
  orientation: 'landscape' | 'portrait';
}

const publicAsset = (filePath: string): string => `${import.meta.env.BASE_URL}${filePath}`;

export const ASSETS = {
  heroPortrait: publicAsset('assets/aistudio/hero-studio-portrait.jpg'),
  // Reuse the verified portrait asset; profile-preview_ab613f5b.jpg is not in public/.
  profilePhoto: publicAsset('assets/aistudio/hero-studio-portrait.jpg'),
  cvPdf: publicAsset('assets/aistudio/Muhammed_ELGarf_-_Software_Test_Engineer__31794acb.pdf'),
  cvDownloadName: 'Muhammed_Raafat_El-Garf_Software_Test_Engineer_CV.pdf',
} as const;

export const PERSONAL_INFO = {
  brand: 'ENG. Raafat',
  fullName: 'Muhammed Raafat El-Garf',
  displayName: 'Muhammed Raafat',
  title: 'Software Test Engineer',
  headline: 'Building Quality Through Precision, Automation & Innovation.',
  heroDescription:
    'Software Test Engineer passionate about delivering reliable software through Manual Testing, Automation Testing, API Testing, and Database Validation.',
  profileSummary:
    'Software Testing Engineer with hands-on experience in Manual Testing, Automation Testing, and API Testing for web applications. Experienced in designing and executing test cases, validating APIs and databases, and ensuring software quality through effective testing practices across real-world testing projects. Passionate about continuous learning and leveraging AI technologies to improve testing efficiency, accelerate testing processes, and enhance software quality.',
  location: 'Zahraa, Nasr City, Egypt',
  email: 'muhamedelgarf2@gmail.com',
  phone: '+20 100 689 6936',
  phoneHref: 'tel:+201006896936',
  socials: {
    linkedin: 'https://www.linkedin.com/in/muhammed-raafat-qa-engineer/',
    github: 'https://github.com/muhammed-elgarf',
    instagram: 'https://www.instagram.com/muhammed__raafat',
    facebook: 'https://www.facebook.com/mohamed.raafat.400518',
    whatsapp: 'https://api.whatsapp.com/send/?phone=201006896936',
  },
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  'Software Testing',
  'Digital Marketing',
  'Artificial Intelligence',
  'Manual & Automation Testing',
  'API & Database Testing',
  'Prompt Engineering',
] as const;

export const ABOUT_INFO_CARDS = [
  {
    label: 'Focus',
    value: 'Software Testing, Digital Marketing & AI',
  },
  {
    label: 'Testing',
    value: 'Manual, UI Automation, REST API & SQL',
  },
  {
    label: 'Tools',
    value: 'Java, Selenium, Postman, Jira & AI Tools',
  },
  {
    label: 'Based In',
    value: 'Zahraa, Nasr City, Egypt',
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'software-testing',
    title: 'Software Testing',
    subtitle:
      'End-to-end quality assurance across manual verification, UI automation frameworks, API validation, and SQL databases.',
    skills: [
      'Manual Testing',
      'Automation Testing',
      'API Testing',
      'Selenium WebDriver',
      'Java & TestNG',
      'Postman & REST APIs',
      'SQL & Database Testing',
      'Bug Reporting & Jira',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    subtitle:
      'Data-informed digital growth covering campaign strategy, social media, content positioning, and audience analytics.',
    skills: [
      'Digital Strategy',
      'Social Media Marketing',
      'Content Marketing',
      'SEO Fundamentals',
      'Paid Ad Campaigns',
      'Audience Targeting',
      'Campaign Analytics',
      'Brand Positioning',
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence (AI)',
    subtitle:
      'Applying generative AI and structured prompt engineering to accelerate testing workflows, analysis, and productivity.',
    skills: [
      'Prompt Engineering',
      'ChatGPT',
      'Generative AI',
      'AI-Assisted Testing',
      'AI Workflow Automation',
      'Test Case Generation',
      'AI Research & Analysis',
      'AI Productivity Tools',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'next-academy',
    role: 'Software Testing & Automation Trainee',
    company: 'Next Academy',
    period: 'March 2026 – September 2026',
    location: 'Nasr City',
    domain: 'Manual, Automation, API & SQL QA',
    responsibilities: [
      'Completed practical assignments and testing tasks covering Manual, Automation, API, and Database Testing using SQL, including designing and executing test cases, creating bug reports, and applying ISTQB-based functional, negative, boundary, regression, and risk-based testing techniques.',
      'Worked on Manual, Automation, and API Testing Projects, including Guru99 Banking System, DemoBlaze, Automation Exercise (E-commerce Website), and Automation Exercise API, designing and executing test cases and validating application functionality and API behavior.',
      'Applied testing techniques including BVA, EP, Decision Tables, State Transition, Static Testing, and Risk-Based Testing, while using Jira for defect tracking and collaborating within Agile teams.',
    ],
  },
  {
    id: 'upwork',
    role: 'Freelance Manual Tester',
    company: 'Upwork',
    period: 'November 2025 – February 2026',
    location: 'Remote',
    domain: 'E-Commerce & Banking QA',
    responsibilities: [
      'Performed Manual Testing for E-commerce Websites and Banking Systems, analyzing requirements and business workflows.',
      'Designed and executed test scenarios and test cases covering Functional, Positive, Negative, Boundary, and Regression Testing.',
      'Identified, documented, and reported software defects with clear reproduction steps, expected and actual results.',
      'Performed Retesting and Regression Testing to validate bug fixes and ensure application quality.',
    ],
  },
  {
    id: 'edges-training',
    role: 'Software Testing Engineer Trainee',
    company: 'Edges for Training',
    period: 'June 2025 – October 2025',
    location: 'Nasr City',
    domain: 'Software Testing Diploma',
    responsibilities: [
      'Completed training in Manual and Automation Testing, including test case and test scenario design and execution for web applications.',
      'Performed Bug Reporting and Defect Tracking and gained practical knowledge of Automation Testing fundamentals and SQL for Database Testing.',
      'Applied software testing concepts through practical training activities and assignments.',
    ],
  },
  {
    id: 'orange-egypt',
    role: 'Change Management Engineer',
    company: 'Orange Egypt',
    period: 'January 2025 – July 2025',
    location: 'Benha',
    domain: 'Risk & Service Continuity',
    responsibilities: [
      'Reviewed network change requests, assessed risks and potential impacts, and supported change management processes to ensure service continuity and minimize operational risks.',
    ],
  },
  {
    id: 'redcon-construction',
    role: 'Health, Safety, and Environment Engineer',
    company: 'Redcon Construction',
    period: 'August 2023 – December 2024',
    location: 'Ismailia',
    domain: 'Compliance & Risk Assessment',
    responsibilities: [
      'Led site safety activities, conducted risk assessments, and ensured compliance with HSE procedures, safety standards, and documentation requirements.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'automation-exercise-ui',
    title: 'Automation Exercise – E-commerce UI Automation',
    shortTitle: 'Automation Exercise UI',
    category: 'UI Automation',
    summary:
      'Developed a scalable UI Test Automation Framework using Java, Selenium WebDriver, TestNG, Maven, and POM with reusable components, automating 26 end-to-end test scenarios using JSON-based data-driven testing, Maven/TestNG execution, and Allure Reports.',
    highlights: [
      '26 End-to-End automated scenarios',
      'JSON-based data-driven test architecture',
      'Page Object Model with reusable base layers',
      'Maven/TestNG execution & Allure reporting',
    ],
    technologies: [
      'Java',
      'Selenium WebDriver',
      'TestNG',
      'Maven',
      'POM',
      'JSON',
      'Allure Reports',
      'Eclipse',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/automation-exercise-ui-automation',
    repoSlug: 'muhammed-elgarf/automation-exercise-ui-automation',
    blueprint: {
      architectureLabel: 'UI Automation Framework',
      layers: [
        { label: 'Pattern', detail: 'Page Object Model (POM)' },
        { label: 'Data Layer', detail: 'JSON Data-Driven Suites' },
        { label: 'Execution', detail: '26 E2E Scenarios · TestNG + Maven' },
        { label: 'Reporting', detail: 'Allure Test Reports' },
      ],
      scopeLine: 'E-Commerce Checkout · Auth · Cart · End-to-End Regression',
    },
  },
  {
    id: 'swag-labs-ui',
    title: 'Swag Labs – UI Automation',
    shortTitle: 'Swag Labs UI',
    category: 'UI Automation',
    summary:
      'Developed a UI Test Automation Framework using Java, Selenium WebDriver, TestNG, Maven, and Page Object Model (POM) with reusable BaseTest and BasePage classes, automating end-to-end workflows covering login, cart operations, and checkout using JSON test data, TestNG XML for regression execution, and Allure Reports.',
    highlights: [
      'Reusable BaseTest & BasePage architecture',
      'Login, cart operations & checkout E2E flows',
      'TestNG XML regression suite configuration',
      'JSON test data & Allure Reports',
    ],
    technologies: [
      'Java',
      'Selenium WebDriver',
      'TestNG',
      'Maven',
      'POM',
      'JSON',
      'Allure Reports',
      'Eclipse',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/Swag-Labs-UI-Automation',
    repoSlug: 'muhammed-elgarf/Swag-Labs-UI-Automation',
    blueprint: {
      architectureLabel: 'Modular Selenium Suite',
      layers: [
        { label: 'Core Classes', detail: 'BaseTest & BasePage Abstraction' },
        { label: 'Workflows', detail: 'Login · Cart · Checkout E2E' },
        { label: 'Suite Runner', detail: 'TestNG XML Regression Config' },
        { label: 'Reporting', detail: 'Allure Execution Artifacts' },
      ],
      scopeLine: 'Inventory · Cart State · Checkout Validation',
    },
  },
  {
    id: 'guru99-banking',
    title: 'Guru99 Banking System – Manual Testing',
    shortTitle: 'Guru99 Banking System',
    category: 'Manual Testing',
    summary:
      'Performed comprehensive Manual Testing by analyzing functional requirements and business workflows, designing and executing test scenarios and test cases for core banking functionalities, and conducting Functional, Positive, Negative, Boundary Value, and Validation Testing while documenting defects and maintaining bug and execution reports.',
    highlights: [
      'Core banking workflows & requirement analysis',
      'Functional, Positive, Negative & BVA coverage',
      'Structured defect lifecycle & bug reports',
      'Full SDLC / STLC test execution reports',
    ],
    technologies: [
      'Manual Testing',
      'SDLC',
      'STLC',
      'Bug Reporting',
      'Microsoft Excel',
      'Google Sheets',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/Guru99-Bank-Application-Manual-Testing',
    repoSlug: 'muhammed-elgarf/Guru99-Bank-Application-Manual-Testing',
    blueprint: {
      architectureLabel: 'Banking QA Documentation',
      layers: [
        { label: 'Techniques', detail: 'BVA · Positive · Negative · Validation' },
        { label: 'Process', detail: 'End-to-End SDLC & STLC Artifacts' },
        { label: 'Deliverables', detail: 'Test Scenarios · Cases · Bug Reports' },
        { label: 'Tracking', detail: 'Test Execution Reports' },
      ],
      scopeLine: 'Core Banking Accounts · Transactions · Input Boundaries',
    },
  },
  {
    id: 'demoblaze-manual',
    title: 'DemoBlaze – Manual Testing',
    shortTitle: 'DemoBlaze E-Commerce',
    category: 'Manual Testing',
    summary:
      'Performed Manual and Functional Testing for authentication, product catalog, cart, checkout, and navigation workflows, designing and executing positive, negative, boundary, validation, and end-to-end test cases, documenting defects, and maintaining test execution reports.',
    highlights: [
      'Auth, product catalog, cart & checkout coverage',
      'Positive, negative, boundary & E2E test cases',
      'Regression verification across user flows',
      'Detailed defect & execution documentation',
    ],
    technologies: [
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'Test Case Design',
      'Bug Reporting',
      'SDLC',
      'STLC',
      'Google Sheets',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/demoblaze-manual-testing',
    repoSlug: 'muhammed-elgarf/demoblaze-manual-testing',
    blueprint: {
      architectureLabel: 'E-Commerce Manual QA',
      layers: [
        { label: 'Modules', detail: 'Auth · Catalog · Cart · Checkout' },
        { label: 'Coverage', detail: 'Functional · Regression · Boundary' },
        { label: 'Defect Logs', detail: 'Reproducible Bug Reports' },
        { label: 'Sheets', detail: 'Structured Execution Matrix' },
      ],
      scopeLine: 'Storefront Navigation · Purchase Flows · Edge Validation',
    },
  },
  {
    id: 'automation-exercise-api',
    title: 'Automation Exercise API Testing',
    shortTitle: 'Automation Exercise API',
    category: 'API Testing',
    summary:
      'Performed REST API Testing using Postman covering products, brands, search, authentication, registration, and account management through GET, POST, PUT, and DELETE, with positive, negative, and parameter validation covering status codes, response bodies, headers, and response times.',
    highlights: [
      'GET, POST, PUT & DELETE endpoint validation',
      'Products, brands, search & account management',
      'Status codes, payloads, headers & latency checks',
      'Positive, negative & parameter testing',
    ],
    technologies: [
      'Postman',
      'REST API Testing',
      'JSON',
      'HTTP Methods',
      'API Validation',
      'Bug Reporting',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/automation-exercise-api-testing',
    repoSlug: 'muhammed-elgarf/automation-exercise-api-testing',
    blueprint: {
      architectureLabel: 'REST Contract Verification',
      layers: [
        { label: 'Methods', detail: 'GET · POST · PUT · DELETE' },
        { label: 'Endpoints', detail: 'Products · Brands · Search · Auth' },
        { label: 'Assertions', detail: 'Status · JSON Body · Headers · Time' },
        { label: 'Validation', detail: 'Positive · Negative · Parameter Cases' },
      ],
      scopeLine: 'Postman Collections · Payload Schema · Account APIs',
    },
  },
  {
    id: 'tidopay-mobile-wallet',
    title: 'TidoPay – Mobile Wallet Application',
    shortTitle: 'TidoPay Mobile Wallet',
    category: 'Mobile QA',
    summary:
      'Graduation Project (Grade: Very Good). Performed Manual and Mobile Testing for a mobile wallet application, designing and executing test cases for authentication, OTP verification, wallet recharge, QR payments, transactions, balance inquiry, and bilingual support with Functional, Regression, Negative, and Edge-Case Testing.',
    highlights: [
      'Authentication, OTP verification & QR payments',
      'Wallet recharge, transactions & balance inquiry',
      'Bilingual support & mobile edge-case validation',
      'ISTQB-based defect reporting & fix verification',
    ],
    technologies: [
      'Manual Testing',
      'Mobile Testing',
      'Functional Testing',
      'Regression Testing',
      'Test Case Design',
      'Defect Reporting',
      'ISTQB',
    ],
    githubUrl: 'https://github.com/muhammed-elgarf/Tidopay-Mobile-Wallet-Application-Graduation-Project',
    repoSlug: 'muhammed-elgarf/Tidopay-Mobile-Wallet-Application-Graduation-Project',
    blueprint: {
      architectureLabel: 'Mobile FinTech QA · Graduation Project',
      layers: [
        { label: 'Security Flows', detail: 'Authentication & OTP Verification' },
        { label: 'Payments', detail: 'Wallet Recharge · QR · Transactions' },
        { label: 'Localization', detail: 'Bilingual UX & Balance Inquiry' },
        { label: 'Standards', detail: 'ISTQB Regression & Edge-Case Testing' },
      ],
      scopeLine: 'Graduation Project · Grade: Very Good',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [

    {
    id: 'next-academy-automation',
    title: 'Software Testing & Automation Engineer',
    issuer: 'Next Academy',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/next.png'),
    credentialNote: 'Software Testing & Automation Engineering Training.',
    orientation: 'landscape',
  },

  {
    id: 'edges-software-testing-diploma',
    title: 'Software Testing Diploma',
    issuer: 'Edges for Training · Egyptian Engineers Syndicate',
    date: '4 Months Diploma',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/software-testing-diploma.jpg'),    credentialNote: 'Completed 4-month Software Testing Diploma with practical graduation project.',
    orientation: 'portrait',
  },
  {
    id: 'qacart-selenium-framework',
    title: 'Selenium Framework Design – Project',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/Selenium_Framework_Design__ac2df565.png'),
    credentialNote: 'End-to-end Selenium automation framework design and architecture project.',
    orientation: 'landscape',
  },
  {
    id: 'qacart-postman-automation',
    title: 'Postman Automation Project',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/Postman_Automation_Project_e85f2840.png'),
    credentialNote: 'Applied API test automation project using Postman collections and assertions.',
    orientation: 'landscape',
  },
  {
    id: 'qacart-postman',
    title: 'Postman API Testing',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/Postman_234e178b.png'),
    credentialNote: 'REST API request validation, scripting, and environment management in Postman.',
    orientation: 'landscape',
  },
  {
    id: 'qacart-manual-testing',
    title: 'Manual Testing Course',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/Manual_Testing_Certificate_a315aa25.png'),
    credentialNote: 'Foundations of software testing, test design techniques, and defect reporting.',
    orientation: 'landscape',
  },
  {
    id: 'qacart-famous-tools',
    title: 'Famous Testing Tools',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'QA & Automation',
    image: publicAsset('assets/aistudio/Famous_Testing_Tools_9c2bf737.png'),
    credentialNote: 'Hands-on overview of industry-standard software quality assurance tooling.',
    orientation: 'landscape',
  },
  {
    id: 'qacart-complete-sql',
    title: 'Complete SQL Course',
    issuer: 'QAcart · Hatem Hatamleh',
    date: 'Certificate of Completion',
    category: 'SQL & Web',
    image: publicAsset('assets/aistudio/SQL_fea9e4b6.png'),
    credentialNote: 'Database querying and SQL verification techniques for QA engineers.',
    orientation: 'landscape',
  },
  {
    id: 'sololearn-sql-intermediate',
    title: 'SQL Intermediate',
    issuer: 'Sololearn',
    date: 'February 2026',
    category: 'SQL & Web',
    image: publicAsset('assets/aistudio/SQL_Intermediate_3622f48d.png'),
    credentialNote: 'Certificate ID: CC-BYDPNRRA · Theoretical and practical SQL proficiency.',
    orientation: 'landscape',
  },
  {
    id: 'sololearn-sql-intro',
    title: 'Introduction to SQL',
    issuer: 'Sololearn',
    date: 'February 2026',
    category: 'SQL & Web',
    image: publicAsset('assets/aistudio/Introduction_to_SQL_7db9eddc.png'),
    credentialNote: 'Certificate ID: CC-OEKY8SSG · Core relational database query fundamentals.',
    orientation: 'landscape',
  },
  {
    id: 'iti-generative-ai',
    title: 'Generative AI',
    issuer: 'ITI Platform · Mahara-Tech',
    date: 'April 2026',
    category: 'AI & Prompting',
    image: publicAsset('assets/aistudio/Generative_Ai_ITI_c2be1026.png'),
    credentialNote: 'Verification Code: JqJ26RefkP · 7 Hours, 30 Minutes · MCIT Egypt.',
    orientation: 'landscape',
  },
  {
    id: 'dubai-one-million-prompters',
    title: 'One Million Prompters Initiative',
    issuer: 'Dubai Future Foundation · Dubai Centre for AI',
    date: 'Certificate of Completion',
    category: 'AI & Prompting',
    image: publicAsset('assets/aistudio/Certificate_of_Completion_1c285870.png'),
    credentialNote: 'Prompt engineering skills for modern AI systems.',
    orientation: 'landscape',
  },
  {
    id: 'udemy-prompt-engineering',
    title: 'Prompt Engineering & AI from Scratch: ChatGPT',
    issuer: 'Udemy · Muhammad Riaz Uddin',
    date: 'January 2026',
    category: 'AI & Prompting',
    image: publicAsset('assets/aistudio/prompt_a27c579b.png'),
    credentialNote: 'Certificate No: UC-114e43b3-6e1a-4fed-95f2-a41fb5eaaff5',
    orientation: 'landscape',
  },
  {
    id: 'sololearn-html',
    title: 'Introduction to HTML',
    issuer: 'Sololearn',
    date: 'August 2025',
    category: 'SQL & Web',
    image: publicAsset('assets/aistudio/html_certificate_4fa093f6.jpg'),
    credentialNote: 'Certificate ID: CC-BQRBY75E · Semantic web markup fundamentals.',
    orientation: 'landscape',
  },
];

export const ADDITIONAL_TRAINING = [
  {
    program: 'National Telecommunication Institute (NTI) – Next Academy',
    detail: 'Graduation Project: Automation Testing Project – Automation Exercise (E-commerce Website)',
  },
  {
    program: 'Software Testing Diploma – Edges For Training',
    detail: 'Graduation Project: Automation Testing Project – Automation Exercise (E-commerce Website)',
  },
  {
    program: 'ITI Platform (Mahara-Tech) & Udemy Courses',
    detail:
      'Software Testing Course (Udemy) · Introduction to Software Testing Concepts & Techniques (ITI) · Effective Test Case & Bug Report Writing Techniques (ITI) · SQL for Testing (Dragons) · HTML & CSS (ITI)',
  },
] as const;

export const EDUCATION = {
  degree: "Bachelor's Degree in Computers and Information",
  department: 'Computer Science',
  graduationYear: '2024',
  location: 'New Cairo, Egypt',
  overallGrade: 'Good',
  graduationProject: 'TidoPay – Mobile Wallet Application',
  projectGrade: 'Very Good',
  projectGithub:
    'https://github.com/muhammed-elgarf/Tidopay-Mobile-Wallet-Application-Graduation-Project',
} as const;
