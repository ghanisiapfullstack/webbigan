"use client";

import { Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShadcnButton } from "@/components/ui/shadcn-button";
import { BorderBeam } from "@/components/ui/BorderBeam";

export interface PricingColumnProps {
  name: string;
  subtitle?: string;
  icon?: React.ReactNode;
  description?: string;
  price: number | string;
  originalPrice?: number;
  promotionText?: string;
  priceNote?: string;
  cta?: {
    variant?: "default" | "glow" | "glow-brand" | "outline" | "ghost";
    label: string;
    href: string;
  };
  features?: string[];
  featureNotes?: Record<number, string>;
  specialNotes?: string[];
  variant?: "default" | "glow" | "glow-brand";
  className?: string;
  selected?: boolean;
  onClick?: () => void;
}

export function PricingColumn({
  name,
  subtitle,
  icon,
  description,
  price,
  originalPrice,
  promotionText,
  priceNote,
  cta,
  features = [],
  featureNotes = {},
  specialNotes = [],
  variant = "default",
  className,
  selected = false,
  onClick,
}: PricingColumnProps) {
  const isPopular = variant === "glow-brand";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      className={cn(
        "relative flex flex-col rounded-[12px] bg-white p-8 cursor-pointer",
        "transition-all duration-300 ease-out",
        // default — no shadow, mist border
        !selected && !isPopular && "border border-[#b9bbc6] hover:border-[#60646c] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)]",
        // popular default
        !selected && isPopular && "border-2 border-[#ff5900] shadow-[0_0_32px_rgba(255,89,0,0.08)] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,89,0,0.14)]",
        // selected state
        selected && "border-2 border-[#ff5900] -translate-y-2 shadow-[0_16px_48px_rgba(255,89,0,0.18)]",
        className
      )}
    >
      {/* Border Beam for popular card */}
      {isPopular && <BorderBeam duration={3} size={150} />}

      {/* Popular badge */}
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="rounded-[6px] bg-[#ff5900] px-3 py-1 text-xs font-semibold text-white">
            Paling Populer
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2">
          {icon && <span className="text-[#ff5900]">{icon}</span>}
          <div>
            <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-[#000000]">
              {name}
            </h3>
            {subtitle && (
              <p className="text-[13px] font-medium uppercase tracking-[0.05em] text-[#8b8d98]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {description && (
          <p className="text-[14px] leading-[1.6] tracking-[-0.01em] text-[#60646c]">
            {description}
          </p>
        )}
      </div>

      {/* Price */}
      <div className="mb-6">
        {promotionText && (
          <p className="mb-1 text-[12px] font-medium text-[#ff5900]">
            {promotionText}
          </p>
        )}
        <div className="flex items-baseline gap-2">
          {originalPrice && (
            <span className="text-[18px] font-medium text-[#b9bbc6] line-through">
              {typeof originalPrice === "number"
                ? `Rp${originalPrice.toLocaleString("id-ID")}`
                : originalPrice}
            </span>
          )}
          <span className="text-[36px] font-semibold leading-none tracking-[-0.02em] text-[#000000]">
            {typeof price === "number"
              ? `Rp${price.toLocaleString("id-ID")}`
              : price}
          </span>
        </div>
        {priceNote && (
          <p className="mt-2 text-[13px] leading-[1.5] tracking-[-0.01em] text-[#6f737b]">
            {priceNote}
          </p>
        )}
      </div>

      {/* CTA */}
      {cta && (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-8 block"
          onClick={(e) => e.stopPropagation()}
        >
          <ShadcnButton
            variant={isPopular || selected ? "glow-brand" : "outline"}
            className="w-full justify-center"
          >
            {cta.label}
          </ShadcnButton>
        </a>
      )}

      {/* Features */}
      {features.length > 0 && (
        <ul className="mb-6 flex flex-col gap-3" role="list">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-[#ff5900]"
                aria-hidden="true"
              />
              <span className="text-[14px] leading-[1.5] tracking-[-0.01em] text-[#60646c]">
                {feature}
                {featureNotes[i] && (
                  <span
                    className="ml-1 inline-flex cursor-help items-center"
                    title={featureNotes[i]}
                  >
                    <Info
                      size={12}
                      className="text-[#b9bbc6]"
                      aria-label={featureNotes[i]}
                    />
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Special Notes */}
      {specialNotes.length > 0 && (
        <div className="mt-4 rounded-[8px] border border-[#f3f3f7] bg-[#fafafa] p-4">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#8b8d98]">
            Catatan Khusus
          </p>
          <ul className="flex flex-col gap-2">
            {specialNotes.map((note, i) => (
              <li key={i} className="text-[13px] leading-[1.5] tracking-[-0.01em] text-[#60646c]">
                • {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
