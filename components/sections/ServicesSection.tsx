"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import {
  Plane,
  Hotel,
  Map,
  Car,
  FileCheck,
  Heart,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { browserSwiperModules } from "@/components/common/swiperModules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import SectionHeader from "@/components/common/SectionHeader";
import { ServicesData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serviceIcons: Record<string, LucideIcon> = {
  Plane,
  Hotel,
  Map,
  Car,
  FileCheck,
  Heart,
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [expandedServiceId, setExpandedServiceId] = useState<number | null>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    backgroundImage,
    backgroundAlt,
    services,
  } = ServicesData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Background parallax
          gsap.fromTo(
            ".services-background",
            {
              yPercent: -5,
              scale: 1.15,
            },
            {
              yPercent: 5,
              scale: 1.15,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          // Heading reveal
          gsap.fromTo(
            ".services-heading-item",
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
                trigger: ".services-heading",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Slider reveal
          gsap.fromTo(
            ".services-slider",
            {
              opacity: 0,
              y: 50,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".services-slider",
                start: "top 90%",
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

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden bg-primary py-10 text-white lg:py-14"
    >
      {/* Background Image */}
      <div className="services-background absolute inset-0 -z-20">
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/65" />

      {/* Main Container */}
      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Section Header */}
        <div className="services-heading mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-12">

          {/* Left Content */}
          <div className="max-w-[750px]">

            <SectionHeader
              id="services-title"
              title={title1}
              titleAccent={title2}
              stackedTitle
              titleAccentClassName="block"
              subtitle={subtitle}
              description={description}
              itemClassName="services-heading-item"
              subtitleClassName="mb-5 flex items-center gap-3"
              subtitleTextClassName="font-body text-xs font-semibold uppercase tracking-[0.25em] text-[#d2ae88]"
              subtitleRule="after"
              subtitleRuleClassName="h-px w-14 bg-white/40"
              titleClassName="font-heading font-bold leading-[1.05] tracking-[-0.035em]"
              descriptionClassName="mt-5 max-w-[480px] font-body text-sm leading-relaxed text-white/75 sm:text-base"
            />
          </div>

          {/* Slider Navigation */}
          <div className="services-heading-item flex shrink-0 items-center gap-3">

            <button
              type="button"
              aria-label="Previous service"
              onClick={() =>
                swiperRef.current?.slidePrev()
              }
              className="group grid size-12 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-primary lg:size-14"
            >
              <ArrowLeft
                size={20}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </button>

            <button
              type="button"
              aria-label="Next service"
              onClick={() =>
                swiperRef.current?.slideNext()
              }
              className="group grid size-12 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-primary lg:size-14"
            >
              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </div>
        </div>

        {/* Services Slider */}
        <div className="services-slider min-w-0">

          <Swiper
            modules={browserSwiperModules}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;

              if (
                window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
              ) {
                swiper.autoplay.stop();
              }
            }}
            onSlideChange={() => setExpandedServiceId(null)}
            slidesPerView={1}
            spaceBetween={18}
            speed={1000}
            loop={services.length > 3}
            grabCursor
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="services-swiper w-full"
          >
            {services.map((service) => {
              const Icon =
                serviceIcons[service.icon] ?? Map;
              const isExpanded = expandedServiceId === service.id;
              const detailsId = `service-details-${service.id}`;

              return (
                <SwiperSlide
                  key={service.id}
                  className="!h-auto"
                >
                  <article
                    data-expanded={isExpanded}
                    className="group relative isolate h-full min-h-[310px] overflow-hidden rounded-xl bg-primary"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      draggable={false}
                      sizes="(min-width: 1366px) 410px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="-z-10 object-cover"
                    />
                    <button
                      type="button"
                      aria-label={service.title}
                      aria-controls={detailsId}
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedServiceId(isExpanded ? null : service.id)}
                      className="absolute inset-0 [@media(hover:hover)]:hidden"
                    />

                    <div
                      id={detailsId}
                      className="pointer-events-none relative flex h-full flex-col bg-black/75 p-7 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-has-[a:focus]:opacity-100 group-data-[expanded=true]:opacity-100 motion-reduce:transition-none lg:p-8"
                    >
                      {/* Service Icon */}
                      <div className="grid size-16 place-items-center rounded-2xl border border-white/20 bg-white/10 text-[#d2ae88] transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-primary">
                        <Icon
                          size={32}
                          strokeWidth={1.5}
                        />
                      </div>

                      {/* Service Content */}
                      <div className="mt-7 flex flex-1 flex-col">

                        <h3 className="font-heading text-[28px] font-semibold leading-tight tracking-[-0.025em]">
                          {service.title}
                        </h3>

                        <p className="mt-4 flex-1 font-body text-sm leading-[1.8] text-white/70">
                          {service.description}
                        </p>

                        {/* Service Link */}
                        <div className="mt-7 border-t border-white/15 pt-5">

                          <a
                            href={service.button.url}
                            aria-label={`${service.button.text} about ${service.title}`}
                            className="flex items-center justify-between gap-4 font-body text-sm font-medium group-hover:pointer-events-auto group-has-[a:focus]:pointer-events-auto group-data-[expanded=true]:pointer-events-auto"
                          >
                            {service.button.text}

                            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors duration-300 group-hover:bg-white group-hover:text-primary">

                              <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:rotate-12"
                              />

                            </span>
                          </a>

                        </div>
                      </div>
                    </div>

                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>

        </div>
      </div>
    </section>
  );
}
