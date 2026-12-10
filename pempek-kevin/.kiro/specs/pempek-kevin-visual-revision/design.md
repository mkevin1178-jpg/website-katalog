# Design Document

## Overview

This design document outlines the technical approach for implementing 8 visual and functional enhancements to the Pempek Kevin website. The implementation follows the existing Next.js App Router architecture, TypeScript patterns, Tailwind CSS styling conventions, and Framer Motion animation approach.

**Key Principles:**
- Preserve existing design system (colors, typography, spacing, radii)
- Maintain component reusability and composition patterns
- Follow established file organization and naming conventions
- Ensure mobile-first responsive design
- Respect accessibility standards including reduced motion preferences

## Architecture

### Technology Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript with strict type checking
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: Framer Motion for declarative animations
- **Image Optimization**: next/image with WebP format
- **Data**: Local TypeScript configuration files (no external API)

### File Structure
```
pempek-kevin/
├── app/
│   ├── galeri/
│   │   └── page.tsx                    # Update title
│   └── tentang/
│       └── page.tsx                    # Add closing CTA
├── components/
│   ├── home/
│   │   ├── FeaturedBento.tsx          # Adjust image scale
│   │   ├── GalleryPreview.tsx         # Show 8 photos
│   │   ├── Hero.tsx                   # Remove ornaments
│   │   └── CtaBanner.tsx              # Add GoFood button
│   ├── layout/
│   │   ├── Footer.tsx                 # Restructure layout + GoFood
│   │   └── Navbar.tsx                 # Add GoFood option
│   └── ui/
│       └── FloatingFoodDecor.tsx      # NEW: Reusable ornament component
├── data/
│   ├── products.ts                     # Fix image paths
│   └── site.ts                         # Add gofoodUrl config
└── public/
    └── images/
        └── assets/
            ├── PEMPEK/
            │   ├── paket-serbu.webp   # ✅ Exists
            │   └── paket-mini.webp    # ✅ Exists
            └── Vector-CTA/
                └── logo-gofood-baru.webp # ✅ Exists
```

## Components and Interfaces

### Type Definitions

#### Site Configuration Extension
```typescript
// data/site.ts
export const site = {
  name: string;
  whatsapp: string;
  gofoodUrl: string;  // NEW ADDITION
  assets: {
    hero: string;
    heroDecorations: string[];  // To be deprecated after migration
    // ... other assets
  };
  // ... other properties
}
```

#### Decoration Item Type
```typescript
// For FloatingFoodDecor component
export type DecorItem = {
  src: string;
  alt: string;
  position: string;      // Tailwind classes for positioning
  tilt: string;          // Rotation class
  duration: string;      // Animation duration
  delay: string;         // Animation delay
  size?: string;         // Optional size override
};
```

#### Product Type (Reference Only - No Changes)
```typescript
export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  image: string;  // Value changes for paket-serbu and paket-mini
  featured?: boolean;
  tone?: "red" | "yellow";
};
```

### Component Interfaces

#### FloatingFoodDecor Props
```typescript
interface FloatingFoodDecorProps {
  items: DecorItem[];
  className?: string;
}
```

#### CtaBanner Props (Existing - No Changes)
```typescript
// No props - uses site config directly
export default function CtaBanner(): JSX.Element
```

#### Navbar Props (Existing - No Changes)
```typescript
// No props - client component with internal state
export default function Navbar(): JSX.Element
```

#### Footer Props (Existing - No Changes)
```typescript
// No props - uses site config directly
export default function Footer(): JSX.Element
```

### Component Hierarchy

```
App Router Pages
├── app/page.tsx (Homepage)
│   ├── Hero (modified - no decorations)
│   ├── FeaturedBento (modified - add decorations)
│   │   └── FloatingFoodDecor (NEW)
│   ├── GalleryPreview (modified - 8 items)
│   └── CtaBanner (modified - add GoFood)
│
├── app/tentang/page.tsx (About)
│   └── [NEW] Closing CTA Section
│       ├── WhatsApp Button
│       └── GoFood Button (NEW)
│
├── app/galeri/page.tsx (Gallery)
│   └── PageHeader (modified title)
│
└── Layout Components
    ├── Navbar (modified - add GoFood)
    └── Footer (restructured - add GoFood)
```

## Component Implementation Details

### 1. Data Layer Updates

#### `data/products.ts`
**Changes:**
- Update `paket-serbu-10-pcs` product image to use `paket-serbu.webp`
- Update `paket-mini-5-pcs` product image to use `paket-mini.webp`

**Validates:** Requirements 1.3, 1.4

```typescript
// Before:
{
  slug: "paket-mini-5-pcs",
  // ...
  image: productImage("paket-serbu.webp"),  // ❌ Wrong
}

// After:
{
  slug: "paket-mini-5-pcs",
  // ...
  image: productImage("paket-mini.webp"),   // ✅ Correct
}
```

#### `data/site.ts`
**Changes:**
- Add `gofoodUrl` property with centralized GoFood link
- Optionally mark `heroDecorations` as deprecated after migration complete

**Validates:** Requirements 7.1

```typescript
export const site = {
  // ... existing properties
  whatsapp: process.env.NEXT_PUBLIC_WA_NUMBER ?? "6285122973291",
  gofoodUrl: "https://gofood.link/a/Tpgw85y",  // NEW
  // ... rest of config
}
```

### 2. Reusable Decorative Ornament Component

#### `components/ui/FloatingFoodDecor.tsx` (NEW)
**Purpose:** Render floating food decorations (cuko, cabe, timun) with consistent animations across different sections.

**Props:**
- `items`: Array of decoration configurations (image src, alt, position classes)
- `className?`: Optional wrapper classes
- `disabled?`: Disable animations (for reduced motion)

**Validates:** Requirements 3.4, 3.8, 3.9

**Implementation Pattern:**
```typescript
"use client";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

type DecorItem = {
  src: string;
  alt: string;
  position: string;
  tilt: string;
  duration: string;
  delay: string;
  size?: string;
};

export default function FloatingFoodDecor({ 
  items,
  className = ""
}: { 
  items: DecorItem[];
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  
  return (
    <>
      {items.map((item, index) => (
        <div
          key={item.src}
          aria-hidden="true"
          className={`floating-decor ${item.position} ${className}`}
          style={{
            animationDuration: shouldReduce ? "0s" : item.duration,
            animationDelay: shouldReduce ? "0s" : item.delay,
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={300}
            height={300}
            sizes="120px"
            className={`${item.tilt} drop-shadow-md`}
          />
        </div>
      ))}
    </>
  );
}
```

**CSS Animation** (in `globals.css`):
```css
.floating-decor {
  animation: float 4s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@media (prefers-reduced-motion: reduce) {
  .floating-decor {
    animation: none;
  }
}
```

### 3. Hero Component Update

#### `components/home/Hero.tsx`
**Changes:**
- Remove ornament rendering logic (cuko, cabe, timun images)
- Keep main hero image and all text/CTA elements
- Remove `heroDecorations` mapping

**Validates:** Requirements 3.1, 3.2, 3.3

**Implementation:**
1. Remove the `{site.assets.heroDecorations.map(...)}` block
2. Keep the `<Image>` for main hero photo
3. Keep all existing text content and buttons
4. Keep HeroBlob background decoration

### 4. Featured Products Enhancement

#### `components/home/FeaturedBento.tsx`
**Changes:**
- Add `FloatingFoodDecor` component with appropriate positioning
- Adjust BentoCard image wrapper/object-fit if needed for visual balance
- Position decorations to not cover product names, prices, or CTA buttons

**Validates:** Requirements 2.1-2.6, 3.5-3.7

**Implementation:**
```typescript
import FloatingFoodDecor from "@/components/ui/FloatingFoodDecor";

const decorItems = [
  {
    src: "/images/assets/cuko.webp",
    alt: "Cuko pempek",
    position: "absolute -left-8 top-20 w-16 md:w-24",
    tilt: "-rotate-6",
    duration: "4.5s",
    delay: "0s",
  },
  // ... additional decorations
];

export default function FeaturedBento() {
  return (
    <section className="relative bg-white py-12 md:py-16">
      {/* Decorations positioned outside content */}
      <FloatingFoodDecor items={decorItems} />
      
      <Container className="relative z-10 space-y-8">
        {/* Existing content */}
      </Container>
    </section>
  );
}
```

### 5. Gallery Preview Expansion

#### `components/home/GalleryPreview.tsx`
**Changes:**
- Remove `.slice(0, 6)` to display all 8 gallery items
- Maintain existing responsive grid (2/3/4 columns)

**Validates:** Requirements 4.1-4.3

**Implementation:**
```typescript
// Before:
<GalleryGrid items={galleryItems.slice(0, 6)} />

// After:
<GalleryGrid items={galleryItems} />
```

### 6. Mobile Hero Image Fix

#### `components/home/Hero.tsx`
**Changes:**
- Adjust mobile viewport image positioning
- Modify `object-position` or container aspect ratio
- Test on 360px, 390px, 430px viewports

**Validates:** Requirements 5.1-5.7

**Implementation Strategy:**
```typescript
// Option A: Adjust object-position
className="object-contain object-[center_top] md:object-right-bottom"

// Option B: Adjust container aspect ratio for mobile
className="aspect-[705/744] md:aspect-auto"
  
// Option C: Adjust wrapper padding/position
<div className="relative pt-8 md:pt-0">
  <Image ... />
</div>
```

**Testing Required:** Visual inspection on 360px, 390px, 430px to ensure top portion is visible.

### 7. GoFood Integration Components

#### Button/Link Pattern
Establish consistent pattern for GoFood links across all components.

**Validates:** Requirements 7.2-7.12

**Shared GoFood Link Component Pattern:**
```typescript
import { site } from "@/data/site";

<a
  href={site.gofoodUrl}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Pesan via GoFood"
  className="inline-flex items-center gap-2 ..."
>
  <Image
    src="/images/assets/Vector-CTA/logo-gofood-baru.webp"
    alt=""
    width={20}
    height={20}
    aria-hidden="true"
  />
  <span>GoFood</span>
</a>
```

#### `components/layout/Navbar.tsx`
**Desktop Changes:**
- Add GoFood button/link next to WhatsApp CTA
- Maintain balanced visual hierarchy

**Mobile Changes:**
- Add GoFood icon button in mobile header OR
- Add GoFood option in mobile menu drawer

**Validates:** Requirements 7.2, 7.3

#### `components/home/CtaBanner.tsx`
**Changes:**
- Update from single WhatsApp button to dual-button layout
- Add GoFood button with logo
- Maintain centered alignment

**Validates:** Requirements 7.5

```typescript
<div className="mt-6 flex flex-wrap justify-center gap-3">
  <Button href={buildWhatsAppLink()} variant="whatsapp" size="lg">
    <WhatsAppIcon />
    Pesan via WhatsApp
  </Button>
  <Button href={site.gofoodUrl} variant="secondary" size="lg">
    <GoFoodIcon />
    Pesan via GoFood
  </Button>
</div>
```

#### `app/tentang/page.tsx`
**Changes:**
- Add CTA card after closing section with title "Terima Kasih Telah Menjadi Bagian dari Cerita Kami"
- Reuse CtaBanner styling or create shared CTA component
- Include both WhatsApp and GoFood buttons

**Validates:** Requirements 6.1-6.9

**Implementation:**
```typescript
<section className="border-t border-neutral-100 bg-white py-12 md:py-16">
  <Container className="space-y-4">
    {/* Existing closing narrative */}
    <div className="flex flex-col items-center gap-3 text-center">
      <SectionTitle>
        Terima Kasih Telah Menjadi Bagian dari Cerita Kami
      </SectionTitle>
    </div>
    <p className="mx-auto max-w-2xl text-center ...">
      Dari keluarga kami untuk keluarga Anda, terima kasih ...
    </p>
  </Container>
</section>

{/* NEW CTA Section */}
<section className="bg-brand-cream py-12 md:py-16">
  <Container>
    <div className="rounded-3xl bg-brand-yellow px-6 py-12 text-center">
      <h2 className="heading-impact text-3xl ...">
        Pesan Sekarang, Lebih Mudah!
      </h2>
      <p className="mx-auto mt-4 max-w-xl ...">
        {site.cta.sentence}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href={buildWhatsAppLink()} variant="whatsapp" size="lg">
          <WhatsAppIcon />
          WhatsApp
        </Button>
        <Button href={site.gofoodUrl} variant="secondary" size="lg">
          <GoFoodIcon />
          GoFood
        </Button>
      </div>
    </div>
  </Container>
</section>
```

### 8. Gallery Page Caption Update

#### `app/galeri/page.tsx`
**Changes:**
- Update PageHeader title from "Foto produk & proses produksi" to "Foto Produk & Suasana Kedai"

**Validates:** Requirements 8.1, 8.2

```typescript
<PageHeader
  eyebrow="Galeri"
  title="Foto Produk & Suasana Kedai"  // Updated
  description="..."
/>
```

### 9. Footer Layout Restructure

#### `components/layout/Footer.tsx`
**Changes:**
- Restructure from 3-column to organized card/panel layout
- Add "Pesan Online" section with WhatsApp + GoFood
- Improve mobile stacking order
- Maintain all existing content

**Validates:** Requirements 9.1-9.14

**New Structure:**
```
┌─────────────────────────────────────────┐
│  Brand Identity                         │
│  Logo + Description + Tagline           │
├─────────────┬─────────────┬─────────────┤
│  Navigasi   │  Kontak &   │  Pesan      │
│  - Beranda  │  Jam Buka   │  Online     │
│  - Produk   │  - Alamat   │  [WA] [GF]  │
│  - Tentang  │  - Jam      │             │
│  - Galeri   │  - Telp     │  Sosial     │
│  - Lokasi   │             │  [IG] [TT]  │
└─────────────┴─────────────┴─────────────┘
│  Copyright © 2026                       │
└─────────────────────────────────────────┘
```

**Implementation:**
```typescript
<footer className="...">
  <Container className="relative z-10 py-12">
    {/* Brand Section */}
    <div className="mb-8 max-w-md space-y-4">
      <Link href="/"><Image ... /></Link>
      <p>{site.footer.description}</p>
      <p>{site.footer.tagline}</p>
    </div>

    {/* Grid Layout */}
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {/* Navigation Card */}
      <div className="rounded-xl bg-white/5 p-5">
        <h2>Navigasi</h2>
        <ul>...</ul>
      </div>

      {/* Contact Card */}
      <div className="rounded-xl bg-white/5 p-5">
        <h2>Kontak & Jam Buka</h2>
        <address>...</address>
      </div>

      {/* Order Online Card */}
      <div className="rounded-xl bg-white/5 p-5">
        <h2>Pesan Online</h2>
        <div className="flex flex-col gap-2">
          <a href={buildWhatsAppLink()}>WhatsApp</a>
          <a href={site.gofoodUrl}>GoFood</a>
        </div>
      </div>

      {/* Social Media Card */}
      <div className="rounded-xl bg-white/5 p-5">
        <h2>Ikuti Kami</h2>
        <div className="flex gap-2">
          <a href={site.social.instagram}>Instagram</a>
          <a href={site.social.tiktok}>TikTok</a>
        </div>
      </div>
    </div>

    {/* Copyright */}
    <div className="mt-8 border-t ...">
      &copy; {year} {site.name}
    </div>
  </Container>
</footer>
```

## Data Models

### Site Configuration Type Extension
```typescript
// data/site.ts
export const site = {
  // ... existing properties
  whatsapp: string;
  gofoodUrl: string;  // NEW
  // ... rest
}
```

### Product Type (Unchanged)
```typescript
export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  image: string;  // Path updated for paket-serbu and paket-mini
  featured?: boolean;
  tone?: "red" | "yellow";
};
```

### Decoration Configuration Type
```typescript
// For FloatingFoodDecor component
export type DecorItem = {
  src: string;
  alt: string;
  position: string;
  tilt: string;
  duration: string;
  delay: string;
  size?: string;
};
```

## Error Handling

### Image Loading Failures
- next/image provides automatic fallback for broken images
- Use valid alt text for all decorative and content images
- Test all image paths in development before deployment

### GoFood Link Verification
- Validate `site.gofoodUrl` opens correctly in new tab
- Ensure `rel="noopener noreferrer"` present on all external links
- Test on mobile to verify target URL behavior

### Responsive Layout Breakage
- Test on 360px, 390px, 430px, 768px, 1024px, 1280px viewports
- Ensure no horizontal overflow (`overflow-x: hidden` on body if needed)
- Verify tap targets meet 44x44px minimum on mobile

## Testing Strategy

### Visual Regression Testing
**Manual verification required for:**
1. **Product images**: Paket Serbu and Paket Mini display correct photos across all contexts
2. **Ornament positioning**: Decorations don't cover text or interactive elements
3. **Hero mobile crop**: Top portion of hero image visible on 360-430px viewports
4. **Gallery grid**: 8 photos display in balanced grid layout
5. **Footer structure**: New layout is readable and well-organized on all viewports

### Functional Testing
**Test cases:**
1. Click GoFood link from Navbar → opens `https://gofood.link/a/Tpgw85y` in new tab
2. Click GoFood link from Footer → opens GoFood URL in new tab
3. Click GoFood button from Homepage CTA → opens GoFood URL in new tab
4. Click GoFood button from About page CTA → opens GoFood URL in new tab
5. Click WhatsApp links from all locations → opens WhatsApp conversation
6. Click gallery photo → lightbox opens with correct photo
7. Navigate lightbox → all 8 photos accessible with prev/next
8. Enable reduced motion → ornament animations disabled

### Responsive Testing
**Viewports to test:**
- 360px (small mobile)
- 390px (standard mobile)
- 430px (large mobile)
- 768px (tablet portrait)
- 1024px (tablet landscape)
- 1280px (desktop)

**Checklist per viewport:**
- [ ] No horizontal overflow
- [ ] All text readable
- [ ] Buttons/links have adequate tap targets (44x44px minimum)
- [ ] Images scale appropriately
- [ ] Ornaments don't obscure content
- [ ] Footer sections stack logically

### Build and Lint Testing
```bash
npm run lint    # Must pass with 0 errors
npm run build   # Must complete successfully
```

### Accessibility Testing
- [ ] All images have descriptive alt text (empty alt for decorative)
- [ ] All links have accessible labels
- [ ] Reduced motion preference respected
- [ ] Color contrast meets WCAG AA standards (existing design)
- [ ] Keyboard navigation works for all interactive elements

## Performance Considerations

### Image Optimization
- All images use WebP format (already implemented)
- next/image provides automatic lazy loading
- Responsive sizes attribute ensures appropriate image served per viewport
- Logo and icons cached with appropriate headers

### Animation Performance
- CSS transforms (translateY) for ornament animations use GPU acceleration
- Framer Motion respects reduced motion preference
- Animation durations kept reasonable (4-5 seconds) to avoid distraction

### Bundle Size
- No new dependencies required
- Reusable FloatingFoodDecor component prevents code duplication
- CSS animations in globals.css shared across components

## Security Considerations

### External Links
- All GoFood and social media links use `target="_blank"` with `rel="noopener noreferrer"`
- Prevents tabnabbing attacks and performance issues

### Image Assets
- All images served from same origin (no CDN external dependencies)
- WebP format validated before deployment

### Environment Variables
- WhatsApp number sourced from environment variable with fallback
- GoFood URL hardcoded in site config (no sensitive data)

## Deployment Checklist

**Pre-deployment verification:**
1. [ ] All 8 image path corrections applied and verified
2. [ ] GoFood URL config added to `site.ts`
3. [ ] FloatingFoodDecor component created and tested
4. [ ] Hero ornaments removed and migrated to Featured section
5. [ ] Gallery preview shows 8 photos
6. [ ] Mobile hero crop fixed and tested on 360-430px
7. [ ] About page closing CTA added with both order options
8. [ ] Gallery page title updated
9. [ ] Footer restructured with new layout
10. [ ] All GoFood links functional from 5 locations
11. [ ] `npm run lint` passes
12. [ ] `npm run build` succeeds
13. [ ] Visual testing complete on all viewports
14. [ ] Accessibility testing complete
15. [ ] Reduced motion preference tested

**Post-deployment verification:**
1. [ ] Production site loads without errors
2. [ ] All images display correctly
3. [ ] GoFood links open correct URL
4. [ ] WhatsApp links function properly
5. [ ] Mobile experience verified on real devices
6. [ ] Gallery lightbox works with 8 photos
7. [ ] Animations smooth and consistent

## Rollback Plan

If issues discovered post-deployment:

1. **Image display issues**: Revert `data/products.ts` changes
2. **Layout breakage**: Revert specific component (Footer, Navbar, etc.)
3. **Animation problems**: Add `animation: none` override in globals.css
4. **GoFood link issues**: Remove GoFood buttons, keep WhatsApp only

All changes are isolated to specific files, allowing selective rollback without affecting entire system.

## Correctness Properties

This specification focuses on visual and functional enhancements to an existing, production-ready website. The changes are primarily UI/presentation layer updates that do not involve complex business logic, data transformations, or algorithmic behavior suitable for property-based testing.

**Why Property-Based Testing is Not Applicable:**

1. **UI Rendering and Layout**: Visual adjustments (image positioning, ornament relocation, footer restructuring) are best verified through visual regression testing and manual viewport inspection, not generative property tests.

2. **Configuration Updates**: Simple data changes (image paths, adding GoFood URL) have deterministic outcomes verifiable through integration testing.

3. **Link Integration**: Adding external links (GoFood) requires functional verification (clicking links opens correct URLs) rather than property invariants.

4. **Responsive Behavior**: Mobile layout fixes and responsive grid adjustments need viewport-specific visual verification, not generative input testing.

**Appropriate Testing Strategies for This Specification:**

- **Example-Based Testing**: Verify specific image paths resolve correctly, GoFood links open to expected URL
- **Visual Regression Testing**: Compare before/after screenshots of Hero, Footer, Gallery sections
- **Manual QA**: Test on physical devices at target viewports (360px, 390px, 430px, etc.)
- **Integration Testing**: Verify all 5 GoFood touchpoints function correctly
- **Accessibility Testing**: Ensure reduced motion preferences respected, alt text present

**Example Test Cases (not properties):**
```typescript
// Example-based tests (not property tests)
describe('Product Images', () => {
  it('should use paket-serbu.webp for Paket Serbu product', () => {
    const product = getProductBySlug('paket-serbu-10-pcs');
    expect(product.image).toContain('paket-serbu.webp');
  });
  
  it('should use paket-mini.webp for Paket Mini product', () => {
    const product = getProductBySlug('paket-mini-5-pcs');
    expect(product.image).toContain('paket-mini.webp');
  });
});

describe('GoFood Integration', () => {
  it('should open GoFood URL when link clicked', () => {
    const link = screen.getByRole('link', { name: /GoFood/i });
    expect(link).toHaveAttribute('href', 'https://gofood.link/a/Tpgw85y');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

describe('Gallery Preview', () => {
  it('should display 8 gallery items on homepage', () => {
    render(<GalleryPreview />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(8);
  });
});
```

**Validation Approach:**
- Functional tests verify correct configuration and link behavior
- Visual tests confirm layout and positioning correctness
- Accessibility tests ensure WCAG compliance and reduced motion respect
- Manual QA confirms real-world device behavior

This specification does not require correctness properties or property-based tests. The implementation will rely on example-based unit tests, integration tests, and manual verification as outlined in the Testing Strategy section.

## Future Enhancements (Out of Scope)

- CMS integration for product and gallery management
- Advanced analytics tracking for conversion optimization
- A/B testing for CTA button variations
- Automated visual regression testing with Percy or Chromatic
- Performance monitoring with Core Web Vitals tracking

---

**Design Review Checklist:**
- [x] All 11 requirements mapped to implementation
- [x] Component architecture follows existing patterns
- [x] No breaking changes to existing functionality
- [x] Responsive design strategy defined
- [x] Accessibility considerations documented
- [x] Testing strategy comprehensive
- [x] Error handling and rollback plan defined
- [x] Correctness properties section completed with rationale for not using property-based testing
