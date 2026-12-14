"use client";

// "Back to Projects" that keeps the directory's filters, view mode and scroll position
// (projects.md §1). Uses browser history when the visitor came from /projects; otherwise links
// to the last directory URL saved by ProjectsDirectory.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

export const PROJECTS_HREF_KEY = "frp-projects-href";

const subscribe = () => () => {};
const readHref = () => sessionStorage.getItem(PROJECTS_HREF_KEY) || "/projects";

export default function ProjectsBackLink({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();
  const href = useSyncExternalStore(subscribe, readHref, () => "/projects");

  return (
    <Link
      href={href}
      className={className}
      onClick={(event) => {
        try {
          const referrer = document.referrer ? new URL(document.referrer) : null;
          if (referrer && referrer.origin === window.location.origin && referrer.pathname === "/projects" && window.history.length > 1) {
            event.preventDefault();
            router.back();
          }
        } catch {
          // Fall through to the link.
        }
      }}
    >
      {children}
    </Link>
  );
}
