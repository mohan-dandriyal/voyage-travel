
"use client";

import { useRef } from "react";
import Image from "next/image";

import { ArrowRight, MapPin } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { browserSwiperModules } from "@/components/common/swiperModules";

import "swiper/css";

import SectionHeader from "@/components/common/SectionHeader";
import { DestinationsData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function DestinationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    title1,
    title2,
    description,
    button,
    destinations,
  } = DestinationsData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Heading and description animation
        gsap.fromTo(
          ".destination-content-item",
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
              trigger: ".destination-content",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Slider entrance animation
        gsap.fromTo(
          ".destination-slider",
          {
            opacity: 0,
            x: 45,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".destination-slider",
              start: "top 85%",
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
      id="destinations"
      ref={sectionRef}
      aria-labelledby="destinations-title"
      className="overflow-hidden bg-[#faf8f7] pt-5 pb-10 text-primary lg:pt-7 lg:pb-14"
    >
      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Popular Destinations */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.8fr] lg:gap-10">

          {/* Left Content */}
          <div className="destination-content">
            <SectionHeader
              id="destinations-title"
              title={title1}
              titleAccent={title2}
              stackedTitle
              titleAccentClassName="block"
              description={description}
              itemClassName="destination-content-item"
              titleClassName="font-heading font-bold leading-[1.05] tracking-[-0.035em]"
              descriptionClassName="mt-5 max-w-[330px] font-body text-base leading-relaxed text-primary/65 lg:text-lg"
            />

            <div className="destination-content-item mt-7">
              <a
                href={button.url}
                className="group inline-flex items-center gap-5 rounded-full bg-primary px-6 py-4 font-body text-sm font-medium text-white transition-colors duration-300 hover:bg-secondary"
              >
                {button.text}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Right Destination Slider */}
          <div className="destination-slider min-w-0">
            <Swiper
              modules={browserSwiperModules}
              slidesPerView={1.3}
              spaceBetween={14}
              loop={destinations.length > 3}
              speed={1000}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              onSwiper={(swiper) => {
                if (
                  window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                ) {
                  swiper.autoplay.stop();
                }
              }}
              grabCursor
              breakpoints={{
                480: {
                  slidesPerView: 2,
                  spaceBetween: 14,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 16,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 16,
                },
              }}
              className="w-full"
            >
              {destinations.map((destination) => (
                <SwiperSlide key={destination.id}>
                  <article className="group relative isolate h-[320px] overflow-hidden rounded-[24px] sm:h-[350px] lg:h-[370px] xl:h-[400px]">

                    {/* Destination Image */}
                    <Image
                      src={destination.image}
                      alt={destination.alt}
                      fill
                      sizes="(max-width: 480px) 80vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                    {/* Destination Details */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={21}
                          strokeWidth={2.5}
                          className="shrink-0"
                        />

                        <h3 className="font-body text-xl font-semibold">
                          {destination.title}
                        </h3>
                      </div>

                      <p className="mt-1 font-body text-sm text-white/85 sm:text-base">
                        {destination.country}
                      </p>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
