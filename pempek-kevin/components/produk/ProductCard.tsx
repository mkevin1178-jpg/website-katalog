import Image from "next/image";
import Link from "next/link";
import { Product, categoryLabel } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  /** True untuk gambar di atas lipatan (sisa gambar lazy load). */
  priority?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-[1.5rem] bg-brand-card shadow-product transition-shadow duration-300 hover:shadow-product-hover">
      <div className="relative mx-auto -mt-10 w-[92%] sm:-mt-14 sm:w-[94%]">
        <Link
          href={`/produk/${product.slug}`}
          className="relative z-10 block aspect-square"
          aria-label={`Lihat detail ${product.name}`}
        >
          <Image
            src={product.image}
            alt={`${product.name} - Pempek Kevin`}
            fill
            priority={priority}
            sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 22vw"
            className="object-contain p-1 drop-shadow-float transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.04]"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-1 sm:px-4 sm:pb-5 sm:pt-2">
        <span className="min-h-[2rem] text-[0.65rem] font-bold uppercase leading-4 tracking-wide text-brand-red sm:text-xs">
          {categoryLabel(product.category)}
        </span>
        <h3 className="mt-2 line-clamp-2 min-h-[2.5rem] heading-impact text-sm leading-tight text-brand-ink sm:text-base">
          <Link
            href={`/produk/${product.slug}`}
            className="hover:text-brand-red"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 min-h-[2rem] text-justify text-xs text-brand-ink/60 sm:mt-2 sm:min-h-[2.5rem] sm:text-sm">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <p className="font-display text-base font-bold text-brand-red min-[380px]:text-lg sm:text-xl">
            {formatRupiah(product.price)}
          </p>
          {product.featured ? (
            <span className="shrink-0 rounded-full bg-brand-yellow px-1.5 py-0.5 text-[0.55rem] font-bold text-brand-ink shadow-sm min-[380px]:px-2 min-[380px]:text-[0.6rem] sm:px-2.5 sm:py-1 sm:text-xs">
              Unggulan
            </span>
          ) : null}
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:mt-3">
          <Button
            href={`/produk/${product.slug}`}
            variant="secondary"
            size="sm"
            className="w-full"
          >
            Lihat Detail
          </Button>
          <Button
            href={buildWhatsAppLink(product.name)}
            variant="whatsapp"
            size="sm"
            className="w-full"
          >
            Pesan
          </Button>
        </div>
      </div>
    </article>
  );
}
