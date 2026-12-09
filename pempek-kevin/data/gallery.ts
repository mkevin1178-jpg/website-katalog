export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

const galleryImage = (file: string) => `/images/assets/galeri/${file}?v=2`;

export const galleryItems: GalleryItem[] = [
  {
    src: galleryImage("pempek.webp"),
    alt: "Sajian pempek khas Palembang di Pempek Kevin",
    caption: "Sajian Pempek Kevin",
  },
  {
    src: galleryImage("foto-banner-depan.webp"),
    alt: "Tampak depan kedai Pempek Kevin",
    caption: "Tampak Depan Kedai",
  },
  {
    src: galleryImage("foto-bareng.webp"),
    alt: "Kebersamaan keluarga dan pelanggan Pempek Kevin",
    caption: "Kebersamaan di Pempek Kevin",
  },
  {
    src: galleryImage("foto-kedai.webp"),
    alt: "Suasana kedai Pempek Kevin",
    caption: "Suasana Kedai",
  },
  {
    src: galleryImage("foto-kedai-atas.webp"),
    alt: "Area atas kedai Pempek Kevin",
    caption: "Area Atas Kedai",
  },
  {
    src: galleryImage("foto-kedai-bawah.webp"),
    alt: "Area bawah kedai Pempek Kevin",
    caption: "Area Bawah Kedai",
  },
  {
    src: galleryImage("foto-kedai2.webp"),
    alt: "Sudut kedai Pempek Kevin",
    caption: "Sudut Kedai",
  },
  {
    src: galleryImage("foto-kedai-atas2.webp"),
    alt: "Area bersantap di Pempek Kevin",
    caption: "Area Bersantap",
  },
];
