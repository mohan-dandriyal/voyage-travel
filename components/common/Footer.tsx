
"use client";

import { useRef } from "react";
import Image from "next/image";

import {
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  type LucideIcon,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import type { IconType } from "react-icons";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FooterData,
  ContactData,
  HeaderData,
} from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const socialIcons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
};

const contactIcons: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin,
  Clock,
};

const footerLinkClass =
  "group inline-flex items-center gap-2 font-body text-sm leading-relaxed text-white/70 transition-colors duration-300 hover:text-[#d2ae88]";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const {
    logo,
    logoAlt,
    backgroundImage,
    description,
    quickLinksTitle,
    destinationsTitle,
    destinations,
    contactTitle,
    socialLinks,
    copyrightText,
    copyrightLink,
  } = FooterData;

  const { contactDetails } = ContactData;

  // GSAP Scroll Animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Background parallax
          gsap.fromTo(
            ".footer-background",
            {
              scale: 1.15,
              yPercent: -5,
            },
            {
              scale: 1.15,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          // Footer columns animation
          gsap.fromTo(
            ".footer-column",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".footer-grid",
                start: "top 90%",
                once: true,
              },
            }
          );

          // Bottom footer animation
          gsap.fromTo(
            ".footer-bottom",
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".footer-bottom",
                start: "top 98%",
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  // Scroll to top
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="footer-background pointer-events-none absolute inset-0 -z-20"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/80" />

      {/* Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {/* Main Container */}
      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Footer Columns */}
        <div className="footer-grid grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr] lg:gap-8 lg:py-14">

          {/* Column 1: Brand */}
          <div className="footer-column">

            <a
              href="#home"
              aria-label={logoAlt}
              className="inline-flex"
            >
              <Image
                src={logo}
                alt={logoAlt}
                width={180}
                height={80}
                className="h-auto w-[160px] object-contain"
              />
            </a>

            <p className="mt-6 max-w-[300px] font-body text-sm leading-[1.9] text-white/65">
              {description}
            </p>

            {/* Social Media */}
            <div className="mt-7 flex flex-wrap items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];

                if (!Icon) return null;

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group grid size-11 place-items-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d2ae88] hover:bg-[#d2ae88] hover:text-primary motion-reduce:transform-none"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}

            </div>
          </div>

          {/* Column 2: Quick Links */}
          <nav className="footer-column" aria-label={quickLinksTitle}>

            <h3 className="font-heading text-[23px] font-semibold">
              {quickLinksTitle}
            </h3>

            <span className="mb-6 mt-3 block h-[2px] w-9 bg-[#d2ae88]" />

            <ul className="flex flex-col gap-4">

              {HeaderData.navLinks.map((link) => (
                <li key={link.id}>

                  <a
                    href={link.url}
                    className={footerLinkClass}
                  >
                    <ChevronRight
                      size={14}
                      strokeWidth={1.7}
                      className="shrink-0 text-[#d2ae88] transition-transform duration-300 group-hover:translate-x-1"
                    />

                    {link.label}
                  </a>

                </li>
              ))}

            </ul>
          </nav>

          {/* Column 3: Destinations */}
          <div className="footer-column">

            <h3 className="font-heading text-[23px] font-semibold">
              {destinationsTitle}
            </h3>

            <span className="mb-6 mt-3 block h-[2px] w-9 bg-[#d2ae88]" />

            <ul className="flex flex-col gap-4">

              {destinations.map((destination) => (
                <li key={destination.id}>

                  <a
                    href={destination.url}
                    className={footerLinkClass}
                  >
                    <MapPin
                      size={14}
                      strokeWidth={1.7}
                      className="shrink-0 text-[#d2ae88]"
                    />

                    {destination.label}

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </a>

                </li>
              ))}

            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="footer-column">

            <h3 className="font-heading text-[23px] font-semibold">
              {contactTitle}
            </h3>

            <span className="mb-6 mt-3 block h-[2px] w-9 bg-[#d2ae88]" />

            <div className="flex flex-col gap-5">

              {contactDetails.map((item) => {
                const Icon =
                  contactIcons[item.icon] ?? MapPin;

                return (
                  <div
                    key={item.id}
                    className="group flex items-start gap-3"
                  >

                    {/* Contact Icon */}
                    <div className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-[#d2ae88] transition-colors duration-300 group-hover:bg-[#d2ae88] group-hover:text-primary">

                      <Icon
                        size={17}
                        strokeWidth={1.6}
                      />

                    </div>

                    {/* Contact Information */}
                    <div className="min-w-0">

                      <p className="font-body text-xs font-medium text-[#d2ae88]">
                        {item.title}
                      </p>

                      {item.url ? (
                        <a
                          href={item.url}
                          className="mt-1 block break-words font-body text-sm leading-relaxed text-white/75 transition-colors hover:text-white"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-body text-sm leading-relaxed text-white/75">
                          {item.value}
                        </p>
                      )}

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom flex flex-col items-center justify-between gap-5 border-t border-white/15 py-6 md:flex-row">

          {/* Copyright */}
          <p className="text-center font-body text-xs leading-relaxed text-white/60 sm:text-sm md:text-left">
            {copyrightText}{" "}
            <a
              href={copyrightLink.href}
              className="underline underline-offset-2 text-[#956c48] hover:text-white focus-visible:text-white"
            >
              {copyrightLink.label}
            </a>
          </p>

       

          {/* Back To Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group grid size-10 shrink-0 place-items-center rounded-full bg-[#d2ae88] text-primary transition-colors duration-300 hover:bg-white"
          >
            <ArrowUp
              size={21}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>

        </div>
      </div>
    </footer>
  );
}
