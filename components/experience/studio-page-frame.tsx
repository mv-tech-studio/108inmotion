import type { ReactNode } from "react";
import { Header } from "./studio-interactive";
import { StudioFooter } from "./studio-sections";

export function StudioPageFrame({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {children}
      </main>
      <StudioFooter />
    </>
  );
}
