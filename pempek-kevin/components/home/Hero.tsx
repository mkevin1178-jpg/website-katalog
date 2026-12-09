"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import HeroBlob from "@/components/ui/HeroBlob";
import { site } from "@/data/site";

const decorationStyles = [
  {
    position:
      "left-[2%] bottom-[10%] w-14 sm:w-16 md:left-[-1%] md:bottom-[12%] md:w-24",
    tilt: "-rotate-6",
    duration: "4.8s",
    delay: "0s",
  },
  {
    position:
      "right-[7%] top-[8%] w-12 sm:w-14 md:right-[6%] md:top-[9%] md:w-20",
    tilt: "rotate-[16deg]",
    duration: "4.2s",
    delay: "0.8s",
  },
  {
    position:
      "right-[7%] bottom-[4%] w-16 sm:w-20 md:right-[5%] md:bottom-[5%] md:w-24",
    tilt: "rotate-[18deg]",
    duration: "4.5s",
    delay: "1.4s",
  },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-brand-red text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(247,191,54,0.18),transparent_52%)]" />
        <div className="hero-halftone absolute right-0 top-0 h-56 w-56 opacity-30" />
        <div className="hero-checker absolute -left-10 bottom-0 h-24 w-56 -rotate-6 opacity-40" />
        <div className="pointer-events-none absolute -left-20 -top-24 z-0 h-40 w-40 opacity-80 sm:-left-24 sm:-top-36 sm:h-52 sm:w-52 md:-left-28 md:-top-44 md:h-64 md:w-64 lg:-left-32 lg:-top-52 lg:h-72 lg:w-72 xl:-left-32 xl:-top-32 xl:h-56 xl:w-56 min-[1440px]:-left-28 min-[1440px]:h-72 min-[1440px]:w-72">
          <HeroBlob rotate={-150} className="inset-0 h-full w-full" />
        </div>
      </div>

      <div className="relative z-10 grid md:min-h-[600px] md:grid-cols-2 lg:min-h-[660px]">
        <div className="flex items-center px-4 py-10 sm:px-6 md:py-16 md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-14">
          <div className="w-full max-w-xl text-center md:text-left">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-yellow">
              {site.hero.eyebrow}
            </p>

            <h1 className="heading-impact hero-title hero-title-outline text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.85] tracking-tight text-brand-yellow">
              {site.hero.titleLines.map((line, index) => (
                <motion.span
                  key={line}
                  className="block whitespace-nowrap"
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.08 * index,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="hero-tagline hero-tagline-shadow mt-3 text-3xl leading-none text-white sm:text-4xl md:mt-4 md:text-5xl"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.24, duration: 0.45 }}
            >
              <span className="inline-block origin-left -rotate-2">
                {site.hero.tagline}
              </span>
            </motion.p>

            <p className="mt-6 font-display text-lg font-extrabold uppercase tracking-wide text-white md:text-xl">
              {site.hero.subtitle}
            </p>

            <p className="mx-auto mt-5 max-w-lg text-pretty text-sm leading-relaxed text-white/80 md:mx-0 md:text-base">
              {site.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Button href="/produk" variant="yellow" size="md">
                Lihat Menu
              </Button>
              <Button href="/tentang" variant="light" size="md">
                Cerita Kami
              </Button>
            </div>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.15, ease: "easeOut" }}
          className="relative aspect-[705/744] w-full md:aspect-auto md:h-full md:min-h-[600px] lg:min-h-[660px]"
        >
          <HeroBlob className="-right-[2%] -top-[3%] h-[106%] w-[108%]" />

          <Image
            src={site.assets.hero}
            alt={site.assets.heroAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-right-bottom drop-shadow-[0_22px_30px_rgba(41,35,35,0.32)]"
          />

          {site.assets.heroDecorations.map((src, index) => {
            const style =
              decorationStyles[index % decorationStyles.length];
            const alt =
              index === 0
                ? "Cuko pempek"
                : index === 1
                  ? "Cabai"
                  : "Irisan timun";

            return (
              <div
                key={src}
                aria-hidden="true"
                className={`hero-float pointer-events-none absolute z-20 ${style.position}`}
                style={{
                  animationDuration: style.duration,
                  animationDelay: style.delay,
                }}
              >
                {index === 2 ? (
                  <span className="relative block aspect-square w-full">
                    <Image
                      src={src}
                      alt={alt}
                      width={300}
                      height={300}
                      sizes="120px"
                      className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(41,35,35,0.22)] ${style.tilt}`}
                    />
                    <Image
                      src={src}
                      alt=""
                      width={300}
                      height={300}
                      sizes="90px"
                      className="absolute -bottom-2 left-[10%] h-auto w-[72%] -rotate-[14deg] object-contain drop-shadow-[0_8px_12px_rgba(41,35,35,0.18)]"
                    />
                  </span>
                ) : (
                  <Image
                    src={src}
                    alt={alt}
                    width={300}
                    height={300}
                    sizes="120px"
                    className={`h-auto w-full object-contain drop-shadow-[0_10px_14px_rgba(41,35,35,0.22)] ${style.tilt}`}
                  />
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
