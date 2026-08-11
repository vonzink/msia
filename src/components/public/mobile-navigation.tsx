"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { publicNavigation } from "@/content/navigation";
import { buttonStyles } from "@/components/ui/button";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-pine/20 bg-white text-pine"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="sr-only">
          {isOpen ? "Close navigation" : "Open navigation"}
        </span>
        {isOpen ? (
          <X aria-hidden="true" size={22} strokeWidth={2} />
        ) : (
          <Menu aria-hidden="true" size={22} strokeWidth={2} />
        )}
      </button>

      {isOpen ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-t border-pine/10 bg-paper shadow-[0_20px_40px_rgba(18,63,55,0.16)]"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[90rem] px-5 py-5 sm:px-8"
          >
            <ul className="grid gap-1">
              {publicNavigation.map((item, index) => (
                <li key={item.href}>
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    prefetch={item.href === "/service" ? false : undefined}
                    onClick={closeMenu}
                    className="flex min-h-12 items-center rounded-md px-3 font-bold text-pine hover:bg-prairie/30"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-3 border-t border-pine/10 pt-5 sm:grid-cols-2">
              <Link
                href="/contact"
                onClick={closeMenu}
                className={buttonStyles({ variant: "secondary" })}
              >
                Request a Quote
              </Link>
              <Link
                href="/client-login"
                prefetch={false}
                onClick={closeMenu}
                className={buttonStyles({ variant: "quiet" })}
              >
                Client Login
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
