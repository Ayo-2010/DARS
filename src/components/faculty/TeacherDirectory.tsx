import Image from "next/image";
import { BadgeCheck, Users } from "lucide-react";
import { StarMark, WhatsAppIcon } from "@/components/brand/Icons";
import type { SchoolTeacher } from "@/data/school";
import type { MadrasahTeacher } from "@/data/madrasah";
import { whatsappHref } from "@/lib/whatsapp";

type TeacherDirectoryProps = {
  division: "school" | "madrasah";
  teachers: SchoolTeacher[] | MadrasahTeacher[];
  note: string;
  roles: { title: string; description: string }[];
};

export function TeacherDirectory({
  division,
  teachers,
  note,
  roles,
}: TeacherDirectoryProps) {
  const isSchool = division === "school";
  const divisionLabel = isSchool ? "Morning School" : "Evening Madrasah";

  return (
    <div className="faculty">
      {teachers.length > 0 ? (
        <div className="faculty__grid">
          {teachers.map((teacher) => {
            const subjects =
              "subjects" in teacher ? teacher.subjects : teacher.islamicSubjects;
            const shared =
              "alsoTeachesMadrasah" in teacher
                ? teacher.alsoTeachesMadrasah
                : "alsoTeachesSchool" in teacher
                  ? teacher.alsoTeachesSchool
                  : false;
            const initials = teacher.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("");

            return (
              <article className="faculty-card" key={teacher.id}>
                <div className="faculty-card__media">
                  {teacher.image ? (
                    <Image
                      src={teacher.image}
                      alt={`Portrait of ${teacher.name}`}
                      fill
                      sizes="(max-width: 720px) 100vw, 33vw"
                    />
                  ) : (
                    <span className="faculty-card__initials" aria-hidden="true">
                      {initials}
                    </span>
                  )}
                </div>
                <div className="faculty-card__body">
                  <p className="eyebrow">{teacher.role}</p>
                  <h3>{teacher.name}</h3>
                  <p>{teacher.bio}</p>
                  <div className="faculty-card__details">
                    <div>
                      <span>Teaching</span>
                      <p>{subjects.join(" · ")}</p>
                    </div>
                    <div>
                      <span>Qualifications</span>
                      <p>{teacher.qualifications.join(" · ")}</p>
                    </div>
                  </div>
                  {shared ? (
                    <span className="faculty-card__shared">
                      <Users size={13} aria-hidden="true" />
                      Confirmed shared appointment
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="faculty-empty">
          <div className="faculty-empty__mark" aria-hidden="true">
            <StarMark />
            <StarMark />
          </div>
          <div className="faculty-empty__copy">
            <p className="eyebrow">Faculty directory</p>
            <h3>{divisionLabel} teacher profiles are being verified</h3>
            <p>
              Names, roles, qualifications and photographs are published only
              after the institution has confirmed them. The directory is built
              to hold each division&apos;s faculty separately — without mixing
              the two.
            </p>
            <p className="faculty-empty__note">{note}</p>
            <a
              className="btn btn--outline"
              href={whatsappHref({
                division: isSchool ? "school" : "madrasah",
                topic: isSchool
                  ? "current faculty list for the Morning School"
                  : "current faculty list for the Evening Madrasah",
              })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="btn__wa" />
              <span>Request the current faculty list</span>
            </a>
          </div>
        </div>
      )}

      <div className="faculty-roles">
        <div className="faculty-roles__head">
          <p className="eyebrow">How the faculty is organised</p>
          <h3>Teaching roles across the {divisionLabel}</h3>
        </div>
        <div className="faculty-roles__grid">
          {roles.map((role, index) => (
            <article key={role.title} className="faculty-role">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h4>{role.title}</h4>
              <p>{role.description}</p>
            </article>
          ))}
        </div>
      </div>

      {teachers.length > 0 ? (
        <p className="faculty__verified">
          <BadgeCheck size={15} aria-hidden="true" />
          Every published profile is verified by the institution. Shared
          appointments are shown only when explicitly confirmed.
        </p>
      ) : null}
    </div>
  );
}
