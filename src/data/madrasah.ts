export type MadrasahProgramme = {
  slug: "quran" | "hifz" | "tajweed" | "arabic" | "islamic-studies";
  name: string;
  arabic: string;
  tagline: string;
  summary: string;
  description: string;
  whatsappTopic: string;
  image: string;
  imageAlt: string;
  focus: string[];
  format: string;
  suitableFor: string;
  progression: string;
  icon: "quran" | "hifz" | "tajweed" | "arabic" | "studies";
  availabilityNote?: string;
};

export type MadrasahTeacher = {
  id: string;
  name: string;
  role: string;
  islamicSubjects: string[];
  levels: string[];
  qualifications: string[];
  bio: string;
  image?: string;
  /** Set only when the institution explicitly confirms a shared appointment. */
  alsoTeachesSchool?: boolean;
};

export const madrasah = {
  intro:
    "The Evening Madrasah is the Islamic education division of DARS. It is a place of Qur'an, careful recitation, Arabic, Islamic knowledge and character — taught in the evening, with patience and high expectations, alongside the academic life of the school.",

  philosophy: {
    title: "Qur'an at the centre. Adab in practice.",
    body: [
      "The madrasah exists so that children can read the Qur'an with accuracy and beauty, understand what they learn, and carry its guidance into daily life.",
      "We begin with the individual: a child's current reading, confidence and readiness. Teaching is patient and explicit, revision is planned rather than left to chance, and progress is shared honestly with families.",
    ],
    points: [
      {
        title: "Recitation before speed",
        description:
          "Accuracy and adab come first. Fluency is built carefully, not rushed.",
      },
      {
        title: "Small, consistent steps",
        description:
          "Short, regular practice and structured revision matter more than occasional bursts.",
      },
      {
        title: "Knowledge into character",
        description:
          "What is learned in the madrasah should be visible in how a child speaks, behaves and treats others.",
      },
    ],
  },

  quote: {
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    translation: "My Lord, increase me in knowledge.",
    source: "Qur'an 20:114",
  },

  programmeNote:
    "Programmes are shown here as the madrasah's published framework. Current intakes, class availability and level allocation are confirmed by the madrasah office.",

  programmes: [
    {
      slug: "quran",
      name: "Qur'an studies",
      arabic: "القرآن الكريم",
      tagline: "Reading with accuracy. Reciting with adab.",
      summary:
        "A structured programme for learning to read the Qur'an correctly, building fluency and reciting with care.",
      description:
        "Qur'an studies is the foundation of the madrasah. Children learn the letters and their sounds, practise reading with increasing fluency, and are guided to recite with accuracy, patience and respect for the Qur'an.",
      whatsappTopic: "Qur'an studies programme",
      image: "/images/madrasah-quran.webp",
      imageAlt: "An open Qur'an with illuminated pages.",
      focus: [
        "Letter recognition and makharij",
        "Fluent, accurate reading",
        "Recitation with adab",
        "Regular revision and reading practice",
      ],
      format:
        "Small-group teaching in the evening, with reading practice and individual correction. Group sizes and session times are confirmed at placement.",
      suitableFor:
        "Children beginning to read the Qur'an, and those returning to reading who need to rebuild accuracy and confidence.",
      progression:
        "Progress is reviewed through regular reading. When a child is ready, they may move into Tajweed or be considered for Hifz.",
      icon: "quran",
    },
    {
      slug: "hifz",
      name: "Hifz",
      arabic: "حفظ القرآن",
      tagline: "A plan for memorisation. A habit of revision.",
      summary:
        "Supervised Qur'an memorisation with a personal plan, regular revision and careful attention to tajweed.",
      description:
        "Hifz is a serious commitment for the child and the family. The programme combines a clear memorisation plan with daily revision, so that what is memorised is retained and recited beautifully rather than rushed.",
      whatsappTopic: "Hifz programme",
      image: "/images/madrasah-book.webp",
      imageAlt: "A decorated Qur'an resting on a dark surface.",
      focus: [
        "A personal memorisation plan",
        "Daily revision and retention",
        "Tajweed within memorisation",
        "Accountability and steady progress",
      ],
      format:
        "Supervised memorisation sessions with regular revision and progress conversations. Placement follows a readiness conversation.",
      suitableFor:
        "Children with fluent Qur'an reading who are ready for a structured memorisation commitment. Family support at home is essential.",
      progression:
        "Progress is reviewed regularly with the Hifz supervisor and family. The pace is adjusted to the child's capacity and consistency.",
      icon: "hifz",
      availabilityNote:
        "Hifz places are subject to readiness assessment and the availability of supervised places. Confirm current availability with the madrasah office.",
    },
    {
      slug: "tajweed",
      name: "Tajweed",
      arabic: "تجويد",
      tagline: "Precision in every letter.",
      summary:
        "The rules and practice of beautiful, accurate recitation, taught through listening, correction and repetition.",
      description:
        "Tajweed gives the reciter the tools to give every letter its right and its due. The programme combines clear explanation of the rules with close listening, individual correction and repeated practice.",
      whatsappTopic: "Tajweed programme",
      image: "/images/madrasah-quran-sand.webp",
      imageAlt: "A Qur'an with a gold cover resting in soft light.",
      focus: [
        "Makharij al-huruf",
        "Rules of recitation",
        "Practical correction",
        "Recitation of selected portions",
      ],
      format:
        "Evening classes combining guided practice with individual recitation and feedback. Class times are confirmed at placement.",
      suitableFor:
        "Children who can read the Qur'an and wish to improve accuracy, beauty and consistency in recitation.",
      progression:
        "Students move through the rules at a steady pace and apply them to their own recitation. Readiness for Hifz is considered separately.",
      icon: "tajweed",
    },
    {
      slug: "arabic",
      name: "Arabic",
      arabic: "اللغة العربية",
      tagline: "The language of the Qur'an, opened with care.",
      summary:
        "Arabic reading, vocabulary and grammar taught to help children understand the language of the Qur'an.",
      description:
        "Arabic is taught as a living language and as the key to understanding the Qur'an. Children build reading confidence, learn vocabulary in context, and meet grammar gradually and clearly.",
      whatsappTopic: "Arabic programme",
      image: "/images/madrasah-door.webp",
      imageAlt: "Close detail of ornamented Islamic architecture.",
      focus: [
        "Reading and writing",
        "Vocabulary in context",
        "Grammar and sentence structure",
        "Listening and expression",
      ],
      format:
        "Evening classes grouped by level, with reading, written practice and conversation. Session times are confirmed at placement.",
      suitableFor:
        "Children at beginner and developing levels who want to read, understand and use Arabic with confidence.",
      progression:
        "Learners progress through carefully sequenced levels. Placement is based on current reading and understanding, not age alone.",
      icon: "arabic",
    },
    {
      slug: "islamic-studies",
      name: "Islamic studies",
      arabic: "الدراسات الإسلامية",
      tagline: "Knowledge that shapes conduct.",
      summary:
        "A structured introduction to Islamic belief, worship, the life of the Prophet ﷺ and good character.",
      description:
        "Islamic studies helps children understand what they believe, how they worship and how faith shapes everyday conduct. Teaching is clear, age-appropriate and rooted in respectful scholarship.",
      whatsappTopic: "Islamic studies programme",
      image: "/images/mosque-sunset.webp",
      imageAlt: "A mosque with minarets against a clear evening sky.",
      focus: [
        "Aqeedah — belief",
        "Fiqh of worship",
        "Seerah and prophetic character",
        "Akhlaq and adab",
      ],
      format:
        "Evening classes with explanation, discussion, practice and age-appropriate reflection. Session times are confirmed at placement.",
      suitableFor:
        "Children and young people building a clear, practical understanding of Islamic belief and practice.",
      progression:
        "Learning is sequenced by level so that knowledge deepens over time and is connected to conduct and worship.",
      icon: "studies",
    },
  ] as MadrasahProgramme[],

  levels: [
    {
      name: "Beginning",
      summary:
        "Letters, sounds and the first steps of reading, with plenty of guided practice and encouragement.",
    },
    {
      name: "Building",
      summary:
        "Greater fluency, consistent revision and the gradual application of tajweed rules.",
    },
    {
      name: "Deepening",
      summary:
        "Precision in recitation, memorisation where appropriate, Arabic comprehension and deeper Islamic knowledge.",
    },
  ],

  eveningRhythm: [
    {
      label: "Arrival",
      title: "Qur'an circle",
      detail:
        "Children settle into reading and revision with their group, beginning with what they already know.",
    },
    {
      label: "After Asr",
      title: "Guided study",
      detail:
        "Tajweed, Arabic or Islamic studies by level — explanation followed by practice and correction.",
    },
    {
      label: "After Maghrib",
      title: "Hifz & close",
      detail:
        "Memorisation, revision and a calm finish, with clear practice for the next session.",
    },
  ],

  schedule: {
    intro:
      "The evening is organised around prayer times and class allocation. Groups are kept small enough for individual reading and correction.",
    rows: [
      {
        session: "Qur'an reading & revision",
        focus: "Fluency, accuracy and revision",
        levels: "All levels",
      },
      {
        session: "Tajweed",
        focus: "Rules, listening and recitation practice",
        levels: "Building & deepening",
      },
      {
        session: "Arabic",
        focus: "Reading, vocabulary and grammar",
        levels: "Grouped by level",
      },
      {
        session: "Islamic studies",
        focus: "Knowledge, adab and practice",
        levels: "All levels",
      },
      {
        session: "Hifz",
        focus: "Memorisation and structured revision",
        levels: "By readiness",
      },
    ],
    note:
      "The evening timetable follows the seasonal prayer timetable, the academic year and each class's allocation. Current session times are confirmed by the madrasah office.",
  },

  admissions: {
    intro:
      "Admission to the Evening Madrasah is a separate journey from admission to the Morning School. The madrasah office considers each child's current Qur'an reading, level and readiness before confirming a place.",
    readiness:
      "Placement is based on a short, friendly readiness conversation and a listening assessment. A child is placed where they can make secure progress — not simply by age.",
    steps: [
      {
        title: "Start with an enquiry",
        description:
          "Message the administration on WhatsApp with your child's age, current Qur'an learning and the programme you are considering.",
      },
      {
        title: "Speak with the madrasah office",
        description:
          "A short conversation helps the office understand your child's experience, your hopes and any questions about the programme.",
      },
      {
        title: "Readiness conversation",
        description:
          "For Qur'an, Tajweed and Hifz, the madrasah may listen to your child read so that placement is appropriate.",
      },
      {
        title: "Placement & offer",
        description:
          "The madrasah confirms the programme, level, session times and start date, subject to availability.",
      },
      {
        title: "Registration",
        description:
          "Complete the registration details and confirm the family's attendance commitment before the first session.",
      },
    ] as { title: string; description: string }[],
    prepare: [
      "Parent or guardian contact details",
      "Emergency contact information",
      "Previous madrasah or Qur'an learning, where applicable",
      "Any medical or learning information the madrasah should know",
      "A family commitment to regular attendance and home revision",
    ],
    prepareNote:
      "The madrasah office confirms the exact registration details for your child's programme before a place is finalised.",
    fees: {
      title: "Fees",
      body:
        "Madrasah fees are not published on this website. The current fee schedule, payment terms and any applicable concessions are shared directly by the madrasah office.",
    },
    attendance: {
      title: "Attendance & home practice",
      body:
        "Progress in Qur'an and Arabic depends on regular attendance and short, consistent practice at home. The madrasah shares expectations with families at registration.",
    },
  },

  facultyRoles: [
    {
      title: "Madrasah leadership",
      description:
        "Programme oversight, placement, teaching quality and the pastoral care of madrasah students.",
    },
    {
      title: "Qur'an faculty",
      description:
        "Reading, recitation and individual correction, with careful attention to each child's level.",
    },
    {
      title: "Hifz supervision",
      description:
        "Memorisation plans, revision routines and regular progress conversations with families.",
    },
    {
      title: "Arabic & Islamic studies",
      description:
        "Language, belief, worship and character, taught clearly and age-appropriately.",
    },
  ],

  /**
   * Verified madrasah teacher profiles only.
   * Add entries here once names, roles, qualifications and photographs
   * have been confirmed and approved for publication.
   */
  teachers: [] as MadrasahTeacher[],

  teacherNote:
    "Published teacher profiles are added only after the madrasah has verified each name, role, qualification and photograph. Until the directory is published, the madrasah office can share the current faculty list on request.",
};

export const madrasahNav = [
  { label: "Overview", href: "/madrasah" },
  { label: "Programmes", href: "/madrasah/programmes" },
  { label: "Qur'an", href: "/madrasah/quran" },
  { label: "Hifz", href: "/madrasah/hifz" },
  { label: "Tajweed", href: "/madrasah/tajweed" },
  { label: "Arabic", href: "/madrasah/arabic" },
  { label: "Islamic studies", href: "/madrasah/islamic-studies" },
  { label: "Teachers", href: "/madrasah/teachers" },
  { label: "Admissions", href: "/madrasah/admissions" },
  { label: "Schedule", href: "/madrasah/schedule" },
];

export function getProgramme(slug: string): MadrasahProgramme | undefined {
  return madrasah.programmes.find((programme) => programme.slug === slug);
}
