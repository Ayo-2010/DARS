"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { madrasahNav } from "@/data/madrasah";
import { schoolNav } from "@/data/school";

type DivisionNavProps = {
  division: "school" | "madrasah";
};

export function DivisionNav({ division }: DivisionNavProps) {
  const pathname = usePathname();
  const items = division === "school" ? schoolNav : madrasahNav;

  return (
    <nav
      className={`division-bar division-bar--${division}`}
      aria-label={`${division === "school" ? "Morning School" : "Evening Madrasah"} pages`}
    >
      <div className="container division-bar__inner">
        <span className="division-bar__label">
          {division === "school" ? "Morning School" : "Evening Madrasah"}
        </span>
        <div className="division-bar__links">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active ? "is-active" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
