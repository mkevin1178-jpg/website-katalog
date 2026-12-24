import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import FloatingFoodDecor, { type DecorItem } from "@/components/ui/FloatingFoodDecor";
import { categories, products } from "@/data/products";
import { site } from "@/data/site";

const decorItems: DecorItem[] = [
  {
    src: "/images/assets/cabe.webp",
    alt: "Cabai",
    position: "left-3 top-24",
    tilt: "-rotate-12",
    duration: "5.1s",
    delay: "0.7s",
    size: "hidden w-12 xl:block xl:w-14",
  },
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "right-3 bottom-10",
    tilt: "rotate-12",
    duration: "4.3s",
    delay: "1.6s",
    size: "hidden w-12 xl:block xl:w-14",
  },
];

export default function CategoryShowcase() {
  const availableCategories = categories.filter((category) =>
    products.some((product) => product.category === category.value),
  );

  return (
    <section className="relative overflow-hidden bg-white pb-12 md:pb-16">
      <FloatingFoodDecor items={decorItems} />
      <Container className="relative z-10 space-y-6">
        <div className="space-y-3 text-center">
          <SectionTitle>{site.categorySectionTitle}</SectionTitle>
          <p className="mx-auto max-w-2xl text-balance text-pretty text-sm leading-relaxed text-neutral-600 md:text-base">
            {site.categorySectionDescription}
          </p>
        </div>

        <div className="relative md:mx-auto md:max-w-4xl">
          <div
            role="list"
            aria-label="Kategori produk"
            className="flex snap-x gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {availableCategories.map((category) => (
              <Link
                key={category.value}
                role="listitem"
                href={`/produk?kategori=${encodeURIComponent(category.value)}`}
                className="flex w-32 shrink-0 snap-start flex-col items-center gap-2 rounded-2xl bg-brand-cream p-3 text-neutral-900 transition-colors hover:bg-brand-red/10 md:w-auto"
              >
                <span className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 128px, 20vw"
                    className="object-contain p-1"
                  />
                </span>
                <span className="text-xs font-semibold">{category.label}</span>
              </Link>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent md:hidden"
          />
        </div>

        <div className="flex justify-center">
          <Button href="/produk" variant="secondary" size="md">
            Lihat Semua Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
