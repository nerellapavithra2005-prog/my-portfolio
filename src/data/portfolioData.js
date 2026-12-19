export const personalInfo = {
  name: 'Nerella Pavithra',
  role: 'Data Analyst',
  brandName: 'PAVITHRA.N',
  city: 'Hyderabad / Bangalore',
  email: 'nerellapavithra2005@gmail.com',
  phone: '+91 79817 85245',
  summary:
    'Turning raw datasets into clear patterns, actionable insights, and decision-ready reports.',
  highlights: ['Python & Pandas', 'MySQL & SQL', 'Power BI, Tableau & Excel', 'B.E. CGPA 8.26'],
}

export const academy = {
  name: 'TAP Academy',
  url: 'https://thetapacademy.com/',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const footerContent = {
  tagline: 'Data Analytics Portfolio · All Rights Reserved',
}

export const aboutContent = {
  label: '01 / About',
  heading: 'Turning raw data into clear insights, structured queries, and interactive dashboards.',
  paragraph:
    'I am a Computer Engineering graduate (B.E. CGPA: 8.26) undergoing placement training in Data Analytics with AI at TAP Academy. My hands-on workflow covers SQL extraction in MySQL, data cleaning and exploratory analysis with Python, Pandas, and NumPy, and building interactive Power BI (DAX & Power Query), Tableau, and Excel dashboards.',
  stats: [
    { value: 8, suffix: '.26', label: 'B.E. CGPA' },
    { value: 3, suffix: '', label: 'Featured Projects' },
    { value: 4, suffix: '', label: 'Core Skill Domains' },
  ],
}

export const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python'],
  },
  {
    title: 'Database',
    skills: ['MySQL', 'SQL'],
  },
  {
    title: 'Data Analytics',
    skills: ['Excel', 'Power BI', 'Tableau', 'DAX', 'Power Query', 'Pandas', 'NumPy', 'Statistics'],
  },
  {
    title: 'Core Concepts',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization',
      'Object-Oriented Programming (OOP)',
      'Data Structures',
    ],
  },
]

export const projects = [
  {
    id: 'project-1',
    shortLabel: 'AgeLock · Privacy Browser',
    title: 'AgeLock: Privacy-Preserving Browser',
    year: '2025',
    description:
      'A privacy-first desktop browser developed using Electron, HTML5, CSS3, and JavaScript featuring on-device age-based content filtering for children, teens, and adults. Incorporates Regex-based keyword filtering, URL classification, DOM analysis, SafeSearch integration, and local PIN-based access control.',
    tags: ['Electron', 'JavaScript', 'HTML5/CSS3', 'SafeSearch', 'DOM Analysis', 'Regex'],
    liveUrl: '',
    codeUrl: '',
  },
  {
    id: 'project-2',
    shortLabel: 'Phishing URL · Data Analytics',
    title: 'Phishing URL Data Analytics & Detection',
    year: '2025',
    description:
      'A URL threat analytics and phishing classification project built in Python. Focused on URL dataset cleaning, lexical feature extraction, and exploratory pattern analysis paired with a hybrid MiniLM and BiLSTM model served via FastAPI and ONNX (~70% classification accuracy).',
    tags: ['Python', 'Data Cleaning', 'EDA', 'Feature Analysis', 'MiniLM / BiLSTM', 'FastAPI', 'ONNX'],
    liveUrl: '',
    codeUrl: '',
  },
  {
    id: 'project-3',
    shortLabel: 'Customer Behavior · Power BI',
    title: 'Customer Behavior and Marketing Analytics Dashboard',
    year: '2026',
    lightCanvas: true,
    slideLabels: ['Overview', 'Spending', 'Segments'],
    description:
      'Built a 3-page interactive Power BI dashboard analyzing 8,068 customers across demographics, spending behavior, and customer segments. Created DAX measures including High Spender % to identify high-value professions and segments such as Lawyers, Executives, and Segments B and C.',
    tags: ['Power BI', 'DAX', 'Power Query', 'Data Visualization', 'Customer Analytics'],
    liveUrl: '',
    codeUrl: '',
  },
]

export const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/nerellapavithra2005-prog' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nerella-pavithra-73310b306' },
  { label: 'Instagram', url: '' },
]

export const contactContent = {
  label: '05 / Contact',
  heading: 'Let’s turn raw data into real business decisions.',
  note: 'Open to entry-level Data Analyst and Business Intelligence roles in Hyderabad or Bangalore. Reach out via email, phone, or the form below.',
}

export const emailjsConfig = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
}

export const journeySteps = [
  {
    period: 'JUNE 2026 — PRESENT',
    role: 'Data Analytics with AI Trainee',
    organization: 'TAP Academy',
    location: 'Bangalore, India',
    description:
      'Practical training in Python, MySQL, Excel, Power BI, and Tableau for data analysis and visualization. Hands-on exploratory data analysis with Pandas and NumPy, SQL extraction, and building interactive business intelligence reports.',
  },
  {
    period: '2023 — 2026',
    role: 'Bachelor of Engineering (B.E.) — CGPA: 8.26',
    organization: 'Gokaraju Lailavathi Womens Engineering College',
    location: 'Hyderabad, Telangana',
    description:
      'Undergraduate engineering curriculum emphasizing software development, data structures, database management systems, and deep learning architectures.',
  },
  {
    period: '2020 — 2023',
    role: 'Diploma in Engineering — CGPA: 7.73',
    organization: 'SMT Durgabai Deshmukh Govt Womens Technical Training Institute',
    location: 'Hyderabad, Telangana',
    description:
      'Technical diploma covering core engineering fundamentals, algorithms, system programming, and practical lab assignments.',
  },
  {
    period: '2020',
    role: 'Secondary School Certificate (SSC) — CGPA: 9.5',
    organization: 'KGB Vidyalayam',
    location: 'Karimnagar, Telangana',
    description:
      'Secondary school education with high academic distinction across mathematics, physical sciences, and computer foundations.',
  },
]

export const certifications = [
  {
    title: 'Certificate of Participation – Data Analytics: Turning Raw Data into Real Decisions',
    issuer: 'Innomatics Research Labs',
    date: '15 November 2025',
    description:
      'Participated in a webinar focused on data analytics and turning raw data into real-world decisions.',
  },
]
