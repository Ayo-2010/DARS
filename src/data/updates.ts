export type Notice = {
  title: string;
  body: string;
  label: string;
  href: string;
  action: string;
};

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const notices: Notice[] = [
  {
    title: "Admissions enquiries",
    body:
      "The administration welcomes enquiries for the Morning School and the Evening Madrasah. Current intake, class availability and fees are confirmed directly by the relevant office.",
    label: "Admissions",
    href: "/admissions",
    action: "See the two admissions journeys",
  },
  {
    title: "Campus visits by arrangement",
    body:
      "Visits are arranged individually so that families can see the learning environment and speak with the right team. Message the administration to request a suitable time.",
    label: "Visits",
    href: "/contact",
    action: "Arrange a visit",
  },
  {
    title: "Verified information",
    body:
      "Term dates, teacher profiles, fee schedules and event dates appear on this website only after the institution has verified them. Where something is not yet shown, please ask the office.",
    label: "Information",
    href: "/about",
    action: "How the institution is organised",
  },
];

export const guides: Guide[] = [
  {
    slug: "morning-school-and-evening-madrasah",
    title: "Morning school and evening madrasah: understanding the difference",
    excerpt:
      "Two divisions, one institution. A plain-language guide to what each provides, how they differ and why the distinction matters when you enquire.",
    category: "Choosing a path",
    readingTime: "4 min read",
    image: "/images/school-classroom.webp",
    imageAlt: "A teacher working with children in a morning classroom.",
    sections: [
      {
        heading: "One institution, two educational services",
        paragraphs: [
          "DARS operates a formal school in the morning and an Islamic madrasah in the evening. They share an institutional identity, a campus and a single administration contact, but they are not the same programme with a different timetable.",
          "The morning school is built around formal academic education: language, mathematics, science, humanities, creativity and movement. The evening madrasah is built around Qur'an, Tajweed, Hifz, Arabic, Islamic studies and character.",
        ],
      },
      {
        heading: "Different teachers, different programmes",
        paragraphs: [
          "Each division has its own faculty directory. A teacher is not assumed to teach in both divisions; a shared appointment appears only when the institution has explicitly confirmed it.",
          "The programmes, class levels and timetables are also separate. A child's class in the morning school does not determine their Qur'an group in the evening, and a madrasah placement does not create a school place.",
        ],
      },
      {
        heading: "Separate admissions, one conversation",
        paragraphs: [
          "Admission to each division is its own journey. The school considers age-appropriate placement, the application and availability. The madrasah considers current Qur'an reading, readiness and the right programme level.",
          "Both journeys begin through the same administration contact. The website prepares a different WhatsApp message for each division so that your enquiry arrives with the right context from the start.",
        ],
      },
      {
        heading: "Which should you enquire about first?",
        paragraphs: [
          "If your main question is about formal academic education, school hours, class placement or the school curriculum, begin with the Morning School.",
          "If your main question is about Qur'an reading, memorisation, Tajweed, Arabic or Islamic studies, begin with the Evening Madrasah. If you are considering both, say so in your message; the team can explain the practical arrangements.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-division",
    title: "Choosing the right division for your child",
    excerpt:
      "A few careful questions can make the first conversation more useful — whether you are looking for academic schooling, Islamic learning, or both.",
    category: "For parents",
    readingTime: "3 min read",
    image: "/images/school-learning.webp",
    imageAlt: "Children writing together at their desks.",
    sections: [
      {
        heading: "Begin with the outcome you are seeking",
        paragraphs: [
          "Families come to an institution with different priorities. Some need a full academic school programme. Some want their child to read the Qur'an with accuracy and confidence. Many want both, in different parts of the day.",
          "Naming the outcome first makes it easier to identify the right division and the right person to speak with. It also prevents assumptions about what one division includes.",
        ],
      },
      {
        heading: "Ask about placement, not just age",
        paragraphs: [
          "In the school, placement depends on the stage, the application and availability. In the madrasah, placement depends on a readiness conversation and current Qur'an reading.",
          "A useful first message includes your child's age, current class or year, and a short description of their previous learning. This helps the administration give you a specific answer rather than a general one.",
        ],
      },
      {
        heading: "Consider the family routine",
        paragraphs: [
          "Morning school and evening madrasah place different demands on a family's day. Travel, rest, homework and home revision all matter.",
          "If you are considering both divisions, ask about the practical rhythm before committing: the school timetable, the madrasah session window and the expectations for home practice.",
        ],
      },
      {
        heading: "Ask for the current information",
        paragraphs: [
          "Class availability, fees, session times and intake arrangements change. The website keeps institutional facts configurable and publishes verified details only.",
          "For anything that affects your decision now, ask the administration directly. A short WhatsApp conversation is usually the fastest route to the current position.",
        ],
      },
    ],
  },
  {
    slug: "what-to-expect-from-a-campus-visit",
    title: "What to expect from a campus visit",
    excerpt:
      "A visit should answer real questions. Here is how to prepare, what to look for and what to ask each division.",
    category: "Admissions",
    readingTime: "4 min read",
    image: "/images/school-empty-class.webp",
    imageAlt: "An orderly classroom prepared for learning.",
    sections: [
      {
        heading: "Arrange the visit in advance",
        paragraphs: [
          "Campus visits are arranged with the administration so that the right member of staff is available and the learning day is not disrupted.",
          "State which division you would like to see, your child's age and the main questions you hope to answer. If you are considering both divisions, ask whether both can be covered in one visit.",
        ],
      },
      {
        heading: "Look at the ordinary, not only the impressive",
        paragraphs: [
          "A good visit shows you how an ordinary day works: how children arrive, how classrooms are organised, how reading is taught, how transitions are handled and how staff speak to children.",
          "Ask to see the spaces that matter for your child's stage. Ask how the school communicates with families and how it responds when a child needs help.",
        ],
      },
      {
        heading: "Questions for the Morning School",
        paragraphs: [
          "What does a typical morning look like for my child's class? How is progress assessed and shared? What support is available if my child finds a subject difficult? What are the current arrival and dismissal times?",
          "Ask for the current uniform and materials list, and confirm the document set required for an application.",
        ],
      },
      {
        heading: "Questions for the Evening Madrasah",
        paragraphs: [
          "How is my child's Qur'an level assessed? Which programme would be appropriate? How much home revision is expected? How are session times affected by seasonal prayer times?",
          "For Hifz, ask specifically about readiness, supervision, revision routines and the current availability of places.",
        ],
      },
    ],
  },
  {
    slug: "supporting-quran-learning-at-home",
    title: "Supporting Qur'an learning at home",
    excerpt:
      "Small, consistent habits matter more than long, occasional sessions. Practical guidance for families alongside madrasah study.",
    category: "Learning",
    readingTime: "3 min read",
    image: "/images/madrasah-quran.webp",
    imageAlt: "An open Qur'an with illuminated pages.",
    sections: [
      {
        heading: "Keep practice short and regular",
        paragraphs: [
          "Qur'an learning rewards consistency. A short daily session, repeated through the week, is usually more effective than a long session squeezed into one evening.",
          "Ask the madrasah what has been assigned for the week and how it should be practised. The teacher's guidance should shape the home routine.",
        ],
      },
      {
        heading: "Listen, even when you cannot correct",
        paragraphs: [
          "A parent does not need to be a tajweed expert to help. Listening attentively, encouraging careful reading and making sure practice happens is already valuable support.",
          "If you can read yourself, read together. If you cannot, ask the teacher for a simple way to check that the assigned portion has been completed.",
        ],
      },
      {
        heading: "Protect the routine from perfection",
        paragraphs: [
          "Some days will be harder than others. The goal is a steady habit, not a perfect record. Keep the space calm, put the Qur'an away with respect and return the next day.",
          "If your child is struggling, tell the madrasah early. A change of pace or a different practice method is often more helpful than additional pressure.",
        ],
      },
      {
        heading: "Connect learning to adab",
        paragraphs: [
          "Qur'an learning is not only technical. It is an opportunity to teach care for the book, respect for the teacher, patience with oneself and kindness at home.",
          "Let your child see that what they learn in the madrasah matters in ordinary life. That connection is part of the education itself.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
