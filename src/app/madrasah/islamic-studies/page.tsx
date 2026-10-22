import type { Metadata } from "next";
import { ProgrammeDetail } from "@/components/sections/ProgrammeDetail";

export const metadata: Metadata = {
  title: "Islamic Studies",
  description:
    "Islamic studies at the DARS Evening Madrasah: belief, worship, the life of the Prophet ﷺ and good character, taught clearly and age-appropriately.",
};

export default function IslamicStudiesPage() {
  return <ProgrammeDetail slug="islamic-studies" />;
}
