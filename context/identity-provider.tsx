"use client";

import { createContext, useEffect, useState } from "react";
import type { IdentityProfile } from "@/lib/supabase";

export const IdentityCtx = createContext<IdentityProfile | null>(null);

let _cache: IdentityProfile | null = null;

export function IdentityProvider({
  initial,
  children,
}: {
  initial: IdentityProfile | null;
  children: React.ReactNode;
}) {
  const [data, setData] = useState<IdentityProfile | null>(initial ?? _cache);

  useEffect(() => {
    if (initial) {
      _cache = initial;
      return;
    }
    if (_cache) return;
    let cancelled = false;
    import("@/lib/supabase")
      .then(({ supabase }) => supabase
        .from("identity_profile")
        .select("*")
        .eq("username", "mvsingh")
        .single())
      .then(({ data: row }) => {
        if (row && !cancelled) {
          _cache = row as IdentityProfile;
          setData(_cache);
        }
      })
      .catch(() => { /* The rest of the site works without optional profile links. */ });
    return () => { cancelled = true; };
  }, [initial]);

  return <IdentityCtx.Provider value={initial ?? data ?? _cache}>{children}</IdentityCtx.Provider>;
}
