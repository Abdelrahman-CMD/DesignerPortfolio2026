import type { ReactNode } from "react";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";

export function CaseImageLink({ src, label, children }: { src: string; label: string; children: ReactNode }) {
  return (
    <a className="tc-case-image-link" href={src} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
      <span className="tc-case-image-link-icon" aria-hidden="true"><ArrowUpRight /></span>
    </a>
  );
}
