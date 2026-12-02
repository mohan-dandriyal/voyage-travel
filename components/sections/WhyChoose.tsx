"use client";

import { useRef } from "react";
import Image from "next/image";

import {
  Globe,
  Wallet,
  ShieldCheck,
  Headset,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "@/components/common/SectionHeader";
import { WhyChooseUsData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const featureIcons: Record<string, LucideIcon> = {
  Globe,
  Wallet,
  ShieldCheck,
  Headset,
};

type Feature =
  (typeof WhyChooseUsData.features)[number];

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    images,
    highlight,
    features,
    button,
  } = WhyChooseUsData;

  const middle = Math.ceil(features.length / 2);

  const leftFeatures = features.slice(0, middle);
  const rightFeatures = features.slice(middle);

  const HighlightIcon =
    featureIcons[highlight.icon] ?? Globe;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Heading reveal
          gsap.fromTo(
            ".why-heading-item",
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".why-heading",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Center image reveal
          gsap.fromTo(
            ".why-main-image",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.4,
              ease: "power3.inOut",
              clearProps: "clipPath,opacity",
              scrollTrigger: {
                trigger: ".why-main-image",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Left features
          gsap.fromTo(
            ".why-left-feature",
            {
              opacity: 0,
              x: -45,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              stagger: 0.18,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".why-layout",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Right features
          gsap.fromTo(
            ".why-right-feature",
            {
              opacity: 0,
              x: 45,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              stagger: 0.18,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".why-right-column",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Main image parallax
          gsap.fromTo(
            ".why-parallax-image",
            {
              scale: 1.15,
              yPercent: -5,
            },
            {
              scale: 1.15,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: ".why-main-image",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          // Float the secondary photo while the composition is visible.
          gsap.to(".why-floating-image", {
            y: -14,
            duration: 2.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            scrollTrigger: {
              trigger: ".why-center",
              start: "top bottom",
              end: "bottom top",
              toggleActions: "resume pause resume pause",
            },
          });

          // Bottom content
          gsap.fromTo(
            ".why-bottom",
            {
              opacity: 0,
              y: 25,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".why-bottom",
                start: "top 95%",
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const renderFeature = (
    feature: Feature,
    index: number,
    side: "left" | "right"
  ) => {
    const Icon =
      featureIcons[feature.icon] ?? Globe;

    return (
      <article
        key={feature.id}
        className={`group relative border-b border-primary/10 pb-8 last:border-b-0 ${
          side === "left"
            ? "why-left-feature lg:text-right"
            : "why-right-feature"
        }`}
      >
        {/* Feature Number */}
        <span
          className={`mb-5 block font-body text-xs font-medium tracking-[0.2em] text-secondary ${
            side === "left" ? "lg:text-right" : ""
          }`}
        >
          {String(index + 1).padStart(2, "0")} /
        </span>

        {/* Icon */}
        <div
          className={`mb-5 flex ${
            side === "left" ? "lg:justify-end" : ""
          }`}
        >
          <div className="grid size-16 place-items-center rounded-full border border-secondary/25 text-secondary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-[#d2ae88]">
            <Icon size={29} strokeWidth={1.4} />
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading text-[24px] font-semibold leading-tight transition-colors duration-300 group-hover:text-secondary xl:text-[28px]">
          {feature.title}
        </h3>

        {/* Description */}
        <p
          className={`mt-3 max-w-[300px] font-body text-sm leading-[1.85] text-primary/60 ${
            side === "left" ? "lg:ml-auto" : ""
          }`}
        >
          {feature.description}
        </p>
      </article>
    );
  };

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden bg-light py-10 text-primary lg:py-14"
    >
      {/* Decorative Background Text */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-heading text-[22vw] font-bold leading-none text-secondary/[0.035]"
      >
        VOYAGE
      </span>

      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Section Heading */}
        <div className="why-heading mx-auto mb-8 max-w-[800px] text-center lg:mb-12">

          <SectionHeader
            id="why-choose-title"
            title={title1}
            titleAccent={title2}
            titleAccentClassName="italic text-secondary"
            subtitle={subtitle}
            description={description}
            itemClassName="why-heading-item"
            subtitleClassName="mb-5 flex items-center justify-center gap-3"
            subtitleTextClassName="font-body text-xs font-semibold uppercase tracking-[0.25em] text-secondary"
            subtitleRule="both"
            subtitleRuleClassName="h-px w-9 bg-secondary/60"
            titleClassName="font-heading font-semibold leading-[1.1] tracking-[-0.035em]"
            descriptionClassName="mx-auto mt-5 max-w-[600px] font-body text-sm leading-relaxed text-primary/60 sm:text-base"
          />

        </div>

        {/* Three Column Layout */}
        <div className="why-layout grid items-center gap-10 lg:grid-cols-[1fr_1.35fr_1fr] lg:gap-10 xl:gap-16">

          {/* Left Features */}
          <div className="order-2 grid gap-8 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-10">

            {leftFeatures.map((feature, index) =>
              renderFeature(feature, index, "left")
            )}

          </div>

          {/* Center Image Composition */}
          <div className="why-center relative order-1 mx-auto w-full max-w-[440px] lg:order-2">

            {/* Decorative Outline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -top-3 bottom-3 rounded-t-full rounded-b-[30px] border border-secondary/25"
            />

            {/* Main Arch Image */}
            {images[0] && (
              <div className="why-main-image relative h-[440px] overflow-hidden rounded-t-full rounded-b-[24px] bg-primary sm:h-[540px] lg:h-[580px]">

                <div className="why-parallax-image absolute inset-0">

                  <Image
                    src={images[0].image}
                    alt={images[0].alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    className="object-cover"
                  />

                </div>

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                {/* Image Caption */}
                <div className="absolute inset-x-0 bottom-0 p-7 text-center text-white">

                  <HighlightIcon
                    size={30}
                    strokeWidth={1.3}
                    className="mx-auto mb-3 text-[#d2ae88]"
                  />

                  <h3 className="font-heading text-[28px] font-semibold sm:text-[34px]">
                    {highlight.title}
                  </h3>

                  <p className="mt-2 font-body text-xs tracking-wide text-white/80">
                    {highlight.description}
                  </p>

                </div>

              </div>
            )}

            {/* Floating Secondary Image */}
            {images[1] && (
              <div className="why-floating-image absolute -right-4 top-[42%] hidden h-[145px] w-[120px] rotate-6 overflow-hidden rounded-xl border-[5px] border-light bg-primary shadow-2xl sm:block xl:-right-8 xl:h-[180px] xl:w-[145px]">

                <Image
                  src={images[1].image}
                  alt={images[1].alt}
                  fill
                  sizes="145px"
                  className="object-cover"
                />

              </div>
            )}

            {/* Decorative Circle */}
            <div
              aria-hidden="true"
              className="absolute -left-5 top-[22%] hidden size-14 rounded-full border border-secondary/30 sm:block"
            />

          </div>

          {/* Right Features */}
          <div className="why-right-column order-3 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-10">

            {rightFeatures.map((feature, index) =>
              renderFeature(
                feature,
                index + middle,
                "right"
              )
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
