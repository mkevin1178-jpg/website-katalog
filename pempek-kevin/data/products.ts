export type ProductCategory =
  | "signature"
  | "paket"
  | "khas-palembang"
  | "frozen";

export type Product = {
  slug: string;
  name: string;
  /** Nama asli menu sesuai daftar menu. */
  originalName?: string;
  /** Alternatif nama lain yang dipakai untuk menu yang sama. */
  aliases?: string[];
  category: ProductCategory;
  price: number;
  description: string;
  image: string;
  featured?: boolean;
  /** Warna kartu di FeaturedBento. Default: bergantian merah/kuning. */
  tone?: "red" | "yellow";
};

const productImage = (file: string, version = 2) =>
  `/images/assets/PEMPEK/${file}?v=${version}`;
const paketSerbuImage = productImage("paket-serbu.webp", 3);

/** Gambar tile "Semua" di CategoryTabs. */
export const allCategoryImage = "/images/assets/hero.webp";

export const categories: {
  value: ProductCategory;
  label: string;
  image: string;
}[] = [
  {
    value: "signature",
    label: "Pempek Signature",
    image: productImage("kapal-selam-jumbo.webp"),
  },
  {
    value: "paket",
    label: "Paket Pempek",
    image: paketSerbuImage,
  },
  {
    value: "khas-palembang",
    label: "Kuliner Khas Palembang",
    image: productImage("tekwan.webp"),
  },
  {
    value: "frozen",
    label: "Frozen Food",
    image: productImage("paket-frozen-serbu.webp"),
  },
];

export function categoryLabel(value: ProductCategory): string {
  return categories.find((c) => c.value === value)?.label ?? value;
}

export const products: Product[] = [
  // 1. Kategori Pempek Signature
  {
    slug: "kapal-selam-jumbo",
    name: "Kapal Selam Jumbo",
    originalName: "Kapal Selam",
    category: "signature",
    price: 21000,
    description: "Pempek kapal selam ukuran jumbo.",
    image: productImage("kapal-selam-jumbo.webp"),
    featured: true,
  },
  {
    slug: "lenjer-jumbo",
    name: "Lenjer Jumbo",
    originalName: "Lenjer Besar",
    category: "signature",
    price: 21000,
    description:
      "Pempek lenjer ukuran besar, dengan nama asli menu Lenjer Besar.",
    image: productImage("lenjer-jumbo.webp"),
  },
  {
    slug: "selam-mini",
    name: "Selam Mini",
    originalName: "Selam Kecil",
    category: "signature",
    price: 6000,
    description:
      "Pempek kapal selam ukuran kecil, dengan nama asli menu Selam Kecil.",
    image: productImage("selam-mini.webp"),
  },
  {
    slug: "lenjer",
    name: "Lenjer",
    originalName: "Lenjer",
    category: "signature",
    price: 6000,
    description: "Pempek lenjer klasik berbentuk panjang, nama asli Lenjer.",
    image: productImage("lenjer-mini.webp"),
  },
  {
    slug: "adaan",
    name: "Adaan",
    originalName: "Adaan",
    category: "signature",
    price: 6000,
    description: "Pempek bulat khas Palembang, nama asli Adaan.",
    image: productImage("adaan.webp"),
  },
  {
    slug: "kulit-crispy",
    name: "Kulit Crispy",
    originalName: "Kulit",
    category: "signature",
    price: 6000,
    description: "Pempek dari kulit ikan, dengan nama asli menu Kulit.",
    image: productImage("kulit-crispy.webp"),
  },

  // 2. Kategori Paket Pempek
  {
    slug: "paket-serbu-10-pcs",
    name: "Paket Serbu — 10 Pcs",
    aliases: ["Paket Rame-Rame Tenggiri"],
    category: "paket",
    price: 60000,
    description:
      "Paket pempek campur isi 10, bisa request varian. Cocok untuk berbagi bersama teman atau keluarga.",
    image: paketSerbuImage,
    featured: true,
  },
  {
    slug: "paket-mini-5-pcs",
    name: "Paket Mini — 5 Pcs",
    aliases: ["Paket Duo Tenggiri"],
    category: "paket",
    price: 30000,
    description:
      "Paket pempek campur isi 5, bisa request varian. Cocok untuk porsi kecil atau dinikmati berdua.",
    image: productImage("paket-mini.webp"),
    featured: true,
  },

  // 3. Kategori Kuliner Khas Palembang
  {
    slug: "lenggang",
    name: "Lenggang",
    category: "khas-palembang",
    price: 16000,
    description: "Hidangan khas Palembang berbahan pempek.",
    image: productImage("lenggang.webp"),
    featured: true,
  },
  {
    slug: "rujak-mie",
    name: "Rujak Mie",
    category: "khas-palembang",
    price: 16000,
    description: "Hidangan khas Palembang.",
    image: productImage("rujak-mie.webp"),
  },
  {
    slug: "tekwan",
    name: "Tekwan",
    category: "khas-palembang",
    price: 16000,
    description: "Hidangan khas Palembang berupa sajian berkuah.",
    image: productImage("tekwan.webp"),
    featured: true,
  },
  {
    slug: "model",
    name: "Model",
    category: "khas-palembang",
    price: 16000,
    description: "Hidangan khas Palembang.",
    image: productImage("model.webp"),
    featured: true,
  },

  // 4. Kategori Frozen Food
  {
    slug: "paket-frozen-serbu",
    name: "Paket Frozen Serbu",
    category: "frozen",
    price: 60000,
    description: "Pempek campur beku isi 10, bisa request varian.",
    image: productImage("paket-frozen-serbu.webp"),
  },
  {
    slug: "paket-frozen-mini",
    name: "Paket Frozen Mini",
    category: "frozen",
    price: 30000,
    description: "Pempek campur beku isi 5, bisa request varian.",
    image: productImage("paket-frozen-mini.webp"),
  },
];

/** Menu favorit pelanggan sesuai daftar favorit (paket + favorit satuan). */
export const favoriteSlugs: string[] = [
  "kapal-selam-jumbo",
  "paket-serbu-10-pcs",
  "paket-mini-5-pcs",
  "tekwan",
  "model",
  "lenggang",
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return favoriteSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
}
