"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Selected Engagements" },
  { href: "/companies", label: "Companies" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/opinions", label: "Opinions" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = Boolean(useReducedMotion());
  const [founderCoverVisible, setFounderCoverVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHomeCoverNavigation = pathname === "/" && founderCoverVisible;
  const isCompactNavigation = pathname !== "/";
  const sharedLayoutTransition = reduceMotion || isHomeCoverNavigation
    ? { duration: 0 }
    : { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const founderCover = document.querySelector(
      '[aria-label="Founder introduction"]',
    );

    if (!founderCover) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFounderCoverVisible(
          Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.6),
        );
      },
      { threshold: [0, 0.6, 1] },
    );

    observer.observe(founderCover);
    return () => observer.disconnect();
  }, [pathname]);

  if (!isCompactNavigation && !isHomeCoverNavigation) {
    return null;
  }

  const mobileNavigationId = isCompactNavigation
    ? "page-mobile-navigation"
    : "founder-cover-mobile-navigation";

  return (
    <>
      <motion.nav
        layoutRoot={!isHomeCoverNavigation}
        layout={!isHomeCoverNavigation}
        animate={{
          top: isHomeCoverNavigation ? 0 : isCompactNavigation ? "50%" : 0,
          right: isHomeCoverNavigation ? 0 : isCompactNavigation ? 0 : 32,
          height: isHomeCoverNavigation
            ? "100svh"
            : isCompactNavigation
              ? 134
              : "100vh",
          width: isHomeCoverNavigation
            ? "clamp(180px, 21vw, 250px)"
            : isCompactNavigation
              ? 36
              : 140,
          paddingTop: isHomeCoverNavigation
            ? 14
            : isCompactNavigation
              ? 0
              : 32,
          paddingBottom: isHomeCoverNavigation
            ? 14
            : isCompactNavigation
              ? 0
              : 32,
          y: isCompactNavigation ? -67 : 0,
        }}
        transition={{
          ...sharedLayoutTransition,
          layout: sharedLayoutTransition,
        }}
        aria-label="Main navigation"
        className={`fixed z-[100] hidden flex-col items-end ${
          isHomeCoverNavigation
            ? "justify-between bg-transparent px-6 text-right md:flex"
            : isCompactNavigation
              ? "justify-between lg:flex"
              : "justify-between text-right md:flex"
        }`}
      >
        {navigationItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={isCompactNavigation ? item.label : undefined}
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                setMobileOpen(false);
                if (isCompactNavigation || isHomeCoverNavigation) {
                  setFounderCoverVisible(false);
                }
              }}
              className={`group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE] ${
                isCompactNavigation
                  ? "relative flex h-[2px] w-9 items-center justify-end after:absolute after:right-5 after:top-1/2 after:h-5 after:w-7 after:-translate-y-1/2 after:content-['']"
                  : isHomeCoverNavigation
                    ? `flex min-h-[68px] w-full flex-col items-end justify-center px-1 text-right transition-colors focus-visible:outline-offset-2 focus-visible:outline-[#527FDF] ${
                        isActive
                          ? "font-semibold text-[#A9C9FF]"
                          : "text-[#A9C9FF] hover:text-white"
                      }`
                  : `inline-flex flex-col items-end px-1 py-0.5 text-right transition-colors focus-visible:outline-offset-2 focus-visible:outline-[#527FDF] ${
                      isActive
                        ? "font-semibold text-white"
                        : "text-[#A9C9FF] hover:text-white"
                    }`
              }`}
            >
              <span
                aria-hidden={isCompactNavigation ? true : undefined}
                className={
                  isCompactNavigation
                    ? "absolute right-[48px] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap text-sm font-medium text-[#6381CE] opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    : "text-[15px] leading-6 md:text-lg"
                }
              >
                {item.label}
              </span>
              <motion.span
                layout={!isHomeCoverNavigation}
                aria-hidden="true"
                layoutId={
                  isHomeCoverNavigation
                    ? undefined
                    : `portfolio-navigation-indicator-${item.href}`
                }
                transition={{ layout: sharedLayoutTransition }}
                className={
                  isCompactNavigation
                    ? `relative z-10 block shrink-0 transition-[width,height,background-color] duration-200 motion-reduce:transition-none before:content-[''] before:absolute before:inset-x-0 before:-inset-y-2.5 ${
                        isActive
                          ? "h-[3px] w-9 bg-[#6381CE]"
                          : "h-[2px] w-5 bg-[#8492A6] group-hover:w-9 group-hover:bg-[#6381CE] group-focus-visible:w-9 group-focus-visible:bg-[#6381CE]"
                      }`
                    : isHomeCoverNavigation
                      ? "hidden"
                      : "mt-0.5 block h-px w-full bg-[#527FDF]/70 group-hover:bg-white"
                }
              />
            </Link>
          );
        })}
      </motion.nav>

      <div
        className={`fixed right-5 top-5 z-[100] flex flex-col items-end ${
          isCompactNavigation ? "lg:hidden" : "md:hidden"
        }`}
      >
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls={mobileNavigationId}
          onClick={() => setMobileOpen((open) => !open)}
          className={`flex size-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isCompactNavigation
              ? "text-[#6381CE] focus-visible:outline-[#6381CE]"
              : "text-[#A9C9FF] focus-visible:outline-[#A9C9FF]"
          }`}
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav
          id={mobileNavigationId}
          aria-label="Main navigation"
          className={`${
            mobileOpen ? "mt-3 flex" : "hidden"
          } flex-col items-end gap-1`}
        >
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setMobileOpen(false);
                  if (isCompactNavigation || isHomeCoverNavigation) {
                    setFounderCoverVisible(false);
                  }
                }}
                className={`border-b border-[#6381CE]/50 px-1 py-1 text-[13px] leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6381CE] ${
                  isCompactNavigation
                    ? isActive
                      ? "font-semibold text-[#6381CE]"
                      : "text-[#6381CE]"
                    : isActive
                      ? "font-semibold text-white hover:text-white"
                      : "text-[#A9C9FF] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
