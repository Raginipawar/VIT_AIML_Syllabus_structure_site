/* ==========================================================================
   data.js
   --------------------------------------------------------------------------
   Single source of truth for every piece of content shown on the page:
     1. Site-wide constants (branding, socials)
     2. About-section content   (Vision / Mission / PEO / PO / PSO)
     3. Study-at-VIT content    (Programme structure + Semester-wise subjects)
     4. Academics drill-down data, GENERATED programmatically:
          Year -> Track(EDI/CP/DT) -> Division -> Batch -> Group -> Members

   NOTE ON THE ACADEMICS ROSTER DATA
   --------------------------------------------------------------------------
   Real student names / PRNs are not available to this project, so the
   roster (division -> batch -> group -> member) is SAMPLE / PLACEHOLDER
   data, generated deterministically from name pools below. It exists to
   demonstrate the navigation structure the professor asked for
   (Year > EDI/CP/DT > Division A-F > Batch > Group > Members).
   Project / topic titles attached to each group, however, ARE taken
   directly from the real "List of Course Projects" / "List of Project
   Areas" tables inside the CSE (AI&ML) AY 2025-26 syllabus document, so
   the Academics section stays grounded in the actual curriculum.
   ========================================================================== */

const SITE = {
  name: "Vishwakarma Institute of Technology",
  shortName: "VIT",
  tagline: "The Cradle of Achievers",
  subTagline: "Top Engineering College in Pune with 40+ Years of Excellence",
  trust: "Bansilal Ramnath Agarwal Charitable Trust's",
  affiliation: "An Autonomous Institute Affiliated to Savitribai Phule Pune University",
  address1: "Bibwewadi, Pune - 411037, Maharashtra, India",
  address2: "Kondhwa Campus, Pune, Maharashtra, India",
  phone: "+91-20-2441 1000",
  email: "info@vit.edu",
  social: {
    instagram: { handle: "@official_vitpune", url: "https://www.instagram.com/official_vitpune?igsh=MW53dzl1aDNsaWV2dg==" },
    linkedin: { handle: "VIT Pune", url: "https://www.linkedin.com/school/vishwakarma-institute-of-technology-pune/" },
    facebook: "https://www.facebook.com/VishwakarmaInstituteOfTechnology",
    twitter: "https://twitter.com/vit_pune",
    youtube: "https://www.youtube.com/@vitpune"
  },
  established: 1983,
  autonomousSince: "2008-09",
  founder: "Shri Rajkumarjee Agarwal"
};

/* --------------------------------------------------------------------------
   AIML R&D — Faculty list
   Source: www.vit.edu/CSE-AI-ML/faculty/, transcribed from screenshots
   supplied directly by the student (the live page loads this list behind
   a JS tab that a plain fetch can't reach). Per explicit request, this is
   now PRUNED to only the faculty the student has an actual real photo
   for (she renamed each file to that person's name so the match is
   unambiguous) — everyone else is left out entirely rather than shown
   with a placeholder initials avatar.
   -------------------------------------------------------------------------- */
const FACULTY_DATA = [
  { name: "Dr. Premanand Pralhad Ghadekar", designation: "Professor & Head", photo: "assets/faculty/ghadekar.jpg" },
  { name: "Gitanjali Rahul Shinde", designation: "Professor", photo: "assets/faculty/shinde-gitanjali.jpg" },
  { name: "Jyoti Pramod Kanjalkar", designation: "Associate Professor", photo: "assets/faculty/kanjalkar.jpg" },
  { name: "Sanjeevkumar Dhanukumar Angadi", designation: "Associate Professor", photo: "assets/faculty/angadi.jpg" },
  { name: "Dr. Madhuri Manohar Barhate", designation: "Assistant Professor", photo: "assets/faculty/barhate-madhuri.jpg" },
  { name: "Dr. Varsha Rahul Dange", designation: "Assistant Professor", photo: "assets/faculty/dange.jpg" },
  { name: "Dr. Amruta Chandrakant Amune", designation: "Assistant Professor", photo: "assets/faculty/amune.jpg" },
  { name: "Mrs. Prajakta Prakash Musale", designation: "Assistant Professor", photo: "assets/faculty/musale.jpg" },
  { name: "Mrs. Grishma Yadav Bobhate", designation: "Assistant Professor", photo: "assets/faculty/bobhate-grishma.jpg" },
  { name: "Mrs. Amruta Amol Bhawarthi", designation: "Assistant Professor", photo: "assets/faculty/bhawarthi-amruta.jpg" },
  { name: "Mrs. Kalyani Sainath Ghuge", designation: "Assistant Professor", photo: "assets/faculty/ghuge-kalyani.jpg" },
  { name: "Dr. Vijay Uttam Rathod", designation: "Assistant Professor", photo: "assets/faculty/rathod-vijay.jpg" },
  { name: "Dr. Ravishankar Chandrakantrao Bhaganagare", designation: "Assistant Professor", photo: "assets/faculty/bhaganagare.jpg" },
  { name: "Ms. Ashlesha Gopinath Sawant", designation: "Assistant Professor", photo: "assets/faculty/sawant-ashlesha.jpg" },
  { name: "Ms. Geeta Balkrushna Zaware", designation: "Assistant Professor", photo: "assets/faculty/zaware-geeta.jpg" },
  { name: "Dr. Virendrakumar Anna Dhotre", designation: "Assistant Professor", photo: "assets/faculty/dhotre.jpg" },
  { name: "Sayali Aditya Belhe", designation: "Assistant Professor", photo: "assets/faculty/belhe-sayali.jpg" },
  { name: "Mrs. Vanita Sharad Babanne", designation: "Assistant Professor", photo: "assets/faculty/babanne-vanita.jpg" },
  { name: "Mr. Sahebrao Tanaji Bhalshankar", designation: "Assistant Professor", photo: "assets/faculty/bhalshankar.jpg" },
  { name: "Dr. Trupti Gajanan Ghongade", designation: "Assistant Professor", photo: "assets/faculty/ghongade-trupti.jpg" },
  { name: "Mrs. Supriya Popat Mandhare", designation: "Assistant Professor", photo: "assets/faculty/mandhare-supriya.jpg" },
  { name: "Mrs. Dipti Ajitkumar Gaikwad", designation: "Assistant Professor", photo: "assets/faculty/gaikwad-dipti.jpg" },
  { name: "Mrs. Sneha Manoj Patil", designation: "Assistant Professor", photo: "assets/faculty/patil-sneha.jpg" },
  { name: "Dr. Uma Shankaragouda Patil", designation: "Assistant Professor", photo: "assets/faculty/patil-uma.jpg" },
  { name: "Mrs. Kanchan Vishalkumar Wankhade", designation: "Assistant Professor", photo: "assets/faculty/wankhade-kanchan.jpg" }
];

// Move Mrs. Dipti Ajitkumar Gaikwad up to position 7, per explicit request
// (she guided the student's own real EDI project group — see E_TY.xlsx).
(function () {
  var idx = FACULTY_DATA.findIndex(function (f) { return f.name === "Mrs. Dipti Ajitkumar Gaikwad"; });
  if (idx > -1) FACULTY_DATA.splice(6, 0, FACULTY_DATA.splice(idx, 1)[0]);
})();

/* --------------------------------------------------------------------------
   AIML R&D — Student Research (Student Publications table)
   Source: www.vit.edu/CSE-AI-ML/research/ (Student Publication tab), copied
   directly from the real table by the student. This is page 1 of that
   table on the real site (it's paginated across 4 pages) — only what was
   supplied is reproduced here, nothing invented or extrapolated.
   -------------------------------------------------------------------------- */
const STUDENT_RESEARCH_PAPERS = [
  { div: "SY-B", author: "Bhargav Milind Rokade", title: "Machine Learning-Enabled Robotic Trash Collector", date: "3/12/2024", venue: "2024 4th International Conference on Sustainable Expert Systems (ICSES)" },
  { div: "FY", author: "Pranay Kuhite", title: "Communify: Website for Intra-College Communication", date: "10/29/2023", venue: "Ijraset Journal For Research in Applied Science and Engineering Technology" },
  { div: "SY-A", author: "Pranay Kuhite", title: "Bike Speed Regulator", date: "5/5/2024", venue: "International Journal of Novel Research and Development" },
  { div: "SY-A", author: "Shankar Rakh", title: "Bike Speed Regulator", date: "5/5/2024", venue: "International Journal of Novel Research and Development" },
  { div: "SY-A", author: "Shubham Pathak", title: "Bike Speed Regulator", date: "5/5/2024", venue: "International Journal of Novel Research and Development" },
  { div: "SY-A", author: "Shubham Patil", title: "Bike Speed Regulator", date: "5/5/2024", venue: "International Journal of Novel Research and Development" },
  { div: "FY", author: "Yuva Teja Goud B", title: "Smart Waste Management Using IoT", date: "", venue: "International Journal of Innovative Research in Technology" },
  { div: "SY-A", author: "Yuva Teja Goud B", title: "Trip Planning and Recommendation System with AI Chatbot", date: "", venue: "International Journal of Scientific Research in Engineering and Management" },
  { div: "SY-B", author: "Yuva Teja Goud B", title: "Smart Laser Home Security System with ESP8266: Real-Time Monitoring and Intrusion Detection via IoT Integration", date: "", venue: "GIS Science Journal" },
  { div: "TY-A", author: "Aryan Jadhav", title: "Virtual Violin Tutor", date: "", venue: "" },
  { div: "TY-A", author: "Aryan Jadhav", title: "Passion Belief System", date: "", venue: "" },
  { div: "TY-A", author: "Aakanksha Mishra", title: "Virtual Violin Tutor", date: "", venue: "IJIRT" },
  { div: "TY-A", author: "Priyanka Gaikwad", title: "Gas Leakage Detection and Monitoring System Using MQ2", date: "13-May-23", venue: "IJIRT" },
  { div: "TY-A", author: "Priyanka Gaikwad", title: "Smart Parking System Using Machine Learning", date: "30-Nov-23", venue: "IJIRT" },
  { div: "TY-A", author: "Priyanka Gaikwad", title: "Adaptive Matrix Headlights", date: "", venue: "" },
  { div: "TY-A", author: "Priyanka Gaikwad", title: "Virtual Violin Tutor", date: "", venue: "" },
  { div: "SY-A", author: "Om Bhavsar", title: "SeeThrough: Leveraging Augmented Reality for Mechanical Systems", date: "29-Nov-24", venue: "IJIRT" },
  { div: "SY-A", author: "Vaishnav Bhor", title: "SeeThrough: Leveraging Augmented Reality for Mechanical Systems", date: "29-Nov-24", venue: "IJIRT" },
  { div: "SY-A", author: "Dishali Bhoir", title: "SeeThrough: Leveraging Augmented Reality for Mechanical Systems", date: "29-Nov-24", venue: "IJIRT" },
  { div: "SY-A", author: "Aakanksha Bhusewar", title: "SeeThrough: Leveraging Augmented Reality for Mechanical Systems", date: "29-Nov-24", venue: "IJIRT" }
];
const RESEARCH_CATEGORIES = [
  "Faculty Research", "Patents & Grants", "Innovation & Competency", "Sponsored Projects"
];

/* --------------------------------------------------------------------------
   ABOUT SECTION CONTENT
   Source: VIT Pune AIML Syllabus AY 2025-26 document (Vision/Mission/PEO/PO/PSO
   pages) + www.vit.edu/about/
   -------------------------------------------------------------------------- */
const ABOUT_DATA = {
  history: `Vishwakarma Institute of Technology was established on 1 September 1983 by
    founder Shri Rajkumarjee Agarwal, under the aegis of the Bansilal Ramnath
    Agarwal Charitable Trust (BRACT), founded 16 June 1975. The institute moved
    to its present Bibwewadi campus in 1987 and became Maharashtra's first
    private, self-financed autonomous engineering college in 2008-09. VIT is
    permanently affiliated with Savitribai Phule Pune University and offers
    12 undergraduate engineering programmes with an annual intake of over
    3,720 students.`,
  instituteVision: `To be a globally acclaimed Institute in Technical Education and Research
    for holistic Socio-economic development.`,
  instituteMission: [
    "To ensure that 100% students are employable and employed in Industry, Higher Studies, become Entrepreneurs, Civil / Defense Services / Govt. Jobs and other areas like Sports and Theatre.",
    "To strengthen Academic Practices in terms of Curriculum, Pedagogy, Assessment and Faculty Competence.",
    "Promote Research Culture among Students and Faculty through Projects and Consultancy.",
    "To make students Socially Responsible Citizens."
  ],
  deptVision: `To be an academic excellence center for developing globally competent
    engineers and researchers for holistic Socio-economic development.`,
  deptMission: [
    "To ensure students' employability and entrepreneurial skills through knowledge of principles of computing, Artificial Intelligence, Machine Learning and Soft skills.",
    "To enhance academic excellence through effectual course contents, rigorous hands-on and active participation of industry in the Artificial Intelligence and Machine learning domain.",
    "To cultivate research culture by investigating complex problems by using computing, Artificial Intelligence and Machine learning approach.",
    "To develop a sense of responsibility and ethics among students to make them responsible citizens."
  ],
  peos: [
    { code: "PEO1", focus: "Core competence", text: "Demonstrate core competence in principles of computing and AIML based Technologies." },
    { code: "PEO2", focus: "Breadth", text: "Apply engineering knowledge to solve industry problems with creative and innovative design, development tools and AIML techniques." },
    { code: "PEO3", focus: "Professionalism", text: "Develop ethical and professional practices effectively to gain desired soft skills in social and global context." },
    { code: "PEO4", focus: "Learning Environment", text: "Aim for continuing education and entrepreneurship in emerging areas of computing and AIML." }
  ],
  pos: [
    "Engineering Knowledge", "Problem Analysis", "Design/Development of Solutions",
    "Conduct Investigations of Complex Problems", "Modern Tool Usage",
    "The Engineer and Society", "Environment and Sustainability", "Ethics",
    "Individual and Team Work", "Communication", "Project Management and Finance",
    "Life-long Learning"
  ],
  psos: [
    "Demonstrate competence in programming with sound knowledge of principles of computing.",
    "Formulate coherent design, execute proficient implementation, and conduct testing to solve real world problems using software paradigms and AIML methodologies.",
    "Adapt and exhibit skills in emerging domains of computer science, engineering and technology."
  ],
  stats: [
    { label: "Years of Excellence", value: "40+" },
    { label: "UG Programmes", value: "12" },
    { label: "Annual Intake", value: "3720+" },
    { label: "Student Clubs", value: "50+" },
    { label: "Accreditation", value: "NAAC A++" }
  ],
  accreditations: ["NAAC A++", "AICTE Approved", "NBA Accredited", "Autonomous (2008-09 to 2030)", "Affiliated to SPPU"]
};

/* --------------------------------------------------------------------------
   STUDY AT VIT — Programme + Module structure
   Source: CSE (AI&ML) Structure & Syllabus, AY 2025-26 document
   -------------------------------------------------------------------------- */
const STUDY_DATA = {
  programme: "B.Tech. Computer Science & Engineering (Artificial Intelligence and Machine Learning)",
  academicYear: "2025-26",
  nepNote: "Curriculum designed as per NEP nomenclature: BSC, ESC, PCC, PEC, ELC, MD, MDOE, CC, HSSM, IKS, FP and INT course categories.",
  modules: [
    {
      year: "Second Year (S.Y.)",
      moduleLabel: "Module III",
      credits: 21,
      subjects: [
        "ML2301: Fundamentals of Data Structures",
        "ML2302: Database Management Systems",
        "ML2303: Object Oriented Programming",
        "ML2304: Digital Electronics and Microprocessor",
        "MLM001: Multidisciplinary Minor: Discrete Mathematics",
        "HS2002: From Campus to Corporate: I",
        "HS2001: Reasoning and Aptitude Development",
        "ML2001: Design Thinking: III",
        "ML2002: Engineering Design and Innovation: III"
      ]
    },
    {
      year: "Second Year (S.Y.)",
      moduleLabel: "Module IV",
      credits: 21,
      subjects: [
        "ML2307: Advanced Data Structures",
        "ML2308: Artificial Intelligence",
        "ML2309: Operating Systems",
        "ML2310: Automata Theory and Compiler Design",
        "MM0302 / MM0303: MDM: Data Visualization / Internet of Things",
        "HS2003: From Campus to Corporate: 2",
        "ML2311: Design Thinking: 4",
        "ML2312: Engineering Design and Innovation: 2"
      ]
    },
    {
      year: "Third Year (T.Y.)",
      moduleLabel: "Module V",
      credits: 24,
      subjects: [
        "ML3001: Computer Network Technology",
        "ML3002: Design and Analysis of Algorithms",
        "ML3003: Machine Learning",
        "ML3004: Cloud Computing",
        "ML3005: Design Thinking: 5",
        "ML3007: Engineering Design & Innovation: 5",
        "Audit Course (Industrial Robotics / Smart City / Data Engineering)"
      ]
    },
    {
      year: "Third Year (T.Y.)",
      moduleLabel: "Module VI",
      credits: 24,
      subjects: [
        "ML3008: Software Engineering",
        "ML3009: Cyber Security and Blockchain",
        "ML3010: Deep Learning",
        "Coursera Courses (IBM Full Stack / Power BI / Google Data Analytics / UX Design)",
        "ML3011: Design Thinking: 6",
        "ML3012: Engineering Design and Innovation: 6"
      ]
    },
    {
      year: "Final Year (B.Tech.)",
      moduleLabel: "Module VII",
      credits: 16,
      subjects: [
        "ML4001 / ML4016: Generative AI / Agentic AI",
        "ML4015: Deep Learning for Computer Vision / Parallel Computer Architecture (Swayam)",
        "LinkedIn Learning Electives (LLM, Prompt Engineering, Power BI, AWS, etc.)",
        "ML4009: Major Project",
        "OR Industry / Project / Research Internship"
      ]
    },
    {
      year: "Final Year (B.Tech.)",
      moduleLabel: "Module VIII",
      credits: 16,
      subjects: [
        "ML4016: Generative AI / Agentic AI",
        "ML4015: Parallel Computer Architecture (Swayam)",
        "ML4018: Major Project",
        "OR Industry / Project / Research / Global Internship"
      ]
    }
  ]
};

/* --------------------------------------------------------------------------
   ACADEMICS DRILL-DOWN DATA GENERATOR
   -------------------------------------------------------------------------- */
const YEARS = ["FY", "SY", "TY", "BTech"];
const YEAR_LABELS = {
  FY: "First Year",
  SY: "Second Year",
  TY: "Third Year",
  BTech: "Final Year (B.Tech.)"
};
const TRACKS = [
  { code: "EDI", label: "Engineering Design & Innovation" },
  { code: "CP", label: "Course Project" },
  { code: "DT", label: "Design Thinking" },
  { code: "SDP", label: "Social Development Place" }
];
const DIVISIONS = ["A", "B", "C", "D", "E", "F"];
const BATCHES_PER_DIV = 3;
const GROUPS_PER_BATCH = 5;
const STUDENTS_PER_DIV = 72; // -> 24 per batch -> ~4-5 per group

/* Real project / topic pools lifted from the syllabus "List of Course
   Projects" / "List of Project Areas" tables, bucketed per academic year. */
const CP_POOL = {
  FY: [
    "Basic Calculator using C", "Student Marks Analyzer", "Simple Library Catalogue",
    "Number Pattern Generator", "Matrix Operations Tool", "Temperature Converter Utility",
    "Basic Inventory Tracker", "Text-based Quiz Game", "Simple Banking Simulation",
    "Unit Converter Application"
  ],
  SY: [
    "Finding Nearest Neighbours", "Calendar Application using File Handling", "Path Finder in Maze",
    "Word Completion Using Trie", "Bloom Filters", "Library Management System",
    "Scheduling Applications and Simulation", "Shortest Path Applications (TSP)",
    "Efficient Storage and Data Retrieval System", "Gaming Application", "Cash Flow Minimizer",
    "Students' Grade Checker", "Airline Reservation System", "Course Management System",
    "Data Visualization Software", "Electricity Billing System", "e-Healthcare Management System",
    "Online Bank Management System", "Inventory Management for E-Commerce",
    "Stock Market Price Prediction", "Object Identification / Detection", "Pick-and-Drop Robotic Arm",
    "Smart City Water / Light Management System", "Automatic Interview Conduction System",
    "College Enquiry ChatBot"
  ],
  TY: [
    "Stock Market Price Prediction", "Housing Prices Prediction", "Sign Language Text Identification",
    "Iris Flowers Classification", "Fake News Detection", "MNIST Digit Classification",
    "Bitcoin Price Predictor", "Credit Card Fraud Detection", "Customer Segmentation",
    "Automated Parking Lot Identifier", "Healthcare Software Platform", "Financial Application Suite",
    "Smart Project Administrative System", "Translator for Agriculture Advisory",
    "Steganography for Image / Video Security", "Secure Video Conferencing App",
    "Decentralized Peer-to-Peer Carpooling", "Decentralized Skill Verification System",
    "Plant Disease Detection using CNN", "Brain Tumor Segmentation (Deep Learning)"
  ],
  BTech: [
    "Major Project: Generative AI Application", "Major Project: Agentic AI Workflow Automation",
    "Industry Internship Capstone", "Research Internship Publication", "AI Research Paper & Patent Filing",
    "LLM-based Enterprise Assistant", "Multi-Agent System for Business Process Automation",
    "Cloud-Native AI Deployment Pipeline", "Computer Vision for Smart Manufacturing",
    "Retrieval-Augmented Generation System"
  ]
};
const EDI_POOL = {
  FY: [
    "Basic Sensor Interfacing Kit", "LED Pattern Controller", "Simple IoT Weather Display",
    "Mini Robotic Arm Prototype", "Line Following Robot", "Digital Clock Design"
  ],
  SY: [
    "Weather Imaging CubeSat with Telemetry Transmission", "E-bike Speed Controller System",
    "Air & Water Pollution Sensing Smart Watch", "Solar Sea Weather & Pollution Transmitter Buoy",
    "Coin-Operated Water ATM with Bottle Dispenser", "Multi-City Load Shedding System using ARM",
    "Wireless Biomedical Parameter Monitoring System", "ARM & RFID Based Security System",
    "Advanced Electronic Voting Machine (EVM)", "Deployable Soil-Moisture Detection Product",
    "Deployable Smoke-Detection Product", "Deployable Motion-Detection Product"
  ],
  TY: [
    "Smart City Traffic Congestion Management", "Smart Healthcare Monitoring Wearable",
    "Industry 4.0 Predictive Maintenance Rig", "IoT-based Smart Agriculture Advisory System",
    "Autonomous Delivery Robot Prototype", "Gesture-Controlled Assistive Device",
    "Smart Energy Grid Load Balancer", "AI-Powered Waste Segregation System"
  ],
  BTech: [
    "Capstone: Autonomous Multi-Agent Robotics", "Capstone: Smart Campus IoT Ecosystem",
    "Capstone: AI-driven Precision Agriculture Platform", "Capstone: Industry 4.0 Digital Twin",
    "Capstone: Assistive Technology for Differently-Abled", "Capstone: Renewable Energy Smart Grid"
  ]
};
const DT_POOL = {
  FY: [
    "Literature Review: Basics of Computing Research", "Introduction to IPR & Patent Awareness",
    "Design Thinking Ideation Workshop Output", "Problem Identification Brief"
  ],
  SY: [
    "Research Paper: Data Structures for Efficient Retrieval", "Patent Draft: Smart IoT Sensing Device",
    "Research Paper: Trends in Digital Electronics", "Literature Survey: Database Optimization Techniques",
    "Research Paper: AI Applications in Agriculture", "Patent Draft: Automated Voting Mechanism"
  ],
  TY: [
    "Research Paper: Machine Learning for Healthcare Diagnostics", "Patent Draft: Cloud-based Resource Scheduler",
    "Research Paper: Cybersecurity in Blockchain Networks", "Literature Survey: Deep Learning Architectures",
    "Research Paper: Software Engineering Best Practices", "Patent Draft: Secure IoT Communication Protocol"
  ],
  BTech: [
    "Research Publication: Generative AI in Industry", "Patent Filing: Agentic AI Workflow System",
    "Research Publication: LLM Fine-Tuning Techniques", "Business Plan: AI Startup Proposal",
    "Research Publication: Ethics in Autonomous Systems", "Patent Filing: Multi-Agent Coordination Framework"
  ]
};
// SDP (Social Development Place) pool — PLACEHOLDER titles only. The
// student has not yet supplied real SDP content; swap these arrays out
// once that's provided, same as CP/EDI/DT_POOL above.
const SDP_POOL = {
  FY: [
    "Neighbourhood Cleanliness Drive", "School Supplies Donation Drive",
    "Digital Literacy for Senior Citizens", "Tree Plantation Initiative"
  ],
  SY: [
    "Blood Donation Camp Coordination", "Rural Digital Literacy Programme",
    "Community Health Awareness Drive", "Old-Age Home Support Programme",
    "Water Conservation Awareness Campaign", "Road Safety Awareness Drive"
  ],
  TY: [
    "Skill Development Workshop for Underprivileged Youth", "Menstrual Hygiene Awareness Drive",
    "E-Waste Collection & Recycling Drive", "Financial Literacy for Rural Communities",
    "Government Scheme Awareness Camp", "Disaster Preparedness Training Drive"
  ],
  BTech: [
    "Village Adoption & Infrastructure Support Programme", "Vocational Training Centre Initiative",
    "Public Health Data Awareness Campaign", "Sustainable Livelihood Support Project",
    "Girl-Child Education Sponsorship Drive", "Accessible Technology for Differently-Abled Outreach"
  ]
};
function poolFor(trackCode, year) {
  const pool = trackCode === "EDI" ? EDI_POOL : trackCode === "DT" ? DT_POOL : trackCode === "SDP" ? SDP_POOL : CP_POOL;
  return pool[year] || pool.SY;
}

/* --------------------------------------------------------------------------
   DT (Design Thinking) — Conference / Call-for-Papers ticker
   Real, currently-listed IEEE and Springer conferences relevant to CSE
   (AI&ML), found via web search while building this feature. Dates and
   CFP deadlines on conference sites change often — this ticker links to
   each conference's own page rather than hardcoding a deadline, so it
   never goes stale; re-check the linked pages before citing a date.
   -------------------------------------------------------------------------- */
const DT_CONFERENCES = [
  { org: "IEEE", name: "CVMI 2026 — Computer Vision & Machine Intelligence", when: "30 Oct – 1 Nov 2026, Pune", url: "https://cvmi2026.coeptech.ac.in/" },
  { org: "IEEE", name: "AISP 2026 — Artificial Intelligence & Signal Processing", when: "VIT-AP", url: "https://www.aisp.in/" },
  { org: "IEEE", name: "ICETICS 2026 — Emerging Trends in Info., Comm. & Systems", when: "10–11 Jul 2026", url: "https://bgibhopal.com/icetics-2026/" },
  { org: "IEEE", name: "InGARSS 2026 — India Geoscience & Remote Sensing (AI/ML for Digital Earth track)", when: "1–4 Dec 2026, Hyderabad", url: "https://events.vtools.ieee.org/m/537762" },
  { org: "Springer", name: "ICACDS 2026 — Advances in Computing & Data Sciences", when: "8–9 May 2026, Panipat", url: "https://www.icacds.com/" },
  { org: "Springer", name: "ICCS 2026 — International Conference on Computational Science", when: "See site for dates", url: "https://www.iccs-meeting.org/iccs2026/call-for-papers/" }
];

/* Deterministic name generator so the roster is stable across reloads
   without hand-authoring ~1700 individual names. Placeholder data only. */
const FIRST_NAMES = [
  "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Krishna", "Ishaan", "Rohan",
  "Ananya", "Diya", "Isha", "Kavya", "Myra", "Prisha", "Riya", "Saanvi", "Siya", "Tara",
  "Aryan", "Dhruv", "Kabir", "Laksh", "Neel", "Om", "Parth", "Rudra", "Shaurya", "Yash",
  "Aditi", "Anika", "Avni", "Bhavya", "Charvi", "Gauri", "Ira", "Jiya", "Kiara", "Meera",
  "Rahul", "Karan", "Amit", "Nikhil", "Varun", "Sanjay", "Pranav", "Aniket", "Gaurav", "Sarthak"
];
const LAST_NAMES = [
  "Sharma", "Verma", "Patil", "Kulkarni", "Deshmukh", "Joshi", "Kadam", "Shinde", "Pawar", "Jadhav",
  "Gupta", "Iyer", "Nair", "Reddy", "Rao", "Chavan", "Bhosale", "More", "Salunkhe", "Naik",
  "Agarwal", "Mehta", "Shah", "Bansal", "Chopra", "Kapoor", "Malhotra", "Bhatt", "Trivedi", "Save"
];
function seededIndex(seed, mod) {
  // simple deterministic pseudo-random using a multiplicative hash
  let h = seed * 2654435761 % 2 ** 32;
  h = (h ^ (h >>> 15)) >>> 0;
  return h % mod;
}
function nameForSeed(seed) {
  const f = FIRST_NAMES[seededIndex(seed * 3 + 1, FIRST_NAMES.length)];
  const l = LAST_NAMES[seededIndex(seed * 7 + 5, LAST_NAMES.length)];
  return `${f} ${l}`;
}

/**
 * Builds the full Academics tree once at page load.
 * Structure:
 * ACADEMICS[year][trackCode][division] = {
 *   batches: [ { id, label, groups: [ { id, label, projectTitle, members: [{name, roll}] } ] } ]
 * }
 */
function buildAcademicsData() {
  const data = {};
  const yearIndex = { FY: 0, SY: 1, TY: 2, BTech: 3 };

  YEARS.forEach((year) => {
    data[year] = {};
    TRACKS.forEach((track) => {
      data[year][track.code] = {};
      DIVISIONS.forEach((div, divIdx) => {
        const rosterSeedBase =
          yearIndex[year] * 100000 + divIdx * 1000 + track.code.charCodeAt(0) * 13;

        const batches = [];
        let rollCounter = 1;
        for (let b = 1; b <= BATCHES_PER_DIV; b++) {
          const groups = [];
          const studentsInBatch = Math.round(STUDENTS_PER_DIV / BATCHES_PER_DIV); // 24
          const pool = poolFor(track.code, year);

          for (let g = 1; g <= GROUPS_PER_BATCH; g++) {
            // distribute 24 students across 5 groups (5,5,5,5,4)
            const baseSize = Math.floor(studentsInBatch / GROUPS_PER_BATCH);
            const extra = g <= studentsInBatch % GROUPS_PER_BATCH ? 1 : 0;
            const groupSize = baseSize + extra;

            const members = [];
            for (let m = 0; m < groupSize; m++) {
              const seed = rosterSeedBase + b * 500 + g * 37 + m;
              members.push({
                name: nameForSeed(seed),
                roll: `AIML${String(25 - yearIndex[year]).padStart(2, "0")}${div}${String(
                  rollCounter
                ).padStart(3, "0")}`
              });
              rollCounter++;
            }

            const titleIdx = seededIndex(rosterSeedBase + b * 11 + g, pool.length);
            groups.push({
              id: `g${g}`,
              label: `Group ${g}`,
              projectTitle: pool[titleIdx],
              members
            });
          }

          batches.push({ id: `b${b}`, label: `Batch ${b}`, groups });
        }

        data[year][track.code][div] = { batches };
      });
    });
  });

  return data;
}

/* --------------------------------------------------------------------------
   REAL ROSTER OVERRIDE — Division E, T.Y., EDI track
   --------------------------------------------------------------------------
   Sourced directly from the student's own E_TY.xlsx (T.Y. EDI Project,
   Division E, A.Y. 2026 Sem 1): 73 real students across 18 real project
   groups, with real names, PRNs and guide (mentor) names — grouped into
   3 batches of 6 groups purely to keep the same Batch > Group navigation
   depth as the rest of the site (the source sheet has no "batch" concept
   of its own). Mobile numbers and personal email addresses from the sheet
   are intentionally NOT included here — this site may be deployed
   publicly, and publishing 70+ students' phone numbers/emails without
   their consent isn't something this project should do. Everything else
   (every other Year/Track/Division) is still the generated placeholder
   data described above. */
const REAL_TY_EDI_E = {
  batches: [
    {
      id: "b1", label: "Batch 1",
      groups: [
        {
          id: "g1", label: "Group 1",
          projectTitle: "EDI Project", guide: "Prof. Kalyani Ghuge", real: true,
          members: [
          { name: "Samarth Patil", roll: "12410353" },
          { name: "Tejas Patil", roll: "12414320" },
          { name: "Tanishka Phad", roll: "12411333" },
          { name: "Charuta Patil", roll: "12412281" }
          ]
        },
        {
          id: "g2", label: "Group 2",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Gitanjali Shinde", real: true,
          members: [
          { name: "Aditya Patil", roll: "12412341" },
          { name: "Prathmesh Vishwakarma", roll: "Class Roll 26" },
          { name: "Priyansh Gaur", roll: "Class Roll 29" },
          { name: "Sakshant Salke", roll: "12410438" },
          { name: "Sanket Kolhe", roll: "Class Roll 47" }
          ]
        },
        {
          id: "g3", label: "Group 3",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Varsha Dange", real: true,
          members: [
          { name: "Mohit Pingale", roll: "12414303" },
          { name: "Sanika Piraji", roll: "12415079" },
          { name: "Prathamesh Sangvikar", roll: "12415103" },
          { name: "Prachi Singh", roll: "12414319" }
          ]
        },
        {
          id: "g4", label: "Group 4",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Madhuri Barhate", real: true,
          members: [
          { name: "Sarthak Bhat", roll: "12410884" },
          { name: "Aaryan Shelar", roll: "12411443" },
          { name: "Sarvesh Alegaonkar", roll: "12413668" },
          { name: "Ramjan Daud Shaikh", roll: "12410444" }
          ]
        },
        {
          id: "g5", label: "Group 5",
          projectTitle: "EDI Project", guide: "Prof. Kanchan Wankhade", real: true,
          members: [
          { name: "Piyush Lohar", roll: "12410821" },
          { name: "Somnath Shelke", roll: "12412708" },
          { name: "Vedant Patil", roll: "12411127" },
          { name: "Mohit Pilgonde", roll: "12414323" }
          ]
        },
        {
          id: "g6", label: "Group 6",
          projectTitle: "EDI Project", guide: "Prof. Sneha Manoj Patil", real: true,
          members: [
          { name: "Vidya Pujari", roll: "12410284" },
          { name: "Utkarsh Patil", roll: "12410805" },
          { name: "Reyan Patil", roll: "12414272" },
          { name: "Sanika Pawar", roll: "12414245" }
          ]
        }
      ]
    },
    {
      id: "b2", label: "Batch 2",
      groups: [
        {
          id: "g1", label: "Group 7",
          projectTitle: "EDI Project", guide: "Prof. Dipti Ajitkumar Gaikwad", real: true,
          members: [
          { name: "Pranav Rajput", roll: "12411255" },
          { name: "Rushant Meshram", roll: "12411587" },
          { name: "Aditya Pund", roll: "12410155" },
          { name: "Sumit Rathod", roll: "12412098" }
          ]
        },
        {
          id: "g2", label: "Group 8",
          projectTitle: "EDI Project", guide: "Prof. Sonal Fatangare", real: true,
          members: [
          { name: "Priyanka Singh", roll: "12411652" },
          { name: "Swanandi Salunkhe", roll: "12413682" },
          { name: "Samiksha Rangari", roll: "12411732" },
          { name: "Shreya Sanap", roll: "Class Roll 43" }
          ]
        },
        {
          id: "g3", label: "Group 9",
          projectTitle: "EDI Project", guide: "Prof. Supriya Popat Mandhare", real: true,
          members: [
          { name: "Ragini Pawar", roll: "12411012" },
          { name: "Nikhil Shah", roll: "12414976" },
          { name: "Sachi Dhoka", roll: "12414274" },
          { name: "Parth Sardeshmukh", roll: "12414313" }
          ]
        },
        {
          id: "g4", label: "Group 10",
          projectTitle: "EDI Project", guide: "Prof. Vanita Sharad Babanne", real: true,
          members: [
          { name: "Yash Satpute", roll: "12410862" },
          { name: "Arihant Shelke", roll: "12411116" },
          { name: "Shravani Shep", roll: "12412388" },
          { name: "Pranav Shinde", roll: "12411425" }
          ]
        },
        {
          id: "g5", label: "Group 11",
          projectTitle: "EDI Project", guide: "Prof. Geeta Balkrushna Zaware", real: true,
          members: [
          { name: "Aditya Pillay", roll: "12411954" },
          { name: "Harshal Rathod", roll: "12413968" },
          { name: "Sanskruti Khiwansara", roll: "12414337" },
          { name: "Jagruti Sarode", roll: "12410688" }
          ]
        },
        {
          id: "g6", label: "Group 12",
          projectTitle: "EDI Project", guide: "Prof. Ashlesha Gopinath Sawant", real: true,
          members: [
          { name: "Aaryaraj Patil", roll: "12410292" },
          { name: "Tirtha Patil", roll: "12414018" },
          { name: "Devoshree Saha", roll: "12411147" },
          { name: "Saiesh Indore", roll: "12414329" }
          ]
        }
      ]
    },
    {
      id: "b3", label: "Batch 3",
      groups: [
        {
          id: "g1", label: "Group 13",
          projectTitle: "EDI Project", guide: "Prof. Grishma Bobhate", real: true,
          members: [
          { name: "Rishabh Pundir", roll: "12415109" },
          { name: "Shaktisingh Suryawanshi", roll: "12411755" },
          { name: "Sanat Sanjeev", roll: "12414970" },
          { name: "Sarvesh Wakchaure", roll: "12413451" }
          ]
        },
        {
          id: "g2", label: "Group 14",
          projectTitle: "EDI Project", guide: "Prof. Amruta Bhawarthi", real: true,
          members: [
          { name: "Phadatare Veena", roll: "Class Roll 71" },
          { name: "Manasvi Patil", roll: "12411469" },
          { name: "Vinit Sangole", roll: "12412790" },
          { name: "Prakhar Raj", roll: "12413442" }
          ]
        },
        {
          id: "g3", label: "Group 15",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Uma Patil", real: true,
          members: [
          { name: "Rohan Sharma", roll: "12410734" },
          { name: "Arya Shedge", roll: "12414312" },
          { name: "Atharva Shinde", roll: "12414250" },
          { name: "Raibhan Mhanulkar", roll: "12415063" }
          ]
        },
        {
          id: "g4", label: "Group 16",
          projectTitle: "EDI Project", guide: "Prof. (Dr.)Trupti Ghongade", real: true,
          members: [
          { name: "Alisha Savant", roll: "12414258" },
          { name: "Saumya Kottawar", roll: "12414347" },
          { name: "Dipanshu Patil", roll: "12410982" },
          { name: "Pratik Deore", roll: "12410013" }
          ]
        },
        {
          id: "g5", label: "Group 17",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Virendrakumar Anna Dhotre", real: true,
          members: [
          { name: "Nishant Patil", roll: "12411063" },
          { name: "Piyush Patne", roll: "12414317" },
          { name: "Samarth Pawar", roll: "12414326" },
          { name: "Yuvraj Raymale", roll: "12412459" }
          ]
        },
        {
          id: "g6", label: "Group 18",
          projectTitle: "EDI Project", guide: "Prof. (Dr.) Ravishankar Bhaganagare", real: true,
          members: [
          { name: "Razi Shaikh", roll: "12414257" },
          { name: "Aniket Shelke", roll: "Class Roll 65" },
          { name: "Shaurya Barara", roll: "Class Roll 62" },
          { name: "Piyush Pawar", roll: "12410967" }
          ]
        }
      ]
    }
  ]
};

/* Reuses the real Division E / T.Y. roster (same 73 real students, same
   18 real groups) for CP / DT / SDP too, since that's still the real
   class list for those tracks — only EDI has real, track-specific group
   membership, so `rosterReal` (names are real) is kept distinct from
   `real` (names AND grouping AND guide are real, EDI only) so the UI can
   be honest about which part is which. */
function realRosterForTrack(trackCode) {
  const pool = poolFor(trackCode, "TY");
  return {
    batches: REAL_TY_EDI_E.batches.map((b, bi) => ({
      id: b.id,
      label: b.label,
      groups: b.groups.map((g, gi) => ({
        id: g.id,
        label: g.label,
        projectTitle: pool[seededIndex(bi * 100 + gi + trackCode.length, pool.length)],
        rosterReal: true,
        members: g.members
      }))
    }))
  };
}

const ACADEMICS = buildAcademicsData();
ACADEMICS.TY.EDI.E = REAL_TY_EDI_E;
ACADEMICS.TY.CP.E = realRosterForTrack("CP");
ACADEMICS.TY.DT.E = realRosterForTrack("DT");
ACADEMICS.TY.SDP.E = realRosterForTrack("SDP");
