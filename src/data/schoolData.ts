import type { PageRoute } from '../context/ThemeContext';

export interface ClassProgram {
  id: 'playgroup' | 'nursery' | 'kg' | 'prep';
  title: string;
  alternateTitle?: string;
  route: string;
  minAgeYears: number;
  maxAgeYears: number;
  ageApril1: string;
  agePortal2027: string;
  emphasis: string;
  summerTiming: string;
  winterTiming: string;
  motto?: string;
  sections: { heading: string; body: string }[];
  activities: string[];
  note?: string;
  image: { src: string; alt: string };
}

export interface FacultyMember {
  id: string;
  role: string;
  name: string;
  qualifications: string;
  photoSrc: string;
  photoNote?: string;
}

export interface CouncilMember {
  id: string;
  role: string;
  name: string;
  affiliation?: string;
  photoSrc: string;
  isPlaceholder?: boolean;
}

export interface LeadershipMessage {
  id: 'vc' | 'president' | 'director';
  roleTab: string;
  author: string;
  designation: string;
  photoSrc: string;
  letterScanSrc?: string;
  hindiHeader?: {
    centerLines: string[];
    leftLines: string[];
    rightLines: string[];
    dateHindi: string;
  };
  letterTitle?: string;
  quote?: string;
  quoteAuthor?: string;
  paragraphs: string[];
  boldParagraphIndexes?: number[];
  highlightPhrase?: string;
  closingLine?: string;
  signOffLines?: string[];
}

export interface GalleryCollection {
  id: 'celebrations' | 'active-learning' | 'visits';
  route: string;
  title: string;
  summary: string;
  photos: { src: string; alt: string; caption?: string }[];
}

export interface VoiceTestimonial {
  id: string;
  group: 'Alumni' | 'Parents';
  name: string;
  roleOrDetail: string;
  photoSrc: string;
  paragraphs: string[];
  contacts?: string[];
  signOffLines: string[];
}

export interface HomeHighlightTab {
  id: 'pedagogy' | 'infrastructure' | 'admissions' | 'governance';
  label: string;
  headline: string;
  keyBadge: string;
  bullets: string[];
  ctaLabel: string;
  targetPage: PageRoute;
}

export interface NoticeItem {
  id: string;
  type: 'Event' | 'News' | 'Celebration';
  date: string;
  time?: string;
  title: string;
  locationOrSubtitle: string;
}

export const SCHOOL_IDENTITY = {
  name: 'Campus Nursery School',
  campusSubtitle: 'University of Rajasthan Campus, Jaipur',
  establishedYear: '1964',
  societyName: 'Campus School Society',
  diamondJubileeLabel: '60th Diamond Jubilee (2024–2025)',
  addressPrimary:
    'Campus Nursery School, Near Gandhi Bhawan, University of Rajasthan Campus, Jaipur-302004',
  addressMap:
    'Jawahar Lal Nehru Marg, Rajasthan University Campus, Talvandi, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302004',
  email: 'campusnurseryschool@gmail.com',
  phones: ['+91 0141 2711084', '9413011084'],
  websiteUrl: 'https://campusnurseryschool.org/',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Campus+Nursery+School+University+of+Rajasthan+Jaipur',
  mapCoordinates: { lat: '26.8896° N', lng: '75.8148° E' },
  mapListingRatingNote: 'Google Maps listing: 4.2 (22 reviews)',
  legacyRoutes: [
    { label: 'Home', route: 'index_in.php' },
    { label: 'Background', route: 'about.php' },
    { label: 'Vision and Mission', route: 'vision.php' },
    { label: 'Building & Infrastructure', route: 'infrastructure.php' },
    { label: 'Management', route: 'management.php' },
    { label: 'Faculty / Staff', route: 'staff.php' },
    { label: 'Play Group', route: 'playgroup.php' },
    { label: 'Nursery', route: 'nursery.php' },
    { label: 'KG', route: 'kg.php' },
    { label: 'Prep', route: 'prep.php' },
    { label: 'Admission & Refund Policy', route: 'policies.php' },
    { label: 'Messages', route: 'message.php' },
    { label: 'Photos', route: 'gallery.php' },
    { label: 'Activities & Events', route: 'activities.php' },
    { label: 'Online Admission Portal', route: '/cns/' },
    { label: 'Contact Us', route: 'contact.php' },
  ],
};

export const SAMNVYA_FOOTER = {
  termsRoute: 'cns/sections/Terms.php',
  title: 'Samnvya: The Information Management System (SIMS)',
  email: 'admin@samnvya.com',
  tel: '+91-9509386565',
  copyright: '© Samnvya 2017-2026 - All Rights Reserved',
};

export const HERITAGE_HIGHLIGHTS = [
  {
    label: 'Established',
    value: '1964',
    detail: 'Founded near Gandhi Bhawan, UoR Campus (Registered 1967)',
  },
  {
    label: 'Jubilee Milestone',
    value: '62+ Yrs',
    detail: '60th Diamond Jubilee celebrated in 2024–2025',
  },
  {
    label: 'Learning Community',
    value: '~200',
    detail: 'Children mentored by 10 teachers & volunteers across 4 stages',
  },
  {
    label: 'Dedicated Play Area',
    value: '6,000 sq. ft.',
    detail: 'Outdoor lawn, jungle gym, splash pool, sandpit & activity hall',
  },
];

export const SCHOOL_ACTIVITIES = [
  'Fun Fair / Role Play',
  'Science / Cultural Activities',
  'Educational Trip',
  'Grandparents Day',
  'Exhibitions',
  'Non-Fire Cooking',
  'Sand Play / Plantation',
  'Meditation / Health Check-Up',
  'National Festivals / Celebrations',
  'Self Help',
];

export const NOTICES_AND_EVENTS: NoticeItem[] = [
  {
    id: 'event-jubilee',
    type: 'Event',
    date: '19-12-2024',
    time: '03:00 pm',
    title: 'Diamond Jubilee Event',
    locationOrSubtitle: 'School Grounds · 60th Diamond Jubilee Celebrations',
  },
  {
    id: 'event-annual-2023',
    type: 'Event',
    date: '29-10-2023',
    title: '59th Annual Function',
    locationOrSubtitle: 'Campus Nursery School, University of Rajasthan Campus',
  },
  {
    id: 'news-admission-2027',
    type: 'News',
    date: '01-12-2026',
    time: '10:16 am',
    title: 'Apply Online For Admission Session 2027-28',
    locationOrSubtitle: 'Admissions Open Session 2027-28 via /cns/ online application portal',
  },
  {
    id: 'news-erp-portal',
    type: 'News',
    date: '01-12-2023',
    time: '09:09 am',
    title: 'Campus Nursery School — Launch Of Online ERP Portal',
    locationOrSubtitle: 'Digital admission & parent information portal powered by Samnvya SIMS',
  },
  {
    id: 'celebration-birthday',
    type: 'Celebration',
    date: '15-12-2026',
    title: 'Playgroup (Phulwari) — Happy Birthday Wishes',
    locationOrSubtitle: 'Campus Nursery School wishes Happy Birthday to Playgroup (Phulwari)',
  },
];

export const HOME_HIGHLIGHT_TABS: HomeHighlightTab[] = [
  {
    id: 'pedagogy',
    label: 'Active Learning & Classes',
    headline: 'Stress-Free Four-Tier Pre-Primary Education (Ages 2 to 6)',
    keyBadge: 'No Exams · Regular Assessment',
    bullets: [
      'Four sequential classes: Play Group (Phulwari), Nursery, KG, and Prep for one session per level.',
      'Theme-based curriculum on Active Learning lines, developed with academic input including Ryerson College, Toronto.',
      'Zero formal exams to prevent performance-oriented stress; continuous observation and regular assessment guide promotion.',
      'Serves as a teaching laboratory for M.Sc. students from the University Department of Human Development.',
    ],
    ctaLabel: 'Explore All 4 Classes',
    targetPage: 'classes-playgroup',
  },
  {
    id: 'infrastructure',
    label: 'Campus & Facilities',
    headline: 'Safe, Nature-Rich 6,000 sq. ft. Learning Environment',
    keyBadge: '6,000 sq. ft. Outdoor & Indoor',
    bullets: [
      'Open lush green garden equipped with jungle gym, safe swings, slides, sandpit, and summer splash pool.',
      'Spacious, well-ventilated classrooms paired with a large audiovisual activity hall for value-based stories and visual themes.',
      'Dedicated Non-Fire Cooking Lab, Cognitive Activity Room, and age-appropriate separate washrooms for boys and girls.',
      'Well-stocked preschool and parent resource library alongside a huge open space for outdoor play.',
    ],
    ctaLabel: 'View Building & Infrastructure',
    targetPage: 'about-infrastructure',
  },
  {
    id: 'admissions',
    label: 'Admissions & Concessions',
    headline: 'NEP 2020 Age Norms & Transparent Concessions',
    keyBadge: 'Session 2027-28 Open',
    bullets: [
      'NEP 2020 minimum age criteria (2+ Play Group, 3+ Nursery, 4+ KG, 5+ Prep); admissions open first week of January.',
      'Concessional fees on a first-come, first-served basis for children of Rajasthan University and Affiliated College staff and Sahayak Karamchari.',
      'Case-by-case fee concessions and special support available for economically weaker sections and children with special needs.',
      'Clear 4-stage Governing Council (12.02.2022) Fee Refund Policy and online registration at /cns/.',
    ],
    ctaLabel: 'Check Eligibility & Apply',
    targetPage: 'admission',
  },
  {
    id: 'governance',
    label: '1964 Heritage & Society',
    headline: 'Non-Commercial, Registered Cooperative Campus Initiative',
    keyBadge: 'Campus School Society (Regd. 1967)',
    bullets: [
      'Started in 1964 by three campus mothers near Gandhi Bhawan with 12 children and 3 voluntary teachers.',
      'Run by Campus School Society (registered 1967), a non-profit organization operating without financial aid from any external body or government.',
      'General Assembly includes Founder Members, Life Members, and every parent; day-to-day governance by the elected Governing Council.',
      'Free from class, caste, or gender distinctions, instilling democratic, egalitarian, and civic values.',
    ],
    ctaLabel: 'Read History & Governance',
    targetPage: 'about-background',
  },
];

export const CLASS_PROGRAMS: ClassProgram[] = [
  {
    id: 'playgroup',
    title: 'Play Group',
    alternateTitle: 'Play Group (Phulwari)',
    route: 'playgroup.php',
    minAgeYears: 2,
    maxAgeYears: 3,
    ageApril1: 'Completed 2 years but less than 3 years as on April 1',
    agePortal2027: 'Playgroup : 2+ to 3 years (as on 31st March, 2027)',
    emphasis: 'Smooth Transition from Home to School / Socio-Emotional Development',
    summerTiming: '9:30 A.M. to 12:00 Noon',
    winterTiming: '10:00 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Transition from Home to School',
        body: 'The youngest learners join Play Group in a spacious, open setting rich with play and learning materials. Backed by a caring team of teachers, assistant teachers, and helpers, the primary objective is helping children feel comfortable as they step from home into school life.',
      },
      {
        heading: 'Development of Social Skills and Emotional Readiness',
        body: 'Children practice sharing toys and play materials, caring for surroundings, interacting kindly with peers, and using everyday courtesies such as thanking and saying sorry.',
      },
      {
        heading: 'Emotional Development',
        body: 'Play-way methodology is the sole approach in this class, fostering a warm bond of trust with teachers so each child feels safe, secure, and eager to explore.',
      },
    ],
    activities: [
      'Music & Dance',
      'Story Telling',
      'Doll Play',
      'Role Playing',
      'Hands on Activities',
      'Identification and Relation Games',
      'Field Trips',
      'Songs and Poems',
      'Free Movements',
      'Art & Craft',
      'Paintings, Colouring and Collage',
      'Balancing, Running, Jumping, Beading, Clipping, Sorting, Tearing and Rolling',
    ],
    note: '*These are a few of the activities used to support overall development in Play Group.',
    image: {
      src: './assets/images/classes/class-playgroup.jpg',
      alt: 'Play Group (Phulwari) children beside a colourful rangoli in the school hall',
    },
  },
  {
    id: 'nursery',
    title: 'Nursery',
    route: 'nursery.php',
    minAgeYears: 3,
    maxAgeYears: 4,
    ageApril1: 'Completed 3 years but less than 4 years as on April 1',
    agePortal2027: 'Nursery : 3+ to 4 years (as on 31st March, 2027)',
    emphasis: 'Reading, Writing, Arithmetic are subtly introduced',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Reading',
        body: 'Language is introduced through distinct phonetic sounds that children connect to everyday objects in their environment, building natural familiarity with the alphabet.',
      },
      {
        heading: 'Writing',
        body: 'For the first time, children hold a thick soft colour to scribble and mark-make. Following pediatric recommendations on motor readiness, zero forceful writing is pushed—pre-writing readiness is built gently through beading, paper tearing, rolling, clay modelling, and cutting & pasting.',
      },
      {
        heading: 'Arithmetic',
        body: 'Number understanding grows through observation and practical daily tasks. Pre-arithmetic ideas—such as big and small or few and many—lead smoothly to recognizing, visualizing, and associating quantities.',
      },
    ],
    activities: [
      'Phonetic Sound & Object Association',
      'Thick Soft Colour Pre-Writing',
      'Beading, Rolling & Paper Tearing',
      'Clay Modelling, Cutting & Pasting',
      'Pre-Arithmetic Sorting (Big/Small, Few/Many)',
      'Quantity Recognition & Visual Matching',
    ],
    image: {
      src: './assets/images/classes/class-nursery.jpg',
      alt: 'Nursery children sorting colourful balls into baskets during pre-arithmetic activity',
    },
  },
  {
    id: 'kg',
    title: 'KG',
    route: 'kg.php',
    minAgeYears: 4,
    maxAgeYears: 5,
    ageApril1: 'Completed 4 years but less than 5 years as on April 1',
    agePortal2027: 'KG : 4+ to 5 years (as on 31st March, 2027)',
    emphasis: 'Developing Writing Skills and Word Building',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    motto: 'I SEE I FORGET  |  I SAY I REMEMBER  |  I DO I UNDERSTAND',
    sections: [
      {
        heading: 'Writing & Word Building',
        body: 'At this stage, children gain confidence writing letters from A to Z independently. They build words using phonetic sounds in both Hindi and English.',
      },
      {
        heading: 'Early Mathematics & Discovery',
        body: 'Number skills progress naturally as practical concepts of addition and subtraction are introduced through hands-on active learning experiences.',
      },
    ],
    activities: [
      'Phonetic Sound with Alphabet',
      'Mathematics Concepts',
      'Interactive Spoken English and Communication Skills',
      'Understanding Scientific Concepts',
      'Soft Sports Activities',
      'Memory Development',
      'Free Expression of Thoughts',
      'Puzzles',
    ],
    image: {
      src: './assets/images/classes/class-kg.jpg',
      alt: 'KG students floating origami paper boats in the campus splash pool',
    },
  },
  {
    id: 'prep',
    title: 'Prep',
    route: 'prep.php',
    minAgeYears: 5,
    maxAgeYears: 6,
    ageApril1: 'Completed 5 years but less than 6 years as on April 1',
    agePortal2027: 'Prep : 5+ to 6 years (as on 31st March, 2027)',
    emphasis: 'Developing Independence & Confidence',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Primary School Readiness',
        body: 'Children deepen their understanding across Science, Mathematics, Music, Hindi and English Language, General Awareness, and Personal Health and Hygiene—preparing thoroughly for formal primary school.',
      },
      {
        heading: 'Structured Practice by End of First Term',
        body: 'The Prep syllabus gradually transitions children toward structured worksheets and gentle practice assessments by the end of the First Term so they step into primary school with confidence and independence.',
      },
    ],
    activities: [
      'Science & Everyday Discovery',
      'Mathematics & Problem Readiness',
      'Hindi & English Language Fluency',
      'Music & Group Expression',
      'General Awareness & Personal Hygiene',
      'Structured Worksheets & Readiness Practice',
    ],
    image: {
      src: './assets/images/classes/class-prep.jpg',
      alt: 'Prep students displaying craft sketchbooks in a spacious well-ventilated classroom',
    },
  },
];

export const BACKGROUND_AND_VISION = {
  backgroundParagraphs: [
    'Campus Nursery School was established in 1964 inside the University of Rajasthan Campus with a vision to serve families by offering pre-primary education across four stages—Play Group, Nursery, KG, and Prep—for children aged 2 to 6 years. What began as a cooperative initiative of campus residents with twelve children and three volunteer teachers has grown into a nurturing community of around 200 children and ten teachers and volunteers.',
    'The school is managed by a non-profit registered society, the Campus School Society. Its goal is to provide early childhood education primarily to children of University employees, and to a limited extent non-University children, within a free and creative setting that fosters balanced physical, emotional, cognitive, and language growth.',
    'To prevent harmful performance-oriented stress in early childhood, the four-tier progression keeps each child in one session per class with regular, stress-free assessments instead of formal exams for promotion to the next level.',
    'Founded in 1964 by University staff across categories, the Campus School Society is a non-commercial voluntary organization receiving no financial aid from any external body or government. All Founder Members, Life Members, and parents make up the General Assembly, which elects the President every three years and entrusts day-to-day admissions, curriculum, staffing, and financial oversight to the Governing Council—where parents, teachers, and the Director (as Joint Secretary) are represented.',
  ],
  visionMilestones: [
    {
      year: '1964 & 1967',
      title: 'Founded by Three Campus Mothers & Registered Society',
      text: 'In 1964, three campus mothers started a pre-primary school with the blessings of the Vice-Chancellor and permission from the Director of Gandhi Bhawan to use their premises, envisioning joyful learning in a loving environment. As enrolment grew, Campus School Society was registered in 1967 with University and affiliated college staff members—committing to creative holistic education free from class, caste, or gender barriers, nurturing democratic civic values, and supporting disadvantaged families as well as children with special needs.',
    },
    {
      year: 'Campus Advantage',
      title: 'University Academic Collaboration & Active Learning Curriculum',
      text: 'Located right on the University of Rajasthan campus, the school benefits continuously from senior educationists—especially the University Department of Human Development, which uses the school as a practical laboratory for M.Sc. students. Its theme-based Active Learning curriculum evolved over years of deliberation and implementation, including academic collaboration with Ryerson College, Toronto.',
    },
    {
      year: '2022 Onwards',
      title: 'Resilience, Qualified Educators & Parent Partnership',
      text: 'Even through the challenges of the COVID-19 pandemic, teachers and parents partnered closely to keep high-quality early care alive in a warm, sensitive manner. Over three foundational years guided by a qualified Director and teaching team, children build lasting readiness for learning and life while parents participate directly in the school society governance.',
    },
  ],
};

export const INFRASTRUCTURE_DETAILS = {
  area: '6,000 sq. ft.',
  summary:
    'Set across 6,000 sq. ft. dedicated to physical and cognitive play near Gandhi Bhawan, Campus Nursery School offers open natural lawns, safe outdoor play equipment, spacious sunlit classrooms, specialized indoor activity spaces, and child-safe amenities designed around holistic preschool growth.',
  facilities: [
    {
      name: 'Outdoor Play & Nature Zone',
      detail: 'Lush green lawn, jungle gym, safe swings and slides, sandpit, and summer splash pool.',
    },
    {
      name: 'Spacious Ventilated Classrooms',
      detail: 'Well-lit, airy learning rooms surrounded by a huge open outdoor play area.',
    },
    {
      name: 'Audiovisual Activity Hall',
      detail: 'Large indoor hall for value-based stories, visual learning, group themes, and celebrations.',
    },
    {
      name: 'Non-Fire Cooking Lab',
      detail: 'Supervised culinary discovery room encouraging hands-on nutrition and sensory skills.',
    },
    {
      name: 'Cognitive Activity Room',
      detail: 'Dedicated room stocked with puzzles, sorting tools, and developmental games.',
    },
    {
      name: 'School & Parent Library',
      detail: 'Extensive book collection spanning preschool picture books and parenting resources.',
    },
    {
      name: 'Child-Friendly Washrooms',
      detail: 'Separate, hygienic washrooms for boys and girls fitted with age-appropriate fixtures.',
    },
    {
      name: 'Campus M.Sc. Lab Environment',
      detail: 'Enriched by academic engagement with the University Department of Human Development.',
    },
  ],
};

export const FACULTY_AND_STAFF: FacultyMember[] = [
  {
    id: 'parul-mittal',
    role: 'Director',
    name: 'Dr. Parul Mittal',
    qualifications:
      'Ph.D. (Nutrition), UGC-NET, ICAR-NET, M.Sc. (Food & Nutrition), B.Sc. (Home Sc.) Gold Medalist from Delhi University, B.Ed.',
    photoSrc: './assets/images/staff/staff-parul-mittal.jpg',
  },
  {
    id: 'pooja-sharma',
    role: 'Coordinator & Teacher',
    name: 'Mrs. Pooja Sharma',
    qualifications:
      "M.A. (Sociology), M.A. (Pol.Sc.), B.A., Certificate in Computer Application, DECE, Nursery Teacher's Training (2 Year)",
    photoSrc: './assets/images/staff/staff-pooja-sharma.jpg',
  },
  {
    id: 'shabana-khan',
    role: 'Teacher',
    name: 'Mrs. Shabana Zafar Khan',
    qualifications: 'M.A. English, M.A. Urdu, B.A., NTT (2 Yr)',
    photoSrc: './assets/images/staff/staff-shabana-khan.jpg',
  },
  {
    id: 'pooja-charan',
    role: 'Teacher',
    name: 'Mrs. Pooja Charan',
    qualifications: 'B.A B.Ed, DECE',
    photoSrc: './assets/images/staff/staff-pooja-charan.jpg',
  },
  {
    id: 'archna-tiwari',
    role: 'Teacher',
    name: 'Mrs. Archna Tiwari',
    qualifications: 'M.A. (Sociology) B.Com, DECE, NTT (2 Yr)',
    photoSrc: './assets/images/staff/staff-archna-tiwari.jpg',
  },
  {
    id: 'pratibha-dhakad',
    role: 'Teacher',
    name: 'Mrs. Pratibha Dhakad',
    qualifications: 'M.A. (Hindi), B.Sc. B.Ed.',
    photoSrc: './assets/images/staff/staff-pratibha-dhakad.jpg',
  },
  {
    id: 'priya-daga',
    role: 'Teacher',
    name: 'Mrs. Priya Daga',
    qualifications: 'B.Com, NTT',
    photoSrc: './assets/images/staff/staff-priya-daga.jpg',
  },
  {
    id: 'ramji-lal-sharma',
    role: 'Office Superintendent',
    name: 'Mr. Ramji Lal Sharma',
    qualifications: 'M.Com. (Bus. Adm.)',
    photoSrc: '',
    photoNote: '[Photograph slot blank in staff.php]',
  },
];

export const GOVERNING_COUNCIL: CouncilMember[] = [
  {
    id: 'alpana-kateja',
    role: 'Patron',
    name: 'Prof. Alpana Kateja',
    affiliation: 'Vice-Chancellor, University of Rajasthan',
    photoSrc: './assets/images/council/council-alpana-kateja.jpg',
  },
  {
    id: 'gj-unnithan',
    role: 'Patron',
    name: 'Mrs. G. J. Unnithan',
    affiliation: 'Founder Member & Past President',
    photoSrc: './assets/images/council/council-gj-unnithan.jpg',
  },
  {
    id: 'ranju-mehta',
    role: 'President',
    name: 'Mrs. Ranju Mehta',
    photoSrc: './assets/images/council/council-ranju-mehta.jpg',
  },
  {
    id: 'rajesh-sharma',
    role: 'Vice-President',
    name: 'Dr. Rajesh K. Sharma',
    affiliation: 'Department of Political Science, University of Rajasthan',
    photoSrc: './assets/images/council/council-rajesh-sharma.jpg',
  },
  {
    id: 'darshan-narang',
    role: 'Hony. Secretary',
    name: 'Dr. Darshan Kaur Narang',
    photoSrc: './assets/images/council/council-darshan-narang.jpg',
  },
  {
    id: 'girish-goyal',
    role: 'Treasurer',
    name: 'Dr. Girish Goyal',
    photoSrc: './assets/images/council/council-girish-goyal.jpg',
  },
  {
    id: 'parul-mittal',
    role: 'Joint Secretary & Director',
    name: 'Dr. Parul Mittal',
    photoSrc: './assets/images/council/council-parul-mittal.jpg',
  },
  {
    id: 'hc-bhartiya',
    role: 'Founder Members (Other)',
    name: 'Prof. H. C. Bhartiya',
    photoSrc: './assets/images/council/council-hc-bhartiya.jpg',
  },
  {
    id: 'kl-kamal',
    role: 'Founder Members (Other)',
    name: 'Prof. K. L. Kamal',
    affiliation: 'Former Vice-Chancellor, University of Rajasthan',
    photoSrc: './assets/images/council/council-kl-kamal.jpg',
  },
  {
    id: 'sk-pokharna',
    role: 'Founder Members (Other)',
    name: 'Mr. S. K. Pokharna',
    affiliation: 'Former President & Financial Advisor',
    photoSrc: './assets/images/council/council-sk-pokharna.jpg',
  },
  {
    id: 'pj-john',
    role: 'Life Members (Elected)',
    name: 'Prof. P. J. John',
    affiliation: 'Department of Zoology, University of Rajasthan',
    photoSrc: './assets/images/council/council-pj-john.jpg',
  },
  {
    id: 'deepak-mahan',
    role: 'Life Members (Elected)',
    name: 'Mr. Deepak Mahan',
    photoSrc: './assets/images/council/council-deepak-mahan.jpg',
  },
  {
    id: 'shailendra-gupta',
    role: "Vice-Chancellor's Nominee",
    name: 'Prof. Shailendra K. Gupta',
    affiliation: 'Department of Physics, University of Rajasthan',
    photoSrc: './assets/images/council/council-shailendra-gupta.jpg',
  },
  {
    id: 'pooja-sharma',
    role: 'Coordinator',
    name: 'Mrs. Pooja Sharma',
    photoSrc: './assets/images/council/council-pooja-sharma.jpg',
  },
  {
    id: 'teachers-rep-slot',
    role: "Teachers' Representative",
    name: '[Add from management.php if filled]',
    photoSrc: '',
    isPlaceholder: true,
  },
  {
    id: 'parents-rep-1',
    role: "Parents' Representative",
    name: '[Add from management.php if filled]',
    photoSrc: '',
    isPlaceholder: true,
  },
  {
    id: 'parents-rep-2',
    role: "Parents' Representative",
    name: '[Add from management.php if filled]',
    photoSrc: '',
    isPlaceholder: true,
  },
  {
    id: 'parents-rep-3',
    role: "Parents' Representative",
    name: '[Add from management.php if filled]',
    photoSrc: '',
    isPlaceholder: true,
  },
  {
    id: 'parents-rep-4',
    role: "Parents' Representative",
    name: '[Add from management.php if filled]',
    photoSrc: '',
    isPlaceholder: true,
  },
];

export const ADMISSION_AND_REFUND_POLICY = {
  governingCouncilResolution:
    'Approved by the Governing Council in its meeting held on 12.02.2022.',
  admissionPolicyIntro:
    'Pursuant to approval granted by the Governing Council in its meeting held on dated 12.02.2022, the Admission Policy of Campus Nursery School is framed as follows:-',
  ageSectionHeading:
    '1. Minimum age (in years) for Admission as on 1st April (Based on New Education Policy 2020)',
  ageBullets: ['2+ for Play Group', '3+ for Nursery', '4+ for KG', '5+ for Prep'],
  admissionWindow:
    'Admissions are open every year from the first week of January prior to commencement of the session. Forms are available on payment in school.',
  schoolDocumentsChecklist: [
    '1. Birth Certificate of child issued by Nagar Nigam/Municipal Corporation (2 copies)',
    '2. Aadhar Card of Child - 2 copies',
    '3. Aadhar Cards of Parents (Father & Mother both) - 2 copies',
    '4. Vaccination record (Mamta Card) of child - 2 copies',
    '5. Authorization (by parent) of gate pass holders to pick & drop the child.',
    '6. Seven passport size photos of child',
    '7. Fee cheques as per details given with the form.',
  ],
  portalDocumentsChecklist: [
    '1. Passport Sized Photograph of the Child',
    '2. Passport Sized Photograph of Father',
    '3. Passport Sized Photograph of Mother',
    '4. Birth Certificate of the Child',
    '5. Aadhaar Card of the Child (if available)',
    '6. Aadhaar Card of Father',
    '7. Aadhar Card of Mother',
    '8. Passport Sized Photograph of the Gate Pass Holders',
    '9. Fee Cheques (I Term & II Term)',
  ],
  concessionParagraph:
    'Admission for the children of Faculty members, Administrative Staff, Non-teaching staff, and Sahayak Karamchari of the Rajasthan University and Affiliated Colleges on concessional fees on first come, first served basis. For economically weaker sections, fee concession can be granted on case basis.',
  concessions: [
    {
      category: 'Rajasthan University & Affiliated College Staff',
      basis:
        'Faculty members, Administrative Staff, Non-teaching staff, and Sahayak Karamchari eligible for concessional fees on a first come, first served basis.',
    },
    {
      category: 'Economically Weaker Sections (EWS)',
      basis: 'Fee concession can be considered and granted on a case-by-case basis.',
    },
  ],
  effectiveClause:
    'The above policy will come into force for the academic session 2022-23 and onwards.',
  feeRefundIntro:
    'Pursuant to approval granted by the Governing Council in its meeting held on dated 12.02.2022, the Fee Refund Policy of Campus Nursery School is framed as follows:-',
  feeRefundClauses: [
    'If a student applies for withdrawal of admission before 15th of March (session commences on 1st of April), then 25% of 1st term fee will be deducted on account of administrative charges and rest 75% of 1st term fee will be refunded. The 2nd term fee (taken as PDC dated 1st September) will be returned.',
    'If the student leaves the school after 15th March and before 31st August, then only 2nd term fee (taken as PDC dated 1 September) will be returned.',
    'If the student leaves the school between 1st and 30th September (which is after the realisation of 2nd term fee cheque), then 25% of 2nd term fee will be deducted as administrative charges and remaining 75% will be refunded.',
    'No refund can be claimed after 30th September.',
  ],
  refundSchedule: [
    {
      window: 'Before 15th March',
      deduction: '25% of 1st term fee (admin charges)',
      refund: '75% of 1st term fee refunded + 2nd term PDC (dated 1st Sept) returned',
    },
    {
      window: 'After 15th March – Before 31st August',
      deduction: '100% of 1st term fee retained',
      refund: '2nd term fee PDC (dated 1st September) returned',
    },
    {
      window: '1st September – 30th September',
      deduction: '25% of 2nd term fee (admin charges)',
      refund: 'Remaining 75% of 2nd term fee refunded',
    },
    {
      window: 'After 30th September',
      deduction: 'Full fee applicable',
      refund: 'No refund can be claimed',
    },
  ],
};

export const LEADERSHIP_MESSAGES: LeadershipMessage[] = [
  {
    id: 'vc',
    roleTab: "Vice-Chancellor's Message",
    author: 'Prof. (Dr.) Bhagwati Prasad Saraswat',
    designation: 'Vice-Chancellor, University of Rajasthan & Ex-officio Patron, Campus School Society',
    photoSrc: './assets/images/messages/vc-letter-2026.jpg',
    letterScanSrc: './assets/images/messages/vc-letter-2026.jpg',
    hindiHeader: {
      centerLines: ['राजस्थान विश्वविद्यालय', 'UNIVERSITY OF RAJASTHAN'],
      leftLines: [
        'प्रो. (डॉ.) भगवती प्रसाद सारस्वत',
        'कुलगुरु',
        'Prof. (Dr.) Bhagwati Prasad Saraswat',
        'Vice-Chancellor',
      ],
      rightLines: [
        'NAAC A+ (CGPA 3.40)',
        'जवाहर लाल नेहरू मार्ग, जयपुर (राज.) 302004, भारत',
        'JLN Marg, Jaipur (Raj.) 302004, Bharat',
        'दूरभाष कार्या. : 0141-2707863, मो. 9414007655',
        'E-mail : vcuorj@gmail.com',
      ],
      dateHindi: 'दिनांक : 01.12.2026',
    },
    letterTitle: 'Message',
    paragraphs: [
      'I am glad to note that Campus Nursery School, University of Rajasthan, Jaipur is bringing out its Prospectus 2027.',
      'Across a distinguished journey spanning more than 62 years, the school has provided foundational pre-primary education to the children of University employees as well as families from across Jaipur, establishing itself as a pioneering institution in early childhood learning.',
      'As Ex-officio Patron of the Campus School Society, I value being associated with an organization whose dedicated educators and governing members work wholeheartedly to nurture young learners into responsible citizens ready for formal schooling.',
    ],
    closingLine: 'Extending my best wishes,',
    signOffLines: ['(Prof. Bhagwati Prasad Saraswat)'],
  },
  {
    id: 'president',
    roleTab: "President's Message",
    author: 'Mrs. Ranju Mehta',
    designation: 'President, Campus School Society',
    photoSrc: './assets/images/messages/president-ranju-mehta.jpg',
    quote: 'Education should spark curiosity and kindle a lifelong love for learning.',
    quoteAuthor: 'Inspired by William Butler Yeats',
    paragraphs: [
      'Pre-primary school marks a child’s first step outside the home environment, and our foremost goal is to provide warmth, comfort, and a joyful transition. Since 1964, Campus Nursery School has been dedicated to making early schooling happy while staying aligned with modern pedagogical research and child psychology.',
      'Our open green campus lawns invite children to learn through discovery and play—an Active Learning approach that offers space, time, and hands-on exploration to connect with nature, peers, and new ideas.',
      'Focusing on balanced social, emotional, cognitive, and physical growth, we encourage cooperation rather than competition, helping young learners develop positive manners, emotional maturity, and a caring foundation for lifelong education.',
    ],
    signOffLines: ['Ranju Mehta', 'President', 'Campus School Society'],
  },
  {
    id: 'director',
    roleTab: "Director's Message",
    author: 'Dr. Parul Mittal',
    designation: 'Director, Campus Nursery School',
    photoSrc: './assets/images/messages/director-parul-mittal.jpg',
    letterTitle: 'Welcome to Campus Nursery School...',
    quote:
      'True early learning gives children a caring personal world rather than just routine lessons.',
    quoteAuthor: 'Inspired by Rabindranath Tagore',
    paragraphs: [
      'I warmly welcome you and your family to the Campus Nursery School community. Recognising parents as the first educators of every child, our team partners closely with families through mutual support and cooperation in a united, caring environment.',
      'Through collaborative teaching and adaptability—demonstrated even during the transition to creative online engagement during the pandemic—our staff remains committed to helping children discover themselves and the world around them.',
    ],
    boldParagraphIndexes: [],
    highlightPhrase: 'mutual support and cooperation',
    signOffLines: ['Dr. Parul Mittal', 'Director', 'Campus Nursery School'],
  },
];

export const GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: 'celebrations',
    route: 'gallery.php?id=Celebrations and Functions',
    title: 'Celebrations and Functions',
    summary:
      'Annual Function cultural performances, Diamond Jubilee stage events, Janmashtami, Baisakhi, and national festival celebrations at Campus Nursery School.',
    photos: [
      {
        src: './assets/images/gallery/celebrations-1.jpg',
        alt: 'Children performing on stage in blue costumes during the Annual Function',
        caption: 'Annual Function Stage Performance',
      },
      {
        src: './assets/images/gallery/celebrations-2.jpg',
        alt: 'Students dancing in colourful outfits at the school Annual Function',
        caption: 'Cultural Group Showcase',
      },
      {
        src: './assets/images/gallery/celebrations-3.jpg',
        alt: 'Children dressed in traditional attire celebrating Janmashtami inside the Campus Nursery School hall',
        caption: 'Janmashtami Celebration in School Hall',
      },
    ],
  },
  {
    id: 'active-learning',
    route: 'gallery.php?id=Active Learning',
    title: 'Active Learning',
    summary:
      'Sorting games, thick soft colour worksheets, sandpit exploration, splash pool origami boats, and outdoor lawn coordination activities.',
    photos: [
      {
        src: './assets/images/gallery/active-1.jpg',
        alt: 'Young child holding colourful pink and green sorting baskets in the classroom',
        caption: 'Sorting & Motor Readiness Activity',
      },
      {
        src: './assets/images/gallery/active-2.jpg',
        alt: 'Children colouring thick-line alphabet worksheets with soft crayons at red tables',
        caption: 'Thick Soft Colour & Alphabet Practice',
      },
      {
        src: './assets/images/gallery/active-3-hula-hoops.jpg',
        alt: 'Children playing with hula hoops on the green playground lawn',
        caption: 'Outdoor Lawn & Movement Games',
      },
    ],
  },
  {
    id: 'visits',
    route: 'gallery.php?id=Visits and Demonstrations',
    title: 'Visits and Demonstrations',
    summary:
      'Hands-on community awareness visits including the Jaipur Fire Service Engine demonstration, safety gear orientation, and 108 Emergency Ambulance session.',
    photos: [
      {
        src: './assets/images/gallery/visits-1.jpg',
        alt: 'Children standing beside a red Jaipur Fire Service engine during a safety visit',
        caption: 'Jaipur Fire Service Engine Visit',
      },
      {
        src: './assets/images/gallery/visits-2.jpg',
        alt: 'Fire safety officer showing protective gear to children and teachers',
        caption: 'Fire Safety Gear Demonstration',
      },
      {
        src: './assets/images/gallery/visits-3.jpg',
        alt: 'Children seated on mats observing a 108 Ambulance demonstration on school grounds',
        caption: '108 Emergency Ambulance Orientation',
      },
    ],
  },
];

export const ALUMNI_AND_PARENTS: VoiceTestimonial[] = [
  {
    id: 'agroneel-mandal',
    group: 'Alumni',
    name: 'Agroneel Mandal',
    roleOrDetail: 'Alumni · MFA History of Art (Kala Bhavan, Visva Bharati University)',
    photoSrc: './assets/images/voices/alumni-agroneel-mandal.jpg',
    paragraphs: [
      'A historian and photography enthusiast pursuing an MFA in History of Art after Honours in History, Agroneel has exhibited work nationally and internationally—including the Chennai Photo Biennale & Science Gallery Bengaluru (2021), a UNICEF & Lok Samvad Sansthan Rajasthan exhibition (2022), and exhibitions in Greece (2022).',
      'He warmly recalls his early teachers—Mrs. Ritu Dak, Mrs. Mamta Bhatia, Mrs. Nidhi Sharma, Mrs. Hema Yadav—as well as the care of Bhanwribaiji and staff, classroom camaraderie, swings, slides, and the green campus lawn that built his foundational values and confidence.',
    ],
    contacts: [
      'Instagram: @agroneel_mandal',
      'WhatsApp: +91-9461798026',
      'Facebook: AgroneelMandal',
      'Email: infoagroneelmandal@gmail.com',
    ],
    signOffLines: ['Agroneel Mandal', 'Alumni, Campus Nursery School'],
  },
  {
    id: 'parangat-mittal',
    group: 'Alumni',
    name: 'Parangat Mittal',
    roleOrDetail: 'Alumni (2001 Batch) · HW Engineer, Qualcomm India',
    photoSrc: './assets/images/voices/alumni-parangat-mittal.jpg',
    paragraphs: [
      'Having joined Campus Nursery School in 2001, Parangat credits the practical, hands-on learning environment with sharpening his early fine motor skills and making everyday lessons welcoming and memorable.',
    ],
    signOffLines: ['Parangat Mittal', 'HW Engineer, Qualcomm India'],
  },
  {
    id: 'vidushi',
    group: 'Alumni',
    name: 'Vidushi',
    roleOrDetail: 'Alumni, Campus Nursery School',
    photoSrc: './assets/images/voices/alumni-vidushi.jpg',
    paragraphs: [
      'Remembering the spacious playground, school hall, and warm classrooms, Vidushi expresses deep gratitude to the teachers and school staff for the joyful childhood memories and lifelong values instilled during her early years.',
    ],
    signOffLines: ['- Vidushi', 'Alumni'],
  },
  {
    id: 'aditi-singh',
    group: 'Alumni',
    name: 'Aditi Singh',
    roleOrDetail: 'Alumni, Campus Nursery School',
    photoSrc: './assets/images/voices/alumni-aditi-singh.jpg',
    paragraphs: [
      'Sharing fond memories of swings, supportive teachers, and joyful daily discovery, Aditi reflects on the strong foundation Campus Nursery School built and the continuing warmth felt whenever visiting the campus.',
    ],
    signOffLines: ['~ ADITI SINGH', '(a proud Alumni)'],
  },
  {
    id: 's-parimala',
    group: 'Parents',
    name: 'S Parimala IPS',
    roleOrDetail: 'Parent · IG, Personnel',
    photoSrc: './assets/images/voices/parent-s-parimala.jpg',
    paragraphs: [
      'Highlighting supportive teachers, joyful friendships, and daily learning, S Parimala notes that the discipline and punctuality her son learned at Campus Nursery School have stayed with him far beyond his preschool years.',
    ],
    signOffLines: ['S Parimala IPS', 'IG, Personnel'],
  },
  {
    id: 'rohit-jhalani',
    group: 'Parents',
    name: 'Rohit Jhalani',
    roleOrDetail: 'Parent of Parve & Vishesh · Former Captain, Rajasthan Ranji Trophy',
    photoSrc: './assets/images/voices/parent-rohit-jhalani.jpg',
    paragraphs: [
      'Both of his children, Parve and Vishesh, grew through hands-on learning experiences in an atmosphere built on curiosity, trust, and emotional safety—creating cherished childhood memories and lifelong values.',
    ],
    signOffLines: ['Rohit Jhalani', 'Former Captain Rajasthan, Ranji Trophy'],
  },
];
