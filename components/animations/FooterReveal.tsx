"use client";

interface FooterRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function FooterReveal({ children, className }: FooterRevealProps) {
  return (
    <div className={`relative z-0 ${className ?? ""}`}>
      {children}
    </div>
  );
}

export function StickySection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`sticky top-0 z-10 ${className ?? ""}`}>
      {children}
    </div>
  );
}
