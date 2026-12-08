/* Humber Inform — Application Logic & Screen Renderer */

const STORAGE_KEY = "humber_inform_state_v2";

const EVENTS = [
  {
    id: "design-networking-night",
    title: "Design Student Networking Night",
    category: "Program",
    badge: "PROGRAM EVENT",
    dateISO: "2026-12-08",
    dateDisplay: "December 8, 2026",
    shortDate: "December 8 · 5:00 PM",
    timeRange: "5:00 PM – 7:00 PM",
    startTime24: "17:00",
    endTime24: "19:00",
    campus: "North Campus",
    image: "images/design-networking.png",
    description: "Meet other creative students, connect with designers and explore opportunities.",
    infoText: "Open to Humber design students. Registration details available from the event organizer.",
    tags: ["Multimedia Design and Development", "Graphic Design", "UX Design", "Web Development", "Art & Design", "Networking", "Career Development", "Social Events"]
  },
  {
    id: "photography-club-meet",
    title: "Photography Club Meet & Greet",
    category: "Clubs",
    badge: "CLUB EVENT",
    dateISO: "2026-12-10",
    dateDisplay: "December 10, 2026",
    shortDate: "December 10 · 4:00 PM",
    timeRange: "4:00 PM – 6:00 PM",
    startTime24: "16:00",
    endTime24: "18:00",
    campus: "Lakeshore Campus",
    image: "images/photography-club.png",
    description: "Bring your camera—digital, film, or phone—and connect with fellow student photographers for tips and upcoming photo walks.",
    infoText: "Open to all Humber students regardless of skill level. Light refreshments provided in Room L204.",
    tags: ["Photography", "Film & Media Production", "Clubs & Societies", "Club Meetings", "Art & Design", "Social Events"]
  },
  {
    id: "hawks-basketball-opener",
    title: "Humber Hawks Basketball Home Opener",
    category: "Sports",
    badge: "SPORTS EVENT",
    dateISO: "2026-12-12",
    dateDisplay: "December 12, 2026",
    shortDate: "December 12 · 7:00 PM",
    timeRange: "7:00 PM – 9:30 PM",
    startTime24: "19:00",
    endTime24: "21:30",
    campus: "North Campus Athletic Centre",
    image: "images/humber-hawks.png",
    description: "Wear navy and gold and cheer on the Humber Hawks! Free student giveaways, halftime contests, and Hawks Nation spirit.",
    infoText: "Free admission with a valid Humber Student ID. Doors open at 6:15 PM.",
    tags: ["Fitness", "Sports & Fitness", "Campus Events", "Social Events", "Wellness"]
  },
  {
    id: "winter-career-mixer",
    title: "Winter Career & Portfolio Mixer",
    category: "Campus",
    badge: "CAMPUS EVENT",
    dateISO: "2026-12-15",
    dateDisplay: "December 15, 2026",
    shortDate: "December 15 · 1:00 PM",
    timeRange: "1:00 PM – 4:00 PM",
    startTime24: "13:00",
    endTime24: "16:00",
    campus: "North Campus Learning Commons",
    image: "images/design-networking.png",
    description: "Get one-on-one feedback on your resume and portfolio from industry alumni and Humber Career Services advisors.",
    infoText: "Open to all programs. Bring digital or printed copies of your resume or portfolio.",
    tags: ["Career Development", "Career Fairs", "Networking", "Academic Workshops", "Workshops", "Business Administration", "Computer Programming"]
  },
  {
    id: "golden-hour-photo-walk",
    title: "Lakeshore Golden Hour Photo Walk",
    category: "Clubs",
    badge: "CLUB EVENT",
    dateISO: "2026-12-18",
    dateDisplay: "December 18, 2026",
    shortDate: "December 18 · 3:30 PM",
    timeRange: "3:30 PM – 5:00 PM",
    startTime24: "15:30",
    endTime24: "17:00",
    campus: "Lakeshore Campus Grounds",
    image: "images/photography-club.png",
    description: "Explore Lakeshore's historic architecture and waterfront trails with the Humber Photography Club.",
    infoText: "Meet outside the L Building main entrance 10 minutes before start.",
    tags: ["Photography", "Travel", "Clubs & Societies", "Club Meetings", "Wellness"]
  },
  {
    id: "hawks-spirit-night",
    title: "Hawks Intramural Spirit Night",
    category: "Sports",
    badge: "SPORTS EVENT",
    dateISO: "2026-12-21",
    dateDisplay: "December 21, 2026",
    shortDate: "December 21 · 6:00 PM",
    timeRange: "6:00 PM – 8:30 PM",
    startTime24: "18:00",
    endTime24: "20:30",
    campus: "North Campus Gym",
    image: "images/humber-hawks.png",
    description: "Drop-in 3v3 basketball, music, and student athlete meetups hosted by Humber Athletics & Recreation.",
    infoText: "Athletic footwear required. Sign in at the Athletics front desk.",
    tags: ["Fitness", "Sports & Fitness", "Campus Events", "Gaming", "Wellness"]
  }
];

const PROGRAMS = [
  "Multimedia Design and Development",
  "Graphic Design",
  "UX Design",
  "Web Development",
  "Computer Programming",
  "Photography",
  "Film & Media Production",
  "Business Administration",
  "Nursing",
  "Architectural Technology",
  "Electromechanical Engineering"
];

const PROGRAM_COURSEWORK = {
  "Multimedia Design and Development": {
    campus: "North Campus · Blackboard",
    courseCodes: ["MDIA 1004", "MDIA 1102", "MDIA 2010", "MDIA 2104", "MDIA 2201"],
    assignments: [
      "Interactive Motion Reel Storyboard",
      "Responsive Brand Microsite Prototype",
      "Kinetic Typography Motion Project",
      "3D Asset & Studio Lighting Package",
      "Cross-Platform Media Campaign Deck",
      "Audio-Visual Storytelling Rough Cut",
      "UI Micro-Interaction & Lottie Export",
      "Interactive Digital Publication Layout",
      "Interactive Canvas & SVG Animation Lab",
      "Capstone Multimedia Pitch Package"
    ],
    quizzes: [
      "Motion Principles & Keyframing Quiz",
      "Digital Video Codecs & Compression Quiz",
      "Interactive Storytelling & UX Quiz",
      "Multimedia Production Pipeline Quiz",
      "Vector vs. Raster Workflows Quiz",
      "Web Audio & Media Accessibility Quiz"
    ]
  },
  "Graphic Design": {
    campus: "North Campus · Blackboard",
    courseCodes: ["GDGN 101", "GDGN 112", "GDGN 204", "GDGN 215", "GDGN 301"],
    assignments: [
      "Editorial Magazine Spread Layout",
      "Brand Identity & Style Guide Book",
      "Packaging Die-Line & 3D Mockup",
      "Swiss Grid Poster Series Deliverable",
      "Custom Logotype & Monogram Study",
      "Print Pre-Press & Spot Colour Package",
      "Expressive Typography Specimen Booklet",
      "Visual System Campaign Deliverables",
      "Environmental Wayfinding Signage Concept",
      "Portfolio Print Production Proof"
    ],
    quizzes: [
      "Typography Anatomy & Hierarchy Quiz",
      "Colour Theory & CMYK Print Quiz",
      "Design History & Modernism Quiz",
      "Grid Systems & Composition Quiz",
      "Pre-Press, Bleeds & Paper Stock Quiz",
      "Brand Strategy & Visual Semiotics Quiz"
    ]
  },
  "UX Design": {
    campus: "North Campus · Blackboard",
    courseCodes: ["UXDG 1010", "UXDG 1020", "UXDG 2010", "UXDG 2030", "UXDG 2100"],
    assignments: [
      "User Persona & Journey Map Synthesis",
      "Moderated Usability Testing Report",
      "Low-to-High Fidelity Wireframe Flow",
      "Information Architecture & Card Sort Audit",
      "WCAG 2.2 Accessibility Compliance Review",
      "Interactive Figma Design System Library",
      "Heuristic Evaluation & Redesign Deck",
      "Mobile Onboarding Prototype & Critique",
      "User Interview Affinity Diagram Brief",
      "End-to-End UX Case Study Draft"
    ],
    quizzes: [
      "Cognitive Load & UX Laws Quiz",
      "Qualitative Research Methods Quiz",
      "WCAG Accessibility Standards Quiz",
      "Information Architecture & Taxonomy Quiz",
      "Usability Metrics & A/B Testing Quiz",
      "Interaction Patterns & Microcopy Quiz"
    ]
  },
  "Web Development": {
    campus: "North Campus · Blackboard",
    courseCodes: ["HTTP 5110", "HTTP 5111", "HTTP 5112", "HTTP 5211", "HTTP 5214"],
    assignments: [
      "RESTful Express & MongoDB API Build",
      "Responsive CSS Grid Portfolio Layout",
      "React State & Client Routing App",
      "Accessible Form Validation & Auth Flow",
      "Full-Stack CRUD Deployment Milestone",
      "Core Web Vitals & Performance Audit",
      "TypeScript Component Refactor Lab",
      "Server-Side Templating & Session Store",
      "Automated End-to-End Test Suite",
      "Headless CMS Integration Project"
    ],
    quizzes: [
      "Async JavaScript & Promises Quiz",
      "HTTP Status Codes & REST API Quiz",
      "CSS Flexbox, Grid & Specificity Quiz",
      "Web Security, XSS & CORS Quiz",
      "SQL Joins & Database Indexing Quiz",
      "DOM Events & Browser Storage Quiz"
    ]
  },
  "Computer Programming": {
    campus: "North Campus · Blackboard",
    courseCodes: ["CPAN 111", "CPAN 112", "CPAN 133", "CPAN 134", "CPAN 214"],
    assignments: [
      "Object-Oriented Banking App in Java",
      "Binary Search Tree & Traversal Lab",
      "Relational Database Normalization Project",
      "Multithreaded TCP Socket Server Lab",
      "Python Data Structures & CLI Utility",
      "Unit Testing & Exception Handling Lab",
      "Linux Shell Scripting Automation Task",
      "Sorting Algorithm Benchmark Report",
      "File I/O & Serialization Module",
      "Capstone Software Architecture Spec"
    ],
    quizzes: [
      "Big-O Time & Space Complexity Quiz",
      "OOP Inheritance & Polymorphism Quiz",
      "SQL Queries & ACID Transactions Quiz",
      "Operating Systems & Threads Quiz",
      "Recursion & Graph Traversal Quiz",
      "Git Branching & SDLC Models Quiz"
    ]
  },
  "Photography": {
    campus: "Lakeshore Campus · Blackboard",
    courseCodes: ["PHTO 101", "PHTO 114", "PHTO 202", "PHTO 218", "PHTO 225"],
    assignments: [
      "Three-Point Studio Portrait Series",
      "Long Exposure & Night Light Study",
      "Color Grading & RAW Workflow Portfolio",
      "Architectural Perspective Control Set",
      "Documentary Photo Essay (10 Frames)",
      "Tabletop Commercial Product Shoot",
      "Black & White Tonal Range Print Set",
      "Environmental Location Portrait Series",
      "High-Speed Motion Freeze Experiment",
      "Curated Exhibition Contact Sheet"
    ],
    quizzes: [
      "Exposure Triangle & Metering Quiz",
      "Studio Strobe & Flash Sync Quiz",
      "Focal Length & Depth of Field Quiz",
      "Color Spaces & ICC Profiles Quiz",
      "Copyright & Model Release Law Quiz",
      "Natural vs. Artificial Lighting Quiz"
    ]
  },
  "Film & Media Production": {
    campus: "Lakeshore Campus · Blackboard",
    courseCodes: ["FMPR 102", "FMPR 115", "FMPR 204", "FMPR 211", "FMPR 230"],
    assignments: [
      "3-Minute Narrative Short Rough Cut",
      "Multi-Cam Studio Broadcast Rundown",
      "Foley & Dialogue ADR Audio Mix Pass",
      "Cinematography Shot List & Floor Plan",
      "Documentary Pitch Bible & Budget",
      "Color Correction & LUT Matching Lab",
      "Location Sound Boom & Lav Sync Project",
      "Post-Production Picture Lock Cut",
      "Lighting Plot & Grip Equipment Spec",
      "Festival Submission & Trailer Edit"
    ],
    quizzes: [
      "180-Degree Rule & Continuity Quiz",
      "Camera Sensors & Frame Rates Quiz",
      "Set Safety & Production Call Sheets Quiz",
      "Three-Act Screenplay Structure Quiz",
      "Broadcast Audio Levels & Mixing Quiz",
      "Editing Pacing & Montage Theory Quiz"
    ]
  },
  "Business Administration": {
    campus: "Lakeshore Campus · Blackboard",
    courseCodes: ["BMGT 100", "ACCT 110", "MKTG 150", "ECON 105", "OPER 210"],
    assignments: [
      "SWOT & Porter's Five Forces Case Brief",
      "Financial Statement & Ratio Analysis",
      "Integrated Marketing Campaign Plan",
      "Supply Chain Optimization Memo",
      "Organizational Behaviour Case Deck",
      "Break-Even & Capital Budgeting Sheet",
      "B2B Sales Pitch & CRM Strategy Plan",
      "Business Ethics & Governance Report",
      "Market Entry Feasibility Study",
      "Operations Forecasting Workbook"
    ],
    quizzes: [
      "Financial Accounting Principles Quiz",
      "Macroeconomics & Monetary Policy Quiz",
      "Marketing Mix & Segmentation Quiz",
      "Canadian Business Law & Contracts Quiz",
      "Critical Path Project Management Quiz",
      "Human Resources & Labour Relations Quiz"
    ]
  },
  "Nursing": {
    campus: "North Campus · Blackboard",
    courseCodes: ["NURS 101", "NURS 112", "ANAT 110", "PHRM 201", "NURS 220"],
    assignments: [
      "Patient Care Plan & NANDA Diagnoses",
      "Head-to-Toe Assessment Reflection Log",
      "Pharmacology Dosage Calculation Sheet",
      "Evidence-Based Practice Critique Paper",
      "Community Health Teaching Plan",
      "Therapeutic Communication Sim Log",
      "Pathophysiology Case Study Analysis",
      "Infection Control & PPE Clinical Audit",
      "Pediatric Growth & Care Milestone Brief",
      "Interprofessional Rounds Summary"
    ],
    quizzes: [
      "Medication Math & IV Drip Rate Quiz",
      "Cardiovascular & Respiratory Quiz",
      "CNO Ethics & Scope of Practice Quiz",
      "Fluids, Electrolytes & Acid-Base Quiz",
      "Antimicrobial Pharmacology Quiz",
      "Maternal & Newborn Care Quiz"
    ]
  },
  "Architectural Technology": {
    campus: "North Campus · Blackboard",
    courseCodes: ["ARCH 101", "ARCH 115", "BLDG 202", "ARCH 214", "STRC 220"],
    assignments: [
      "Revit BIM Commercial Floor Plan Set",
      "Ontario Building Code Egress Analysis",
      "Wall Section & Thermal Envelope Detail",
      "AutoCAD Foundation & Framing Package",
      "Site Grading & Stormwater Drainage Plan",
      "Structural Load Path Calculation Brief",
      "LEED Sustainable Materials Spec Sheet",
      "Staircase & Millwork Construction Detail",
      "Fire Separation Assembly Schedule",
      "Permit Drawing Set Coordination Check"
    ],
    quizzes: [
      "Ontario Building Code Part 9 Quiz",
      "Building Envelope & Vapour Control Quiz",
      "Structural Steel & Concrete Systems Quiz",
      "BIM Coordination & Clash Detection Quiz",
      "Construction Contracts & Tendering Quiz",
      "Zoning Bylaws & Setbacks Quiz"
    ]
  },
  "Electromechanical Engineering": {
    campus: "North Campus · Blackboard",
    courseCodes: ["EMEC 101", "ELCT 112", "PLC 204", "ROBT 215", "CNTR 220"],
    assignments: [
      "PLC Ladder Logic Conveyor Program",
      "3-Phase Motor Control Schematic Lab",
      "SolidWorks Pneumatic Actuator Assembly",
      "PID Closed-Loop Tuning Lab Report",
      "Op-Amp Signal Conditioning Circuit Lab",
      "Robotics Kinematics & Pick-Place Task",
      "Hydraulic Circuit Pressure Drop Analysis",
      "Mechatronic Fault Diagnostics Log",
      "HMI Operator Screen Interface Design",
      "Automated Sorting Cell Wiring Diagram"
    ],
    quizzes: [
      "AC/DC Circuit & Thévenin Analysis Quiz",
      "PLC Timers, Counters & I/O Quiz",
      "Sensors, Transducers & Encoders Quiz",
      "Lockout/Tagout & Electrical Safety Quiz",
      "Fluid Power & Pneumatics Valves Quiz",
      "Servo Drives & Feedback Control Quiz"
    ]
  },
  _default: {
    campus: "Humber College · Blackboard",
    courseCodes: ["WRIT 100", "GNED 101", "HUMR 110", "MATH 105"],
    assignments: [
      "Academic Writing Research Proposal",
      "Humber Success Portfolio Reflection",
      "Collaborative Group Presentation Deck",
      "Quantitative Reasoning Problem Set",
      "Library Research & APA Citation Lab",
      "Critical Thinking Case Analysis",
      "Applied Ethics & Community Essay",
      "Semester Learning Reflection Brief"
    ],
    quizzes: [
      "Academic Integrity & Citation Quiz",
      "College Readiness & Study Skills Quiz",
      "Digital Literacy & Blackboard Quiz",
      "Information Literacy & Sources Quiz",
      "Quantitative Literacy Check-In Quiz"
    ]
  }
};

const HOBBIES_OPTIONS = [
  { label: "Photography", icon: "camera" },
  { label: "Gaming", icon: "gamepad" },
  { label: "Fitness", icon: "dumbbell" },
  { label: "Music", icon: "music" },
  { label: "Art & Design", icon: "palette" },
  { label: "Travel", icon: "plane" },
  { label: "Food", icon: "utensils" }
];

const INTEREST_OPTIONS = [
  { label: "Networking", icon: "users" },
  { label: "Career Development", icon: "briefcase" },
  { label: "Workshops", icon: "lightbulb" },
  { label: "Clubs & Societies", icon: "star" },
  { label: "Campus Events", icon: "calendar" },
  { label: "Wellness", icon: "heart" }
];

const VOLUNTEER_OPTIONS = ["Yes, definitely", "Maybe", "Not right now"];

const EVENT_TYPE_OPTIONS = [
  { label: "Social Events", icon: "calendar" },
  { label: "Networking", icon: "users" },
  { label: "Career Fairs", icon: "briefcase" },
  { label: "Academic Workshops", icon: "cap" },
  { label: "Sports & Fitness", icon: "dumbbell" },
  { label: "Club Meetings", icon: "star" }
];

const CAMPUS_FREQUENCY_OPTIONS = [
  "Daily (4–5 days per week)",
  "A few times a week (2–3 days)",
  "Once a week",
  "Mostly online / occasional visits"
];

/* SVG Icons Helper */
const ICONS = {
  cap: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  capLg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  calendar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  calendarPlus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="19" y1="16" x2="19" y2="22"/><line x1="16" y1="19" x2="22" y2="19"/></svg>`,
  bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  pin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  check: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  settings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  help: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  signout: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  chevronRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  chevronLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  camera: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  gamepad: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>`,
  dumbbell: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6.5 6.5l11 11"/><path d="M21 21l-1-1"/><path d="M3 3l1 1"/><path d="M18 22l4-4"/><path d="M2 6l4-4"/><path d="M3 10l7-7"/><path d="M14 21l7-7"/></svg>`,
  music: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  palette: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  plane: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  utensils: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  users: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  briefcase: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  lightbulb: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  star: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  party: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11v0c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98v0C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg>`,
  apple: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z"/></svg>`,
  google: `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`,
  dots: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`,
  syncCal: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M17 16l-2 2 2 2"/><path d="M15 18h4a2 2 0 0 0 0-4h-1"/></svg>`
};

function defaultState() {
  return {
    isLoggedIn: false,
    onboardingDone: false,
    onboardingStep: 1,
    screen: "login", // login | onboarding | home | calendar | event-detail | set-reminder | reminder-saved | reminders | profile
    previousScreen: "home",
    selectedEventId: "design-networking-night",
    editingReminderId: null,
    lastSavedReminder: null,
    searchQuery: "",
    activeCategory: "All",
    calendarView: "Monthly", // Daily | Weekly | Monthly
    calendarYear: 2026,
    calendarMonth: 11, // 0-indexed: 11 = December
    selectedDateISO: "2026-12-08",
    calendarSeed: Math.floor(Math.random() * 1000000000),
    user: {
      fullName: "",
      email: "",
      studentId: "",
      subtitle: "Humber College Student",
      program: "",
      hobbies: [],
      interests: [],
      volunteer: "Yes, definitely",
      eventTypes: [],
      campusFrequency: "Daily (4–5 days per week)",
      notificationsEnabled: true,
      emailDigest: true,
      defaultCampus: "All Campuses"
    },
    calendarEventIds: [],
    reminders: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw = localStorage.getItem("humber_inform_state_v1");
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        const base = defaultState();
        return {
          ...base,
          isLoggedIn: Boolean(legacy.isLoggedIn),
          onboardingDone: Boolean(legacy.onboardingDone),
          screen: legacy.isLoggedIn ? (legacy.onboardingDone ? "home" : "onboarding") : "login",
          user: { ...base.user, ...(legacy.user || {}) },
          calendarEventIds: [],
          reminders: []
        };
      }
      return defaultState();
    }
    const parsed = JSON.parse(raw);
    const base = defaultState();
    const merged = {
      ...base,
      ...parsed,
      calendarSeed: typeof parsed.calendarSeed === "number" ? parsed.calendarSeed : base.calendarSeed,
      user: { ...base.user, ...(parsed.user || {}) }
    };
    if (typeof parsed.calendarSeed !== "number") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore storage quota issues
      }
    }
    return merged;
  } catch {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "HC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function showToast(message) {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3200);
}

function navigate(screen, opts = {}) {
  if (opts.rememberBack !== false && state.screen !== screen) {
    state.previousScreen = state.screen;
  }
  if (opts.eventId) state.selectedEventId = opts.eventId;
  if ("editingReminderId" in opts) state.editingReminderId = opts.editingReminderId;
  state.screen = screen;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedInt) {
  let s = seedInt >>> 0;
  return function next() {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DUE_TIME_PRESETS = {
  Assignment: [
    { label: "11:59 PM", start24: "23:00", end24: "23:59" },
    { label: "11:59 PM", start24: "23:00", end24: "23:59" },
    { label: "11:59 PM", start24: "23:00", end24: "23:59" },
    { label: "5:00 PM", start24: "16:00", end24: "17:00" },
    { label: "8:00 PM", start24: "19:00", end24: "20:00" }
  ],
  Quiz: [
    { label: "11:59 PM", start24: "23:00", end24: "23:59" },
    { label: "11:30 PM", start24: "22:30", end24: "23:30" },
    { label: "6:00 PM", start24: "17:00", end24: "18:00" },
    { label: "4:00 PM", start24: "15:00", end24: "16:00" },
    { label: "9:00 PM", start24: "20:00", end24: "21:00" }
  ]
};

function getProgramDeadlinesForMonth(program, year, month) {
  const seedBase = state.calendarSeed || 424242;
  const monthRng = createRng(hashString(`${seedBase}:${year}-${month}`));
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Keep December 2026 deadlines upcoming relative to Dec 8, 2026
  const startDay = year === 2026 && month === 11 ? 8 : 1;
  const endDay = year === 2026 && month === 11 ? 30 : daysInMonth;

  const preferredDays = [];
  const fallbackDays = [];
  for (let d = startDay; d <= endDay; d++) {
    if (year === 2026 && month === 11 && d === 25) continue;
    const dow = new Date(year, month, d).getDay();
    if (dow !== 6) {
      preferredDays.push(d);
    } else {
      fallbackDays.push(d);
    }
  }

  const count = 4 + Math.floor(monthRng() * 4); // 4 to 7 due dates per month
  const dayPool = preferredDays.length >= count ? preferredDays : [...preferredDays, ...fallbackDays];
  const pickedDays = shuffleWithRng(dayPool, monthRng)
    .slice(0, count)
    .sort((a, b) => a - b);

  // Build slot types (guarantee a mix of assignments & quizzes)
  const slotIsQuiz = pickedDays.map((_, i) => {
    if (i === 0) return false;
    if (i === 1) return true;
    return monthRng() < 0.42;
  });
  const shuffledTypes = shuffleWithRng(slotIsQuiz, monthRng);

  const slotTimes = pickedDays.map((_, i) => {
    const typeKey = shuffledTypes[i] ? "Quiz" : "Assignment";
    const options = DUE_TIME_PRESETS[typeKey];
    return options[Math.floor(monthRng() * options.length)];
  });

  // Program-specific pool & rotation
  const pool = PROGRAM_COURSEWORK[program] || PROGRAM_COURSEWORK._default;
  const progRng = createRng(hashString(`${seedBase}:prog:${program || "general"}`));
  const shuffledAssignments = shuffleWithRng(pool.assignments, progRng);
  const shuffledQuizzes = shuffleWithRng(pool.quizzes, progRng);
  const shuffledCourses = shuffleWithRng(pool.courseCodes, progRng);

  const absMonth = year * 12 + month;
  const assignOffset = ((absMonth * 3) % shuffledAssignments.length + shuffledAssignments.length) % shuffledAssignments.length;
  const quizOffset = ((absMonth * 2) % shuffledQuizzes.length + shuffledQuizzes.length) % shuffledQuizzes.length;
  const courseOffset = ((absMonth * 2) % shuffledCourses.length + shuffledCourses.length) % shuffledCourses.length;

  let assignUsed = 0;
  let quizUsed = 0;
  const mm = String(month + 1).padStart(2, "0");

  return pickedDays.map((day, idx) => {
    const isQuiz = shuffledTypes[idx];
    const dd = String(day).padStart(2, "0");
    const iso = `${year}-${mm}-${dd}`;
    const dateObj = new Date(year, month, day, 12, 0, 0);
    const dateDisplay = dateObj.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
    const monthDayLabel = dateObj.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric"
    });
    const shortMonthDay = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });

    let title;
    if (isQuiz) {
      title = shuffledQuizzes[(quizOffset + quizUsed) % shuffledQuizzes.length];
      quizUsed += 1;
    } else {
      title = shuffledAssignments[(assignOffset + assignUsed) % shuffledAssignments.length];
      assignUsed += 1;
    }

    const courseCode = shuffledCourses[(courseOffset + idx) % shuffledCourses.length];
    const dueTime = slotTimes[idx];
    const progLabel = program || "General Studies";

    return {
      id: `due-${year}-${mm}-${idx}`,
      isAssignment: true,
      itemType: isQuiz ? "Quiz" : "Assignment",
      courseCode,
      program: progLabel,
      title,
      category: isQuiz ? "Quiz" : "Assignment",
      badge: isQuiz ? "QUIZ DUE" : "ASSIGNMENT DUE",
      dateISO: iso,
      dateDisplay,
      shortMonthDay,
      shortDate: `${monthDayLabel} · Due ${dueTime.label}`,
      timeRange: `Due at ${dueTime.label}`,
      startTime24: dueTime.start24,
      endTime24: dueTime.end24,
      campus: `${courseCode} · ${pool.campus}`,
      image: "",
      description: isQuiz
        ? `Upcoming ${progLabel} quiz for ${courseCode}. Complete the online assessment on Blackboard before ${dueTime.label}.`
        : `Upcoming ${progLabel} assignment submission for ${courseCode}. Upload your deliverables to Blackboard before ${dueTime.label}.`,
      infoText: isQuiz
        ? `Timed assessment for ${courseCode} (${progLabel}). Ensure a stable internet connection before starting.`
        : `Submit final files via Blackboard under ${courseCode} (${progLabel}). Late penalties apply after ${dueTime.label}.`,
      tags: program ? [program] : []
    };
  });
}

function getEventById(id) {
  if (typeof id === "string" && id.startsWith("due-")) {
    const match = /^due-(\d{4})-(\d{2})-(\d+)$/.exec(id);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]) - 1;
      const idx = Number(match[3]);
      const list = getProgramDeadlinesForMonth(state.user.program, year, month);
      if (list[idx]) return list[idx];
      if (list.length > 0) return list[0];
    }
  }
  return EVENTS.find((e) => e.id === id) || EVENTS[0];
}

function scoreEventForUser(ev) {
  const userTags = new Set([
    state.user.program,
    ...state.user.hobbies,
    ...state.user.interests,
    ...state.user.eventTypes
  ].filter(Boolean));
  let score = 0;
  ev.tags.forEach((t) => {
    if (userTags.has(t)) score += 1;
  });
  return score;
}

function formatReminderLabel(rem) {
  if (rem.preset === "custom") {
    return `${rem.customValue} ${rem.customUnit} before`;
  }
  return rem.preset;
}

function formatRepeatLabel(rem) {
  if (!rem || !rem.repeat || rem.repeat === "Do not repeat") return "";
  if (rem.repeat === "Custom") {
    return `Every ${rem.repeatCustomValue || "1"} ${rem.repeatCustomUnit || "week(s)"}`;
  }
  return rem.repeat;
}

function openModal(title, bodyHtml) {
  const modalRoot = document.getElementById("modal-root");
  modalRoot.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h3>${escapeHTML(title)}</h3>
        <button type="button" class="modal-close" aria-label="Close modal" id="modal-close-btn">✕</button>
      </div>
      <div id="modal-body">${bodyHtml}</div>
    </div>
  `;
  modalRoot.classList.remove("hidden");
  document.getElementById("modal-close-btn").onclick = closeModal;
  modalRoot.onclick = (e) => {
    if (e.target === modalRoot) closeModal();
  };
}

function closeModal() {
  const modalRoot = document.getElementById("modal-root");
  modalRoot.classList.add("hidden");
  modalRoot.innerHTML = "";
}

/* ICS File Download Helper */
function downloadICS(eventsList, filename = "humber-inform-events.ics") {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Humber Inform//Campus Events//EN"
  ];
  eventsList.forEach((ev) => {
    const dt = ev.dateISO.replace(/-/g, "");
    const start = ev.startTime24.replace(":", "") + "00";
    const end = ev.endTime24.replace(":", "") + "00";
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${ev.id}@humberinform.ca`);
    lines.push(`DTSTART:${dt}T${start}`);
    lines.push(`DTEND:${dt}T${end}`);
    lines.push(`SUMMARY:${ev.title}`);
    lines.push(`LOCATION:${ev.campus}`);
    lines.push(`DESCRIPTION:${ev.description}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function buildGoogleCalendarUrl(ev) {
  const dt = ev.dateISO.replace(/-/g, "");
  const start = `${dt}T${ev.startTime24.replace(":", "")}00`;
  const end = `${dt}T${ev.endTime24.replace(":", "")}00`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${start}/${end}`,
    details: ev.description,
    location: ev.campus
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/* Top Nav Renderer */
function renderTopNav() {
  const nav = document.getElementById("top-nav");
  if (!state.isLoggedIn || state.screen === "login" || state.screen === "onboarding") {
    nav.classList.add("hidden");
    nav.innerHTML = "";
    return;
  }

  nav.classList.remove("hidden");
  const reminderCount = state.reminders.length;
  const initials = getInitials(state.user.fullName);
  const firstName = (state.user.fullName || "Student").split(" ")[0];

  nav.innerHTML = `
    <div class="top-nav-inner">
      <button type="button" class="brand-link" id="nav-brand-home">
        <span class="brand-badge">${ICONS.cap}</span>
        <span class="brand-text-wrap">
          <span class="brand-title">Humber Inform</span>
          <span class="brand-sub">Stay informed. Stay involved.</span>
        </span>
      </button>

      <nav class="nav-actions">
        <button type="button" class="nav-btn ${state.screen === "home" || state.screen === "event-detail" ? "active" : ""}" data-nav="home" title="Upcoming Events">
          ${ICONS.search}
          <span class="nav-label">Events</span>
        </button>
        <button type="button" class="nav-btn ${state.screen === "calendar" ? "active" : ""}" data-nav="calendar" title="Calendar">
          ${ICONS.calendar}
          <span class="nav-label">Calendar</span>
        </button>
        <button type="button" class="nav-btn ${state.screen === "reminders" || state.screen === "set-reminder" || state.screen === "reminder-saved" ? "active" : ""}" data-nav="reminders" title="My Reminders">
          ${ICONS.bell}
          <span class="nav-label">Reminders</span>
          ${reminderCount > 0 ? `<span class="nav-badge">${reminderCount}</span>` : ""}
        </button>
        <button type="button" class="nav-btn ${state.screen === "profile" ? "active" : ""}" data-nav="profile" title="My Profile">
          <span class="nav-avatar">${escapeHTML(initials)}</span>
          <span class="nav-label">${escapeHTML(firstName)}</span>
        </button>
      </nav>
    </div>
  `;

  document.getElementById("nav-brand-home").onclick = () => navigate("home");
  nav.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.onclick = () => navigate(btn.dataset.nav);
  });
}

/* Screen 1: Login */
function renderLoginScreen(container) {
  container.innerHTML = `
    <div class="page-container auth-container">
      <div class="auth-card">
        <div class="auth-logo-wrap">
          <div class="brand-badge lg">${ICONS.capLg}</div>
        </div>
        <h1 class="auth-title">Humber Inform</h1>
        <p class="auth-subtitle">Stay informed. Stay involved.</p>

        <div class="welcome-box">
          <h2>Welcome to Humber Inform</h2>
          <p>Get personalized updates, reminders, and opportunities all in one place!</p>
        </div>

        <div class="divider-label">Log in with</div>

        <button type="button" class="blackboard-btn" id="open-bb-login">
          <span class="bb-left">
            <span class="bb-brand-row">
              <span>Blackboard<sup style="font-size:0.55em; vertical-align:baseline; margin-left:1px;">®</sup></span>
              <svg width="26" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true" style="margin-top:-6px;">
                <defs>
                  <linearGradient id="anthology-green" x1="2" y1="18" x2="15" y2="2" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#38D46A"/>
                    <stop offset="100%" stop-color="#0EA5A4"/>
                  </linearGradient>
                  <linearGradient id="anthology-blue" x1="12" y1="2" x2="26" y2="19" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#0080FF"/>
                    <stop offset="100%" stop-color="#0044CC"/>
                  </linearGradient>
                </defs>
                <path d="M10.5 2L2 19h5.8l5.7-11.2L10.5 2z" fill="url(#anthology-green)"/>
                <path d="M10.5 2h6.2L26 19h-6.2L13.5 7.8 10.5 2z" fill="url(#anthology-blue)"/>
              </svg>
            </span>
            <span class="bb-sub">by Anthology</span>
          </span>
          <span class="bb-arrow">${ICONS.arrowRight}</span>
        </button>

        <p class="auth-footer-note">Sign in with your Humber credentials to sync your profile and personalized feed.</p>
      </div>
    </div>
  `;

  document.getElementById("open-bb-login").onclick = openBlackboardLoginModal;
}

function openBlackboardLoginModal() {
  openModal(
    "Sign in with Blackboard by Anthology",
    `
      <p style="margin:0 0 16px; color:var(--text-muted); font-size:0.93rem;">
        Enter your Humber student details below. Your name and login info will personalize your Humber Inform profile.
      </p>
      <form id="bb-login-form" autocomplete="off">
        <div class="form-group">
          <label class="form-label" for="login-fullname">Full Name *</label>
          <input id="login-fullname" name="bb_full_name" class="form-input" type="text" placeholder="e.g., Alex Chen" value="" autocomplete="off" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="login-email">Humber Email or Student ID</label>
          <input id="login-email" name="bb_credential" class="form-input" type="text" placeholder="e.g., alex.chen@humber.ca or N01234567" value="" autocomplete="off" />
        </div>
        <div id="bb-login-error" class="form-error hidden" style="margin-bottom:12px;"></div>
        <button type="submit" class="btn btn-primary btn-block">Continue to Humber Inform</button>
      </form>
    `
  );

  const form = document.getElementById("bb-login-form");
  const nameInput = document.getElementById("login-fullname");
  const emailInput = document.getElementById("login-email");
  const errorBox = document.getElementById("bb-login-error");

  nameInput.focus();

  form.onsubmit = (e) => {
    e.preventDefault();
    const fullName = nameInput.value.trim();
    const credential = emailInput.value.trim();

    if (!fullName) {
      errorBox.textContent = "Please enter your full name to continue.";
      errorBox.classList.remove("hidden");
      return;
    }

    state.user.fullName = fullName;
    if (credential.includes("@")) {
      state.user.email = credential;
      state.user.studentId = "";
    } else if (credential) {
      state.user.studentId = credential.toUpperCase();
      state.user.email = `${fullName.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@humber.ca`;
    } else {
      state.user.email = `${fullName.toLowerCase().replace(/[^a-z0-9]+/g, ".")}@humber.ca`;
      state.user.studentId = "";
    }

    state.isLoggedIn = true;
    state.onboardingDone = false;
    state.onboardingStep = 1;
    state.user.program = "";
    state.user.hobbies = [];
    state.user.interests = [];
    state.user.volunteer = "Yes, definitely";
    state.user.eventTypes = [];
    state.user.campusFrequency = "Daily (4–5 days per week)";
    closeModal();

    navigate("onboarding", { rememberBack: false });
    showToast(`Welcome, ${fullName}!`);
  };
}

/* Screen 2: Onboarding (7 Steps) */
function renderOnboardingScreen(container) {
  const step = state.onboardingStep;
  const total = 7;

  const dotsHtml = Array.from({ length: total }, (_, idx) => {
    const num = idx + 1;
    const cls = num < step ? "done" : num === step ? "active" : "";
    return `<span class="step-dot ${cls}" aria-label="Step ${num}"></span>`;
  }).join("");

  let bodyHtml = "";
  if (step === 1) {
    bodyHtml = `
      <h2>What program are you in?</h2>
      <p class="step-hint">Select your current program at Humber.</p>
      <select id="onb-program" class="form-select">
        <option value="">Select your program</option>
        ${PROGRAMS.map(
      (p) => `<option value="${escapeHTML(p)}" ${state.user.program === p ? "selected" : ""}>${escapeHTML(p)}</option>`
    ).join("")}
      </select>
    `;
  } else if (step === 2) {
    bodyHtml = renderMultiChipStep(
      "What are your hobbies?",
      "Select all that apply.",
      HOBBIES_OPTIONS,
      state.user.hobbies,
      "hobbies"
    );
  } else if (step === 3) {
    bodyHtml = renderMultiChipStep(
      "What are you interested in?",
      "Select all that apply.",
      INTEREST_OPTIONS,
      state.user.interests,
      "interests"
    );
  } else if (step === 4) {
    bodyHtml = `
      <h2>Are you looking for volunteer opportunities?</h2>
      <p class="step-hint">We can show you relevant volunteer roles and community opportunities.</p>
      <div class="radio-stack">
        ${VOLUNTEER_OPTIONS.map(
      (opt) => `
            <button type="button" class="radio-card ${state.user.volunteer === opt ? "selected" : ""}" data-radio-field="volunteer" data-value="${escapeHTML(opt)}">
              <span class="radio-circle"></span>
              <span>${escapeHTML(opt)}</span>
            </button>
          `
    ).join("")}
      </div>
    `;
  } else if (step === 5) {
    bodyHtml = renderMultiChipStep(
      "What type of events interest you?",
      "Select all that apply.",
      EVENT_TYPE_OPTIONS,
      state.user.eventTypes,
      "eventTypes"
    );
  } else if (step === 6) {
    bodyHtml = `
      <h2>How often would you say you attend campus?</h2>
      <p class="step-hint">This helps us show you the most relevant events and opportunities.</p>
      <div class="radio-stack">
        ${CAMPUS_FREQUENCY_OPTIONS.map(
      (opt) => `
            <button type="button" class="radio-card ${state.user.campusFrequency === opt ? "selected" : ""}" data-radio-field="campusFrequency" data-value="${escapeHTML(opt)}">
              <span class="radio-circle"></span>
              <span>${escapeHTML(opt)}</span>
            </button>
          `
    ).join("")}
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="all-set-box">
        <div class="all-set-icon">${ICONS.party}</div>
        <h2>You're all set!</h2>
        <p class="step-hint" style="margin-bottom:0;">
          Thanks, ${escapeHTML(state.user.fullName.split(" ")[0] || "student")}! We'll personalize your events, reminders and opportunities based on your interests.
        </p>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-container narrow" style="padding-top:36px;">
      <div class="onboarding-card">
        <div class="onboarding-header">
          <div style="display:flex; justify-content:center;">
            <span class="brand-badge lg">${ICONS.capLg}</span>
          </div>
          <h1>Humber Inform</h1>
          <p>Let's personalize your experience.</p>
          <div class="stepper-dots">${dotsHtml}</div>
          <div class="step-counter">Step ${step} of ${total}</div>
        </div>

        <div class="onboarding-body">
          ${bodyHtml}
        </div>

        <div class="onboarding-actions">
          ${step > 1 && step < 7
      ? `<button type="button" class="btn btn-secondary" id="onb-back">${ICONS.arrowLeft} Back</button>`
      : ""
    }
          ${step < 7
      ? `<button type="button" class="btn btn-primary" id="onb-next">Next ${ICONS.arrowRight}</button>`
      : `<button type="button" class="btn btn-yellow" id="onb-finish">Get Started ${ICONS.arrowRight}</button>`
    }
        </div>

        ${step < 7
      ? `<div class="skip-wrap"><button type="button" class="btn btn-ghost btn-sm" id="onb-skip">Skip for now</button></div>`
      : ""
    }
      </div>
    </div>
  `;

  // Bind step handlers
  const progSelect = document.getElementById("onb-program");
  if (progSelect) {
    progSelect.onchange = () => {
      state.user.program = progSelect.value;
      saveState();
    };
  }

  container.querySelectorAll("[data-chip-field]").forEach((btn) => {
    btn.onclick = () => {
      const field = btn.dataset.chipField;
      const val = btn.dataset.value;
      const list = state.user[field] || [];
      if (list.includes(val)) {
        state.user[field] = list.filter((item) => item !== val);
      } else {
        state.user[field] = [...list, val];
      }
      saveState();
      render();
    };
  });

  const addOtherBtn = document.getElementById("onb-add-other");
  if (addOtherBtn) {
    addOtherBtn.onclick = () => {
      const field = addOtherBtn.dataset.otherField;
      openModal(
        "Add Custom Option",
        `
          <form id="custom-chip-form">
            <div class="form-group">
              <label class="form-label" for="custom-chip-input">Enter your choice</label>
              <input id="custom-chip-input" class="form-input" type="text" placeholder="Type here..." required />
            </div>
            <button type="submit" class="btn btn-primary btn-block">Add</button>
          </form>
        `
      );
      document.getElementById("custom-chip-input").focus();
      document.getElementById("custom-chip-form").onsubmit = (e) => {
        e.preventDefault();
        const customVal = document.getElementById("custom-chip-input").value.trim();
        if (customVal && !state.user[field].includes(customVal)) {
          state.user[field].push(customVal);
          saveState();
        }
        closeModal();
        render();
      };
    };
  }

  container.querySelectorAll("[data-radio-field]").forEach((btn) => {
    btn.onclick = () => {
      state.user[btn.dataset.radioField] = btn.dataset.value;
      saveState();
      render();
    };
  });

  const backBtn = document.getElementById("onb-back");
  if (backBtn) {
    backBtn.onclick = () => {
      state.onboardingStep = Math.max(1, state.onboardingStep - 1);
      saveState();
      render();
    };
  }

  const nextBtn = document.getElementById("onb-next");
  if (nextBtn) {
    nextBtn.onclick = () => {
      state.onboardingStep = Math.min(7, state.onboardingStep + 1);
      saveState();
      render();
    };
  }

  const skipBtn = document.getElementById("onb-skip");
  if (skipBtn) {
    skipBtn.onclick = () => {
      state.onboardingDone = true;
      navigate("home", { rememberBack: false });
    };
  }

  const finishBtn = document.getElementById("onb-finish");
  if (finishBtn) {
    finishBtn.onclick = () => {
      state.onboardingDone = true;
      navigate("home", { rememberBack: false });
      showToast("Personalization saved!");
    };
  }
}

function renderMultiChipStep(title, hint, options, selectedList, fieldName) {
  const optionLabels = new Set(options.map((o) => o.label));
  const customItems = (selectedList || []).filter((val) => !optionLabels.has(val));

  return `
    <h2>${escapeHTML(title)}</h2>
    <p class="step-hint">${escapeHTML(hint)}</p>
    <div class="chip-grid">
      ${options
      .map((opt) => {
        const isSelected = (selectedList || []).includes(opt.label);
        return `
            <button type="button" class="choice-chip ${isSelected ? "selected" : ""}" data-chip-field="${fieldName}" data-value="${escapeHTML(opt.label)}">
              <span class="chip-icon">${ICONS[opt.icon] || ICONS.star}</span>
              <span>${escapeHTML(opt.label)}</span>
            </button>
          `;
      })
      .join("")}
      ${customItems
      .map(
        (custom) => `
            <button type="button" class="choice-chip selected" data-chip-field="${fieldName}" data-value="${escapeHTML(custom)}">
              <span class="chip-icon">${ICONS.star}</span>
              <span>${escapeHTML(custom)}</span>
            </button>
          `
      )
      .join("")}
      <button type="button" class="choice-chip" id="onb-add-other" data-other-field="${fieldName}">
        <span class="chip-icon">+</span>
        <span>Other</span>
      </button>
    </div>
  `;
}

/* Screen 3: Upcoming Events (Home) */
function renderHomeScreen(container) {
  const categories = ["All", "Program", "Campus", "Clubs", "Sports"];
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = EVENTS.filter((ev) => {
    const matchesCat = state.activeCategory === "All" || ev.category === state.activeCategory;
    const matchesQuery =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.campus.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  // Sort by user preference match, keeping Design Networking & Photography Club highlighted near top
  const sorted = [...filtered].sort((a, b) => scoreEventForUser(b) - scoreEventForUser(a));
  const recommended = sorted.slice(0, 3);
  const moreEvents = sorted.slice(3);

  container.innerHTML = `
    <div class="page-container">
      <div class="hero-banner">
        <div>
          <span class="hero-pill">Humber College · Fall/Winter 2026</span>
          <h1>Upcoming Events</h1>
          <p>Discover what's happening at Humber${state.user.program ? ` for ${escapeHTML(state.user.program)}` : ""}.</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-yellow" id="home-open-cal">${ICONS.calendar} View Calendar</button>
          <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.12); color:#fff; border-color:rgba(255,255,255,0.35);" id="home-open-rem">${ICONS.bell} My Reminders (${state.reminders.length})</button>
        </div>
      </div>

      <div class="search-filter-bar">
        <div class="search-box">
          ${ICONS.search}
          <input id="event-search-input" class="search-input" type="search" placeholder="Search events..." value="${escapeHTML(state.searchQuery)}" />
        </div>
        <div class="filter-pills">
          ${categories
      .map(
        (cat) => `
                <button type="button" class="filter-pill ${state.activeCategory === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>
              `
      )
      .join("")}
        </div>
      </div>

      ${sorted.length === 0
      ? `
            <div class="empty-state">
              <h3>No matching events found</h3>
              <p>Try clearing your search or choosing another category filter.</p>
              <button type="button" class="btn btn-primary" id="clear-filters-btn">Reset Filters</button>
            </div>
          `
      : `
            <div class="section-header">
              <h2 class="section-title">Recommended for you</h2>
              <span class="section-subtitle">${sorted.length} event${sorted.length === 1 ? "" : "s"} found</span>
            </div>
            <div class="events-grid">
              ${recommended.map((ev) => renderEventCard(ev, scoreEventForUser(ev) > 0)).join("")}
            </div>

            ${moreEvents.length > 0
        ? `
                  <div class="section-header">
                    <h2 class="section-title">More at Humber</h2>
                    <span class="section-subtitle">Explore across North &amp; Lakeshore</span>
                  </div>
                  <div class="events-grid">
                    ${moreEvents.map((ev) => renderEventCard(ev, false)).join("")}
                  </div>
                `
        : ""
      }
          `
    }
    </div>
  `;

  document.getElementById("home-open-cal").onclick = () => navigate("calendar");
  document.getElementById("home-open-rem").onclick = () => navigate("reminders");

  const searchInput = document.getElementById("event-search-input");
  searchInput.oninput = (e) => {
    state.searchQuery = e.target.value;
    saveState();
    render();
    const refocused = document.getElementById("event-search-input");
    if (refocused) {
      refocused.focus();
      refocused.setSelectionRange(refocused.value.length, refocused.value.length);
    }
  };

  container.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.onclick = () => {
      state.activeCategory = btn.dataset.cat;
      saveState();
      render();
    };
  });

  const clearBtn = document.getElementById("clear-filters-btn");
  if (clearBtn) {
    clearBtn.onclick = () => {
      state.searchQuery = "";
      state.activeCategory = "All";
      saveState();
      render();
    };
  }

  container.querySelectorAll("[data-event-id]").forEach((el) => {
    el.onclick = () => navigate("event-detail", { eventId: el.dataset.eventId });
  });
}

function renderEventCard(ev, isRecommended) {
  return `
    <article class="event-card">
      <div class="event-card-img-wrap">
        <img class="event-card-img" src="${escapeHTML(ev.image)}" alt="${escapeHTML(ev.title)}" />
        ${isRecommended ? `<span class="event-match-tag">Recommended</span>` : ""}
      </div>
      <div class="event-card-body">
        <span class="category-badge">${escapeHTML(ev.badge)}</span>
        <h3 class="event-card-title">${escapeHTML(ev.title)}</h3>
        <div class="event-card-meta">
          <div>${escapeHTML(ev.shortDate)}</div>
          <div>${escapeHTML(ev.campus)}</div>
        </div>
        <div class="event-card-footer">
          <button type="button" class="view-details-link" data-event-id="${ev.id}">
            View details ${ICONS.arrowRight}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCalendarItemCard(ev) {
  const typeClass = ev.isAssignment
    ? ev.itemType === "Quiz"
      ? "is-quiz"
      : "is-assignment"
    : "";
  const badgeClass = ev.isAssignment
    ? ev.itemType === "Quiz"
      ? "badge-quiz"
      : "badge-assignment"
    : "";
  return `
    <div class="mini-event-item ${typeClass}">
      <span class="category-badge ${badgeClass}">${escapeHTML(ev.badge)}</span>
      <h4>${escapeHTML(ev.title)}</h4>
      <p>${escapeHTML(ev.timeRange)} · ${escapeHTML(ev.campus)}</p>
      ${ev.isAssignment
      ? `<div class="cal-item-status deadline-status">${escapeHTML(ev.program)}</div>`
      : `<div class="cal-item-status saved-status">✓ Saved to My Calendar</div>`
    }
      <div class="mini-event-actions">
        <button type="button" class="btn btn-primary btn-sm" data-event-id="${ev.id}">View details ${ICONS.arrowRight}</button>
        ${ev.isAssignment
      ? `<button type="button" class="btn btn-outline btn-sm" data-set-rem-id="${ev.id}">${ICONS.bell} Remind</button>`
      : ""
    }
      </div>
    </div>
  `;
}

/* Screen 4: Calendar */
function renderCalendarScreen(container) {
  const year = state.calendarYear;
  const month = state.calendarMonth; // 0-indexed
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthTitle = `${monthNames[month]} ${year}`;
  const savedCalendarEvents = EVENTS.filter((ev) => state.calendarEventIds.includes(ev.id));
  const monthDeadlines = getProgramDeadlinesForMonth(state.user.program, year, month);

  const deadlineMap = new Map();
  monthDeadlines.forEach((d) => deadlineMap.set(d.id, d));

  // Ensure Weekly view also captures deadlines when a week spans across month boundaries
  if (state.calendarView === "Weekly") {
    const base = new Date(`${state.selectedDateISO}T12:00:00`);
    const sunday = new Date(base);
    sunday.setDate(base.getDate() - base.getDay());
    for (let i = 0; i < 7; i++) {
      const wd = new Date(sunday);
      wd.setDate(sunday.getDate() + i);
      const wy = wd.getFullYear();
      const wm = wd.getMonth();
      if (wy !== year || wm !== month) {
        getProgramDeadlinesForMonth(state.user.program, wy, wm).forEach((d) => {
          deadlineMap.set(d.id, d);
        });
      }
    }
  }

  const eventsByDate = {};
  [...savedCalendarEvents, ...deadlineMap.values()].forEach((ev) => {
    if (!eventsByDate[ev.dateISO]) eventsByDate[ev.dateISO] = [];
    eventsByDate[ev.dateISO].push(ev);
  });

  const selectedDayEvents = eventsByDate[state.selectedDateISO] || [];
  const selectedDateObj = new Date(`${state.selectedDateISO}T12:00:00`);
  const selectedFormatted = selectedDateObj.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  let calendarViewHtml = "";
  if (state.calendarView === "Monthly") {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(`<div class="cal-cell empty"></div>`);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      const iso = `${year}-${mm}-${dd}`;
      const dayEvents = eventsByDate[iso] || [];
      const isSelected = state.selectedDateISO === iso;
      cells.push(`
        <button type="button" class="cal-cell ${isSelected ? "selected" : ""}" data-cal-date="${iso}">
          <span>${d}</span>
          ${dayEvents.length > 0
          ? `<span class="cal-dot-row">${dayEvents
            .map((ev) => {
              const dotClass = ev.isAssignment
                ? ev.itemType === "Quiz"
                  ? "quiz"
                  : "assignment"
                : "";
              return `<span class="cal-dot ${dotClass}" title="${escapeHTML(ev.title)}"></span>`;
            })
            .join("")}</span>`
          : ""
        }
        </button>
      `);
    }
    const trailing = (7 - (cells.length % 7)) % 7;
    for (let i = 0; i < trailing; i++) {
      cells.push(`<div class="cal-cell empty"></div>`);
    }

    calendarViewHtml = `
      <div class="calendar-weekdays">
        <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
      </div>
      <div class="calendar-grid">${cells.join("")}</div>
    `;
  } else if (state.calendarView === "Weekly") {
    const base = new Date(`${state.selectedDateISO}T12:00:00`);
    const sunday = new Date(base);
    sunday.setDate(base.getDate() - base.getDay());
    const cols = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const dayEvents = eventsByDate[iso] || [];
      const isSelected = state.selectedDateISO === iso;
      cols.push(`
        <div class="week-day-col ${isSelected ? "selected" : ""}" data-cal-date="${iso}">
          <div style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">${d.toLocaleDateString("en-US", { weekday: "short" })}</div>
          <div class="week-day-num">${d.getDate()}</div>
          ${dayEvents
          .map((ev) => {
            const chipClass = ev.isAssignment
              ? ev.itemType === "Quiz"
                ? "quiz"
                : "assignment"
              : "";
            return `<span class="week-chip ${chipClass}" title="${escapeHTML(ev.title)}">${escapeHTML(ev.title)}</span>`;
          })
          .join("")}
        </div>
      `);
    }
    calendarViewHtml = `<div class="week-grid">${cols.join("")}</div>`;
  } else {
    // Daily View
    calendarViewHtml = `
      <div style="padding:10px 4px;">
        <p style="margin:0 0 14px; color:var(--text-muted); font-weight:600;">Schedule for ${escapeHTML(selectedFormatted)}</p>
        ${selectedDayEvents.length === 0
        ? `<p style="color:var(--text-light);">No events or deadlines on your calendar for this day yet. Add an event from the Events tab or select a highlighted deadline.</p>`
        : selectedDayEvents.map((ev) => renderCalendarItemCard(ev)).join("")
      }
      </div>
    `;
  }

  const activeProgramLabel = state.user.program || "General Studies";

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header-block">
        <h1>Calendar</h1>
        <p>Browse upcoming events, program assignments, quizzes, and important dates.</p>
      </div>

      <div class="segmented-control" role="tablist">
        ${["Daily", "Weekly", "Monthly"]
      .map(
        (v) => `
              <button type="button" class="seg-btn ${state.calendarView === v ? "active" : ""}" data-cal-view="${v}">${v}</button>
            `
      )
      .join("")}
      </div>

      <div class="calendar-layout">
        <div class="calendar-card">
          <div class="calendar-nav">
            <button type="button" class="icon-circle-btn" id="cal-prev" aria-label="Previous month">${ICONS.chevronLeft}</button>
            <h2>${escapeHTML(monthTitle)}</h2>
            <button type="button" class="icon-circle-btn" id="cal-next" aria-label="Next month">${ICONS.chevronRight}</button>
          </div>
          <div class="calendar-legend-bar">
            <div class="calendar-program-pill">
              <span>Program: <strong>${escapeHTML(activeProgramLabel)}</strong></span>
              <button type="button" class="calendar-change-prog-btn" id="cal-change-program">Change</button>
            </div>
            <div class="calendar-legend">
              <span class="legend-item"><span class="cal-dot"></span> Event</span>
              <span class="legend-item"><span class="cal-dot assignment"></span> Assignment</span>
              <span class="legend-item"><span class="cal-dot quiz"></span> Quiz</span>
            </div>
          </div>
          ${calendarViewHtml}
        </div>

        <aside class="day-events-panel">
          <h3>${escapeHTML(selectedFormatted)}</h3>
          ${selectedDayEvents.length === 0
      ? `
                <p style="color:var(--text-muted); font-size:0.92rem; margin:0 0 14px;">
                  No events or deadlines scheduled for this date.
                </p>
                <button type="button" class="btn btn-primary btn-sm btn-block" id="cal-browse-events">
                  Browse Upcoming Events
                </button>
              `
      : selectedDayEvents.map((ev) => renderCalendarItemCard(ev)).join("")
    }

          <div class="upcoming-deadlines-section">
            <div class="upcoming-deadlines-header">
              <h4>${escapeHTML(monthNames[month])} Deadlines</h4>
              <span class="deadlines-count-pill">${monthDeadlines.length} due</span>
            </div>
            <div class="deadline-list">
              ${monthDeadlines
      .map((item) => {
        const isCurrent = item.dateISO === state.selectedDateISO;
        const typeCls = item.itemType === "Quiz" ? "quiz" : "assignment";
        return `
                    <button type="button" class="deadline-list-row ${isCurrent ? "active" : ""}" data-cal-date="${item.dateISO}">
                      <span class="deadline-date-chip ${typeCls}">${escapeHTML(item.shortMonthDay)}</span>
                      <span class="deadline-row-info">
                        <span class="deadline-row-title">${escapeHTML(item.title)}</span>
                        <span class="deadline-row-meta">${escapeHTML(item.courseCode)} · ${escapeHTML(item.itemType)} · ${escapeHTML(item.timeRange)}</span>
                      </span>
                    </button>
                  `;
      })
      .join("")}
            </div>
          </div>
        </aside>
      </div>

      <section class="sync-card">
        <div class="sync-header">
          <div class="sync-icon">${ICONS.syncCal}</div>
          <div>
            <h3>Sync Your Calendar</h3>
            <p>Keep your events and deadlines in sync with your favourite calendar.</p>
          </div>
        </div>
        <div class="sync-buttons">
          <button type="button" class="sync-btn" id="sync-apple">${ICONS.apple} Apple Calendar</button>
          <button type="button" class="sync-btn" id="sync-google">${ICONS.google} Google Calendar</button>
          <button type="button" class="sync-btn" id="sync-other">${ICONS.dots} Other</button>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll("[data-cal-view]").forEach((btn) => {
    btn.onclick = () => {
      state.calendarView = btn.dataset.calView;
      saveState();
      render();
    };
  });

  document.getElementById("cal-prev").onclick = () => {
    if (state.calendarMonth === 0) {
      state.calendarMonth = 11;
      state.calendarYear -= 1;
    } else {
      state.calendarMonth -= 1;
    }
    saveState();
    render();
  };

  document.getElementById("cal-next").onclick = () => {
    if (state.calendarMonth === 11) {
      state.calendarMonth = 0;
      state.calendarYear += 1;
    } else {
      state.calendarMonth += 1;
    }
    saveState();
    render();
  };

  const changeProgBtn = document.getElementById("cal-change-program");
  if (changeProgBtn) {
    changeProgBtn.onclick = openEditProfileModal;
  }

  container.querySelectorAll("[data-cal-date]").forEach((el) => {
    el.onclick = () => {
      state.selectedDateISO = el.dataset.calDate;
      saveState();
      render();
    };
  });

  const calBrowseBtn = document.getElementById("cal-browse-events");
  if (calBrowseBtn) {
    calBrowseBtn.onclick = () => navigate("home");
  }

  container.querySelectorAll("[data-event-id]").forEach((btn) => {
    btn.onclick = () => navigate("event-detail", { eventId: btn.dataset.eventId });
  });

  container.querySelectorAll("[data-set-rem-id]").forEach((btn) => {
    btn.onclick = () => navigate("set-reminder", { eventId: btn.dataset.setRemId, editingReminderId: null });
  });

  const syncableItems = [...savedCalendarEvents, ...monthDeadlines];

  document.getElementById("sync-apple").onclick = () => {
    if (syncableItems.length === 0) {
      showToast("Add an event to your calendar first before syncing.");
      return;
    }
    downloadICS(syncableItems, "humber-inform-apple-calendar.ics");
    showToast("Downloaded .ics file for Apple Calendar!");
  };

  document.getElementById("sync-google").onclick = () => {
    if (syncableItems.length === 0) {
      showToast("Add an event to your calendar first before syncing.");
      return;
    }
    const targetEv = selectedDayEvents[0] || syncableItems[0];
    window.open(buildGoogleCalendarUrl(targetEv), "_blank", "noopener");
    showToast(`Opened Google Calendar for ${targetEv.title}`);
  };

  document.getElementById("sync-other").onclick = () => {
    if (syncableItems.length === 0) {
      showToast("Add an event to your calendar first before syncing.");
      return;
    }
    openModal(
      "Sync with Other Calendar Apps",
      `
        <p style="margin:0 0 14px; color:var(--text-muted); font-size:0.94rem;">
          Download an industry-standard <strong>.ics</strong> calendar file compatible with Outlook, Thunderbird, Notion Calendar, and more.
        </p>
        <button type="button" class="btn btn-primary btn-block" id="download-other-ics">Download .ics Calendar File</button>
      `
    );
    document.getElementById("download-other-ics").onclick = () => {
      downloadICS(syncableItems, "humber-inform-events.ics");
      closeModal();
      showToast("Calendar .ics file downloaded!");
    };
  };
}

/* Screen 5: Event Details */
function renderEventDetailScreen(container) {
  const ev = getEventById(state.selectedEventId);
  const isInCalendar = ev.isAssignment || state.calendarEventIds.includes(ev.id);
  const badgeClass = ev.isAssignment
    ? ev.itemType === "Quiz"
      ? "badge-quiz"
      : "badge-assignment"
    : "";

  container.innerHTML = `
    <div class="page-container narrow">
      <div class="back-bar">
        <button type="button" class="back-btn" id="detail-back">${ICONS.arrowLeft} Back</button>
      </div>

      <article class="detail-card">
        ${ev.image
      ? `<img class="detail-banner" src="${escapeHTML(ev.image)}" alt="${escapeHTML(ev.title)}" />`
      : `<div class="detail-academic-banner ${ev.itemType === "Quiz" ? "is-quiz" : "is-assignment"}">
           <div class="detail-academic-course">${escapeHTML(ev.courseCode || "COURSEWORK")}</div>
           <div class="detail-academic-prog">${escapeHTML(ev.program || "Humber College")}</div>
         </div>`
    }
        <div class="detail-body">
          <span class="category-badge ${badgeClass}">${escapeHTML(ev.badge)}</span>
          <h1 class="detail-title">${escapeHTML(ev.title)}</h1>
          <p class="detail-desc">${escapeHTML(ev.description)}</p>

          <div class="meta-list">
            <div class="meta-row">
              <div class="meta-icon">${ICONS.calendar}</div>
              <div>
                <div class="meta-label">Date</div>
                <div class="meta-val">${escapeHTML(ev.dateDisplay)}</div>
              </div>
            </div>
            <div class="meta-row">
              <div class="meta-icon">${ICONS.clock}</div>
              <div>
                <div class="meta-label">${ev.isAssignment ? "Due Time" : "Time"}</div>
                <div class="meta-val">${escapeHTML(ev.timeRange)}</div>
              </div>
            </div>
            <div class="meta-row">
              <div class="meta-icon">${ICONS.pin}</div>
              <div>
                <div class="meta-label">${ev.isAssignment ? "Course & Platform" : "Location"}</div>
                <div class="meta-val">${escapeHTML(ev.campus)}</div>
              </div>
            </div>
          </div>

          <div class="info-callout">
            <h3>${ev.isAssignment ? "Submission details" : "Event information"}</h3>
            <p>${escapeHTML(ev.infoText)}</p>
          </div>

          <div class="detail-actions">
            <button type="button" class="btn btn-primary btn-block" id="btn-add-cal">
              ${ICONS.calendarPlus}
              <span>${ev.isAssignment ? "On Your Calendar ✓ (Download .ics)" : isInCalendar ? "Added to Calendar ✓ (Download .ics)" : "Add to Calendar"}</span>
            </button>
            <button type="button" class="btn btn-outline btn-block" id="btn-add-cal-rem">
              ${ICONS.bell}
              <span>${ev.isAssignment ? "Set a Deadline Reminder" : "Add to Calendar and Set a Reminder"}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;

  document.getElementById("detail-back").onclick = () => {
    const dest = state.previousScreen === "calendar" ? "calendar" : "home";
    navigate(dest);
  };

  document.getElementById("btn-add-cal").onclick = () => {
    if (!ev.isAssignment && !state.calendarEventIds.includes(ev.id)) {
      state.calendarEventIds.push(ev.id);
      saveState();
      showToast(`"${ev.title}" added to your Humber Inform calendar!`);
      render();
    } else {
      downloadICS([ev], `${ev.id}.ics`);
      showToast("Downloaded .ics invite!");
    }
  };

  document.getElementById("btn-add-cal-rem").onclick = () => {
    if (!ev.isAssignment && !state.calendarEventIds.includes(ev.id)) {
      state.calendarEventIds.push(ev.id);
      saveState();
    }
    navigate("set-reminder", { eventId: ev.id, editingReminderId: null });
  };
}

/* Screen 6: Set Your Reminder */
function renderSetReminderScreen(container) {
  const ev = getEventById(state.selectedEventId);
  const existing = state.editingReminderId
    ? state.reminders.find((r) => r.id === state.editingReminderId)
    : null;

  let formPreset = existing ? existing.preset : "2 hours before";
  let formCustomVal = existing ? existing.customValue : "1";
  let formCustomUnit = existing ? existing.customUnit : "hour(s)";
  let formRepeat = existing ? existing.repeat : "Do not repeat";
  let formRepeatCustomVal = existing ? existing.repeatCustomValue || "1" : "1";
  let formRepeatCustomUnit = existing ? existing.repeatCustomUnit || "week(s)" : "week(s)";
  let formPush = existing ? existing.pushEnabled : state.user.notificationsEnabled;

  function draw() {
    const presets = ["1 day before", "2 hours before", "30 minutes before", "custom"];

    container.innerHTML = `
      <div class="page-container narrow">
        <div class="back-bar">
          <button type="button" class="back-btn" id="rem-back">${ICONS.arrowLeft} Back</button>
        </div>

        <div class="reminder-panel">
          <div class="page-header-block" style="margin-bottom:18px;">
            <h1>${existing ? "Edit Your Reminder" : "Set Your Reminder"}</h1>
            <p>Choose when you'd like us to notify you.</p>
          </div>

          <div class="event-summary-box">
            <h3>${escapeHTML(ev.title)}</h3>
            <p>${escapeHTML(ev.shortDate)} · ${escapeHTML(ev.campus)}</p>
          </div>

          <p class="field-section-label">Remind me</p>
          <div class="reminder-radio-box">
            ${presets
        .map((p) => {
          const label = p === "custom" ? "Custom time" : p;
          const isSel = formPreset === p;
          return `
                  <button type="button" class="reminder-radio-row ${isSel ? "selected" : ""}" data-rem-preset="${p}">
                    <span>${label}</span>
                    <span class="radio-circle"></span>
                  </button>
                `;
        })
        .join("")}
            <div class="custom-time-row ${formPreset === "custom" ? "" : "hidden"}" id="custom-time-controls">
              <select id="custom-val" class="form-select">
                ${[1, 2, 3, 4, 5, 10, 15, 30, 45]
        .map((n) => `<option value="${n}" ${String(formCustomVal) === String(n) ? "selected" : ""}>${n}</option>`)
        .join("")}
              </select>
              <select id="custom-unit" class="form-select">
                ${["minute(s)", "hour(s)", "day(s)"]
        .map((u) => `<option value="${u}" ${formCustomUnit === u ? "selected" : ""}>${u}</option>`)
        .join("")}
              </select>
              <span style="color:var(--text-muted); font-size:0.92rem;">before the event</span>
            </div>
          </div>

          <p class="field-section-label">Repeat</p>
          <div style="margin-bottom:22px;">
            <select id="rem-repeat" class="form-select">
              ${["Do not repeat", "Daily", "Weekly", "Monthly", "Custom"]
        .map((r) => `<option value="${r}" ${formRepeat === r ? "selected" : ""}>${r}</option>`)
        .join("")}
            </select>
            <div class="custom-time-row ${formRepeat === "Custom" ? "" : "hidden"}" id="custom-repeat-controls" style="margin-top:10px; border:1.5px solid var(--border); border-radius:var(--radius-md);">
              <span style="color:var(--text-muted); font-size:0.92rem;">Every</span>
              <select id="custom-repeat-val" class="form-select">
                ${[1, 2, 3, 4, 5, 6, 7, 14]
        .map((n) => `<option value="${n}" ${String(formRepeatCustomVal) === String(n) ? "selected" : ""}>${n}</option>`)
        .join("")}
              </select>
              <select id="custom-repeat-unit" class="form-select">
                ${["day(s)", "week(s)", "month(s)"]
        .map((u) => `<option value="${u}" ${formRepeatCustomUnit === u ? "selected" : ""}>${u}</option>`)
        .join("")}
              </select>
            </div>
          </div>

          <p class="field-section-label">Notification preference</p>
          <div class="toggle-row">
            <div class="toggle-left">
              ${ICONS.bell}
              <span>Push notification</span>
            </div>
            <button type="button" class="toggle-pill ${formPush ? "on" : "off"}" id="rem-push-toggle">
              ${formPush ? "ON" : "OFF"}
            </button>
          </div>

          <button type="button" class="btn btn-primary btn-block" id="btn-save-reminder">
            ${existing ? "Update Reminder" : "Save Reminder"}
          </button>
        </div>
      </div>
    `;

    document.getElementById("rem-back").onclick = () => {
      navigate(existing ? "reminders" : "event-detail", { eventId: ev.id });
    };

    container.querySelectorAll("[data-rem-preset]").forEach((btn) => {
      btn.onclick = () => {
        formPreset = btn.dataset.remPreset;
        draw();
      };
    });

    const valSel = document.getElementById("custom-val");
    const unitSel = document.getElementById("custom-unit");
    if (valSel) valSel.onchange = () => (formCustomVal = valSel.value);
    if (unitSel) unitSel.onchange = () => (formCustomUnit = unitSel.value);

    document.getElementById("rem-repeat").onchange = (e) => {
      formRepeat = e.target.value;
      draw();
    };

    const repValSel = document.getElementById("custom-repeat-val");
    const repUnitSel = document.getElementById("custom-repeat-unit");
    if (repValSel) repValSel.onchange = () => (formRepeatCustomVal = repValSel.value);
    if (repUnitSel) repUnitSel.onchange = () => (formRepeatCustomUnit = repUnitSel.value);

    document.getElementById("rem-push-toggle").onclick = () => {
      formPush = !formPush;
      draw();
    };

    document.getElementById("btn-save-reminder").onclick = () => {
      const payload = {
        id: existing ? existing.id : `rem_${Date.now()}`,
        eventId: ev.id,
        preset: formPreset,
        customValue: formCustomVal,
        customUnit: formCustomUnit,
        repeat: formRepeat,
        repeatCustomValue: formRepeatCustomVal,
        repeatCustomUnit: formRepeatCustomUnit,
        pushEnabled: formPush
      };

      if (existing) {
        state.reminders = state.reminders.map((r) => (r.id === existing.id ? payload : r));
      } else {
        // Replace existing reminder for same event or append
        const idx = state.reminders.findIndex((r) => r.eventId === ev.id);
        if (idx >= 0) {
          state.reminders[idx] = payload;
        } else {
          state.reminders.push(payload);
        }
      }

      if (!ev.isAssignment && !state.calendarEventIds.includes(ev.id)) {
        state.calendarEventIds.push(ev.id);
      }

      state.lastSavedReminder = payload;
      state.editingReminderId = null;
      navigate("reminder-saved");
    };
  }

  draw();
}

/* Screen 7: Reminder Saved! */
function renderReminderSavedScreen(container) {
  const rem = state.lastSavedReminder || state.reminders[state.reminders.length - 1];
  const ev = getEventById(rem ? rem.eventId : state.selectedEventId);
  const timingLabel = rem ? formatReminderLabel(rem) : "2 hours before";

  container.innerHTML = `
    <div class="page-container narrow">
      <div class="saved-card">
        <div class="saved-check-badge">${ICONS.check}</div>
        <h1 class="auth-title" style="font-size:1.85rem;">Reminder Saved!</h1>
        <p class="auth-subtitle" style="margin-bottom:0;">You're all set. We'll remind you before the event.</p>

        <div class="saved-event-card">
          <h3>Your saved event</h3>
          <div class="saved-event-title">${escapeHTML(ev.title)}</div>
          <div class="saved-event-meta">
            <div>${escapeHTML(ev.dateDisplay)}</div>
            <div>${escapeHTML(ev.timeRange.split("–")[0].trim())} · ${escapeHTML(ev.campus)}</div>
          </div>
          <div class="saved-reminder-row">
            <span style="color:var(--text-muted);">Reminder</span>
            <strong style="color:var(--navy);">${escapeHTML(timingLabel)}</strong>
          </div>
          ${formatRepeatLabel(rem)
      ? `<div class="saved-reminder-row" style="margin-top:8px;">
                   <span style="color:var(--text-muted);">Repeat</span>
                   <strong style="color:var(--navy);">${escapeHTML(formatRepeatLabel(rem))}</strong>
                 </div>`
      : ""
    }
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <button type="button" class="btn btn-primary btn-block" id="saved-view-reminders">View My Reminders</button>
          <button type="button" class="btn btn-outline btn-block" id="saved-back-home">Back to Home</button>
        </div>

        <div class="promo-card">
          <h4>Never miss what's happening at Humber.</h4>
          <p>Your program updates are all in one place.</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("saved-view-reminders").onclick = () => navigate("reminders");
  document.getElementById("saved-back-home").onclick = () => navigate("home");
}

/* Screen 8: My Reminders */
function renderRemindersScreen(container) {
  container.innerHTML = `
    <div class="page-container narrow">
      <div class="back-bar">
        <button type="button" class="back-btn" id="reminders-home-btn">${ICONS.arrowLeft} Home</button>
      </div>

      <div class="page-header-block">
        <h1>My Reminders</h1>
        <p>Events you've chosen to be notified about.</p>
      </div>

      ${state.reminders.length === 0
      ? `
            <div class="empty-state">
              <h3>No reminders saved yet</h3>
              <p>Browse upcoming Humber events and tap "Set a Reminder" to get notified ahead of time.</p>
              <button type="button" class="btn btn-primary" id="rem-browse-btn">Browse Upcoming Events</button>
            </div>
          `
      : `
            <div class="reminder-list">
              ${state.reminders
        .map((rem) => {
          const ev = getEventById(rem.eventId);
          return `
                    <article class="reminder-item-card">
                      <span class="saved-badge">SAVED REMINDER</span>
                      <h3>${escapeHTML(ev.title)}</h3>
                      <div class="reminder-item-meta">
                        <div>${escapeHTML(ev.dateDisplay)} · ${escapeHTML(ev.timeRange.split("–")[0].trim())}</div>
                        <div>${escapeHTML(ev.campus)}</div>
                        <div style="margin-top:6px; font-weight:700; color:var(--navy);">
                          Reminder: ${escapeHTML(formatReminderLabel(rem))}
                          ${formatRepeatLabel(rem) ? ` · Repeats ${escapeHTML(formatRepeatLabel(rem))}` : ""}
                        </div>
                      </div>
                      <div class="reminder-item-actions">
                        <button type="button" class="btn btn-danger-outline btn-sm" data-remove-rem="${rem.id}">
                          ${ICONS.trash} Remove
                        </button>
                        <button type="button" class="btn btn-outline btn-sm" data-edit-rem="${rem.id}" data-ev-id="${ev.id}">
                          ${ICONS.edit} Edit
                        </button>
                        <button type="button" class="btn btn-secondary btn-sm" data-view-ev="${ev.id}">
                          View Event
                        </button>
                      </div>
                    </article>
                  `;
        })
        .join("")}
            </div>
            <p class="muted-footer-caption">Reminders · Saved items</p>
          `
    }
    </div>
  `;

  document.getElementById("reminders-home-btn").onclick = () => navigate("home");

  const browseBtn = document.getElementById("rem-browse-btn");
  if (browseBtn) browseBtn.onclick = () => navigate("home");

  container.querySelectorAll("[data-remove-rem]").forEach((btn) => {
    btn.onclick = () => {
      state.reminders = state.reminders.filter((r) => r.id !== btn.dataset.removeRem);
      saveState();
      showToast("Reminder removed.");
      render();
    };
  });

  container.querySelectorAll("[data-edit-rem]").forEach((btn) => {
    btn.onclick = () => {
      navigate("set-reminder", {
        eventId: btn.dataset.evId,
        editingReminderId: btn.dataset.editRem
      });
    };
  });

  container.querySelectorAll("[data-view-ev]").forEach((btn) => {
    btn.onclick = () => navigate("event-detail", { eventId: btn.dataset.viewEv });
  });
}

/* Screen 9: My Profile */
function renderProfileScreen(container) {
  const fullName = state.user.fullName || "Humber Student";
  const initials = getInitials(fullName);
  const subParts = [
    state.user.program ? `${state.user.program} Student` : state.user.subtitle,
    state.user.studentId || state.user.email
  ].filter(Boolean);

  const interestTags = [
    ...(state.user.hobbies || []),
    ...(state.user.interests || [])
  ].slice(0, 6);

  container.innerHTML = `
    <div class="page-container narrow">
      <div class="page-header-block">
        <h1>My Profile</h1>
      </div>

      <section class="profile-header-card">
        <div class="profile-avatar-lg">${escapeHTML(initials)}</div>
        <div class="profile-info" style="flex:1; min-width:210px;">
          <h2>${escapeHTML(fullName)}</h2>
          <p>${escapeHTML(subParts.join(" · "))}</p>
          ${interestTags.length > 0
      ? `<div class="profile-tags">${interestTags.map((t) => `<span class="profile-tag">${escapeHTML(t)}</span>`).join("")}</div>`
      : ""
    }
          <button type="button" class="btn btn-outline btn-sm" id="btn-edit-profile">
            ${ICONS.edit} Edit Profile
          </button>
        </div>
      </section>

      <div class="menu-group">
        <button type="button" class="menu-row" id="prof-reminders">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.calendar}</span>
            <span>My Reminders (${state.reminders.length})</span>
          </span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-row" id="prof-notif">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.bell}</span>
            <span>Notification Preferences</span>
          </span>
          ${ICONS.chevronRight}
        </button>
      </div>

      <div class="menu-group">
        <button type="button" class="menu-row" id="prof-settings">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.settings}</span>
            <span>App Settings</span>
          </span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-row" id="prof-help">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.help}</span>
            <span>Help &amp; Support</span>
          </span>
          ${ICONS.chevronRight}
        </button>
        <button type="button" class="menu-row" id="prof-about">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.info}</span>
            <span>About</span>
          </span>
          ${ICONS.chevronRight}
        </button>
      </div>

      <div class="menu-group">
        <button type="button" class="menu-row danger" id="prof-signout">
          <span class="menu-row-left">
            <span class="menu-row-icon">${ICONS.signout}</span>
            <span>Sign Out</span>
          </span>
        </button>
      </div>
    </div>
  `;

  document.getElementById("btn-edit-profile").onclick = openEditProfileModal;
  document.getElementById("prof-reminders").onclick = () => navigate("reminders");

  document.getElementById("prof-notif").onclick = () => {
    openModal(
      "Notification Preferences",
      `
        <div class="toggle-row" style="margin-bottom:12px;">
          <div class="toggle-left">${ICONS.bell} <span>Push Notifications</span></div>
          <button type="button" class="toggle-pill ${state.user.notificationsEnabled ? "on" : "off"}" id="modal-push-toggle">
            ${state.user.notificationsEnabled ? "ON" : "OFF"}
          </button>
        </div>
        <div class="toggle-row" style="margin-bottom:18px;">
          <div class="toggle-left">${ICONS.info} <span>Weekly Humber Email Digest</span></div>
          <button type="button" class="toggle-pill ${state.user.emailDigest ? "on" : "off"}" id="modal-digest-toggle">
            ${state.user.emailDigest ? "ON" : "OFF"}
          </button>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="modal-notif-done">Save Preferences</button>
      `
    );

    document.getElementById("modal-push-toggle").onclick = (e) => {
      state.user.notificationsEnabled = !state.user.notificationsEnabled;
      e.target.className = `toggle-pill ${state.user.notificationsEnabled ? "on" : "off"}`;
      e.target.textContent = state.user.notificationsEnabled ? "ON" : "OFF";
      saveState();
    };
    document.getElementById("modal-digest-toggle").onclick = (e) => {
      state.user.emailDigest = !state.user.emailDigest;
      e.target.className = `toggle-pill ${state.user.emailDigest ? "on" : "off"}`;
      e.target.textContent = state.user.emailDigest ? "ON" : "OFF";
      saveState();
    };
    document.getElementById("modal-notif-done").onclick = () => {
      closeModal();
      showToast("Notification preferences updated.");
    };
  };

  document.getElementById("prof-settings").onclick = () => {
    openModal(
      "App Settings",
      `
        <div class="form-group">
          <label class="form-label" for="setting-campus">Preferred Campus</label>
          <select id="setting-campus" class="form-select">
            ${["All Campuses", "North Campus", "Lakeshore Campus", "IGS Downtown"]
        .map((c) => `<option value="${c}" ${state.user.defaultCampus === c ? "selected" : ""}>${c}</option>`)
        .join("")}
          </select>
        </div>
        <button type="button" class="btn btn-secondary btn-block" style="margin-bottom:10px;" id="rerun-onboarding-btn">
          Re-run Personalization Quiz
        </button>
        <button type="button" class="btn btn-primary btn-block" id="save-settings-btn">Done</button>
      `
    );

    document.getElementById("setting-campus").onchange = (e) => {
      state.user.defaultCampus = e.target.value;
      saveState();
    };
    document.getElementById("rerun-onboarding-btn").onclick = () => {
      closeModal();
      state.onboardingStep = 1;
      state.onboardingDone = false;
      navigate("onboarding");
    };
    document.getElementById("save-settings-btn").onclick = () => {
      closeModal();
      showToast("Settings saved.");
    };
  };

  document.getElementById("prof-help").onclick = () => {
    openModal(
      "Help & Support",
      `
        <p style="margin:0 0 12px; color:var(--text-muted); font-size:0.94rem; line-height:1.6;">
          Need help with your Blackboard login, campus events, or reminders?
        </p>
        <div class="welcome-box" style="margin-bottom:16px;">
          <h2>Humber Student Support</h2>
          <p>North Campus LRC · Lakeshore Campus Student Welcome Centre<br/>Email: support@humberinform.ca</p>
        </div>
        <button type="button" class="btn btn-primary btn-block" onclick="document.getElementById('modal-close-btn').click()">Close</button>
      `
    );
  };

  document.getElementById("prof-about").onclick = () => {
    openModal(
      "About Humber Inform",
      `
        <p style="margin:0 0 12px; color:var(--text-muted); font-size:0.94rem; line-height:1.6;">
          <strong>Humber Inform</strong> helps Humber College students stay informed and involved with personalized campus events, club activities, program mixers, and reminders.
        </p>
        <p style="margin:0 0 18px; color:var(--text-light); font-size:0.85rem;">Version 1.0 · Navy, White &amp; Gold Edition</p>
        <button type="button" class="btn btn-primary btn-block" onclick="document.getElementById('modal-close-btn').click()">Close</button>
      `
    );
  };

  document.getElementById("prof-signout").onclick = () => {
    state = defaultState();
    saveState();
    showToast("Signed out of Humber Inform.");
    render();
  };
}

function openEditProfileModal() {
  openModal(
    "Edit Profile",
    `
      <form id="edit-profile-form">
        <div class="form-group">
          <label class="form-label" for="edit-name">Full Name</label>
          <input id="edit-name" class="form-input" type="text" value="${escapeHTML(state.user.fullName)}" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-email">Humber Email</label>
          <input id="edit-email" class="form-input" type="email" value="${escapeHTML(state.user.email)}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-program">Program</label>
          <select id="edit-program" class="form-select">
            <option value="">Select your program</option>
            ${PROGRAMS.map(
      (p) => `<option value="${escapeHTML(p)}" ${state.user.program === p ? "selected" : ""}>${escapeHTML(p)}</option>`
    ).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="edit-freq">Campus Attendance</label>
          <select id="edit-freq" class="form-select">
            ${CAMPUS_FREQUENCY_OPTIONS.map(
      (f) => `<option value="${escapeHTML(f)}" ${state.user.campusFrequency === f ? "selected" : ""}>${escapeHTML(f)}</option>`
    ).join("")}
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Save Changes</button>
      </form>
    `
  );

  document.getElementById("edit-profile-form").onsubmit = (e) => {
    e.preventDefault();
    const newName = document.getElementById("edit-name").value.trim();
    if (!newName) return;
    state.user.fullName = newName;
    state.user.email = document.getElementById("edit-email").value.trim();
    state.user.program = document.getElementById("edit-program").value;
    state.user.campusFrequency = document.getElementById("edit-freq").value;
    saveState();
    closeModal();
    showToast("Profile updated!");
    render();
  };
}

/* Main Render Dispatcher */
function render() {
  renderTopNav();
  const main = document.getElementById("main-content");

  if (!state.isLoggedIn || state.screen === "login") {
    renderLoginScreen(main);
    return;
  }

  switch (state.screen) {
    case "onboarding":
      renderOnboardingScreen(main);
      break;
    case "calendar":
      renderCalendarScreen(main);
      break;
    case "event-detail":
      renderEventDetailScreen(main);
      break;
    case "set-reminder":
      renderSetReminderScreen(main);
      break;
    case "reminder-saved":
      renderReminderSavedScreen(main);
      break;
    case "reminders":
      renderRemindersScreen(main);
      break;
    case "profile":
      renderProfileScreen(main);
      break;
    case "home":
    default:
      renderHomeScreen(main);
      break;
  }
}

document.addEventListener("DOMContentLoaded", render);
