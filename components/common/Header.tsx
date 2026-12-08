"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { HeaderData } from "@/types/template.type";

gsap.registerPlugin(useGSAP);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { logo, logoAlt, navLinks, contactButton } = HeaderData;

  // Header entrance animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        tl.fromTo(
          ".header-item",
          {
            opacity: 0,
            y: -20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: "opacity,transform",
          }
        );

        tl.fromTo(
          contactRef.current,
          {
            opacity: 0,
            x: 15,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            clearProps: "opacity,transform",
          },
          "-=0.5"
        );
      });

      return () => mm.revert();
    },
    { scope: headerRef }
  );

  // Sticky header and active navigation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const headerHeight = headerRef.current?.offsetHeight ?? 100;
      const scrollPosition = window.scrollY + headerHeight + 30;

      let currentSection = "#home";

      for (const link of [...navLinks].reverse()) {
        if (!link.url.startsWith("#")) continue;

        const section = document.getElementById(
          link.url.slice(1)
        );

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (sectionTop <= scrollPosition) {
            currentSection = link.url;
            break;
          }
        }
      }

      setActive(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [navLinks]);

  return (
    <header
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className={`fixed inset-x-0 top-0 z-[100] w-full transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none ${
        scrolled ? "bg-white shadow-sm" : menuOpen ? "bg-white xl:bg-transparent" : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1366px] items-center justify-between gap-3 px-5 transition-all duration-500 md:px-8 xl:gap-6 xl:px-12 ${
          scrolled ? "h-[76px]" : "h-[96px]"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="header-item shrink-0"
          aria-label={logoAlt}
        >
          <Image
            src={logo}
            alt={logoAlt}
            width={150}
            height={65}
            priority
            className="h-auto w-[110px] object-contain sm:w-[130px] xl:w-[145px]"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden min-w-0 flex-1 items-center justify-center gap-4 xl:flex 2xl:gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              onClick={() => setActive(link.url)}
              aria-current={
                active === link.url ? "location" : undefined
              }
              className={`header-item group relative shrink-0 whitespace-nowrap py-3 text-[13px] font-medium transition-colors ${
                active === link.url
                  ? "text-black"
                  : "text-neutral-700 hover:text-black"
              }`}
            >
              {link.label}

              <span
                className={`absolute bottom-0 left-0 h-px bg-black transition-all duration-300 ${
                  active === link.url
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Contact Number */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            ref={contactRef}
            href={contactButton.url}
            aria-label={`Call ${contactButton.text}`}
            className="group inline-flex size-11 items-center justify-center gap-2 rounded-full bg-[#171714] text-sm font-medium text-white transition-colors duration-300 hover:bg-[#956c48] xl:w-auto xl:px-5"
          >
            <Phone
              size={16}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:rotate-12"
            />

            <span className="hidden whitespace-nowrap xl:inline">
              {contactButton.text}
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full border border-primary/15 bg-white text-primary transition-colors hover:bg-light xl:hidden"
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!menuOpen}
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-96px)] overflow-y-auto border-t border-primary/10 bg-white px-5 py-3 shadow-md transition-[opacity,translate] duration-250 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none md:px-8 xl:hidden ${
          menuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            onClick={() => {
              setActive(link.url);
              setMenuOpen(false);
            }}
            aria-current={
              active === link.url ? "location" : undefined
            }
            className={`flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors duration-300 ${
              active === link.url
                ? "bg-light font-semibold text-primary"
                : "font-medium text-neutral-700 hover:bg-light hover:text-primary"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
