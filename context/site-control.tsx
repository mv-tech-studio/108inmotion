"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  EMPTY_PUBLICATION,
  effectiveTheme,
  parsePublication,
  type PublishedRow,
} from "@/lib/site-control/core";
import { applySiteTheme } from "@/lib/site-control/theme";

const SiteControlContext = createContext({
  publication: EMPTY_PUBLICATION,
  revision: 0,
  preview: false,
});
export const useSiteControl = () => useContext(SiteControlContext);

export function SiteControlProvider({
  initial,
  children,
}: {
  initial: PublishedRow | null;
  children: ReactNode;
}) {
  const [row, setRow] = useState(initial);
  const [previewConfig, setPreviewConfig] = useState<
    PublishedRow["config"] | null
  >(null);
  const [preview, setPreview] = useState(false);
  const publication = previewConfig ?? row?.config ?? EMPTY_PUBLICATION;
  const value = useMemo(
    () => ({ publication, revision: row?.revision ?? 0, preview }),
    [publication, row?.revision, preview],
  );
  useEffect(() => {
    applySiteTheme(effectiveTheme(publication));
  }, [publication]);
  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    const refresh = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/site-control", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = await response.json();
        if (!alive || !data.publication) return;
        const parsed = parsePublication(data.publication.config);
        if (parsed)
          setRow((current) =>
            current && current.revision > data.publication.revision
              ? current
              : { ...data.publication, config: parsed },
          );
      } catch {
        /* Keep the last published settings during an outage. */
      }
    };
    void refresh();
    const timer = setInterval(refresh, 30000);
    addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      alive = false;
      controller.abort();
      clearInterval(timer);
      removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  useEffect(() => {
    const requested = new URLSearchParams(location.search).get(
      "site-control-preview",
    );
    if (!requested || window.parent === window) return;
    let expected: string;
    try {
      const origin = new URL(requested);
      const configured = new URL(
        process.env.NEXT_PUBLIC_SITE_CONTROL_ADMIN_ORIGIN ??
          "https://mvsingh.in",
      ).origin;
      const local =
        ["localhost", "127.0.0.1"].includes(location.hostname) &&
        ["localhost", "127.0.0.1"].includes(origin.hostname);
      if (origin.origin !== configured && !local) return;
      expected = origin.origin;
    } catch {
      return;
    }
    const blockSubmission = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    document.addEventListener("submit", blockSubmission, true);
    const receive = (event: MessageEvent) => {
      if (
        event.source !== window.parent ||
        event.origin !== expected ||
        event.data?.type !== "website-control-preview"
      )
        return;
      const candidate = parsePublication(event.data.config);
      if (candidate) {
        setPreviewConfig(candidate);
        setPreview(true);
      }
    };
    addEventListener("message", receive);
    window.parent.postMessage({ type: "website-control-ready" }, expected);
    return () => {
      removeEventListener("message", receive);
      document.removeEventListener("submit", blockSubmission, true);
    };
  }, []);

  return (
    <SiteControlContext.Provider value={value}>
      {children}
    </SiteControlContext.Provider>
  );
}
