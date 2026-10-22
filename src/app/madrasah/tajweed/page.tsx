import type { Metadata } from "next";
import { ProgrammeDetail } from "@/components/sections/ProgrammeDetail";

export const metadata: Metadata = {
  title: "Tajweed",
  description:
    "Tajweed at the DARS Evening Madrasah: the rules and practice of accurate recitation, taught through explanation, close listening, individual correction and repetition.",
};

export default function TajweedPage() {
  return <ProgrammeDetail slug="tajweed" />;
}
