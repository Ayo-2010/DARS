import type { Metadata } from "next";
import { ProgrammeDetail } from "@/components/sections/ProgrammeDetail";

export const metadata: Metadata = {
  title: "Qur'an Studies",
  description:
    "Qur'an studies at the DARS Evening Madrasah: letter recognition, accurate reading, recitation with adab and structured revision, taught in small evening groups.",
};

export default function QuranPage() {
  return <ProgrammeDetail slug="quran" />;
}
