/**
 * =============================================================================
 * CAMPUS NURSERY SCHOOL — VERIFIED SOURCE DATA
 * Source: 29_merged.pdf (campusnurseryschool.org / index_in.php & subpages)
 *
 * STRICT DATA INTEGRITY:
 * - Zero invented statistics, ratios, certifications, or claims.
 * - Blank or unrendered fields in 29_merged.pdf retain explicit placeholders:
 *   "[Add from file if needed]"
 * =============================================================================
 */

export const SCHOOL_IDENTITY = {
  name: 'Campus Nursery School',
  campusSubtitle: 'University of Rajasthan Campus, Jaipur',
  establishedYear: 1964,
  societyName: 'Campus School Society',
  societyRegisteredYear: 1967,
  journeyLabel: '62+ Years Journey',
  diamondJubileeLabel: '60th Diamond Jubilee (2024–2025)',
  addressPrimary: 'Campus Nursery School, Near Gandhi Bhawan, University of Rajasthan Campus, Jaipur-302004',
  addressMap:
    'Jawahar Lal Nehru Marg, Rajasthan University Campus, Talvandi, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302004',
  phones: ['+91 0141 2711084', '9413011084'],
  email: 'campusnurseryschool@gmail.com',
  websiteUrl: 'https://campusnurseryschool.org/',
  mapCoordinates: { lat: 26.884964, lng: 75.817789 },
  mapUrl:
    'https://maps.google.com/?cid=14960184337350291601&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
  mapListingRatingNote: 'Google Maps listing noted in contact.php: 4.2 (22)',
  legacyRoutes: [
    { label: 'Home', route: 'index_in.php', target: '#top' },
    { label: 'Background', route: 'about.php', target: '#about' },
    { label: 'Vision & Mission', route: 'vision.php', target: '#about' },
    { label: 'Building & Infrastructure', route: 'infrastructure.php', target: '#campus' },
    { label: 'Governing Council', route: 'management.php', target: '#community' },
    { label: 'Faculty & Staff', route: 'staff.php', target: '#community' },
    { label: 'Play Group', route: 'playgroup.php', target: '#classes' },
    { label: 'Nursery', route: 'nursery.php', target: '#classes' },
    { label: 'KG', route: 'kg.php', target: '#classes' },
    { label: 'Prep', route: 'prep.php', target: '#classes' },
    { label: 'Admission & Refund Policy', route: 'policies.php', target: '#admissions' },
    { label: 'Messages', route: 'message.php', target: '#messages' },
    { label: 'Gallery', route: 'gallery.php', target: '#gallery' },
    { label: 'News & Events', route: 'activities.php', target: '#notices' },
    { label: 'Application Portal (2027-28)', route: '/cns/', target: '#admissions' },
    { label: 'Contact Us', route: 'contact.php', target: '#contact' },
  ],
} as const;

export const GENERATED_IMAGES = {
  campusBuilding: {
    src: '/src/assets/images/cns_campus_building_1797317811234.jpg',
    alt: 'Campus Nursery School heritage sandstone building and shaded green courtyard at University of Rajasthan Campus, Jaipur',
  },
  outdoorPlay: {
    src: '/src/assets/images/cns_outdoor_play_1797317813058.jpg',
    alt: 'Outdoor play area with jungle gym, swings, slides, and shaded sandpit in a green campus garden',
  },
  activeLearning: {
    src: '/src/assets/images/cns_active_learning_1797317813986.jpg',
    alt: 'Well-ventilated preschool classroom with wooden blocks, clay modeling, drawing materials, and bilingual charts',
  },
  nonFireCooking: {
    src: '/src/assets/images/cns_nonfire_cooking_1797317813248.jpg',
    alt: 'Children activity table prepared for non-fire cooking, fresh fruit preparation, and plantation crafts',
  },
  libraryHall: {
    src: '/src/assets/images/cns_library_hall_1797317814194.jpg',
    alt: 'Preschool and parent library reading corner and spacious activity hall overlooking campus greenery',
  },
  campusGarden: {
    src: '/src/assets/images/cns_campus_garden_1797317815016.jpg',
    alt: 'Tree-lined neem walkway and lush green garden inside the University of Rajasthan Campus, Jaipur',
  },
} as const;

/** Source: index_in.php, about.php, vision.php */
export const HERITAGE_HIGHLIGHTS = [
  { label: 'Established', value: '1964', detail: 'University of Rajasthan Campus' },
  { label: 'Society Registered', value: '1967', detail: 'Campus School Society (Non-Profit)' },
  { label: 'School Community', value: '~200', detail: 'Children & 10 Teachers / Volunteers' },
  { label: 'Campus Area', value: '6,000 sq. ft.', detail: 'Indoor & Outdoor Learning Spaces' },
] as const;

/** Source: index_in.php, activities.php */
export interface NoticeItem {
  id: string;
  date: string;
  time?: string;
  type: 'News' | 'Event' | 'Celebration';
  title: string;
  locationOrSubtitle: string;
  description: string;
  route: string;
}

export const NOTICES_AND_EVENTS: NoticeItem[] = [
  {
    id: 'admission-2027-28',
    date: '01-12-2026',
    time: '10:16 am',
    type: 'News',
    title: 'Admissions Open Session 2027-28 — Apply Online',
    locationOrSubtitle: 'Online Application Portal (/cns/) & School Office',
    description:
      'Apply Online for Admission Session 2027-28 for Playgroup (2+ to 3 years), Nursery (3+ to 4 years), KG (4+ to 5 years), and Prep (5+ to 6 years) as on 31st March, 2027.',
    route: 'activities.php?ActivityType=News',
  },
  {
    id: 'birthday-wish-2026',
    date: '15-12-2026',
    type: 'Celebration',
    title: 'Happy Birthday — Playgroup (Phulwari)',
    locationOrSubtitle: 'Campus Nursery School Wishes',
    description:
      'Campus Nursery School wishes Happy Birthday to Playgroup (Phulwari): "Praying that your special day brings joy and happiness to you!"',
    route: 'index_in.php',
  },
  {
    id: 'diamond-jubilee-dec-2024',
    date: '19-12-2024',
    time: '03:00 pm',
    type: 'Event',
    title: '60th Diamond Jubilee Event',
    locationOrSubtitle: 'School Grounds',
    description:
      'Diamond Jubilee celebrations (2024–2025) commemorating 60+ years of Campus Nursery School, with events held across August, November, and December 2024.',
    route: 'activities.php?ActivityType=Events',
  },
  {
    id: '60th-annual-function-2024',
    date: '19-10-2024',
    type: 'Event',
    title: '60th Annual Function',
    locationOrSubtitle: 'Campus Nursery School',
    description: 'Annual cultural and student showcase celebrating the 60th year milestone.',
    route: 'activities.php?ActivityType=Events',
  },
  {
    id: 'erp-launch-2023',
    date: '01-12-2023',
    type: 'News',
    title: 'Online ERP Portal Launch',
    locationOrSubtitle: 'Samnvya SIMS & /cns/ Portal',
    description: 'Launch of the online ERP and admission portal for parents and school administration.',
    route: 'activities.php?ActivityType=News',
  },
  {
    id: '59th-annual-function-2023',
    date: '29-10-2023',
    type: 'Event',
    title: '59th Annual Function',
    locationOrSubtitle: 'Campus Nursery School',
    description: '59th Annual Function showcasing children’s creative, cultural, and stage confidence.',
    route: 'activities.php?ActivityType=Events',
  },
];

/** Source: playgroup.php, nursery.php, kg.php, prep.php, and /cns/ portal */
export interface ClassProgram {
  id: 'playgroup' | 'nursery' | 'kg' | 'prep';
  title: string;
  alternateTitle?: string;
  route: string;
  ageApril1: string;
  agePortal2027: string;
  minAgeYears: number;
  maxAgeYears: number;
  emphasis: string;
  summerTiming: string;
  winterTiming: string;
  motto?: string;
  sections: { heading: string; body: string }[];
  activities: string[];
  note?: string;
  image: { src: string; alt: string };
}

export const CLASS_PROGRAMS: ClassProgram[] = [
  {
    id: 'playgroup',
    title: 'Play Group',
    alternateTitle: 'Playgroup (Phulwari)',
    route: 'playgroup.php',
    ageApril1: 'Completed 2 years but less than 3 years as on April 1',
    agePortal2027: '2+ to 3 years as on 31st March, 2027',
    minAgeYears: 2,
    maxAgeYears: 3,
    emphasis: 'Smooth Transition from Home to School / Socio-Emotional Development',
    summerTiming: '9:30 A.M. to 12:00 Noon',
    winterTiming: '10:00 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Transition from Home to School',
        body: 'The youngest children are accommodated into the playgroup, for which we have a large open space with lots of play and learning material. The first step of your child to meet his generation is Play Group. The first and foremost objective is the smooth transition of the child from home to school. This section is backed with a team of teachers, assistant teachers and helpers.',
      },
      {
        heading: 'Development of Social Skills and Emotional Readiness',
        body: 'Children are taught to share toys and other play material; to take care and respect the objects around them; to be kind and friendly with other children; learn basic courtesies like thanking and saying sorry.',
      },
      {
        heading: 'Emotional Development',
        body: 'Building a bond of trust with the teacher, feeling safe and secure in the school premise helps in initial adjustment of the child in school. Play way method is the only method adopted in this section.',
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
    note: '*These are just few of the activities to enhance the child’s overall development in Play Group.',
    image: GENERATED_IMAGES.outdoorPlay,
  },
  {
    id: 'nursery',
    title: 'Nursery',
    route: 'nursery.php',
    ageApril1: 'Completed 3 years but less than 4 years as on April 1',
    agePortal2027: '3+ to 4 years as on 31st March, 2027',
    minAgeYears: 3,
    maxAgeYears: 4,
    emphasis: 'Reading, Writing, Arithmetic are subtly introduced',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Reading',
        body: 'Language is introduced as different sounds, helping to distinguish those sounds and to relate them to the names of the objects in their environment; this is how they learn A, B, C...',
      },
      {
        heading: 'Writing (Pediatric Motor Readiness)',
        body: 'It is the first time a child holds a thick soft colour to write or scribble. We take complete care that all the tasks of motor development are done at the right age of the child (Pediatric Recommendations). No forceful writing or activity is expected from the child, which may lead to deformations of the fingers. Pre-writing skills, beading, paper tearing, rolling, clay modelling, cutting & pasting are some of the activities which precede writing.',
      },
      {
        heading: 'Arithmetic',
        body: 'We endeavour to provide learning through observation and practical tasks related to the child’s daily environment. Children learn to understand numbers after pre-arithmetic skills like concepts of big and small, few and many etc. Recognising, visualising and associating quantity helps in meaningful understanding of numbers.',
      },
    ],
    activities: [
      'Phonetic & Object Sound Association',
      'Thick Soft Colour Scribbling & Drawing',
      'Beading & Paper Tearing',
      'Rolling & Clay Modelling',
      'Cutting & Pasting',
      'Pre-Arithmetic Quantity Observation (Big/Small, Few/Many)',
    ],
    image: GENERATED_IMAGES.activeLearning,
  },
  {
    id: 'kg',
    title: 'KG',
    route: 'kg.php',
    ageApril1: 'Completed 4 years but less than 5 years as on April 1',
    agePortal2027: '4+ to 5 years as on 31st March, 2027',
    minAgeYears: 4,
    maxAgeYears: 5,
    emphasis: 'Developing Writing Skills and Word Building',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    motto: 'I SEE I FORGET · I SAY I REMEMBER · I DO I UNDERSTAND',
    sections: [
      {
        heading: 'Active Learning & Alphabet Confidence',
        body: 'This is the stage where the child does by himself the first letter to the last letter of the alphabets. He/she develops confidence in himself to understand the writing skills.',
      },
      {
        heading: 'Bilingual Word Building & Numeracy',
        body: 'Children learn to make words with the help of phonetic sounds both in Hindi and in English. Number skills are developed further; concepts of addition and subtraction are subtly introduced.',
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
    image: GENERATED_IMAGES.libraryHall,
  },
  {
    id: 'prep',
    title: 'Prep',
    route: 'prep.php',
    ageApril1: 'Completed 5 years but less than 6 years as on April 1',
    agePortal2027: '5+ to 6 years as on 31st March, 2027',
    minAgeYears: 5,
    maxAgeYears: 6,
    emphasis: 'Developing Independence & Confidence',
    summerTiming: '8:00 A.M. to 12:00 Noon',
    winterTiming: '8:30 A.M. to 12:30 P.M.',
    sections: [
      {
        heading: 'Formal Primary School Readiness',
        body: 'Science, Mathematics, Music, Language - Hindi and English, General Awareness, Personal Health and Hygiene are a few areas in which the child gains deeper insight and is now thoroughly prepared to enter the formal primary school.',
      },
      {
        heading: 'Structured Practice by End of First Term',
        body: 'The syllabus of this section is set in such a way that by the end of First Term, they are doing more of worksheets, mock tests and mentally getting geared to enter primary school.',
      },
    ],
    activities: [
      'Science & General Awareness',
      'Mathematics Foundations',
      'Hindi & English Language',
      'Music',
      'Personal Health and Hygiene',
      'Worksheets & Mock Tests (by end of First Term)',
    ],
    image: GENERATED_IMAGES.nonFireCooking,
  },
];

/** Source: message.php, message.php?message=VC, index_in.php */
export interface LeadershipMessage {
  id: 'vc' | 'president' | 'director';
  roleTab: string;
  author: string;
  designation: string;
  date?: string;
  quote?: string;
  quoteAuthor?: string;
  letterheadMeta?: string[];
  paragraphs: string[];
  completenessNote?: string;
  route: string;
}

export const LEADERSHIP_MESSAGES: LeadershipMessage[] = [
  {
    id: 'vc',
    roleTab: 'Vice-Chancellor',
    author: 'Prof. (Dr.) Bhagwati Prasad Saraswat',
    designation: 'Vice-Chancellor, University of Rajasthan & Ex-officio Patron, Campus School Society',
    date: '01.12.2026',
    route: 'message.php?message=VC',
    letterheadMeta: [
      'University of Rajasthan — NAAC Accredited A+ (CGPA 3.40)',
      'JLN Marg, Jaipur (Raj.) 302004, Bharat',
      'Tel (Office): 0141-2707863 · Mobile: 9414007655 · Email: vcuorj@gmail.com',
    ],
    paragraphs: [
      'I am happy to learn that Campus Nursery School, University of Rajasthan, Jaipur is bringing out its Prospectus 2027.',
      'The school has a long journey of over 62 years to impart pre-primary education to the children of University employees as well as the children from different parts of Jaipur. It has grown in leaps and bounds during the last several decades as a pioneer institution in the field of early childhood education for little ones to prepare them for formal schooling.',
      'I, being the Ex-officio Patron of Campus School Society, feel privileged to be associated with this esteemed organization. I am sure that the school will continue to play its stellar role in imparting education with devotion and dedication to uphold its great tradition. The dedicated staff and management of Campus Nursery School are playing a vital role in shaping them as a responsible citizen.',
      'Extending my best wishes.',
    ],
  },
  {
    id: 'president',
    roleTab: 'President',
    author: 'Mrs. Ranju Mehta',
    designation: 'President, Campus School Society',
    route: 'message.php',
    quote: 'Education is not the filling of a pail but the lighting of a fire.',
    quoteAuthor: 'W.B. Yeats',
    paragraphs: [
      'Guided by W.B. Yeats’s vision that education is the lighting of a fire, Campus Nursery School focuses on a smooth, affectionate transition from home to school through Early Childhood Care and Education (ECCE).',
      'Our active learning approach nurtures holistic social, emotional, cognitive, and physical growth in a joyful setting that values collaboration over competition.',
    ],
    completenessNote:
      'Summary from verified points in 29_merged.pdf. [Full verbatim President’s Message text from message.php: Add from file if needed]',
  },
  {
    id: 'director',
    roleTab: 'Director',
    author: 'Dr. Parul Mittal',
    designation: 'Director, Campus Nursery School (Ph.D. Nutrition, UGC-NET, ICAR-NET, M.Sc. Food & Nutrition, B.Sc. Home Sc. Gold Medalist DU, B.Ed.)',
    route: 'message.php',
    quote: 'Welcome to the Campus Nursery School',
    quoteAuthor: 'From the Desk of Director (index_in.php) · Inspired by Rabindranath Tagore’s philosophy of child-centered learning',
    paragraphs: [
      'Parents are a child’s first educators, and our school works in collaborative care with families so every child feels secure, curious, and valued.',
      'Drawing upon Rabindranath Tagore’s educational ideals and our experience adapting to new technologies and creative online learning during COVID-19, we continue to provide attentive, activity-rich early childhood care.',
    ],
    completenessNote:
      'Summary from verified points in 29_merged.pdf & index_in.php. [Full verbatim Director’s Message text & Rabindranath Tagore quote from message.php: Add from file if needed]',
  },
];

/** Source: about.php, vision.php */
export const BACKGROUND_AND_VISION = {
  backgroundParagraphs: [
    'Campus Nursery School was established in the year 1964 in the University of Rajasthan Campus with the vision to serve the society by providing pre-primary education at 4 levels — Play Group, Nursery, KG and Prep — for children from 2 to 6 years. The cooperative venture of Campus residents has grown from a modest beginning of only twelve children and three voluntary teachers to about 200 children and ten teachers and volunteers.',
    'The school is run by a non-profitable, registered society: Campus School Society.',
    'The aim of the school is to provide pre-set education to children of University employees, and to a limited extent to Non-University children, in a free and creative atmosphere through planned activities that will help in a balanced physical, emotional, cognitive and language development. In order to reduce the performance oriented stress on the very young child, which is harmful for its personality, the school has a four tier system of Play Group, Nursery, KG and Prep classes, in which the child will generally remain for one session in each class. There are no exams, however, we have regular assessment, based on which the child is promoted to the next class.',
    'The Campus School Society is a service oriented, non-commercial organization, which runs on the basis of voluntary participation of its members. The society does not receive any financial aid from any organization/Government. Presently it runs a Pre-School Educational Programme. The Campus School is a registered body, founded by University staff members of various categories in 1964. The General Assembly of the school consists of its Founder Members, Life Members and all parents. It has the overall ownership of the school. It elects the President from amongst the Founder Members for a term of three years. Day-to-day management is looked after by the Governing Council, which also elects the other bearers from amongst the Founder Members. Parents and teachers are represented on the Governing Council. All policies related to admission, learning programmes, selection of staff, financial control etc. are decided by the Governing Council of which the Director of the school is the Jt. Secretary. The lists of present office bearers is mentioned in the diary.',
  ],
  visionMilestones: [
    {
      year: '1964 & 1967',
      title: 'Founded by Three Campus Mothers & Registered Society',
      text: 'Three campus mothers unable to find a pre-primary school for their little ones decided to start one themselves with the blessings of the Vice-Chancellor and the approval of the Director, Gandhi Bhawan to use their premises. The vision and mission for the children were simple: playing and learning in a joyful, loving and beautiful environment. Once the number of children increased, teachers were engaged and Campus School Society was born and registered in 1967 with representative membership of all categories of staff members of the University and its affiliated colleges.',
    },
    {
      year: 'Constitution & Inclusion',
      title: 'Egalitarian, Non-Discriminatory & Supportive Atmosphere',
      text: 'The constitution of the Society reflects the vision and mission: "to provide education in a free and creative atmosphere through planned activities that will help to stimulate a balanced physical, cognitive, emotional, social, spiritual and cultural development; to stimulate the learning of skills in an atmosphere where class, caste, gender and other distinctions do not exist; to lay emphasis on the development of an understanding of democratic and egalitarian values and citizen’s responsibilities" and "to give special facilities and support to children of economically and socially disadvantaged parents", as well as to children with special needs.',
    },
    {
      year: 'Academic Partnership',
      title: 'University Human Development Lab & Ryerson’s College, Toronto',
      text: 'Located on the University campus, the school benefits from interaction with high-level academicians in fields related to education—especially the University Department of Human Development, which uses the school as its laboratory for M.Sc. students. Campus Nursery School developed its theme-based Active Learning curriculum over several years of deliberation and implementation, at one stage with the expertise and involvement of Ryerson’s College, Toronto.',
    },
    {
      year: '2022 Onwards',
      title: 'Resilience & Parent Partnership',
      text: 'During the Corona pandemic, our staff adjusted to very difficult demands with the cooperation of parents to fulfill our mission of providing high-quality early childhood education and care in a joyful and sensitive environment. As a parent you automatically become a part of our management in this adventure of educating your child.',
    },
  ],
};

/** Source: infrastructure.php */
export const INFRASTRUCTURE_DETAILS = {
  area: '6,000 sq. ft.',
  summary:
    'The building and infrastructure of a school are considered a key element in a child’s growth and holistic development. The 6,000 sq. ft. area is developed for physical and mental activities where children are close to nature and develop their physical and creative skills.',
  facilities: [
    { name: 'Spacious Well-Ventilated Classrooms', detail: 'Bright, airy learning spaces tailored for ages 2 to 6.' },
    { name: 'Large Activity Hall', detail: 'Audiovisual facility for value-based stories, visual learning, themes, and concepts.' },
    { name: 'Non-Fire Cooking Lab', detail: 'Hands-on culinary exploration and life-skills activity area.' },
    { name: 'Cognitive Activity Room', detail: 'Dedicated space for puzzles, sorting, memory games, and guided inquiry.' },
    { name: 'Preschool & Parent Library', detail: 'Collection of books covering interesting topics for preschoolers and their parents.' },
    { name: 'Outdoor Garden & Play Zone', detail: 'Jungle gym, splash pool, sandpit, and lush green garden with safe swings and slides.' },
    { name: 'Open Outdoor Play Space', detail: 'Huge open space surrounding the school building for free outdoor play.' },
    { name: 'Age-Appropriate Washrooms', detail: 'Separate washrooms for boys and girls equipped with age-appropriate fittings.' },
  ],
};

/** Source: index_in.php, gallery.php */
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
] as const;

export interface GalleryCollection {
  id: 'celebrations' | 'active-learning' | 'visits';
  title: string;
  route: string;
  summary: string;
  observedMomentsInPdf: string[];
  image: { src: string; alt: string };
}

export const GALLERY_COLLECTIONS: GalleryCollection[] = [
  {
    id: 'celebrations',
    title: 'Celebrations and Functions',
    route: 'gallery.php?id=Celebrations and Functions',
    summary:
      'Annual Functions (59th & 60th), 60th Diamond Jubilee celebrations (2024–2025), National Festivals, Rangoli/Diwali celebrations, Grandparents Day, and Fun Fair events.',
    observedMomentsInPdf: [
      'Stage performances & group dances from Annual Functions',
      'Leadership felicitation & Diamond Jubilee moments',
      'Festival rangoli circles and traditional costume days',
      'Annual Fun Fair posters & campus celebrations',
    ],
    image: GENERATED_IMAGES.campusBuilding,
  },
  {
    id: 'active-learning',
    title: 'Active Learning',
    route: 'gallery.php?id=Active Learning',
    summary:
      'Theme-based hands-on learning across Play Group, Nursery, KG, and Prep: clay modelling, thick-crayon scribbling, non-fire cooking, sand play, splash pool, plantation, and outdoor slides.',
    observedMomentsInPdf: [
      'Non-fire cooking workshops with children wearing chef caps',
      'Paper tearing, collage, clay modelling, and block sorting',
      'Splash pool, sandpit exploration, and garden plantation drives',
      'Outdoor swings, slides, and collaborative floor activities',
    ],
    image: GENERATED_IMAGES.activeLearning,
  },
  {
    id: 'visits',
    title: 'Visits and Demonstrations',
    route: 'gallery.php?id=Visits and Demonstrations',
    summary:
      'Field trips and live community-helper demonstrations on campus helping young children connect classroom themes to real life.',
    observedMomentsInPdf: [
      'Fire brigade engine & safety demonstration on school grounds',
      'Ambulance & emergency medical response awareness visit',
      'Police patrol, mounted horse unit & dog squad demonstrations',
      'Interactive Q&A sessions with community helpers',
    ],
    image: GENERATED_IMAGES.outdoorPlay,
  },
];

/** Source: index_in.php / 29_merged.pdf summary */
export const ALUMNI_AND_PARENTS = [
  {
    name: 'Parangat Mittal',
    group: 'Alumni',
    quote: '[Full testimonial quote from website archive — Add from file if needed]',
  },
  {
    name: 'Agroneel Mandal',
    group: 'Alumni',
    quote: '[Full testimonial quote from website archive — Add from file if needed]',
  },
  {
    name: 'Aditi Singh',
    group: 'Alumni',
    quote: '[Full testimonial quote from website archive — Add from file if needed]',
  },
  {
    name: 'Vidushi',
    group: 'Alumni',
    quote: '[Full testimonial quote from website archive — Add from file if needed]',
  },
  {
    name: 'S Parimala IPS',
    group: 'Parent',
    quote: '[Full parent testimonial quote from website archive — Add from file if needed]',
  },
  {
    name: 'Rohit Jhalani',
    group: 'Parent',
    quote: '[Full parent testimonial quote from website archive — Add from file if needed]',
  },
] as const;

/** Source: staff.php */
export interface StaffMember {
  role: string;
  name: string;
  qualifications: string;
  photoNote?: string;
}

export const FACULTY_AND_STAFF: StaffMember[] = [
  {
    role: 'Director',
    name: 'Dr. Parul Mittal',
    qualifications:
      'Ph.D. (Nutrition), UGC-NET, ICAR-NET, M.Sc. (Food & Nutrition), B.Sc. (Home Sc.) Gold Medalist from Delhi University, B.Ed.',
  },
  {
    role: 'Coordinator & Teacher',
    name: 'Mrs. Pooja Sharma',
    qualifications:
      "M.A. (Sociology), M.A. (Pol.Sc.), B.A., Certificate in Computer Application, DECE, Nursery Teacher's Training (2 Year)",
  },
  {
    role: 'Teacher',
    name: 'Mrs. Shabana Zafar Khan',
    qualifications: 'M.A. English, M.A. Urdu, B.A., NTT (2 Yr)',
  },
  {
    role: 'Teacher',
    name: 'Mrs. Pooja Charan',
    qualifications: 'B.A., B.Ed., DECE',
  },
  {
    role: 'Teacher',
    name: 'Mrs. Archna Tiwari',
    qualifications: 'M.A. (Sociology), B.Com., DECE, NTT (2 Yr)',
  },
  {
    role: 'Teacher',
    name: 'Mrs. Pratibha Dhakad',
    qualifications: 'M.A. (Hindi), B.Sc., B.Ed.',
  },
  {
    role: 'Teacher',
    name: 'Mrs. Priya Daga',
    qualifications: 'B.Com., NTT',
  },
  {
    role: 'Office Superintendent',
    name: 'Mr. Ramji Lal Sharma',
    qualifications: 'M.Com. (Bus. Adm.)',
    photoNote: '[Staff photograph unrendered in staff.php PDF — Add from file if needed]',
  },
];

/** Source: management.php (The Governing Council 2021-2024) */
export interface CouncilMember {
  role: string;
  name: string;
  affiliation?: string;
  isPlaceholder?: boolean;
}

export const GOVERNING_COUNCIL: CouncilMember[] = [
  {
    role: 'Patron',
    name: 'Prof. Alpana Kateja',
    affiliation: 'Vice-Chancellor, University of Rajasthan',
  },
  {
    role: 'Patron / Hony. Secretary (per Founder record)',
    name: 'Mrs. G. J. Unnithan',
    affiliation: 'Founder Member & Past President',
  },
  {
    role: 'President',
    name: 'Mrs. Ranju Mehta',
  },
  {
    role: 'Vice-President',
    name: 'Dr. Rajesh K. Sharma',
    affiliation: 'Department of Political Science, University of Rajasthan',
  },
  {
    role: 'Hony. Secretary / Founder Member',
    name: 'Dr. Darshan Kaur Narang',
  },
  {
    role: 'Treasurer',
    name: 'Dr. Girish Goyal',
  },
  {
    role: 'Joint Secretary & Director',
    name: 'Dr. Parul Mittal',
  },
  {
    role: 'Founder Members (Other)',
    name: 'Prof. H. C. Bhartiya',
  },
  {
    role: 'Founder Members (Other) / Life Member',
    name: 'Prof. K. L. Kamal',
    affiliation: 'Former Vice-Chancellor, University of Rajasthan',
  },
  {
    role: 'Founder Members (Other) / Life Member',
    name: 'Mr. S. K. Pokharna',
    affiliation: 'Former President & Financial Advisor',
  },
  {
    role: 'Life Members (Elected)',
    name: 'Prof. P. J. John',
    affiliation: 'Department of Zoology, University of Rajasthan',
  },
  {
    role: 'Life Members (Elected) / Teachers’ Representative',
    name: 'Mr. Deepak Mahan',
  },
  {
    role: "Vice-Chancellor's Nominee / Life Member",
    name: 'Prof. Shailendra K. Gupta',
    affiliation: 'Department of Physics, University of Rajasthan',
  },
  {
    role: 'Coordinator',
    name: 'Mrs. Pooja Sharma',
  },
  {
    role: "Teachers' Representative (Slot)",
    name: '[Add from file if needed]',
    affiliation: 'Blank photo/name slot in management.php grid',
    isPlaceholder: true,
  },
  {
    role: "Parents' Representative (Slot 1)",
    name: '[Add from file if needed]',
    affiliation: 'Elected parent representative slot',
    isPlaceholder: true,
  },
  {
    role: "Parents' Representative (Slot 2)",
    name: '[Add from file if needed]',
    affiliation: 'Elected parent representative slot',
    isPlaceholder: true,
  },
  {
    role: "Parents' Representative (Slot 3)",
    name: '[Add from file if needed]',
    affiliation: 'Elected parent representative slot',
    isPlaceholder: true,
  },
  {
    role: "Parents' Representative (Slot 4)",
    name: '[Add from file if needed]',
    affiliation: 'Elected parent representative slot',
    isPlaceholder: true,
  },
];

/** Source: policies.php & /cns/ */
export const ADMISSION_AND_REFUND_POLICY = {
  governingCouncilResolution:
    'Governing Council resolution dated 12.02.2022, effective 2022–23 onwards, aligned with NEP 2020 age rules.',
  admissionWindow:
    'Admissions open every year from the first week of January before the 1st April session start. Application forms are available on payment at the school and online via the /cns/ Application Portal.',
  schoolDocumentsChecklist: [
    'Nagar Nigam / Municipal Corporation Birth Certificate (2 copies)',
    'Child Aadhaar Card (2 copies, if available)',
    'Parents’ Aadhaar Cards — Father & Mother (2 copies each)',
    'Mamta Card / Vaccination Record (2 copies)',
    'Gate Pass Authorization with Passport Sized Photograph of Gate Pass Holders',
    '7 Passport Sized Photographs of the Child',
    '1st Term & 2nd Term Fee Cheques',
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
  concessions: [
    {
      category: 'University of Rajasthan & Affiliated College Faculty',
      basis: 'Fee concession on first-come-first-served basis',
    },
    {
      category: 'Admin / Non-Teaching Staff',
      basis: 'Fee concession on first-come-first-served basis',
    },
    {
      category: 'Sahayak Karamchari',
      basis: 'Fee concession on first-come-first-served basis',
    },
    {
      category: 'Economically Weaker Section (EWS)',
      basis: 'Considered on a case-by-case basis',
    },
  ],
  refundSchedule: [
    {
      window: 'Before 15th March',
      deduction: '25% of 1st term fee deducted',
      refund: '75% of 1st term fee refunded + 2nd term PDC (dated 1st Sept) returned',
    },
    {
      window: 'After 15th March and before 31st August',
      deduction: '1st term fee non-refundable',
      refund: '2nd term PDC returned',
    },
    {
      window: '1st – 30th September',
      deduction: '25% of 2nd term fee deducted',
      refund: '75% of 2nd term fee refunded',
    },
    {
      window: 'After 30th September',
      deduction: '100%',
      refund: 'No refund',
    },
  ],
};

/** Source: Footer across all pages in 29_merged.pdf */
export const SAMNVYA_FOOTER = {
  title: 'Samnvya: The Information Management System (SIMS)',
  email: 'admin@samnvya.com',
  tel: '+91-9509386565',
  copyright: '© Samnvya 2017-2026 - All Rights Reserved',
  termsRoute: 'cns/sections/Terms.php',
} as const;
