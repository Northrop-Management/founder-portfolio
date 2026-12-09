"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Building2, Feather, FileText, House, Layers, Mail, UserRound, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Syne } from "next/font/google";

const homeCoverFont = Syne({
  display: "swap",
  subsets: ["latin"],
});

const navigationItems = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: UserRound },
  { href: "/projects", label: "Selected Engagements", icon: Layers },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/philosophy", label: "Philosophy", icon: Feather },
  { href: "/opinions", label: "Opinions", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = Boolean(useReducedMotion());
  const [founderCoverVisible, setFounderCoverVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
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
          Boolean(
            entry?.isIntersecting &&
              entry.intersectionRatio >=
                (window.matchMedia("(max-width: 767px)").matches ? 0.25 : 0.6),
          ),
        );
      },
      { threshold: [0, 0.25, 0.6, 1] },
    );

    observer.observe(founderCover);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen || !isHomeCoverNavigation) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const links = Array.from(
        mobileMenuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
      );
      const firstElement = links[0];
      const lastElement = links[links.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isHomeCoverNavigation, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !isCompactNavigation) return;

    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isCompactNavigation, mobileOpen]);

  if (!isCompactNavigation && !isHomeCoverNavigation) {
    return null;
  }

  const mobileNavigationId = isCompactNavigation
    ? "page-mobile-navigation"
    : "founder-cover-mobile-navigation";

  return (
    <>
      {isCompactNavigation && pathname !== "/contact" ? (
        <>
          <Link
            href="/"
            aria-label="Ashish Chaudhary home"
            className="fixed left-5 top-5 z-[101] hidden items-center gap-3 whitespace-nowrap rounded-md text-[clamp(16px,1.25vw,20px)] font-bold tracking-[0.01em] text-[#07101D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE] md:inline-flex"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-[#6381CE]" />
            <span>ASHISH CHAUDHARY<span className="-ml-1 text-[#6381CE]">.</span></span>
          </Link>
          <Link
            href="/"
            aria-label="Ashish Chaudhary home"
            className="fixed left-3 top-3 z-[101] inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-white/90 px-2 py-2 text-xs font-bold text-[#07101D] shadow-sm backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6381CE] md:hidden"
          >
            <span aria-hidden="true" className="h-2 w-2 bg-[#6381CE]" />
            ASHISH CHAUDHARY<span className="-ml-1 text-[#6381CE]">.</span>
          </Link>
        </>
      ) : null}
      <motion.nav
        layoutRoot={!isHomeCoverNavigation}
        layout={!isHomeCoverNavigation}
        animate={{
          top: isHomeCoverNavigation ? 0 : isCompactNavigation ? "50%" : 0,
          right: isHomeCoverNavigation ? 5 : isCompactNavigation ? 0 : 32,
          height: isHomeCoverNavigation
            ? "100svh"
            : isCompactNavigation
              ? 134
              : "100vh",
          width: isHomeCoverNavigation
            ? "clamp(300px, 21vw, 360px)"
            : isCompactNavigation
              ? 36
              : 140,
          paddingTop: isHomeCoverNavigation
            ? 14
            : isCompactNavigation
              ? 0
              : 32,
          paddingBottom: isHomeCoverNavigation
            ? 142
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
        className={`fixed z-[100] hidden flex-col ${
          isHomeCoverNavigation
            ? "before:pointer-events-none before:absolute before:left-0 before:top-[18%] before:bottom-[30%] before:w-px before:bg-gradient-to-b before:from-transparent before:via-[#96BFF5]/22 before:to-transparent before:content-[''] items-start justify-center gap-[9px] bg-transparent px-6 text-left shadow-[-18px_0_48px_rgba(8,21,35,.12)] md:flex"
            : isCompactNavigation
              ? "items-end justify-between lg:flex"
              : "items-end justify-between text-right md:flex"
        }`}
      >
        {navigationItems.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              initial={isHomeCoverNavigation && !reduceMotion ? { opacity: 0, x: 18 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: isHomeCoverNavigation ? 0.15 + index * 0.07 : 0 }}
              className={isHomeCoverNavigation ? "relative w-full" : "contents"}
            >
              {isHomeCoverNavigation && isActive ? (
                <motion.span
                  aria-hidden="true"
                  layoutId="home-active-navigation-background"
                  className="pointer-events-none absolute inset-0 rounded-xl border border-[#80BFFF]/45 bg-[linear-gradient(90deg,rgba(56,169,255,.2),rgba(20,34,56,.48),transparent)] shadow-[0_0_18px_rgba(56,169,255,.12),inset_0_0_14px_rgba(128,191,255,.06)]"
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                />
              ) : null}
              {isHomeCoverNavigation && isActive ? (
                <motion.span
                  aria-hidden="true"
                  layoutId="home-active-navigation-indicator"
                  className="absolute -left-6 top-1/2 z-10 h-7 w-1 -translate-y-1/2 rounded-full bg-[#96BFF5] shadow-[0_0_8px_3px_rgba(96,165,250,.72),0_0_18px_7px_rgba(96,165,250,.24)]"
                  transition={{ layout: { duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] } }}
                />
              ) : null}
              <Link
                href={item.href}
                aria-label={isCompactNavigation ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setMobileOpen(false);
                  if (isCompactNavigation || isHomeCoverNavigation) {
                    setFounderCoverVisible(false);
                  }
                }}
                className={`group relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE] ${
                isCompactNavigation
                  ? "relative flex h-[2px] w-9 items-center justify-end after:absolute after:right-5 after:top-1/2 after:h-5 after:w-7 after:-translate-y-1/2 after:content-['']"
                  : isHomeCoverNavigation
                  ? `flex w-full items-center gap-[18px] px-5 ${isActive ? "py-[11px]" : "py-[6px]"} text-left focus-visible:outline-offset-2 focus-visible:outline-[#96BFF5]`
                  : `inline-flex flex-col items-end px-1 py-0.5 text-right transition-colors focus-visible:outline-offset-2 focus-visible:outline-[#527FDF] ${
                      isActive
                        ? "font-bold text-white"
                        : "font-bold text-white hover:text-white"
                    }`
                }`}
              >
                {isHomeCoverNavigation ? (
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={`shrink-0 transition-colors ${isActive ? "text-[#80BFFF]" : "text-white/90 group-hover:text-[#80BFFF]"}`}
                  />
                ) : null}
                <span
                  aria-hidden={isCompactNavigation ? true : undefined}
                  className={
                  isCompactNavigation
                    ? "absolute right-[48px] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap text-sm font-bold text-[#6381CE] opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    : isHomeCoverNavigation
                      ? `${homeCoverFont.className} inline-block ${item.href === "/projects" ? "max-w-[9em]" : ""} text-[length:clamp(22px,1.8vw,26px)] font-bold leading-none tracking-[-0.5px] text-white transition-[color,translate] duration-300 ease-in-out group-hover:translate-x-[5px] group-hover:text-[#A7BDF5] group-focus-visible:translate-x-[5px] group-focus-visible:text-[#A7BDF5] motion-reduce:transition-none`
                      : "text-[15px] font-bold leading-6 md:text-lg"
                  }
                >
                  {item.label}
                </span>
                {!isHomeCoverNavigation ? (
                  <motion.span
                    layout={!isHomeCoverNavigation}
                    aria-hidden="true"
                    layoutId={`portfolio-navigation-indicator-${item.href}`}
                    transition={{ layout: sharedLayoutTransition }}
                    className={
                      isCompactNavigation
                        ? `relative z-10 block shrink-0 transition-[width,height,background-color] duration-200 motion-reduce:transition-none before:content-[''] before:absolute before:inset-x-0 before:-inset-y-2.5 ${
                            isActive
                              ? "h-[3px] w-9 bg-[#6381CE]"
                              : "h-[2px] w-5 bg-[#8492A6] group-hover:w-9 group-hover:bg-[#6381CE] group-focus-visible:w-9 group-focus-visible:bg-[#6381CE]"
                          }`
                        : "mt-0.5 block h-px w-full bg-[#527FDF]/70 group-hover:bg-white"
                    }
                  />
                ) : null}
              </Link>
            </motion.div>
          );
        })}
      </motion.nav>

      <div
        className={`fixed right-2 top-2 z-[100] flex flex-col items-end ${
          isCompactNavigation ? "lg:hidden" : "md:hidden"
        }`}
      >
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls={mobileNavigationId}
          tabIndex={mobileOpen && isHomeCoverNavigation ? -1 : 0}
          onClick={() => setMobileOpen((open) => !open)}
          className={`flex size-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isCompactNavigation
              ? "rounded-lg bg-white/95 text-[#6381CE] shadow-sm focus-visible:outline-[#6381CE]"
              : "text-white focus-visible:outline-[#A9C9FF]"
          }`}
        >
          {mobileOpen ? (
            <X size={19} />
          ) : (
            <svg
              aria-hidden="true"
              className="size-[22px]"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M7 6h10M7 12h10M7 18h10"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          )}
        </button>
        <AnimatePresence initial={false}>
          {isCompactNavigation && mobileOpen ? (
            <motion.nav
              key="page-mobile-navigation"
              id={mobileNavigationId}
              aria-label="Main navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-full mt-2 flex max-h-[calc(100svh-5rem)] w-[min(88vw,300px)] origin-top-right flex-col gap-0.5 overflow-y-auto rounded-2xl border border-[#D9DDE4] bg-white p-2.5 shadow-2xl"
            >
              {navigationItems.map((item, index) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6381CE] ${
                      isActive
                        ? "bg-[#EEF3FF] text-[#4567BE]"
                        : "text-[#252A35] hover:bg-[#F3F5F9]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`h-[2px] rounded-full ${
                        isActive ? "w-7 bg-[#6381CE]" : "w-4 bg-[#D4D9E3]"
                      }`}
                    />
                  </Link>
                );
              })}
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {isHomeCoverNavigation && mobileOpen ? (
          <motion.div
            key="home-mobile-navigation-overlay"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[99] flex items-center justify-center overflow-y-auto bg-[radial-gradient(ellipse_at_100%_0%,rgba(28,59,101,.34),transparent_58%),linear-gradient(145deg,#050B16_0%,#091525_58%,#0B1628_100%)] px-5 py-20 md:hidden"
          >
            <nav
              id={mobileNavigationId}
              aria-label="Main navigation"
              className="relative flex w-full max-w-[390px] flex-col gap-2"
            >
              {navigationItems.map((item, index) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    ref={index === 0 ? firstMobileLinkRef : undefined}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      setMobileOpen(false);
                      setFounderCoverVisible(false);
                    }}
                    className={`${homeCoverFont.className} flex min-h-14 items-center gap-4 rounded-xl border ${
                      isActive
                        ? "border-[#80BFFF]/35 bg-[#142238]/70"
                        : "border-transparent"
                    } px-4 py-3 text-left text-[clamp(20px,5vw,25px)] font-semibold leading-[1.2] tracking-[-0.4px] text-white transition-colors hover:text-[#A7BDF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#96BFF5] motion-reduce:transition-none`}
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className={isActive ? "shrink-0 text-[#80BFFF]" : "shrink-0 text-white/90"}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
