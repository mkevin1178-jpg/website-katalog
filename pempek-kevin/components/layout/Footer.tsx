import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import GoFoodIcon from "@/components/ui/GoFoodIcon";
import { site, addressShort } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Produk" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/galeri", label: "Galeri" },
  { href: "/lokasi", label: "Lokasi" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-brand-red-dark text-white">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -bottom-24 -right-24 z-0 h-80 w-80 rotate-12 text-brand-yellow opacity-[0.08] sm:-bottom-32 sm:-right-16 sm:h-96 sm:w-96"
        fill="currentColor"
      >
        <path d="M 304 18 C 409 5 505 48 552 127 C 600 207 592 313 548 397 C 504 481 424 545 330 564 C 236 583 138 548 84 477 C 30 406 22 304 60 220 C 98 136 190 34 304 18 Z" />
      </svg>

      <Container className="relative z-10 py-12">
        {/* Brand Section */}
        <div className="mb-10 max-w-md space-y-4">
          <Link href="/" className="inline-flex items-center py-1">
            <Image
              src="/images/Logo_Horizontal.webp"
              alt={`Logo ${site.name}`}
              width={199}
              height={48}
              className="h-12 w-auto"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/80">
            {site.footer.description}
          </p>
          <p className="max-w-xs text-xs text-white/70">{site.footer.tagline}</p>
        </div>

        {/* Grid Layout */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Navigation Card */}
          <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm">
            <h2 className="mb-4 font-display text-base font-bold">Navigasi</h2>
            <nav aria-label="Navigasi footer">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-sm text-white/80 transition-colors hover:text-brand-yellow"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact & Hours Card */}
          <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm">
            <h2 className="mb-4 font-display text-base font-bold">
              Kontak & Jam Buka
            </h2>
            <address className="space-y-3 text-sm not-italic text-white/80">
              <p className="leading-relaxed">{addressShort}</p>
              <div className="space-y-1">
                {site.openingHours.map((item) => (
                  <p key={item.day}>
                    <span className="font-semibold">{item.day}:</span> {item.hours}
                  </p>
                ))}
              </div>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-semibold text-brand-yellow hover:underline"
                aria-label={`Chat WhatsApp ${site.whatsappDisplay}`}
              >
                {site.whatsappDisplay}
              </a>
            </address>
          </div>

          {/* Order Online Card */}
          <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm">
            <h2 className="mb-4 font-display text-base font-bold">Pesan Online</h2>
            <div className="space-y-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 font-bold text-neutral-900 transition-colors hover:bg-[#1EBE5A]"
                aria-label="Pesan via WhatsApp"
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>
              <a
                href={site.gofoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E8142A] px-4 py-2 font-bold text-white transition-colors hover:bg-[#C91023]"
                aria-label="Pesan via GoFood"
              >
                <GoFoodIcon size={18} />
                <span>GoFood</span>
              </a>
            </div>
          </div>

          {/* Social Media Card */}
          <div className="rounded-xl bg-white/5 p-5 backdrop-blur-sm">
            <h2 className="mb-4 font-display text-base font-bold">Ikuti Kami</h2>
            <div className="space-y-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 text-sm text-white/80 transition-colors hover:text-brand-yellow"
                aria-label={`Instagram ${site.name}`}
              >
                <InstagramIcon />
                <span>{site.socialHandles.instagram}</span>
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 text-sm text-white/80 transition-colors hover:text-brand-yellow"
                aria-label={`TikTok ${site.name}`}
              >
                <TikTokIcon />
                <span>{site.socialHandles.tiktok}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs text-white/70">
          &copy; {year} {site.name}. Semua hak dilindungi.
        </div>
      </Container>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 3c.3 1.9 1.5 3.4 3.5 3.8v3c-1.4 0-2.7-.4-3.8-1.2v6.1a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.1a3 3 0 1 0 2 2.8V3h3.3Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.36-.54.05-1.05.24-3.53-.73-2.99-1.18-4.89-4.25-5.04-4.45-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39.002.56.01.18.007.42-.07.66.5.24.58.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.995 2.06 1.3 2.36 1.45.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.73-.17 1.41Z" />
    </svg>
  );
}
