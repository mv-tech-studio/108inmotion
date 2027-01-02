"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { EventDecoration } from "./event-effects";
import { useSiteControl } from "@/context/site-control";

export function CampaignLayer({
  paused = false,
  reduced = false,
}: {
  paused?: boolean;
  reduced?: boolean;
}) {
  const pathname = usePathname();
  const { publication, preview } = useSiteControl();
  const campaign = publication.campaign;
  const [dismissed, setDismissed] = useState<string | null>(null);
  if (/^\/(admin|forge|announcements)(\/|$)/.test(pathname)) return null;
  return (
    <>
      {preview && (
        <div className="site-preview-label" role="status">
          Private preview · Nothing here is published · Enquiries are disabled
        </div>
      )}
      {campaign && (
        <EventDecoration
          effect={campaign.decoration}
          paused={paused || reduced}
        />
      )}
      {campaign?.banner.title &&
        dismissed !== `${campaign.id}:${campaign.activatedAt}` && (
          <aside className="site-event-banner" aria-label={campaign.title}>
            <div>
              <span>{campaign.title}</span>
              <strong>{campaign.banner.title}</strong>
              {campaign.banner.description && (
                <p>{campaign.banner.description}</p>
              )}
              {campaign.banner.href && campaign.banner.linkLabel && (
                <a href={campaign.banner.href}>{campaign.banner.linkLabel} ↗</a>
              )}
            </div>
            <button
              type="button"
              aria-label="Dismiss event announcement"
              onClick={() =>
                setDismissed(`${campaign.id}:${campaign.activatedAt}`)
              }
            >
              ×
            </button>
          </aside>
        )}
    </>
  );
}
