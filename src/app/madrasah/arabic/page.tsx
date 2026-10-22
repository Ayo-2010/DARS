import type { Metadata } from "next";
import { ProgrammeDetail } from "@/components/sections/ProgrammeDetail";

export const metadata: Metadata = {
  title: "Arabic",
  description:
    "Arabic at the DARS Evening Madrasah: reading, vocabulary, grammar and expression, taught to help children understand the language of the Qur'an.",
};

export default function ArabicPage() {
  return <ProgrammeDetail slug="arabic" />;
}
