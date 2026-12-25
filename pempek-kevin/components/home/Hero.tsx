"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import HeroBlob from "@/components/ui/HeroBlob";
import { site } from "@/data/site";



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

            <p className="mx-auto mt-5 max-w-lg text-pretty text-sm leading-relaxed text-white/80 md:mx-0 md:text-justify md:text-base">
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
          className="relative mx-auto mt-6 aspect-[868/866] w-[84%] max-w-[340px] md:absolute md:bottom-[-88px] md:left-1/2 md:right-[-70px] md:top-0 md:mt-0 md:aspect-auto md:h-auto md:w-auto md:max-w-none lg:bottom-[-96px] lg:right-[-84px]"
        >
          <HeroBlob className="-right-[2%] -top-[3%] h-[106%] w-[108%]" />

          <Image
            src="/images/assets/PEMPEK/kapal-selam-jumbo.webp"
            alt="Pempek Kapal Selam Jumbo Pempek Kevin lengkap dengan piring, cuko, dan mentimun"
            fill
            priority
            sizes="(max-width: 767px) 84vw, (max-width: 1023px) 60vw, 55vw"
            className="object-contain object-center md:object-right-bottom drop-shadow-[0_22px_30px_rgba(41,35,35,0.32)]"
          />

          
        </motion.div>
      </div>
    </section>
  );
}
