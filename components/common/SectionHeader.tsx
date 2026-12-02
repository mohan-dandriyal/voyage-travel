import type { ReactNode } from "react";

type SectionHeaderProps = {
  id: string;
  as?: "h1" | "h2";
  title: ReactNode;
  titleAccent?: string;
  titleAccentClassName?: string;
  stackedTitle?: boolean;
  subtitle?: string;
  description: string;
  itemClassName?: string;
  subtitleClassName?: string;
  subtitleTextClassName?: string;
  subtitleRule?: "before" | "after" | "both";
  subtitleRuleClassName?: string;
  titleClassName: string;
  descriptionClassName: string;
};

export default function SectionHeader({
  id,
  as: Heading = "h2",
  title,
  titleAccent,
  titleAccentClassName,
  stackedTitle = false,
  subtitle,
  description,
  itemClassName,
  subtitleClassName = "",
  subtitleTextClassName,
  subtitleRule = "before",
  subtitleRuleClassName,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  const itemClasses = itemClassName ? `${itemClassName} ` : "";
  const titleSize = Heading === "h2" ? "text-[28px] sm:text-[48px] lg:text-[60px] " : "";

  return (
    <>
      {subtitle && (
        <div className={`${itemClasses}${subtitleClassName}`}>
          {subtitleRuleClassName && subtitleRule !== "after" && (
            <span aria-hidden="true" className={subtitleRuleClassName} />
          )}
          <span className={subtitleTextClassName}>{subtitle}</span>
          {subtitleRuleClassName && subtitleRule !== "before" && (
            <span aria-hidden="true" className={subtitleRuleClassName} />
          )}
        </div>
      )}
      <Heading id={id} className={`${itemClasses}${titleSize}${titleClassName}`}>
        {stackedTitle ? <span className="">{title}</span> : title}
        {titleAccent && (
          <>
            {" "}
            <span className={titleAccentClassName}>{titleAccent}</span>
          </>
        )}
      </Heading>
      <p className={`${itemClasses}${descriptionClassName}`}>{description}</p>
    </>
  );
}
