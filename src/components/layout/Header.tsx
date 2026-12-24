"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { NAVIGATION_LINKS } from "@/lib/constants";
import { springTransition } from "@/lib/motion";
import { siteConfig } from "@/lib/site";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Container from "./Container";
import MenuButton from "./MenuButton";
import MobileNav from "./MobileNav";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b pt-safe backdrop-blur-md"
        style={{
          backgroundColor: "var(--header-bg)",
          borderBottomColor: "var(--header-border)",
        }}
      >
        <Container>
          <motion.nav
            layoutRoot
            aria-label="Main"
            className="flex h-16 items-center justify-between gap-4"
          >
            <Link
              href="/"
              aria-label={`${siteConfig.name}, home`}
              className={`min-w-0 truncate rounded-md font-display text-base font-bold tracking-tight text-foreground transition-colors hover:text-accent lg:text-lg ${focusRing}`}
            >
              {siteConfig.name}
            </Link>

            <div className="flex shrink-0 items-center gap-2 md:gap-4">
              <ul className="hidden items-center gap-1 md:flex">
                {NAVIGATION_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative isolate block rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${focusRing} ${
                          isActive
                            ? "text-accent"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-indicator"
                            className="absolute inset-0 -z-10 rounded-full bg-accent/10"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : springTransition
                            }
                            aria-hidden
                          />
                        )}
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <ThemeToggle />
              <MenuButton
                open={mobileMenuOpen}
                onClick={toggleMobileMenu}
                buttonRef={menuButtonRef}
              />
            </div>
          </motion.nav>
        </Container>
      </header>

      <MobileNav
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        menuButtonRef={menuButtonRef}
      />
    </>
  );
}