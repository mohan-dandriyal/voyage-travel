
"use client";

import {
  useRef,
  useState,
  useEffect,
  type PointerEvent,
} from "react";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "@/components/common/SectionHeader";
import { GalleryData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const position = useRef({ value: 0 });
  const target = useRef(0);

  const drag = useRef({
    active: false,
    startX: 0,
    startPosition: 0,
    pointerId: -1,
  });

  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const {
    subtitle,
    title1,
    title2,
    description,
    images,
  } = GalleryData;

  const total = images.length;

  // Curved gallery animation
  useGSAP(
    () => {
      if (!total) return;

      const stage = stageRef.current;

      if (!stage) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const wrap = gsap.utils.wrap(
        -total / 2,
        total / 2
      );

      const render = () => {
        const width = stage.clientWidth;

        const spacing =
          width < 640
            ? 145
            : width < 1024
              ? 185
              : 215;

        const curve =
          width < 640 ? 9 : 13;

        cardsRef.current.forEach((card, index) => {
          if (!card) return;

          const offset = wrap(
            index - position.current.value
          );

          const distance = Math.abs(offset);

          gsap.set(card, {
            x: offset * spacing,
            y: -(offset * offset) * curve,
            z: -distance * 45,
            rotation: offset * -9,
            rotationY: offset * -6,
            scale: Math.max(
              0.72,
              1 - distance * 0.035
            ),
            opacity:
              distance > 4.2
                ? 0
                : Math.max(
                    0.3,
                    1 - distance * 0.12
                  ),
            zIndex: Math.round(
              100 - distance * 10
            ),
            visibility:
              distance > 4.2
                ? "hidden"
                : "visible",
          });
        });
      };

      const update = () => {
        position.current.value = reduceMotion
          ? target.current
          : gsap.utils.interpolate(
              position.current.value,
              target.current,
              0.085
            );

        render();
      };

      gsap.ticker.add(update);

      const observer = new ResizeObserver(render);
      observer.observe(stage);

      render();

      if (!reduceMotion) {
        gsap.fromTo(
          ".gallery-heading-item",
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
              trigger: ".gallery-heading",
              start: "top 85%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".gallery-stage",
          {
            opacity: 0,
            scale: 0.92,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1.3,
            ease: "power3.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".gallery-stage",
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      return () => {
        gsap.ticker.remove(update);
        observer.disconnect();
      };
    },
    {
      scope: sectionRef,
      dependencies: [total],
      revertOnUpdate: true,
    }
  );

  // Autoplay
  useEffect(() => {
    if (paused || dragging || total < 2) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (media.matches) return;

    const interval = window.setInterval(() => {
      if (!document.hidden && !media.matches) {
        target.current += 1;
      }
    }, 3000);

    return () => window.clearInterval(interval);
  }, [paused, dragging, total]);

  const nextSlide = () => {
    target.current = Math.round(target.current) + 1;
  };

  const prevSlide = () => {
    target.current = Math.round(target.current) - 1;
  };

  // Mouse and touch drag
  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (!event.isPrimary || event.button !== 0) return;

    drag.current = {
      active: true,
      startX: event.clientX,
      startPosition: position.current.value,
      pointerId: event.pointerId,
    };

    target.current = position.current.value;

    setDragging(true);

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      !drag.current.active ||
      drag.current.pointerId !== event.pointerId
    ) return;

    const distance =
      event.clientX - drag.current.startX;

    const sensitivity =
      event.currentTarget.clientWidth < 640
        ? 145
        : 215;

    target.current =
      drag.current.startPosition -
      distance / sensitivity;
  };

  const handlePointerUp = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      drag.current.pointerId !== event.pointerId
    ) return;

    drag.current.active = false;
    drag.current.pointerId = -1;

    target.current = Math.round(target.current);

    setDragging(false);

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-title"
      className="relative isolate overflow-hidden bg-[#080808] py-10 text-white lg:py-14"
    >
      <Image
        src="/destinations/switzerland.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover opacity-25"
      />

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#956c48]/10 blur-[150px]"
      />

      {/* Heading */}
      <div className="gallery-heading mx-auto max-w-[1366px] px-5 text-center md:px-10">

        <SectionHeader
          id="gallery-title"
          title={title1}
          titleAccent={title2}
          titleAccentClassName="text-[#d2ae88]"
          subtitle={subtitle}
          description={description}
          itemClassName="gallery-heading-item"
          subtitleClassName="mb-5 flex items-center justify-center gap-3"
          subtitleTextClassName="font-body text-xs font-semibold uppercase tracking-[0.25em] text-[#d2ae88]"
          subtitleRule="both"
          subtitleRuleClassName="h-px w-8 bg-[#d2ae88]/60"
          titleClassName="font-heading font-semibold leading-tight tracking-tight"
          descriptionClassName="mx-auto mt-4 max-w-[500px] font-body text-sm leading-relaxed text-white/60 md:text-base"
        />

      </div>

      {/* Gallery Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`gallery-stage relative mx-auto h-[350px] w-full max-w-[1600px] touch-pan-y select-none overflow-hidden sm:h-[420px] lg:h-[500px] ${
          dragging
            ? "cursor-grabbing"
            : "cursor-grab"
        }`}
      >
        <div className="gallery-track absolute inset-0 [perspective:1000px]">

          {images.map((item, index) => (
            <div
              key={item.id}
              ref={(element) => {
                cardsRef.current[index] = element;
              }}
              className="gallery-card absolute inset-0 m-auto h-[220px] w-[150px] sm:h-[280px] sm:w-[200px] lg:h-[330px] lg:w-[240px]"
            >
              <div className="gallery-card-inner group relative h-full w-full overflow-hidden border border-white/10 bg-[#171714]">

                {/* Gallery Image */}
                <Image
                  src={item.image}
                  alt={`${item.title}, ${item.location}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 240px"
                  className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                />

                {/* Image overlay */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/80 to-transparent sm:inset-0 sm:h-auto sm:from-black/90 sm:via-black/10" />

                {/* Destination information */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">

                  <p className="mb-1 font-body text-[10px] uppercase tracking-[0.2em] text-[#d2ae88]">
                    {item.location}
                  </p>

                  <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                    {item.title}
                  </h3>

                </div>

                {/* Card number */}
                <span className="absolute right-4 top-4 font-body text-xs text-white/80">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>
            </div>
          ))}

        </div>

        {/* Side fade effects */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[110] hidden w-[8%] bg-linear-to-r from-[#080808] to-transparent sm:block" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-[110] hidden w-[8%] bg-linear-to-l from-[#080808] to-transparent sm:block" />

      </div>

      {/* Navigation */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-5 md:gap-8">

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous gallery image"
          className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-[#d2ae88] hover:bg-[#d2ae88] hover:text-black"
        >
          <ArrowLeft size={20} />
        </button>

        {/* <span className="font-body text-[10px] uppercase tracking-[0.25em] text-white/50">
          Drag to explore
        </span> */}

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next gallery image"
          className="grid size-12 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-[#d2ae88] hover:bg-[#d2ae88] hover:text-black"
        >
          <ArrowRight size={20} />
        </button>

       
      </div>

    </section>
  );
}
