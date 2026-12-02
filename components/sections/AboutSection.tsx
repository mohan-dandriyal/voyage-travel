"use client";

import { useRef } from "react";
import Image from "next/image";

import {
  ArrowRight,
  MapPinned,
  UsersRound,
  Globe,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "@/components/common/SectionHeader";
import { AboutData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const featureIcons: Record<string, LucideIcon> = {
  MapPinned,
  UsersRound,
  Globe,
};

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    imageAlt,
    features,
    button,
  } = AboutData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Image reveal animation
        gsap.fromTo(
          ".about-image-wrapper",
          {
            clipPath: "inset(0 100% 0 0)",
          },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        // Image parallax animation
        gsap.fromTo(
          ".about-image",
          {
            scale: 1.15,
            yPercent: -3,
          },
          {
            scale: 1.15,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );

        // Content reveal animation
        gsap.fromTo(
          ".about-content-item",
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.13,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".about-content",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Feature stagger animation
        gsap.fromTo(
          ".about-feature",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".about-features",
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="overflow-hidden bg-light pt-10 pb-5 lg:pt-14 lg:pb-7"
    >
      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        <div className="grid overflow-hidden bg-primary lg:grid-cols-[0.95fr_1.05fr]">

          {/* Left Side Image */}
          <div className="about-image-wrapper relative min-h-[350px] overflow-hidden sm:min-h-[450px] lg:min-h-[580px]">

            <div className="about-image absolute inset-0">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
          </div>

          {/* Right Side Content */}
          <div className="about-content relative flex flex-col justify-center px-6 py-12 text-white sm:px-10 lg:px-12 lg:py-16 xl:px-16">

            <SectionHeader
              id="about-title"
              title={title1}
              titleAccent={title2}
              stackedTitle
              titleAccentClassName="block"
              subtitle={subtitle}
              description={description}
              itemClassName="about-content-item"
              subtitleClassName="mb-5 flex items-center gap-3"
              subtitleTextClassName="font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d2ae88]"
              subtitleRuleClassName="h-px w-7 bg-[#d2ae88]"
              titleClassName="font-heading font-semibold leading-[1.08] tracking-[-0.035em]"
              descriptionClassName="mt-6 max-w-[540px] font-body text-sm leading-[1.9] text-white/65 sm:text-base"
            />

            {/* Features */}
            <div className="about-features mt-8 grid grid-cols-1 gap-5 border-y border-white/10 py-7 sm:grid-cols-3 sm:gap-3">

              {features.map((feature) => {
                const Icon =
                  featureIcons[feature.icon] ?? Globe;

                return (
                  <div
                    key={feature.id}
                    className="about-feature group flex items-center gap-3"
                  >
                    <Icon
                      size={30}
                      strokeWidth={1.4}
                      className="shrink-0 text-[#d2ae88] transition-transform duration-500 group-hover:-translate-y-1"
                    />

                    <div>
                      <h3 className="font-body text-xs font-semibold leading-relaxed text-white">
                        {feature.title}
                      </h3>

                      <p className="font-body text-xs leading-relaxed text-white/60">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="about-content-item mt-8">
              <a
                href={button.url}
                className="group inline-flex items-center justify-center gap-5 rounded-full bg-white px-6 py-4 font-body text-sm font-medium text-primary transition-colors duration-300 hover:bg-[#d2ae88]"
              >
                {button.text}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
