"use client";

import {
  CalendarClock,
  CalendarRange,
  CreditCard,
  FileClock,
  Files,
  FolderKanban,
  House,
  Menu,
  MessageSquareText,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const demoNavigation = [
  { label: "Overview", href: "/demo", icon: House },
  { label: "Policies", href: "/demo/policies", icon: FolderKanban },
  { label: "Documents", href: "/demo/documents", icon: Files },
  { label: "Claims", href: "/demo/claims", icon: FileClock },
  { label: "Payments", href: "/demo/payments", icon: CreditCard },
  {
    label: "Service requests",
    href: "/demo/service-requests",
    icon: ShieldCheck,
  },
  { label: "Messages", href: "/demo/messages", icon: MessageSquareText },
  { label: "Appointments", href: "/demo/appointments", icon: CalendarClock },
  { label: "Renewals", href: "/demo/renewals", icon: CalendarRange },
  { label: "Profile", href: "/demo/profile", icon: UserRound },
] as const;

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="grid gap-1">
      {demoNavigation.map((item, index) => {
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              data-first-demo-link={index === 0 ? "true" : undefined}
              href={item.href}
              prefetch={
                item.href.includes("/claims") ||
                item.href.includes("/payments") ||
                item.href.includes("/service-requests") ||
                item.href.includes("/messages") ||
                item.href.includes("/appointments")
                  ? false
                  : undefined
              }
              onClick={onNavigate}
              className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-bold text-white/76 hover:bg-white/9 hover:text-white"
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function DemoPortalNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current
      ?.querySelector<HTMLAnchorElement>("[data-first-demo-link='true']")
      ?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <aside className="hidden min-h-[calc(100vh-2.5rem)] bg-pine lg:block">
        <div className="sticky top-10 px-5 py-7">
          <Link
            href="/"
            aria-label="MSIA public website"
            className="inline-flex items-center gap-3"
          >
            <span className="grid size-10 place-items-center rounded-[0.3rem] bg-white font-display text-xl font-bold text-pine shadow-[3px_3px_0_var(--wheat)]">
              M
            </span>
            <span>
              <span className="block font-display text-lg font-bold text-white">
                MSIA
              </span>
              <span className="block text-[0.65rem] font-bold tracking-[0.12em] text-prairie uppercase">
                Client preview
              </span>
            </span>
          </Link>
          <nav aria-label="Demo portal navigation" className="mt-9">
            <NavigationLinks />
          </nav>
          <p className="mt-9 border-t border-white/12 pt-5 text-xs leading-5 text-white/52">
            No account session, live policy data, or production integration is
            active.
          </p>
        </div>
      </aside>

      <div className="border-b border-pine/12 bg-white px-5 py-3 lg:hidden">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-pine/20 bg-paper px-4 font-bold text-pine"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X aria-hidden="true" size={19} />
          ) : (
            <Menu aria-hidden="true" size={19} />
          )}
          {isOpen ? "Close demo navigation" : "Open demo navigation"}
        </button>

        {isOpen ? (
          <div
            ref={panelRef}
            id={panelId}
            className="absolute inset-x-0 z-50 mt-3 border-t border-white/12 bg-pine p-5 shadow-[0_20px_45px_rgba(18,63,55,0.24)]"
          >
            <nav aria-label="Mobile demo portal navigation">
              <NavigationLinks onNavigate={() => setIsOpen(false)} />
            </nav>
          </div>
        ) : null}
      </div>
    </>
  );
}
