import { Container } from "@/components/ui/Container";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#000710] text-white" aria-label="Footer">
      <Container>
        <div className="py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {/* Brand */}
            <div className="col-span-1">
              <p className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                Webbigan
              </p>
              <p className="mt-2 text-[14px] leading-[1.6] tracking-[-0.01em] text-[#b9bbc6]">
                {siteConfig.tagline}
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[#b9bbc6] transition-colors hover:text-white"
              >
                
                {siteConfig.whatsapp.display}
              </a>
            </div>

            {/* Navigation */}
            <div>
              <p className="mb-4 text-[14px] font-semibold tracking-[-0.01em] text-white">
                Navigasi
              </p>
              <ul className="flex flex-col gap-3" role="list">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={`/${item.href}`}
                      className="text-[14px] tracking-[-0.01em] text-[#b9bbc6] transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 text-[14px] font-semibold tracking-[-0.01em] text-white">
                Terhubung
              </p>
              <ul className="flex flex-col gap-3" role="list">
                <li>
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] tracking-[-0.01em] text-[#b9bbc6] transition-colors hover:text-white"
                  >
                    <InstagramIcon size={15} />
                    @webbiganstudio
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] tracking-[-0.01em] text-[#b9bbc6] transition-colors hover:text-white"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#15191e] pt-8 sm:flex-row sm:items-center">
            <p className="text-[12px] tracking-[-0.01em] text-[#6f737b]">
              © 2026 Webbigan. All rights reserved.
            </p>
            <p className="text-[12px] tracking-[-0.01em] text-[#6f737b]">
              Built by <span className="text-[#b9bbc6]">Ghani</span>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
