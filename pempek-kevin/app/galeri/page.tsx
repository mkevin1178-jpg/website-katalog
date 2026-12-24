import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/galeri/GalleryGrid";
import FloatingFoodDecor, { type DecorItem } from "@/components/ui/FloatingFoodDecor";
import { galleryItems } from "@/data/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Galeri",
  description:
    "Galeri foto produk dan dokumentasi proses produksi Pempek Kevin, UMKM pempek khas Palembang di Bogor.",
  path: "/galeri",
});

const headerDecor: DecorItem[] = [
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "right-4 top-4",
    tilt: "rotate-12",
    duration: "5.4s",
    delay: "0.6s",
    size: "hidden w-12 xl:block xl:w-16",
  },
  {
    src: "/images/assets/cabe.webp",
    alt: "Cabai",
    position: "left-5 bottom-4",
    tilt: "-rotate-6",
    duration: "4.5s",
    delay: "1.2s",
    size: "hidden w-12 xl:block xl:w-14",
  },
];

export default function GaleriPage() {
  return (
    <>
      <PageHeader
        eyebrow="Galeri"
        title="Foto Produk & Suasana Kedai"
        description="Cuplikan produk dan keseharian dapur Pempek Kevin. Klik foto untuk memperbesar."
      >
        <FloatingFoodDecor items={headerDecor} />
      </PageHeader>
      <Container className="py-10 md:py-14">
        <GalleryGrid items={galleryItems} eager />
      </Container>
    </>
  );
}
