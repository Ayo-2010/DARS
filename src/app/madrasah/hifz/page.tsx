import type { Metadata } from "next";
import { ProgrammeDetail } from "@/components/sections/ProgrammeDetail";

export const metadata: Metadata = {
  title: "Hifz",
  description:
    "Hifz at the DARS Evening Madrasah: supervised Qur'an memorisation with a personal plan, daily revision, attention to tajweed and regular progress conversations with families.",
};

export default function HifzPage() {
  return <ProgrammeDetail slug="hifz" />;
}
