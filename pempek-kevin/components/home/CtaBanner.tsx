import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";
import GoFoodIcon from "@/components/ui/GoFoodIcon";
import FloatingFoodDecor, { type DecorItem } from "@/components/ui/FloatingFoodDecor";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const decorItems: DecorItem[] = [
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "left-8 top-6",
    tilt: "-rotate-12",
    duration: "4.6s",
    delay: "0.3s",
    size: "hidden w-14 lg:block lg:w-16 xl:w-20",
  },
  {
    src: "/images/assets/cabe.webp",
    alt: "Cabai",
    position: "right-8 bottom-6",
    tilt: "rotate-12",
    duration: "5.2s",
    delay: "1.1s",
    size: "hidden w-12 lg:block lg:w-14 xl:w-16",
  },
];

export default function CtaBanner() {
  return (
    <section className="overflow-hidden bg-white pb-16 pt-12 md:pb-20 md:pt-16">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-brand-yellow px-6 py-12 text-center text-neutral-900 sm:px-10 md:py-16">
            <FloatingFoodDecor items={decorItems} />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="heading-impact text-3xl leading-none sm:text-4xl md:text-5xl">
                {site.cta.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-sm text-neutral-700 sm:text-base">
                {site.cta.sentence}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button
                  href={buildWhatsAppLink()}
                  variant="whatsapp"
                  size="lg"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </Button>
                <a
                  href={site.gofoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#E8142A] px-8 font-bold text-white transition-colors hover:bg-[#C91023]"
                  aria-label="Pesan via GoFood"
                >
                  <GoFoodIcon size={18} />
                  <span>GoFood</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.36-.54.05-1.05.24-3.53-.73-2.99-1.18-4.89-4.25-5.04-4.45-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39.002.56.01.18.007.42-.07.66.5.24.58.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.995 2.06 1.3 2.36 1.45.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.73-.17 1.41Z" />
    </svg>
  );
}
