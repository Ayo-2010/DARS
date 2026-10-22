export type LearningArea = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  topics: string[];
  icon: "language" | "math" | "science" | "humanities" | "arts" | "wellbeing";
};

export type SchoolStage = {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  focus: string[];
  experience: string;
};

export type SchoolFacility = {
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export type AdmissionsStep = {
  title: string;
  description: string;
};

export type SchoolTeacher = {
  /** A stable slug used for anchors and future profile pages. */
  id: string;
  name: string;
  role: string;
  subjects: string[];
  classLevels: string[];
  qualifications: string[];
  bio: string;
  image?: string;
  /** Set only when the institution explicitly confirms a shared appointment. */
  alsoTeachesMadrasah?: boolean;
};

export const school = {
  intro:
    "The Morning School is the formal academic division of DARS. It provides a structured, broad education in a calm and purposeful environment — where strong foundations in language, number and enquiry sit alongside character, responsibility and a genuine love of learning.",

  philosophy: {
    title: "An education with foundations and horizons",
    body: [
      "Children learn best when they feel known. Our approach begins with attentive teaching, clear routines and a calm environment in which every child can take part.",
      "From those foundations, we build breadth: confident literacy and numeracy, scientific curiosity, an understanding of people and place, and the courage to create. Academic standards matter, and so does the character with which those standards are carried.",
    ],
    points: [
      {
        title: "Clear, cumulative learning",
        description:
          "Knowledge is sequenced carefully so that each stage builds securely on the last.",
      },
      {
        title: "Teaching that adapts",
        description:
          "Explanation, guided practice and independent work are balanced to meet the needs of the class.",
      },
      {
        title: "A calm, ordered day",
        description:
          "Predictable routines and high expectations help children feel secure and ready to learn.",
      },
    ],
  },

  learningAreas: [
    {
      id: "language",
      title: "Language & literacy",
      summary: "Reading, writing, speaking and listening across the curriculum.",
      detail:
        "Language is the foundation of school life. Children are taught to read with fluency and understanding, to write with clarity and purpose, and to speak and listen with confidence and courtesy.",
      topics: ["Reading & comprehension", "Writing & composition", "Oracy", "Literature & language study"],
      icon: "language",
    },
    {
      id: "mathematics",
      title: "Mathematics & reasoning",
      summary: "Number fluency, problem solving and logical thought.",
      detail:
        "Mathematics is taught for understanding, not only recall. Children build secure number sense, learn to explain their thinking and apply mathematical ideas to unfamiliar problems.",
      topics: ["Number & place value", "Geometry & measure", "Data & probability", "Problem solving"],
      icon: "math",
    },
    {
      id: "science",
      title: "Science & discovery",
      summary: "Observation, enquiry and understanding of the natural world.",
      detail:
        "Practical investigation gives children a feel for how knowledge is built. They observe closely, ask careful questions, record what they find and connect ideas to the world around them.",
      topics: ["Scientific enquiry", "Living things", "Materials & matter", "Earth & space"],
      icon: "science",
    },
    {
      id: "humanities",
      title: "Humanities & citizenship",
      summary: "People, places, history and responsible participation.",
      detail:
        "Children learn about the communities and civilisations that shape the present, and about the responsibilities that come with belonging to a community.",
      topics: ["History", "Geography", "Society & citizenship", "Ethics & reflection"],
      icon: "humanities",
    },
    {
      id: "creativity",
      title: "Creativity & expression",
      summary: "Art, design, music and performance as languages of ideas.",
      detail:
        "Creative work teaches children to notice, experiment and persevere. They learn skills of craft and presentation, and the discipline of refining an idea.",
      topics: ["Visual art", "Design & making", "Music", "Performance"],
      icon: "arts",
    },
    {
      id: "wellbeing",
      title: "Health, movement & wellbeing",
      summary: "Physical confidence, teamwork and personal wellbeing.",
      detail:
        "Movement and play are part of a complete education. Children build physical skills, learn to work as a team and develop the habits that support lasting wellbeing.",
      topics: ["Sport & movement", "Health & nutrition", "Teamwork", "Personal development"],
      icon: "wellbeing",
    },
  ] as LearningArea[],

  stages: [
    {
      id: "early-years",
      name: "Early Years",
      kicker: "The first steps",
      summary:
        "A gentle, purposeful introduction to school life, built around play, language, number and routine.",
      focus: [
        "Language, listening and early reading",
        "Number sense and practical reasoning",
        "Social confidence and independence",
        "Routines, care and adab",
      ],
      experience:
        "Learning is active and concrete, with generous opportunities for play, story, movement and making. Adults observe carefully and move each child forward at the right pace.",
    },
    {
      id: "primary",
      name: "Primary",
      kicker: "Foundations",
      summary:
        "A broad curriculum that establishes fluency in literacy and mathematics while opening the wider world of knowledge.",
      focus: [
        "Reading fluency and comprehension",
        "Written and spoken expression",
        "Mathematical reasoning",
        "Science, humanities, creativity and movement",
      ],
      experience:
        "Children take increasing responsibility for their own work, guided by clear expectations and regular feedback. Subjects are connected so that learning feels coherent rather than fragmented.",
    },
    {
      id: "middle",
      name: "Middle Years",
      kicker: "Depth & direction",
      summary:
        "Greater subject depth, independent study and the confidence to think carefully and communicate clearly.",
      focus: [
        "Subject-specific knowledge and skills",
        "Independent research and study habits",
        "Argument, analysis and presentation",
        "Leadership, service and self-direction",
      ],
      experience:
        "Students are expected to question, explain and apply what they know. They practise the habits of serious study and begin to understand how their choices shape their next stage.",
    },
  ] as SchoolStage[],

  dayRhythm: [
    {
      label: "Arrival",
      title: "A settled start",
      detail:
        "Children arrive to a predictable beginning: greeting, registration and a calm transition into the day's learning.",
    },
    {
      label: "Morning",
      title: "Core academic blocks",
      detail:
        "The clearest thinking time is given to literacy, mathematics and the subjects that require sustained attention.",
    },
    {
      label: "Midday",
      title: "Play, prayer & refreshment",
      detail:
        "A proper break for movement, food and reset — followed by a purposeful return to learning.",
    },
    {
      label: "Afternoon",
      title: "Enquiry, creativity & close",
      detail:
        "Science, humanities, creative work and enrichment round out the day before a clear and orderly finish.",
    },
  ],

  facilities: [
    {
      name: "Classrooms for focus",
      summary:
        "Calm, well-organised rooms where teaching can be clear and children can concentrate.",
      image: "/images/school-empty-class.webp",
      imageAlt: "An ordered classroom with desks and natural light.",
    },
    {
      name: "Library & reading room",
      summary:
        "A quiet home for books, research and the habit of reading for pleasure.",
      image: "/images/library.webp",
      imageAlt: "Bookshelves in a warm library.",
    },
    {
      name: "Science & discovery",
      summary:
        "A practical space for observation, experiment and the careful recording of findings.",
      image: "/images/school-science.webp",
      imageAlt: "Glassware prepared for a science lesson.",
    },
    {
      name: "Arts & making",
      summary:
        "Room to draw, build, rehearse and refine — where ideas become something visible.",
      image: "/images/books.webp",
      imageAlt: "A stack of colourful books and learning materials.",
    },
    {
      name: "Prayer & reflection",
      summary:
        "A clean, quiet space for prayer and reflection, used with care and respect.",
      image: "/images/madrasah-door.webp",
      imageAlt: "Ornamented detail of an Islamic doorway.",
    },
    {
      name: "Outdoor play & sport",
      summary:
        "Space for movement, teamwork and the healthy release of energy between lessons.",
      image: "/images/school-community.webp",
      imageAlt: "Children sitting together outdoors at school.",
    },
  ] as SchoolFacility[],

  facilitiesNote:
    "Learning spaces are described here as part of the school's provision. Exact facilities, access arrangements and safety information are confirmed during a campus visit.",

  calendar: {
    intro:
      "The academic year is organised into three terms. Exact start and end dates, holidays and school events are published in the official term calendar before each academic year.",
    terms: [
      { name: "Term One", detail: "Opening weeks, routines and the first cycle of assessment." },
      { name: "Term Two", detail: "A sustained teaching block with enrichment and parent consultation." },
      { name: "Term Three", detail: "Consolidation, end-of-year progress and transition to the next class." },
    ],
    week: [
      { label: "Monday – Thursday", detail: "Core academic programme, assemblies and enrichment." },
      { label: "Friday", detail: "A shorter academic rhythm with prayer and community time." },
      { label: "Saturday – Sunday", detail: "Weekend. Family time and madrasah evening classes continue." },
    ],
    note:
      "The school timetable and official term dates are issued by the school office. Contact the administration for the current calendar.",
  },

  admissions: {
    intro:
      "Admission to the Morning School is a separate journey from admission to the Evening Madrasah. Enquiries begin with a conversation with the shared administration team; placement is confirmed by the school after the school's own process is complete.",
    eligibility:
      "The school admits children into age-appropriate stages and confirms placement after reviewing the application, availability and the child's readiness for the requested class.",
    steps: [
      {
        title: "Start with an enquiry",
        description:
          "Contact the admissions team on WhatsApp with your child's age and the class or stage you are considering.",
      },
      {
        title: "Visit the school",
        description:
          "Arrange a visit to see the campus, meet the school office and ask questions about the academic programme.",
      },
      {
        title: "Submit an application",
        description:
          "Complete the school's application form and provide the documents requested for your child's class.",
      },
      {
        title: "Placement conversation",
        description:
          "The school may invite your child for a conversation or readiness assessment so that placement is appropriate.",
      },
      {
        title: "Offer & enrolment",
        description:
          "If a place is offered, the school confirms the class, start date, uniform and materials list, and fee arrangements.",
      },
    ] as AdmissionsStep[],
    prepare: [
      "Completed school application form",
      "Birth certificate or identity documents",
      "Previous school report, where applicable",
      "Recent passport-style photographs",
      "Any learning-support or medical information the school should know",
    ],
    prepareNote:
      "The admissions office confirms the exact document set for your child's class before an application is submitted.",
    fees: {
      title: "Fees",
      body:
        "School fees are not published on this website. The current fee schedule, payment terms and any applicable concessions are shared directly by the admissions office.",
    },
    uniform: {
      title: "Uniform & learning materials",
      body:
        "The current uniform requirements and learning materials list are issued with an offer of admission and confirmed by the school office.",
    },
    hours: {
      title: "School hours",
      body:
        "The school operates in the morning. Exact arrival, dismissal and lesson timings are confirmed by the school office and published in the school timetable.",
    },
  },

  facultyRoles: [
    {
      title: "Academic leadership",
      description:
        "Curriculum, teaching quality, assessment and the day-to-day academic life of the school.",
    },
    {
      title: "Class teachers",
      description:
        "The consistent adult who knows each child, guides the class and works closely with families.",
    },
    {
      title: "Subject specialists",
      description:
        "Focused teaching in areas such as language, mathematics, science, humanities and the arts.",
    },
    {
      title: "Learning support",
      description:
        "Careful support for children who need additional challenge or a different route into the curriculum.",
    },
  ],

  /**
   * Verified school teacher profiles only.
   * Add entries here once names, roles, qualifications and photographs
   * have been confirmed and approved for publication.
   */
  teachers: [] as SchoolTeacher[],

  teacherNote:
    "Published teacher profiles are added only after the school has verified each name, role, qualification and photograph. Until the directory is published, the administration can share the current faculty list on request.",
};

export const schoolNav = [
  { label: "Overview", href: "/school" },
  { label: "Academics", href: "/school/academics" },
  { label: "Classes", href: "/school/classes" },
  { label: "Teachers", href: "/school/teachers" },
  { label: "Admissions", href: "/school/admissions" },
  { label: "Calendar", href: "/school/calendar" },
  { label: "Facilities", href: "/school/facilities" },
];
