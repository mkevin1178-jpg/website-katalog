import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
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

const taglineParts = site.footer.tagline.split(" · ");

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-x-clip bg-[#720B14] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_6%,rgba(255,200,61,0.14),transparent_42%),radial-gradient(circle_at_88%_80%,rgba(141,14,24,0.5),transparent_46%)]" />
        <Image
          src="/images/assets/halftone.webp"
          alt=""
          width={1080}
          height={1080}
          className="absolute -left-20 -top-8 h-56 w-56 opacity-[0.1] sm:h-72 sm:w-72"
        />
        <svg
          viewBox="0 0 600 600"
          className="absolute -bottom-28 -right-24 h-80 w-80 rotate-12 text-[#FFC83D] opacity-[0.09] sm:-bottom-32 sm:-right-16 sm:h-96 sm:w-96"
          fill="currentColor"
        >
          <path d="M 304 18 C 409 5 505 48 552 127 C 600 207 592 313 548 397 C 504 481 424 545 330 564 C 236 583 138 548 84 477 C 30 406 22 304 60 220 C 98 136 190 34 304 18 Z" />
        </svg>
        <Image
          src="/images/assets/element.webp"
          alt=""
          width={1024}
          height={1024}
          className="absolute bottom-6 left-0 hidden h-24 w-24 opacity-[0.1] lg:block"
        />
      </div>

      <Container className="relative z-10 pb-10 pt-10 sm:pt-14 lg:pt-16">
        <div className="relative z-20 mx-auto max-w-[910px]">
          <div className="relative rounded-[30px] bg-[#FFF2D8] text-[#720B14] shadow-[0_24px_60px_-30px_rgba(41,35,35,0.24)] ring-1 ring-[#8D0E18]/5 sm:rounded-[34px] md:min-h-[250px] lg:min-h-[270px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px] sm:rounded-[34px]"
            >
              <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#FFC83D]/35 blur-2xl" />
              <div className="hero-halftone absolute right-6 top-6 h-24 w-24 opacity-40" />
            </div>

            <div className="relative z-10 mx-auto -mt-8 mb-1 w-[76%] max-w-[260px] sm:max-w-[300px] md:absolute md:-bottom-5 md:-left-5 md:mb-0 md:mt-0 md:h-[min(calc(100%+1.25rem),290px)] md:w-auto md:max-w-none lg:-left-6 lg:h-[calc(100%+1.25rem)]">
              <Image
                src="/images/assets/PEMPEK/kapal-selam-jumbo.webp"
                alt="Pempek Kapal Selam Jumbo Pempek Kevin lengkap dengan piring, cuko, dan mentimun"
                width={868}
                height={866}
                sizes="(max-width: 767px) 76vw, (max-width: 1023px) 290px, 310px"
                className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(72,10,14,0.22)] md:h-full md:w-auto md:max-w-none"
              />
            </div>

            <div className="relative z-10 flex flex-col justify-center px-6 pb-7 pt-2 text-center md:min-h-[250px] md:pl-[44%] md:pr-7 md:py-5 md:text-left lg:min-h-[270px] lg:pl-[37%] lg:pr-8">
              <span className="inline-block -rotate-2 font-script text-2xl text-[#8D0E18]">
                Homemade Since 2009
              </span>
              <h2 className="hero-title mt-1 text-4xl leading-none tracking-tight text-[#8D0E18] sm:text-5xl">
                Lemak Nian Oy!
              </h2>
              <p className="mx-auto mt-3 max-w-md font-display text-sm font-semibold leading-relaxed text-[#720B14]/85 sm:text-base md:mx-0 md:text-justify">
                Yuk, nikmati pempek homemade khas Palembang dengan cita rasa
                autentik sejak 2009.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Button href={buildWhatsAppLink()} variant="whatsapp" size="lg">
                  <WhatsAppIcon />
                  Pesan Sekarang
                </Button>
                <Button
                  href="/produk"
                  size="lg"
                  className="!bg-[#8D0E18] !text-white hover:!bg-[#720B14]"
                >
                  Lihat Menu
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={`${site.name} — Beranda`}
            >
              <Image
                src="/images/assets/Logo-Footer/Logo-Footer.png"
                alt={`Logo ${site.name}`}
                width={3501}
                height={921}
                className="h-auto w-44 sm:w-48"
              />
            </Link>
            <p className="max-w-xs text-justify text-sm leading-relaxed text-[#F5D9CE]">
              {site.footer.description}
            </p>
            <p className="text-xs font-semibold leading-relaxed text-[#FFC83D]">
              {taglineParts.map((part, index) => (
                <Fragment key={part}>
                  <span className="whitespace-nowrap">
                    {part}
                    {index < taglineParts.length - 1 ? (
                      <span>
                        {"\u00A0"}
                        <span className="inline-block align-middle">·</span>
                      </span>
                    ) : null}
                  </span>
                  {index < taglineParts.length - 1 ? " " : null}
                </Fragment>
              ))}
            </p>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Navigasi
            </h2>
            <nav aria-label="Navigasi footer" className="mt-3">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-sm text-[#F5D9CE] transition-colors duration-200 hover:text-[#FFC83D]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Kontak &amp; Jam Buka
            </h2>
            <address className="mt-4 space-y-4 text-sm not-italic text-[#F5D9CE]">
              <p className="flex items-start gap-3 leading-relaxed">
                <MapPinIcon />
                <span className="flex-1 [hyphens:auto] text-justify">{addressShort}</span>
              </p>
              <div className="flex items-start gap-3">
                <ClockIcon />
                <div className="w-full space-y-1 text-justify">
                  {site.openingHours.map((item) => (
                    <p key={item.day} className="text-balance text-justify leading-relaxed">
                      <span className="font-bold text-white">{item.day}</span>
                      {" — "}
                      <span className="tabular-nums">{item.hours}</span>
                    </p>
                  ))}
                </div>
              </div>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat WhatsApp ${site.whatsappDisplay}`}
                className="inline-flex min-h-[44px] items-center gap-3 font-semibold text-[#FFC83D] transition-colors duration-200 hover:text-white"
              >
                <WhatsAppIcon />
                <span>{site.whatsappDisplay}</span>
              </a>
            </address>
          </div>

          <div>
            <h2 className="font-display text-base font-bold text-white">
              Pesan Online
            </h2>
            <div className="mt-4 space-y-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-2xl bg-[#25D366] px-4 py-2.5 font-display text-sm font-bold text-neutral-900 transition-colors duration-200 hover:bg-[#1EBE5A]"
                aria-label="Pesan via WhatsApp"
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>
              <a
                href={site.gofoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-2xl bg-[#E8142A] px-4 py-2.5 font-display text-sm font-bold text-white transition-colors duration-200 hover:bg-[#C91023]"
                aria-label="Pesan via GoFood"
              >
                <GoFoodIcon size={20} />
                <span>GoFood</span>
              </a>
            </div>
            <h3 className="mt-6 font-display text-sm font-bold text-white">
              Ikuti Kami
            </h3>
            <div className="mt-1 space-y-1">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 text-sm text-[#F5D9CE] transition-colors duration-200 hover:text-[#FFC83D]"
                aria-label={`Instagram ${site.name}`}
              >
                <InstagramIcon />
                <span>{site.socialHandles.instagram}</span>
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 text-sm text-[#F5D9CE] transition-colors duration-200 hover:text-[#FFC83D]"
                aria-label={`TikTok ${site.name}`}
              >
                <TikTokIcon />
                <span>{site.socialHandles.tiktok}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-center text-xs text-[#F5D9CE]/75">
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
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.5 3c.3 1.9 1.5 3.4 3.5 3.8v3c-1.4 0-2.7-.4-3.8-1.2v6.1a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.1a3 3 0 1 0 2 2.8V3h3.3Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.36-.54.05-1.05.24-3.53-.73-2.99-1.18-4.89-4.25-5.04-4.45-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39.002.56.01.18.007.42-.07.66.5.24.58.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.995 2.06 1.3 2.36 1.45.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.73-.17 1.41Z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-[#FFC83D]"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-[#FFC83D]"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
