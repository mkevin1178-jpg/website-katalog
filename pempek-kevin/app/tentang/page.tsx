import Image from "next/image";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import FloatingFoodDecor, { type DecorItem } from "@/components/ui/FloatingFoodDecor";
import Timeline, { TimelineItem } from "@/components/tentang/Timeline";
import VideoEmbed from "@/components/tentang/VideoEmbed";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tentang Kami",
  description:
    "Berawal dari Hati, Tumbuh Bersama Keluarga — kenali perjalanan Pempek Kevin, UMKM kuliner khas Palembang di Bogor sejak 2009 yang memakai ikan tenggiri pilihan dengan resep keluarga.",
  path: "/tentang",
});

const timeline: TimelineItem[] = [
  {
    year: "2009",
    title: "Pempek Kevin berdiri",
    description:
      "Dimulai dari dapur keluarga di Bogor pada 12 Februari 2009 dengan resep pempek warisan keluarga.",
  },
  {
    year: "2013",
    title: "Mulai dikenal pelanggan lokal",
    description:
      "Pesanan dari mulut ke mulut meningkat, terutama untuk acara keluarga dan hajatan di Bogor.",
  },
  {
    year: "2018",
    title: "Menembus pasar luar negeri",
    description:
      "Produk pernah dikirim ke Australia, Oman, dan Qatar.",
  },
  {
    year: "Sekarang",
    title: "Hadir secara digital",
    description:
      "Menghadirkan katalog digital agar pelanggan lebih mudah melihat produk, harga, dan memesan melalui WhatsApp.",
  },
];

const journeyParagraphs = [
  "Sejak dirintis Bu Tata pada 2009, Pempek Kevin terus berkembang dengan menjaga resep keluarga dan kualitas rasa.",
  "Kepercayaan pelanggan menjadi bagian penting dari perjalanan kami untuk terus menghadirkan pempek berkualitas.",
];

const storyParagraphs = [
  "Resep keluarga dan proses homemade menjadi pegangan kami dalam menjaga cita rasa khas Palembang sejak 2009.",
  "Setiap pengalaman pelanggan kami jadikan panduan untuk terus menjaga kualitas produk yang kami hadirkan setiap hari.",
  "Dari dapur kami hingga ke meja keluarga, setiap batch tetap disiapkan dengan teliti agar kehangatan rasa yang diwariskan selalu terjaga.",
];

const values = [
  {
    title: "Ikan Tenggiri Pilihan",
    description:
      "Ikan tenggiri pilihan menjadi dasar cita rasa gurih khas Palembang yang kami jaga di setiap batch.",
  },
  {
    title: "Semangat Homemade",
    description:
      "Semangat homemade yang kami jaga sejak 2009 tetap hadir di setiap proses pembuatan pempek.",
  },
  {
    title: "Kepercayaan Pelanggan",
    description:
      "Menjaga kualitas produk adalah cara kami mempertahankan kepercayaan pelanggan dari waktu ke waktu.",
  },
];

const journeyDecor: DecorItem[] = [
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "right-4 top-3 md:right-8 md:top-4",
    tilt: "-rotate-12",
    duration: "5.2s",
    delay: "0s",
    size: "hidden w-10 lg:block lg:w-12 xl:w-16",
  },
  {
    src: "/images/assets/timun.webp",
    alt: "Irisan timun",
    position: "left-0 bottom-3 md:left-2 md:bottom-4",
    tilt: "rotate-6",
    duration: "4.6s",
    delay: "1.1s",
    size: "hidden w-10 xl:block xl:w-16",
  },
];

const warmthDecor: DecorItem[] = [
  {
    src: "/images/assets/cabe.webp",
    alt: "Cabai",
    position: "left-3 top-5 xl:left-6",
    tilt: "-rotate-12",
    duration: "4.4s",
    delay: "0.4s",
    size: "hidden w-12 xl:block xl:w-20",
  },
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "right-3 bottom-5 xl:right-6",
    tilt: "rotate-12",
    duration: "5.1s",
    delay: "1.3s",
    size: "hidden w-12 xl:block xl:w-20",
  },
  {
    src: "/images/assets/timun.webp",
    alt: "Irisan timun",
    position: "right-6 top-6 xl:right-16",
    tilt: "rotate-6",
    duration: "4.8s",
    delay: "0.9s",
    size: "hidden w-10 xl:block xl:w-14",
  },
];

const thanksDecor: DecorItem[] = [
  {
    src: "/images/assets/timun.webp",
    alt: "Irisan timun",
    position: "left-2 top-6 md:left-4 md:top-10",
    tilt: "-rotate-6",
    duration: "4.9s",
    delay: "0.2s",
    size: "hidden w-12 xl:block xl:w-16",
  },
  {
    src: "/images/assets/cabe.webp",
    alt: "Cabai",
    position: "right-2 bottom-6 md:right-4 md:bottom-10",
    tilt: "rotate-12",
    duration: "4.3s",
    delay: "1.5s",
    size: "hidden w-12 xl:block xl:w-16",
  },
];

/**
 * Card putih yang dipakai bersama oleh section Perjalanan dan Nilai Kami agar
 * gaya, padding, dan tipografinya identik di kedua kolom.
 */
function StoryCard({
  title,
  paragraphs,
  className = "",
}: {
  title: string;
  paragraphs: string[];
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-neutral-100 sm:p-6 ${className}`}
    >
      <h3 className="font-display text-lg font-bold leading-snug text-neutral-900">
        {title}
      </h3>
      <div className="mt-2 space-y-3">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-justify text-sm leading-relaxed text-neutral-600"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function TentangPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang Kami"
        title="Berawal dari Hati, Tumbuh Bersama Keluarga"
        description="Setiap pempek memiliki cerita. Bagi kami, cerita itu berawal dari kecintaan terhadap kuliner khas Palembang, resep keluarga, dan keinginan untuk berbagi kelezatan dengan lebih banyak orang."
      />

      <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[22rem] overflow-hidden rounded-3xl bg-brand-cream ring-1 ring-black/5 md:mx-0">
          <Image
            src="/images/assets/TENTANG-KAMI/TENTANG-KAMI.webp"
            alt="Bu Tata, pendiri Pempek Kevin"
            fill
            sizes="(max-width: 768px) 100vw, 352px"
            className="object-cover object-center"
          />
        </div>
        <div className="max-w-prose space-y-5">
          <h2 className="heading-impact text-2xl leading-tight text-neutral-900 text-balance sm:text-3xl">
            Pempek dengan Cita Rasa Autentik
          </h2>
          <p className="text-pretty text-justify text-neutral-600">
            Berawal dari kecintaan Bu Tata terhadap kuliner khas Palembang,
            Pempek Kevin lahir pada tahun 2009 dengan sebuah keinginan sederhana:
            menghadirkan cita rasa pempek yang autentik dan berkualitas bagi
            keluarga di Bogor.
          </p>
          <p className="text-pretty text-justify text-neutral-600">
            Sebagai pendiri sekaligus sosok pertama di balik Pempek Kevin, Bu
            Tata membawa resep keluarga dan kecintaannya pada masakan
            tradisional ke dalam setiap sajian. Dengan komitmen untuk selalu
            menggunakan ikan tenggiri pilihan dan menjaga kualitas rasa, beliau
            membangun Pempek Kevin secara konsisten dari waktu ke waktu.
          </p>
          <blockquote className="rounded-r-2xl border-l-4 border-brand-yellow bg-brand-cream px-4 py-3 text-pretty font-display text-base font-semibold leading-relaxed text-brand-ink">
            Bagi kami, pempek bukan sekadar makanan, melainkan warisan cita rasa
            yang menyatukan keluarga dan menghadirkan kehangatan dalam setiap
            gigitan.
          </blockquote>
          <Button
            href={buildWhatsAppLink()}
            variant="whatsapp"
            size="md"
          >
            Tanya lewat WhatsApp
          </Button>
        </div>
      </Container>

      <section className="relative overflow-hidden bg-[#FFF2D8] py-10 md:py-12">
        <FloatingFoodDecor items={journeyDecor} />
        <Container className="relative z-10 pt-4 md:pt-6">
          <Timeline items={timeline} />

          <div className="mt-10 grid gap-10 border-t border-[#8D0E18]/15 pt-10 md:grid-cols-2 md:gap-12">
            <div className="flex flex-col gap-6">
              <div className="space-y-4 md:min-h-[8.75rem]">
                <Badge className="self-start">Perjalanan</Badge>
                <SectionTitle align="left">Dari 2009 hingga Hari Ini</SectionTitle>
              </div>
              <div className="space-y-4">
                {journeyParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-prose text-pretty text-justify leading-relaxed text-neutral-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <StoryCard
                className="mt-auto"
                title="Menjaga Rasa, Merawat Kepercayaan"
                paragraphs={storyParagraphs}
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="space-y-4 md:min-h-[8.75rem]">
                <Badge className="self-start">Nilai Kami</Badge>
                <SectionTitle align="left">
                  Asli Ikan Tenggiri, Dibuat dengan Sepenuh Hati
                </SectionTitle>
              </div>
              <div className="flex flex-1 flex-col gap-4">
                {values.map((value, index) => (
                  <StoryCard
                    key={value.title}
                    className={index === values.length - 1 ? "mt-auto" : ""}
                    title={value.title}
                    paragraphs={[value.description]}
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="space-y-6 py-10 md:py-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <Badge>Pencapaian</Badge>
          <SectionTitle>Dipercaya hingga ke Mancanegara</SectionTitle>
          <p className="max-w-2xl text-pretty text-neutral-600">
            Produk Pempek Kevin pernah dikirim hingga ke Australia, Oman, dan
            Qatar. Perjalanan ini menjadi bagian dari cerita kami dalam
            memperkenalkan cita rasa pempek khas Palembang melampaui batas
            geografis.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["Australia", "Oman", "Qatar"].map((country) => (
            <div
              key={country}
              className="rounded-2xl bg-brand-red px-6 py-8 text-center text-white"
            >
              <p className="font-display text-2xl font-bold">{country}</p>
              <p className="mt-1 text-sm text-white/80">Tujuan pengiriman produk.</p>
            </div>
          ))}
        </div>
      </Container>

      <section className="bg-[#FFF2D8] py-10 md:py-12">
        <Container className="space-y-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <Badge>Video Profil</Badge>
            <SectionTitle>Kenali Pempek Kevin lebih dekat</SectionTitle>
            <p className="max-w-2xl text-pretty text-neutral-600">
              Saksikan bagaimana kami menyiapkan produk untuk pelanggan.
            </p>
          </div>
          <VideoEmbed
            youtubeId={site.youtubeId}
            title={`Video profil ${site.name}`}
          />
          <p className="text-center text-xs text-neutral-500">
            Video placeholder — akan diganti dengan video profil resmi.
          </p>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#B71925] py-10 text-white md:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,200,61,0.16),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(114,11,20,0.45),transparent_45%)]"
        />
        <FloatingFoodDecor items={warmthDecor} />
        <Container className="relative z-10 space-y-4">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="heading-impact text-2xl leading-tight text-white text-balance sm:text-3xl">
              Lebih dari Sekadar Pempek
            </h2>
          </div>
          <p className="mx-auto max-w-2xl text-center text-pretty leading-relaxed text-white">
            Kami percaya makanan dapat mendekatkan orang-orang. Sepiring pempek
            hangat dan waktu bersama keluarga dapat menciptakan momen sederhana
            yang berarti. Melalui Pempek Kevin, kami ingin berbagi kehangatan,
            tradisi, dan kebahagiaan dalam setiap kesempatan.
          </p>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#FFF2D8] py-10 md:py-12">
        <FloatingFoodDecor items={thanksDecor} />
        <Container className="relative z-10">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[30px] bg-[#B71925] px-6 py-10 text-center text-white shadow-[0_24px_60px_-30px_rgba(72,10,14,0.35)] ring-1 ring-[#FFC83D]/30 sm:rounded-[34px] md:px-12 md:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -right-12 -top-20 h-52 w-52 rounded-full bg-[#FFC83D]/25 blur-2xl" />
              <div className="hero-halftone absolute left-4 top-4 h-20 w-20 opacity-30" />
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center space-y-5">
              <h2 className="heading-impact text-2xl leading-tight text-white text-balance sm:text-3xl md:text-4xl">
                Terima Kasih Telah Menjadi Bagian dari Cerita Kami
              </h2>
              <p className="mx-auto max-w-2xl text-pretty text-sm leading-relaxed text-white sm:text-base">
                Dari keluarga kami untuk keluarga Anda, terima kasih telah
                mempercayakan Pempek Kevin sebagai bagian dari momen kebersamaan.
                Kami akan terus menghadirkan pempek homemade berbahan ikan
                tenggiri pilihan dengan cita rasa khas Palembang yang dapat
                dinikmati lintas generasi.
              </p>
              <Button href="/produk" variant="yellow" size="lg">
                Jelajahi Menu Kami
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
