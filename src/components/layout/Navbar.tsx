"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/companies", label: "Companies" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/opinions", label: "Opinions" },
  { href: "/contact", label: "Contact" },
];

type NavbarProps = {
  placement?:
    | "section"
    | "about-hero"
    | "projects"
    | "companies"
    | "philosophy"
    | "opinions"
    | "contact"
    | "page";
};

export default function Navbar({ placement = "page" }: NavbarProps) {
  const pathname = usePathname();
  const isSectionNavigation = placement === "section";
  const isAboutHeroNavigation = placement === "about-hero";
  const isProjectsNavigation = placement === "projects";
  const isCompaniesNavigation = placement === "companies";
  const isPhilosophyNavigation = placement === "philosophy";
  const isOpinionsNavigation = placement === "opinions";
  const isContactNavigation = placement === "contact";
  const isPageHeroNavigation =
    isProjectsNavigation ||
    isCompaniesNavigation ||
    isPhilosophyNavigation ||
    isOpinionsNavigation ||
    isContactNavigation;
  const heroMobileNavigationId = isPhilosophyNavigation
    ? "philosophy-mobile-navigation"
    : isOpinionsNavigation
      ? "opinions-mobile-navigation"
      : isContactNavigation
        ? "contact-mobile-navigation"
        : "projects-mobile-navigation";
  const [mobileOpen, setMobileOpen] = useState(false);

  if (
    !isSectionNavigation &&
    !isAboutHeroNavigation &&
    !isPageHeroNavigation &&
    (pathname === "/" ||
      pathname === "/about" ||
      pathname === "/projects" ||
      pathname === "/companies" ||
      pathname === "/philosophy" ||
      pathname === "/opinions" ||
      pathname === "/contact")
  ) {
    return null;
  }

  const links = navigationItems.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={() => setMobileOpen(false)}
      className={`border-b border-[#527FDF]/70 px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527FDF] ${
        isAboutHeroNavigation
          ? "text-[11px] leading-4 sm:text-[13px] sm:leading-5 md:text-base"
          : "text-[13px] leading-5 md:text-base"
      } ${
        isSectionNavigation || isAboutHeroNavigation
          ? `text-[#A9C9FF] hover:border-white hover:text-white ${
              pathname === item.href ? "font-semibold text-white" : ""
            }`
          : isPageHeroNavigation
            ? `text-[#A9C9FF] hover:border-white hover:text-white ${
                pathname === item.href ? "font-semibold text-white" : ""
              }`
            : `text-[#A9C9FF] hover:border-white hover:text-white ${
                pathname === item.href ? "font-semibold text-white" : ""
            }`
      }`}
    >
      {isProjectsNavigation && pathname === item.href
        ? "Selected Engagements"
        : item.label}
    </Link>
  ));

  if (!isSectionNavigation && !isAboutHeroNavigation && !isPageHeroNavigation) {
    return (
      <header className="mx-auto w-full max-w-[1500px] px-5 py-4 md:px-12 lg:px-20 lg:py-5">
        <nav
          aria-label="Main navigation"
          className="hidden flex-col items-end gap-1 text-right lg:flex"
        >
          {links}
        </nav>
        <div className="flex flex-col items-end lg:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="page-mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex size-11 items-center justify-center text-[#A9C9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9C9FF]"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav
            id="page-mobile-navigation"
            aria-label="Main navigation"
            className={`${
              mobileOpen ? "mt-3 flex" : "hidden"
            } flex-col items-end gap-1 text-right`}
          >
            {links}
          </nav>
        </div>
      </header>
    );
  }

  if (isPageHeroNavigation) {
    return (
      <>
        <nav
          aria-label="Main navigation"
          className="absolute right-5 top-6 z-30 hidden flex-col items-end gap-1 text-right md:right-10 md:top-8 md:flex"
        >
          {links}
        </nav>
        <div className="flex flex-col items-end md:hidden">
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={mobileOpen}
            aria-controls={heroMobileNavigationId}
            onClick={() => setMobileOpen((open) => !open)}
            className="flex size-11 items-center justify-center text-[#A9C9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9C9FF]"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav
            id={heroMobileNavigationId}
            aria-label="Main navigation"
            className={`${
              mobileOpen ? "mt-3 flex" : "hidden"
            } flex-col items-end gap-1 text-right md:hidden`}
          >
            {links}
          </nav>
        </div>
      </>
    );
  }

  return (
    <nav
      aria-label="Main navigation"
      className={`absolute z-30 flex flex-col items-end text-right ${
        isAboutHeroNavigation
          ? "right-4 top-4 gap-0 sm:right-5 sm:top-6 sm:gap-1 md:right-10 md:top-8"
          : "right-5 top-6 gap-1 md:right-10 md:top-8"
      }`}
    >
      {links}
    </nav>
  );
}