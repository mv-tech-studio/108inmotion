"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { useSiteControl } from "@/context/site-control";
import { contactForSite, emailHref, phoneHref } from "@/lib/site-control/core";

export function WebsiteContactLinks({
  variant = "contact",
}: {
  variant?: "contact" | "footer" | "menu";
}) {
  const { publication } = useSiteControl();
  const contact = contactForSite(publication);
  const entries = [
    ...contact.emails.map((entry) => ({ ...entry, kind: "email" as const })),
    ...contact.phones.map((entry) => ({ ...entry, kind: "phone" as const })),
  ];
  if (!entries.length) return null;
  return (
    <div
      className={`website-contact-links website-contact-${variant}`}
      aria-label="Website contact details"
    >
      {entries.map((entry, index) => (
        <a
          key={`${entry.kind}-${index}`}
          className={
            variant === "footer"
              ? "footer-email"
              : variant === "contact"
                ? "contact-email"
                : ""
          }
          href={
            entry.kind === "email"
              ? emailHref(entry.value)
              : phoneHref(entry.value)
          }
        >
          <span>
            {entry.label && <small>{entry.label}</small>}
            <span>{entry.value}</span>
          </span>
          {entry.kind === "phone" ? (
            <Phone size={16} aria-hidden="true" />
          ) : (
            <ArrowUpRight
              size={variant === "contact" ? 18 : 15}
              aria-hidden="true"
            />
          )}
        </a>
      ))}
    </div>
  );
}
