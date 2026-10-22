/**
 * ─────────────────────────────────────────────────────────────
 * SHARED INSTITUTION CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 * This is the single source of truth for information that belongs
 * to the whole institution. Change values here once and they update
 * across the entire website.
 *
 * The institution name below is a working brand for this build.
 * Replace `name`, `fullName`, `arabicName` and the contact details
 * with the institution's verified information before launch.
 */

/**
 * Only statically referenced `process.env.NEXT_PUBLIC_*` expressions are
 * inlined by Next.js. These must stay as direct member expressions: the same
 * values are needed in client components (the header, the floating button and
 * the enquiry forms all build WhatsApp links in the browser).
 *
 * A dynamic lookup such as process.env[key] works on the server but resolves
 * to undefined in the browser bundle.
 */
const env = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "",
  facebook: process.env.NEXT_PUBLIC_FACEBOOK ?? "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE ?? "",
};

const digitsOnly = (value: string) => value.replace(/\D/g, "");

export const siteConfig = {
  name: "DARS",
  fullName: "DARS School & Madrasah",
  arabicName: "دَرْس",
  tagline: "One institution. Two paths of learning.",
  description:
    "DARS is one institution with two divisions: a morning school for formal academic education and an evening madrasah for Qur'an, Arabic, Islamic studies and character development.",
  ethos: "Knowledge · Character · Faith",

  contact: {
    /**
     * One shared number, as confirmed in the brief. The same number is
     * used for both divisions; only the prefilled WhatsApp message changes.
     */
    whatsappNumber: digitsOnly(env.whatsappNumber),
    whatsappDisplay: env.whatsappDisplay.trim(),
    phone: env.phone.trim(),
    email: env.email.trim(),
    campusName: "DARS Main Campus",
    addressLines: ["Main Campus", "Full address shared on enquiry"],
    visitNote:
      "Campus visits and meetings with the administration are arranged in advance.",
    responseNote:
      "Messages are answered by the shared administration team during office hours.",
  },

  socials: [
    { label: "Instagram", href: env.instagram.trim() },
    { label: "Facebook", href: env.facebook.trim() },
    { label: "YouTube", href: env.youtube.trim() },
  ].filter((social) => social.href.length > 0),

  divisions: {
    school: {
      name: "Morning School",
      shortName: "School",
      descriptor: "Formal academic education",
      arabic: "المدرسة",
      href: "/school",
      summary:
        "A structured academic programme for children, taught in the morning on the shared campus.",
    },
    madrasah: {
      name: "Evening Madrasah",
      shortName: "Madrasah",
      descriptor: "Islamic education",
      arabic: "المدرسة الإسلامية",
      href: "/madrasah",
      summary:
        "Qur'an, Tajweed, Hifz, Arabic and Islamic studies, taught in the evening on the shared campus.",
    },
  },

  offices: [
    {
      name: "Admissions Office",
      description:
        "Enquiries about applications, class placement, visits and the admissions journey for either division.",
    },
    {
      name: "School Office",
      description:
        "Day-to-day matters for families of the morning school: attendance, timetable and class communication.",
    },
    {
      name: "Madrasah Office",
      description:
        "Day-to-day matters for madrasah families: Qur'an groups, evening attendance and programme placement.",
    },
  ],

  values: [
    {
      title: "Knowledge with purpose",
      description:
        "Learning pursued with curiosity, discipline and humility — and put to good use.",
    },
    {
      title: "Character in practice",
      description:
        "Adab shaped through daily habits, honest relationships and responsibility to others.",
    },
    {
      title: "Faith at the centre",
      description:
        "The Qur'an and Islamic teaching ground the madrasah and give the whole institution its moral compass.",
    },
    {
      title: "One community",
      description:
        "Families, teachers and students known, supported and held to high expectations.",
    },
  ],

  commitments: [
    {
      title: "Safeguarding first",
      description:
        "The wellbeing and protection of every child is the first consideration in every decision.",
    },
    {
      title: "Verified information",
      description:
        "The website publishes programmes, people and dates only once the institution has confirmed them.",
    },
    {
      title: "Partnership with parents",
      description:
        "Clear communication, honest expectations and an open door to the administration.",
    },
    {
      title: "Continuous improvement",
      description:
        "A culture of review, professional learning and careful attention to the details that matter.",
    },
  ],
} as const;

export type NavLink = {
  label: string;
  href: string;
  summary?: string;
};

export type NavGroup = {
  label: string;
  href: string;
  children?: NavLink[];
  featured?: NavLink;
};

export const mainNav: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Morning School",
    href: "/school",
    children: [
      { label: "School overview", href: "/school", summary: "The division at a glance" },
      { label: "Academics", href: "/school/academics", summary: "Curriculum and approach" },
      { label: "Classes", href: "/school/classes", summary: "Stages and learning groups" },
      { label: "Teachers", href: "/school/teachers", summary: "Faculty directory" },
      { label: "Admissions", href: "/school/admissions", summary: "Joining the school" },
      { label: "Calendar", href: "/school/calendar", summary: "Terms and weekly rhythm" },
      { label: "Facilities", href: "/school/facilities", summary: "Spaces for learning" },
    ],
    featured: { label: "Explore the Morning School", href: "/school" },
  },
  {
    label: "Evening Madrasah",
    href: "/madrasah",
    children: [
      { label: "Madrasah overview", href: "/madrasah", summary: "The division at a glance" },
      { label: "Programmes", href: "/madrasah/programmes", summary: "The full programme list" },
      { label: "Qur'an studies", href: "/madrasah/quran", summary: "Reading and recitation" },
      { label: "Hifz", href: "/madrasah/hifz", summary: "Memorisation and revision" },
      { label: "Tajweed", href: "/madrasah/tajweed", summary: "Precision in recitation" },
      { label: "Arabic", href: "/madrasah/arabic", summary: "The language of the Qur'an" },
      { label: "Islamic studies", href: "/madrasah/islamic-studies", summary: "Knowledge and practice" },
      { label: "Teachers", href: "/madrasah/teachers", summary: "Madrasah faculty" },
      { label: "Admissions", href: "/madrasah/admissions", summary: "Joining the madrasah" },
      { label: "Schedule", href: "/madrasah/schedule", summary: "The evening rhythm" },
    ],
    featured: { label: "Explore the Evening Madrasah", href: "/madrasah" },
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "Admissions overview", href: "/admissions", summary: "Two separate journeys" },
      { label: "Morning School admissions", href: "/school/admissions", summary: "School application route" },
      { label: "Evening Madrasah admissions", href: "/madrasah/admissions", summary: "Madrasah registration route" },
    ],
  },
  { label: "News & Events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Institution",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Admissions", href: "/admissions" },
      { label: "News & events", href: "/news" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Morning School",
    links: [
      { label: "School overview", href: "/school" },
      { label: "Academics", href: "/school/academics" },
      { label: "Classes", href: "/school/classes" },
      { label: "Teachers", href: "/school/teachers" },
      { label: "Admissions", href: "/school/admissions" },
      { label: "Calendar", href: "/school/calendar" },
      { label: "Facilities", href: "/school/facilities" },
    ],
  },
  {
    title: "Evening Madrasah",
    links: [
      { label: "Madrasah overview", href: "/madrasah" },
      { label: "Programmes", href: "/madrasah/programmes" },
      { label: "Qur'an studies", href: "/madrasah/quran" },
      { label: "Hifz", href: "/madrasah/hifz" },
      { label: "Tajweed", href: "/madrasah/tajweed" },
      { label: "Arabic", href: "/madrasah/arabic" },
      { label: "Islamic studies", href: "/madrasah/islamic-studies" },
      { label: "Teachers", href: "/madrasah/teachers" },
      { label: "Admissions", href: "/madrasah/admissions" },
      { label: "Schedule", href: "/madrasah/schedule" },
    ],
  },
];
