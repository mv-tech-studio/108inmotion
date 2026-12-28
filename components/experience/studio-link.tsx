"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { studioHref } from "@/lib/studio-routes";
import { jumpToStudioAnchor } from "./studio-navigation";

type Props = ComponentPropsWithoutRef<"a"> & { href: string };

/** Same-page links share direct jumps, browser history, and keyboard focus. */
export function StudioLink({ href, children, onClick, ...props }: Props) {
  const destination = studioHref(href);
  if (destination.startsWith("#")) {
    return <a href={destination} {...props} onClick={event => {
      onClick?.(event);
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (props.target && props.target !== "_self") || props.download != null) return;
      if (jumpToStudioAnchor(destination, true, true)) event.preventDefault();
    }}>{children}</a>;
  }
  if (destination.startsWith("/") && !destination.startsWith("//")) return <Link href={destination} {...props} onClick={onClick}>{children}</Link>;
  return <a href={destination} {...props} onClick={onClick}>{children}</a>;
}
