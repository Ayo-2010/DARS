import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  HeartPulse,
  Landmark,
  Languages,
  Palette,
  Sparkles,
  Waves,
} from "lucide-react";
import type { LearningArea } from "@/data/school";
import type { MadrasahProgramme } from "@/data/madrasah";

const programmeIcons = {
  quran: BookOpen,
  hifz: Sparkles,
  tajweed: Waves,
  arabic: Languages,
  studies: Landmark,
};

const learningIcons = {
  language: BookOpen,
  math: Calculator,
  science: FlaskConical,
  humanities: Globe2,
  arts: Palette,
  wellbeing: HeartPulse,
};

export function ProgrammeIcon({
  name,
  size = 20,
}: {
  name: MadrasahProgramme["icon"];
  size?: number;
}) {
  const Icon = programmeIcons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}

export function LearningAreaIcon({
  name,
  size = 20,
}: {
  name: LearningArea["icon"];
  size?: number;
}) {
  const Icon = learningIcons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
