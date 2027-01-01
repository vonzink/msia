import type { Metadata } from "next";

import { DemoPortalShell } from "@/components/demo/demo-portal-shell";

export const metadata: Metadata = {
  title: {
    default: "Demo Client Portal",
    template: "%s | MSIA Demo",
  },
  description:
    "A fictional, non-transactional preview of a future MSIA client experience.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function DemoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DemoPortalShell>{children}</DemoPortalShell>;
}
