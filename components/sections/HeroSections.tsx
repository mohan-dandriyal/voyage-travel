"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import { browserSwiperModules } from "@/components/common/swiperModules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-fade";

import SectionHeader from "@/components/common/SectionHeader";
import { HeroData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const {
    subtitle,
    title1,
    title2,
    description,
    button,
    slides,
    settings,
  } = HeroData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from(".hero-subtitle", {
            opacity: 0,
            y: 20,
            duration: 0.8,
          })
          .from(
            ".hero-title-line",
            {
              yPercent: 110,
              opacity: 0,
              duration: 1.2,
              stagger: 0.15,
            },
            "-=0.5"
          )
          .from(
            ".hero-description",
            {
              opacity: 0,
              y: 25,
              duration: 0.8,
            },
            "-=0.7"
          )
          .from(
            ".hero-button",
            {
              opacity: 0,
              y: 20,
              duration: 0.8,
            },
            "-=0.5"
          )
          .from(
            ".hero-controls",
            {
              opacity: 0,
              y: 20,
              duration: 0.7,
            },
            "-=0.5"
          );

        // Background parallax on scroll
        gsap.to(".hero-background", {
          yPercent: 18,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          },
        });

        // Content scroll animation
        gsap.to(".hero-content", {
          y: 90,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom 30%",
            scrub: 1,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[60vh] items-center overflow-hidden bg-[#ead9c9] lg:min-h-[850px] xl:min-h-screen"
    >
      {/* Background Slider */}
      <div className="hero-background absolute inset-0 -z-20">
        <Swiper
          modules={[EffectFade, ...browserSwiperModules]}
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
          slidesPerView={1}
          loop={slides.length > 1}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={settings.speed}
          autoplay={
            settings.autoplay
              ? {
                  delay: settings.interval,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          allowTouchMove={false}
          className="h-full w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className="relative h-full w-full">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  preload={index === 0}
                  sizes="100vw"
                  style={{
                    "--hero-image-position": slide.position,
                  } as CSSProperties}
                  className="object-cover object-[25%_center] lg:object-(--hero-image-position)"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#ead9c9] via-[#ead9c9]/85 to-[#ead9c9]/30 lg:hidden"
      />

      {/* Hero Content */}
      <div className="relative mx-auto w-full max-w-[1366px] px-6 pb-28 pt-40 md:px-10 lg:px-16">
        <div className="hero-content max-w-[720px]">
          <SectionHeader
            id="hero-title"
            as="h1"
            title={
              <>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-title-line block">
                    {title1}
                  </span>
                </span>

                <span className="block overflow-hidden pb-3">
                  <span className="hero-title-line block">
                    {title2}
                  </span>
                </span>
              </>
            }
            subtitle={subtitle}
            description={description}
            subtitleClassName="hero-subtitle mb-6 flex items-center gap-3"
            subtitleTextClassName="text-[11px] font-semibold tracking-[0.3em] text-[#25231f] md:text-xs"
            subtitleRule="after"
            subtitleRuleClassName="h-px w-10 bg-[#25231f]/50"
            titleClassName="font-display text-[38px] font-semibold leading-[0.98] tracking-[-0.055em] text-[#171714] sm:text-[76px] lg:text-[94px] xl:text-[108px]"
            descriptionClassName="hero-description mt-5 max-w-[400px] text-base leading-relaxed text-[#48433e] md:text-lg"
          />

          {/* CTA */}
          <div className="hero-button mt-8">
            <a
              href={button.url}
              className="group inline-flex items-center gap-7 rounded-full bg-[#171714] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#956c48]"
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

      {/* Slider Controls */}
      <div className="hero-controls absolute inset-x-0 bottom-10">
        <div className="mx-auto flex max-w-[1366px] items-center justify-end px-6 md:px-10 lg:px-16">
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="grid size-12 place-items-center rounded-full border border-white/70 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="grid size-12 place-items-center rounded-full border border-white/70 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
