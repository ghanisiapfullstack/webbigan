import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        centered ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-[#ff5900]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-normal uppercase tracking-tight text-[#000000] md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-[640px] text-[20px] leading-[1.4] tracking-[-0.01em] text-[#60646c]">
          {description}
        </p>
      )}
    </div>
  );
}
