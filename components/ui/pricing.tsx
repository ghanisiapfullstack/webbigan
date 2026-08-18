"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PricingColumn, PricingColumnProps } from "@/components/ui/pricing-utils/pricing-column";
import { Section } from "@/components/ui/pricing-utils/section";

interface PricingProps {
  title?: string | false;
  description?: string | false;
  plans?: PricingColumnProps[] | false;
  className?: string;
}

export default function Pricing({
  title,
  description,
  plans,
  className = "",
}: PricingProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <Section className={cn(className)}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        {(title || description) && (
          <div className="flex flex-col items-center gap-4 px-4 text-center sm:gap-8">
            {title && (
              <h2 className="text-3xl font-semibold leading-tight sm:text-5xl sm:leading-tight">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-md max-w-[600px] font-medium text-[#60646c] sm:text-xl">
                {description}
              </p>
            )}
          </div>
        )}

        {plans !== false && plans && plans.length > 0 && (
          <div className="mx-auto grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
            {plans.map((plan, index) => (
              <PricingColumn
                key={plan.name}
                {...plan}
                selected={selectedIndex === index}
                onClick={() =>
                  setSelectedIndex(selectedIndex === index ? null : index)
                }
              />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
