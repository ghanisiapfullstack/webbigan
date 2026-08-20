"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { navigation } from "@/data/navigation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = navigation
      .filter((item) => item.href.startsWith("#"))
      .map((item) => item.href.slice(1));

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        {
          rootMargin: "-40% 0px -50% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (
    href: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    setMenuOpen(false);

    if (href.startsWith("#")) {
      setActiveSection(href);
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
  };

  const { scrollYProgress } = useScroll();

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full bg-white transition-all duration-200",
          scrolled && "border-b border-[#b9bbc6]"
        )}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff5900] origin-left z-50"
          style={{ scaleX: scrollYProgress }}
        />
        <Container>
          <nav
            className="flex h-16 items-center justify-between"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                router.push("/");
              }}
              className="text-[18px] font-semibold tracking-[-0.02em] text-[#000000]"
              aria-label="Webbigan — Home"
            >
              Webbigan
            </a>

            {/* Desktop Nav Links */}
            <ul className="hidden items-center gap-7 md:flex" role="list">
              {navigation.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href} className="relative">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(item.href, e)}
                      className={cn(
                        "relative text-[14px] font-medium tracking-[-0.01em] transition-colors duration-200",
                        isActive
                          ? "text-[#000000]"
                          : "text-[#60646c] hover:text-[#000000]"
                      )}
                    >
                      {item.label}

                      {/* Active underline indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-indicator"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#ff5900]"
                          initial={{ opacity: 0, scaleX: 0 }}
                          animate={{ opacity: 1, scaleX: 1 }}
                          exit={{ opacity: 0, scaleX: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex">
              <Button
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Hubungi WhatsApp
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center rounded-md p-2 text-[#000000] md:hidden"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" as const }}
            className="fixed inset-0 top-16 z-40 flex flex-col bg-white px-6 py-8 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <ul className="flex flex-col gap-1" role="list">
              {navigation.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(item.href, e)}
                      className={cn(
                        "flex items-center justify-between border-b border-[#f3f3f7] py-4 text-[18px] font-medium tracking-[-0.01em] transition-colors duration-200",
                        isActive ? "text-[#ff5900]" : "text-[#000000]"
                      )}
                    >
                      {item.label}

                      {/* Active dot indicator on mobile */}
                      {isActive && (
                        <motion.span
                          layoutId="mobile-indicator"
                          className="h-2 w-2 rounded-full bg-[#ff5900]"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pt-8">
              <Button
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full justify-center"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Hubungi WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
