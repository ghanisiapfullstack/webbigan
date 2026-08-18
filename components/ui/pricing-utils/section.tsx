import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export function Section({ children, className }: SectionProps) {
  return (
    <section
      className={cn("w-full py-24", className)}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {children}
      </div>
    </section>
  );
}
