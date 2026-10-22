import { siteConfig } from "@/data/site";

export type Division = "school" | "madrasah" | "general";
export type EnquiryKind = "general" | "admissions" | "visit" | "fees";

type EnquiryInput = {
  division?: Division;
  kind?: EnquiryKind;
  topic?: string;
};

const generalMessages: Record<Division, string> = {
  school:
    "Assalamu Alaikum. I would like to enquire about your morning school. Please provide information about the available classes, admission requirements, school hours and fees. Jazakumullahu Khairan.",
  madrasah:
    "Assalamu Alaikum. I would like to enquire about your evening Madrasah. Please provide information about the available Islamic programmes, class times, admission requirements and fees. Jazakumullahu Khairan.",
  general:
    "Assalamu Alaikum. I would like to enquire about your institution. Please let me know how I can obtain information about your morning school and evening Madrasah.",
};

const admissionsMessages: Record<"school" | "madrasah", string> = {
  school:
    "Assalamu Alaikum. I would like to enquire about admission to your morning school. Kindly provide information about the available classes, school hours, admission requirements, and fees. Jazakumullahu Khairan.",
  madrasah:
    "Assalamu Alaikum. I would like to enquire about admission to your evening Madrasah. Kindly provide information about the available Islamic programmes, class times, admission requirements, and fees. Jazakumullahu Khairan.",
};

const visitMessages: Record<"school" | "madrasah", string> = {
  school:
    "Assalamu Alaikum. I would like to arrange a visit to your morning school. Kindly let me know when a visit can be arranged and what I should prepare. Jazakumullahu Khairan.",
  madrasah:
    "Assalamu Alaikum. I would like to arrange a visit to your evening Madrasah. Kindly let me know when a visit can be arranged and what I should prepare. Jazakumullahu Khairan.",
};

function topicMessage(division: "school" | "madrasah", topic: string) {
  if (division === "school") {
    return `Assalamu Alaikum. I would like to enquire about the ${topic} at your morning school. Please provide information about the programme, admission requirements, school hours and fees. Jazakumullahu Khairan.`;
  }

  return `Assalamu Alaikum. I would like to enquire about the ${topic} at your evening Madrasah. Please provide information about the programme, class times, admission requirements and fees. Jazakumullahu Khairan.`;
}

export function buildEnquiryMessage({
  division = "general",
  kind = "general",
  topic,
}: EnquiryInput = {}): string {
  if (division !== "general" && kind === "admissions") {
    return admissionsMessages[division];
  }

  if (division !== "general" && kind === "visit") {
    return visitMessages[division];
  }

  if (division !== "general" && kind === "fees") {
    return `Assalamu Alaikum. Kindly share the current fee schedule and payment terms for your ${
      division === "school" ? "morning school" : "evening Madrasah"
    }. Jazakumullahu Khairan.`;
  }

  if (division !== "general" && topic) {
    return topicMessage(division, topic);
  }

  return generalMessages[division];
}

export function whatsappHref(input: EnquiryInput = {}): string {
  return whatsappLinkForMessage(buildEnquiryMessage(input));
}

export function whatsappLinkForMessage(message: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const base = number ? `https://wa.me/${number}` : "https://wa.me/";

  return `${base}?text=${encodeURIComponent(message)}`;
}

export function whatsappNumberDisplay(): string {
  if (siteConfig.contact.whatsappDisplay) {
    return siteConfig.contact.whatsappDisplay;
  }

  const number = siteConfig.contact.whatsappNumber;
  return number ? `+${number}` : "WhatsApp administration";
}

type FormMessageInput = {
  division: "school" | "madrasah";
  name: string;
  phone: string;
  age?: string;
  interest: string;
  message?: string;
};

export function buildFormMessage({
  division,
  name,
  phone,
  age,
  interest,
  message,
}: FormMessageInput): string {
  const divisionLabel =
    division === "school" ? "the morning school" : "the evening Madrasah";

  const lines = [
    "Assalamu Alaikum.",
    `I would like to enquire about ${divisionLabel}.`,
    "",
    `Name: ${name}`,
    `Contact number: ${phone}`,
  ];

  if (age?.trim()) {
    lines.push(`Student's age: ${age.trim()}`);
  }

  lines.push(`Interest: ${interest}`);

  if (message?.trim()) {
    lines.push("", message.trim());
  }

  lines.push("", "Jazakumullahu Khairan.");

  return lines.join("\n");
}
