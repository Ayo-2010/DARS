export type GalleryCategory =
  | "Campus"
  | "Morning School"
  | "Evening Madrasah"
  | "Details";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  size?: "wide" | "tall" | "standard";
};

export const gallery: GalleryItem[] = [
  {
    id: "morning-room",
    src: "/images/school-classroom.webp",
    alt: "A teacher working with children in a bright classroom.",
    caption: "Morning light in the learning rooms",
    category: "Morning School",
    size: "wide",
  },
  {
    id: "quran-open",
    src: "/images/madrasah-quran.webp",
    alt: "An open Qur'an with illuminated borders.",
    caption: "The Qur'an at the centre",
    category: "Evening Madrasah",
    size: "tall",
  },
  {
    id: "library",
    src: "/images/library.webp",
    alt: "A curved library with shelves of books.",
    caption: "A place for reading",
    category: "Campus",
  },
  {
    id: "mosque",
    src: "/images/mosque-sunset.webp",
    alt: "A mosque with minarets beneath a clear evening sky.",
    caption: "Evening light over the masjid",
    category: "Evening Madrasah",
    size: "tall",
  },
  {
    id: "classroom",
    src: "/images/school-classroom.webp",
    alt: "A teacher working with a class of children.",
    caption: "Teaching, side by side",
    category: "Morning School",
  },
  {
    id: "door",
    src: "/images/madrasah-door.webp",
    alt: "Ornamented detail of an Islamic doorway.",
    caption: "Geometry and adab",
    category: "Details",
    size: "tall",
  },
  {
    id: "study",
    src: "/images/school-learning.webp",
    alt: "Children writing together at their desks.",
    caption: "Learning together",
    category: "Morning School",
    size: "wide",
  },
  {
    id: "quran-sand",
    src: "/images/madrasah-quran-sand.webp",
    alt: "A gold-covered Qur'an resting in soft light.",
    caption: "A book to return to",
    category: "Evening Madrasah",
  },
  {
    id: "science",
    src: "/images/school-science.webp",
    alt: "Glassware on a science bench.",
    caption: "Careful observation",
    category: "Morning School",
  },
  {
    id: "books",
    src: "/images/books.webp",
    alt: "A stack of colourful books.",
    caption: "Foundations in reading",
    category: "Details",
  },
  {
    id: "early-years",
    src: "/images/school-early-years.webp",
    alt: "Books and alphabet blocks on a table.",
    caption: "The first steps",
    category: "Morning School",
  },
  {
    id: "community",
    src: "/images/school-community.webp",
    alt: "Children sitting together in a school courtyard.",
    caption: "A community of learners",
    category: "Campus",
    size: "wide",
  },
  {
    id: "empty-class",
    src: "/images/school-empty-class.webp",
    alt: "An empty classroom prepared for the day.",
    caption: "Order and readiness",
    category: "Campus",
  },
  {
    id: "book-rest",
    src: "/images/madrasah-book.webp",
    alt: "A decorated Qur'an resting on a dark surface.",
    caption: "Prepared for revision",
    category: "Evening Madrasah",
    size: "tall",
  },
  {
    id: "shelf",
    src: "/images/books-shelf.webp",
    alt: "A shelf of well-used books.",
    caption: "Knowledge, gathered",
    category: "Details",
  },
  {
    id: "math",
    src: "/images/math.webp",
    alt: "Handwritten mathematical equations.",
    caption: "Reasoning made visible",
    category: "Morning School",
  },
];

export const galleryNote =
  "Images on this website are representative of the learning environments described. Approved photographs of students and staff are published only with consent. Contact the administration for the current campus gallery.";
