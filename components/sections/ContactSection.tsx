

"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ChevronDown,
  LoaderCircle,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SectionHeader from "@/components/common/SectionHeader";
import { ContactData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const contactIcons: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin,
  Clock,
};

const inputClass =
  "w-full rounded-xl border border-primary/10 bg-light px-4 py-3.5 font-body text-sm text-primary outline-none transition-colors duration-300 placeholder:text-primary/35 focus:border-secondary focus:ring-2 focus:ring-secondary/10";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    imageAlt,
    infoTitle,
    infoDescription,
    contactDetails,
    form,
  } = ContactData;

  // GSAP Scroll Animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Heading animation
          gsap.fromTo(
            ".contact-heading-item",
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
                trigger: ".contact-heading",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Left card reveal
          gsap.fromTo(
            ".contact-info-card",
            {
              opacity: 0,
              x: -40,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".contact-grid",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Background parallax
          gsap.fromTo(
            ".contact-background",
            {
              scale: 1.15,
              yPercent: -4,
            },
            {
              scale: 1.15,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: ".contact-info-card",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5,
              },
            }
          );

          // Contact details animation
          gsap.fromTo(
            ".contact-detail",
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".contact-details",
                start: "top 90%",
                once: true,
              },
            }
          );

          // Form animation
          gsap.fromTo(
            ".contact-form-item",
            {
              opacity: 0,
              y: 25,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: ".contact-form",
                start: "top 85%",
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

  // Form Submission
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading) return;

    const formElement = event.currentTarget;

    const formData = Object.fromEntries(
      new FormData(formElement).entries()
    );

    setLoading(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Enquiry submission failed");
      }

      setStatus("success");
      formElement.reset();
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className="overflow-hidden bg-light py-10 text-primary lg:py-14"
    >
      <div className="mx-auto max-w-[1366px] px-5 md:px-10 lg:px-12">

        {/* Section Heading */}
        <div className="contact-heading mx-auto mb-8 max-w-[850px] text-center lg:mb-12">

          <SectionHeader
            id="contact-title"
            title={title1}
            titleAccent={title2}
            titleAccentClassName="text-secondary"
            subtitle={subtitle}
            description={description}
            itemClassName="contact-heading-item"
            subtitleClassName="mb-5 flex items-center justify-center gap-3"
            subtitleTextClassName="font-body text-xs font-semibold uppercase tracking-[0.25em] text-secondary"
            subtitleRule="both"
            subtitleRuleClassName="h-px w-8 bg-secondary/60"
            titleClassName="font-heading font-bold leading-[1.08] tracking-[-0.035em]"
            descriptionClassName="mx-auto mt-5 max-w-[550px] font-body text-sm leading-relaxed text-primary/65 sm:text-base"
          />

        </div>

        {/* Contact Layout */}
        <div className="contact-grid grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">

          {/* Left Contact Information */}
          <div className="contact-info-card relative isolate flex min-h-[550px] flex-col justify-end overflow-hidden rounded-[28px] bg-primary p-7 text-white sm:p-10">

            {/* Background Image */}
            <div className="contact-background absolute inset-0 -z-20">

              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />

            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/75 to-black/10" />

            {/* Contact Information */}
            <div>

              <span className="mb-4 block h-px w-12 bg-[#d2ae88]" />

              <h3 className="max-w-[400px] font-heading text-[34px] font-semibold leading-tight tracking-[-0.025em] sm:text-[42px]">
                {infoTitle}
              </h3>

              <p className="mt-4 max-w-[380px] font-body text-sm leading-relaxed text-white/75">
                {infoDescription}
              </p>

              {/* Contact Details */}
              <div className="contact-details mt-8 grid gap-5">

                {contactDetails.map((item) => {
                  const Icon =
                    contactIcons[item.icon] ?? MapPin;

                  return (
                    <div
                      key={item.id}
                      className="contact-detail group flex items-center gap-4"
                    >

                      <div className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-[#d2ae88] backdrop-blur-md transition-colors duration-300 group-hover:bg-white group-hover:text-primary">

                        <Icon
                          size={21}
                          strokeWidth={1.6}
                        />

                      </div>

                      <div className="min-w-0">

                        <p className="font-body text-xs font-medium text-[#d2ae88]">
                          {item.title}
                        </p>

                        {item.url ? (
                          <a
                            href={item.url}
                            className="mt-1 block break-words font-body text-sm font-medium transition-colors hover:text-[#d2ae88]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 font-body text-sm font-medium">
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

          {/* Right Contact Form */}
          <div className="contact-form flex flex-col justify-center rounded-[28px] border border-primary/10 bg-white p-6 sm:p-9 xl:p-10">

            <div className="contact-form-item mb-7">

              <h3 className="font-heading text-[32px] font-semibold tracking-[-0.025em] sm:text-[38px]">
                {form.title}
              </h3>

              <p className="mt-2 font-body text-sm leading-relaxed text-primary/60">
                {form.description}
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >

              {form.fields.map((field) => (
                <div
                  key={field.id}
                  className={`contact-form-item ${
                    field.type === "textarea"
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >

                  {/* Field Label */}
                  <label
                    htmlFor={`contact-${field.name}`}
                    className="mb-2 block font-body text-sm font-medium text-primary"
                  >
                    {field.label}

                    {field.required && (
                      <span className="ml-1 text-secondary">
                        *
                      </span>
                    )}
                  </label>

                  {/* Textarea */}
                  {field.type === "textarea" ? (
                    <textarea
                      id={`contact-${field.name}`}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={4}
                      className={`${inputClass} min-h-[110px] resize-y`}
                    />
                  ) : field.type === "select" ? (

                    /* Select Field */
                    <div className="relative">

                      <select
                        id={`contact-${field.name}`}
                        name={field.name}
                        required={field.required}
                        defaultValue=""
                        className={`${inputClass} appearance-none pr-10`}
                      >

                        <option value="" disabled>
                          {field.placeholder}
                        </option>

                        {field.options?.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}

                      </select>

                      <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-primary/50"
                      />

                    </div>
                  ) : (

                    /* Input Field */
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                      className={inputClass}
                    />

                  )}

                </div>
              ))}

              {/* Submit Button */}
              <div className="contact-form-item mt-1 sm:col-span-2">

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-4 rounded-full bg-primary px-7 py-4 font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {loading ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      {form.buttonText}

                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </>
                  )}

                </button>

              </div>

              {/* Submission Status */}
              {status !== "idle" && (
                <div
                  role="status"
                  className={`flex items-center gap-3 rounded-xl p-4 font-body text-sm sm:col-span-2 ${
                    status === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >

                  {status === "success" && (
                    <CheckCircle2
                      size={20}
                      className="shrink-0"
                    />
                  )}

                  {status === "success"
                    ? form.successMessage
                    : form.errorMessage}

                </div>
              )}

            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
