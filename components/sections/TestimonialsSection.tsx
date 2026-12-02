
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
  Star,
  Quote,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";

import { browserSwiperModules } from "@/components/common/swiperModules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import SectionHeader from "@/components/common/SectionHeader";
import { TestimonialData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);

  const {
    subtitle,
    title1,
    title2,
    description,
    testimonials,
  } = TestimonialData;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Heading animation
          gsap.fromTo(
            ".testimonial-heading-item",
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
                trigger: ".testimonial-heading",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Slider entrance animation
          gsap.fromTo(
            ".testimonial-slider-wrapper",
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
                trigger: ".testimonial-slider-wrapper",
                start: "top 90%",
                once: true,
              },
            }
          );

          // Bottom controls animation
          gsap.fromTo(
            ".testimonial-bottom",
            {
              opacity: 0,
              y: 25,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".testimonial-bottom",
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

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-white py-10 text-primary lg:py-14"
    >
      

      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Section Heading */}
        <div className="testimonial-heading mx-auto mb-8 max-w-[800px] text-center lg:mb-12">

          <SectionHeader
            id="testimonials-title"
            title={title1}
            titleAccent={title2}
            titleAccentClassName="text-[#765234]"
            subtitle={subtitle}
            description={description}
            itemClassName="testimonial-heading-item"
            subtitleClassName="mb-5 flex items-center justify-center gap-3"
            subtitleTextClassName="font-body text-xs font-semibold uppercase tracking-[0.25em] text-[#765234]"
            subtitleRule="both"
            subtitleRuleClassName="h-px w-8 bg-secondary/50"
            titleClassName="font-heading font-bold leading-[1.1] tracking-[-0.035em]"
            descriptionClassName="mx-auto mt-5 max-w-[550px] font-body text-sm leading-relaxed text-primary/70 sm:text-base"
          />
        </div>

        {/* Testimonial Slider */}
        <div className="testimonial-slider-wrapper relative mx-auto min-w-0 max-w-[1120px] md:px-16">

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
            onSlideChange={(swiper) =>
              setActiveSlide(swiper.realIndex)
            }
            centeredSlides
            slidesPerView={1}
            spaceBetween={10}
            loop={testimonials.length >= 6}
            speed={1000}
            grabCursor
            slideToClickedSlide
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 3,
                spaceBetween: 0,
              },
            }}
            className="voyage-testimonial-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide
                key={testimonial.id}
                className="group !flex !h-auto px-2 py-6 [&.swiper-slide-active]:z-10"
              >
                <article className="testimonial-card relative flex min-h-[310px] w-full flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white p-6 text-primary shadow-md motion-safe:transition-transform motion-safe:duration-500 md:scale-[0.88] md:group-[.swiper-slide-active]:scale-100 md:group-[.swiper-slide-prev]:origin-right md:group-[.swiper-slide-next]:origin-left md:group-[.swiper-slide-active]:shadow-lg">

                  {/* Customer Profile */}
                  <div className="flex items-center gap-3">

                    <div className="relative size-14 shrink-0 overflow-hidden rounded-full border-2 border-secondary/20">
                      <Image
                        src={testimonial.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-body text-sm font-semibold">
                        {testimonial.name}
                      </h3>

                      <p className="mt-1 font-body text-xs text-primary/55">
                        {testimonial.designation}
                      </p>
                    </div>

                  </div>

                  {/* Star Rating */}
                  <div
                    aria-label={`${testimonial.rating} out of 5 stars`}
                    className="mt-5 flex items-center gap-1"
                  >
                    {Array.from(
                      { length: 5 },
                      (_, index) => (
                        <Star
                          key={index}
                          size={15}
                          strokeWidth={1.5}
                          className={
                            index < testimonial.rating
                              ? "fill-[#c49a62] text-[#c49a62]"
                              : "text-primary/20"
                          }
                        />
                      )
                    )}
                  </div>

                  {/* Testimonial Description */}
                  <blockquote className="relative z-10 mt-4 flex-1 font-body text-sm leading-[1.85] text-primary/70">
                    {testimonial.description}
                  </blockquote>

                  {/* Quote Icon */}
                  <div className="mt-4 flex justify-end">
                    <Quote
                      size={34}
                      strokeWidth={1.3}
                      className="fill-secondary/10 text-secondary/40"
                    />
                  </div>

                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous Button */}
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              swiperRef.current?.slidePrev()
            }
            className="absolute left-0 top-1/2 z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-primary/15 bg-white text-primary shadow-lg transition-colors duration-300 hover:bg-[#d2ae88] md:grid"
          >
            <ArrowLeft size={19} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() =>
              swiperRef.current?.slideNext()
            }
            className="absolute right-0 top-1/2 z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-primary/15 bg-white text-primary shadow-lg transition-colors duration-300 hover:bg-[#d2ae88] md:grid"
          >
            <ArrowRight size={19} />
          </button>

        </div>

        {/* Bottom Controls */}
        <div className="testimonial-bottom mt-8 flex flex-col items-center gap-7">

          {/* Custom Pagination */}
          <div className="flex items-center gap-2">

            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                swiperRef.current?.slidePrev()
              }
              className="mr-2 grid size-9 place-items-center rounded-full border border-primary/25 md:hidden"
            >
              <ArrowLeft size={16} />
            </button>

            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={activeSlide === index}
                onClick={() =>
                  swiperRef.current?.slideToLoop(index)
                }
                className="flex h-8 items-center px-1"
              >
                <span
                  className={`h-[6px] rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? "w-7 bg-[#765234]"
                      : "w-[6px] bg-primary/35 hover:bg-primary/60"
                  }`}
                />
              </button>
            ))}

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() =>
                swiperRef.current?.slideNext()
              }
              className="ml-2 grid size-9 place-items-center rounded-full border border-primary/25 md:hidden"
            >
              <ArrowRight size={16} />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}
