# Implementation Plan: Pempek Kevin Visual Revision

## Overview

This implementation plan covers 8 visual and functional enhancements to the Pempek Kevin website, organized into 15 phases with 7 checkpoints. The plan follows a logical dependency order to minimize conflicts and enable incremental testing.

**Estimated Total Effort:** 15-20 hours

**Key Phases:**
1. Asset verification and data configuration (1-2 hours)
2. Reusable component creation (1-2 hours)
3. Component modifications and GoFood integration (6-8 hours)
4. Responsive and functional QA (4-6 hours)
5. Build verification and final testing (2-3 hours)

**Critical Path:**
- Asset verification → Data updates → FloatingFoodDecor component → Hero cleanup → Featured Products enhancement → GoFood integration across 5 touchpoints → Footer restructure → Comprehensive QA

**Prerequisites:**
- Development environment set up with Node.js and npm
- Repository cloned and dependencies installed
- Branch created from main for implementation work
- Design and requirements documents reviewed

## Tasks

## Task Checklist

### Phase 1: Asset Verification and Data Configuration

- [ ] 1.1 Verify all required image assets exist in repository
  - _Requirements: 1.1, 1.2, 7.9_
  - Verify `/public/images/assets/PEMPEK/paket-serbu.webp` exists
  - Verify `/public/images/assets/PEMPEK/paket-mini.webp` exists
  - Verify `/public/images/assets/cuko.webp` exists
  - Verify `/public/images/assets/cabe.webp` exists
  - Verify `/public/images/assets/timun.webp` exists
  - Verify `/public/images/assets/Vector-CTA/logo-gofood-baru.webp` exists
  - Document any missing assets as blockers

- [ ] 1.2 Add GoFood URL configuration to site.ts
  - _Requirements: 7.1_
  - Open `data/site.ts`
  - Add property `gofoodUrl: "https://gofood.link/a/Tpgw85y"` after whatsapp property
  - Verify TypeScript types updated if needed
  - Commit: "feat: add GoFood URL configuration to site config"

- [ ] 1.3 Update product image paths in products.ts
  - _Requirements: 1.3, 1.4_
  - Open `data/products.ts`
  - Update `paket-serbu-10-pcs` product to use `image: productImage("paket-serbu.webp")`
  - Update `paket-mini-5-pcs` product to use `image: productImage("paket-mini.webp")`
  - Run `npm run lint` to verify no errors
  - Commit: "fix: correct image paths for Paket Serbu and Paket Mini products"

### Phase 2: Create Reusable Ornament Component

- [ ] 2.1 Create FloatingFoodDecor component file
  - _Requirements: 3.4_
  - Create `components/ui/FloatingFoodDecor.tsx`
  - Add "use client" directive
  - Import Image from next/image and useReducedMotion from framer-motion
  - Define DecorItem type with src, alt, position, tilt, duration, delay, size? properties

- [ ] 2.2 Implement FloatingFoodDecor component logic
  - _Requirements: 3.8, 3.9_
  - Accept items array and optional className prop
  - Use useReducedMotion hook to detect user preference
  - Map over items and render positioned Image components
  - Apply animation duration and delay conditionally (0s if reduced motion)
  - Set aria-hidden="true" on decoration wrappers
  - Add drop-shadow utility classes for visual depth

- [ ] 2.3 Add floating animation CSS to globals.css
  - _Requirements: 3.8, 3.9_
  - Open `app/globals.css`
  - Add `.floating-decor` class with float animation
  - Define `@keyframes float` with translateY oscillation
  - Add `@media (prefers-reduced-motion: reduce)` rule to disable animation
  - Commit: "feat: add FloatingFoodDecor reusable component with accessible animations"

### Phase 3: Hero Section Cleanup

- [ ] 3.1 Remove ornament rendering from Hero component
  - _Requirements: 3.1, 3.2, 3.3_
  - Open `components/home/Hero.tsx`
  - Locate the `{site.assets.heroDecorations.map(...)}` block
  - Remove entire decoration mapping logic
  - Remove decorationStyles array constant
  - Keep main hero Image component intact
  - Keep all text content and CTA buttons unchanged
  - Verify component compiles without errors

- [ ] 3.2 Test Hero section visual appearance
  - _Requirements: 3.2_
  - Run dev server and visit homepage
  - Verify hero image displays correctly
  - Verify no ornaments visible in hero area
  - Verify text and buttons remain properly positioned
  - Test on mobile and desktop viewports
  - Commit: "refactor: remove decorative ornaments from Hero section"

### Phase 4: Featured Products Enhancement

- [ ] 4.1 Add ornament decorations to FeaturedBento section
  - _Requirements: 3.5, 3.6, 3.7_
  - Open `components/home/FeaturedBento.tsx`
  - Import FloatingFoodDecor component
  - Define decorItems array with cuko, cabe, timun configurations
  - Position decorations using absolute positioning outside content area
  - Ensure decorations don't cover product names, prices, or CTA buttons
  - Add smaller sizes or reduce quantity for mobile with responsive classes

- [ ] 4.2 Adjust product image scale for visual balance
  - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - Inspect BentoCard Image component object-fit and object-position
  - Adjust image wrapper size or positioning if Paket Serbu appears smaller than Kapal Selam Jumbo
  - Test visual balance on mobile and desktop viewports
  - Ensure no unintended cropping or distortion
  - Verify images maintain quality and aspect ratio

- [ ] 4.3 Test FeaturedBento ornament positioning
  - _Requirements: 2.5, 2.6, 3.6, 3.7_
  - Verify decorations visible and animated on desktop
  - Verify decorations appropriately sized on mobile
  - Verify no overlap with interactive elements
  - Test reduced motion preference disables animations
  - Commit: "feat: add decorative ornaments to Featured Products section with balanced image scale"

**Checkpoint 1:** Verify ornaments successfully migrated from Hero to FeaturedBento with consistent animations

### Phase 5: Gallery Preview Expansion

- [ ] 5.1 Update GalleryPreview to show 8 photos
  - _Requirements: 4.1, 4.2, 4.3_
  - Open `components/home/GalleryPreview.tsx`
  - Remove `.slice(0, 6)` from galleryItems usage
  - Change to `<GalleryGrid items={galleryItems} />`
  - Verify galleryItems array in `data/gallery.ts` has 8 items

- [ ] 5.2 Test gallery preview grid layout
  - _Requirements: 4.4, 4.5, 4.6, 4.7, 4.8_
  - Verify 2 columns display on mobile (< 768px)
  - Verify 3 columns display on tablet (768-1023px)
  - Verify 4 columns display on desktop (≥ 1024px)
  - Click gallery photo and verify lightbox opens correctly
  - Navigate lightbox and verify all 8 photos accessible
  - Verify balanced composition without layout overflow
  - Commit: "feat: expand gallery preview to display all 8 photos"

### Phase 6: Mobile Hero Image Fix

- [ ] 6.1 Adjust Hero image positioning for mobile viewports
  - _Requirements: 5.1, 5.2, 5.3, 5.7_
  - Open `components/home/Hero.tsx`
  - Locate hero Image component
  - Try approach: adjust object-position to `object-[center_top] md:object-right-bottom`
  - Test on 360px viewport - verify top portion visible
  - Test on 390px viewport - verify top portion visible
  - Test on 430px viewport - verify top portion visible
  - If top still cropped, try alternative: adjust container aspect ratio with responsive classes

- [ ] 6.2 Verify desktop display unchanged
  - _Requirements: 5.4_
  - Test Hero section on 1024px and 1280px viewports
  - Verify image positioning matches original desktop behavior
  - Verify no regression in text/button positioning

- [ ] 6.3 Test mobile Hero layout integrity
  - _Requirements: 5.5, 5.6_
  - Verify no horizontal scroll on 360px, 390px, 430px viewports
  - Verify CTA buttons and text readable and not overlapping image
  - Verify section height appropriate (not excessively tall)
  - Commit: "fix: adjust Hero image positioning to prevent mobile crop"

**Checkpoint 2:** Verify Hero displays correctly on all mobile viewports and gallery shows 8 photos

### Phase 7: GoFood Integration - Components

- [ ] 7.1 Create GoFood icon component or import logo
  - _Requirements: 7.9, 7.10_
  - Decide: use SVG icon or Image component with logo-gofood-baru.webp
  - If using Image: create reusable GoFoodIcon component with proper alt text
  - If using SVG: create GoFoodIcon function component with aria-hidden
  - Export for reuse across components

- [ ] 7.2 Add GoFood option to Desktop Navbar
  - _Requirements: 7.2, 7.11_
  - Open `components/layout/Navbar.tsx`
  - Locate desktop CTA section (`.hidden.md:flex`)
  - Add GoFood Button/link next to WhatsApp button
  - Use `href={site.gofoodUrl}`, `target="_blank"`, `rel="noopener noreferrer"`
  - Include GoFood icon and label text
  - Ensure balanced visual hierarchy with WhatsApp CTA

- [ ] 7.3 Add GoFood option to Mobile Navbar
  - _Requirements: 7.3, 7.12_
  - Decide placement: mobile header OR mobile menu drawer
  - Option A: Add icon button in mobile header next to WhatsApp
  - Option B: Add full button in mobile menu drawer below WhatsApp
  - Ensure adequate tap target size (44x44px minimum)
  - Test mobile menu opens/closes correctly with new option

- [ ] 7.4 Test Navbar GoFood links
  - _Requirements: 7.7, 7.8_
  - Click Desktop Navbar GoFood → verify opens https://gofood.link/a/Tpgw85y in new tab
  - Click Mobile Navbar GoFood → verify opens GoFood URL in new tab
  - Verify rel="noopener noreferrer" present
  - Commit: "feat: add GoFood ordering option to Navbar"

### Phase 8: GoFood Integration - CTA Components

- [ ] 8.1 Add GoFood button to Homepage CtaBanner
  - _Requirements: 7.5_
  - Open `components/home/CtaBanner.tsx`
  - Locate button container div
  - Change from single WhatsApp button to flex container with gap
  - Add GoFood Button with site.gofoodUrl, appropriate styling, and icon
  - Maintain centered alignment
  - Use responsive classes for mobile stacking if needed

- [ ] 8.2 Test Homepage CTA dual-button layout
  - _Requirements: 7.11_
  - Verify both buttons display side-by-side on desktop
  - Verify buttons stack or wrap gracefully on mobile
  - Verify visual hierarchy balanced between WhatsApp and GoFood
  - Click GoFood button → verify opens correct URL in new tab
  - Commit: "feat: add GoFood button to Homepage CTA banner"

- [ ] 8.3 Add closing CTA section to About page
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9_
  - Open `app/tentang/page.tsx`
  - Locate section with title "Terima Kasih Telah Menjadi Bagian dari Cerita Kami"
  - Verify existing narrative text preserved
  - After closing narrative section, add new CTA section
  - Create rounded card with bg-brand-yellow
  - Add heading "Pesan Sekarang, Lebih Mudah!"
  - Add description from site.cta.sentence
  - Add button container with WhatsApp and GoFood buttons
  - Use consistent styling with Homepage CtaBanner

- [ ] 8.4 Test About page closing CTA
  - _Requirements: 6.6, 6.7_
  - Verify closing narrative text unchanged
  - Verify CTA card positioned after narrative (not within)
  - Verify both WhatsApp and GoFood buttons functional
  - Click GoFood button → verify opens correct URL
  - Test responsive layout on mobile and desktop
  - Commit: "feat: add dual-channel CTA to About page closing section"

**Checkpoint 3:** Verify GoFood accessible from Navbar, Homepage CTA, and About page CTA

### Phase 9: GoFood Integration - Footer

- [ ] 9.1 Restructure Footer layout foundation
  - _Requirements: 9.1, 9.8_
  - Open `components/layout/Footer.tsx`
  - Plan new structure: Brand section + 4-column grid (Navigation, Contact, Order Online, Social)
  - Maintain brand colors and contrast
  - Create brand identity section with logo, description, tagline

- [ ] 9.2 Create Navigation card in Footer
  - _Requirements: 9.3, 9.13_
  - Add Navigation section with card/panel styling (bg-white/5 rounded-xl)
  - Include all existing nav links (Beranda, Produk, Tentang, Galeri, Lokasi)
  - Use semantic nav and ul/li elements
  - Ensure links remain accessible

- [ ] 9.3 Create Contact & Hours card in Footer
  - _Requirements: 9.4, 9.14_
  - Add Contact section with card/panel styling
  - Include address (addressShort)
  - Include opening hours from site.openingHours
  - Include WhatsApp number with link
  - Use semantic address element

- [ ] 9.4 Create Order Online card in Footer
  - _Requirements: 7.4, 9.5_
  - Add Order Online section with card/panel styling
  - Add WhatsApp link/button
  - Add GoFood link/button with site.gofoodUrl
  - Use flex layout with gap for vertical stacking
  - Ensure adequate tap targets

- [ ] 9.5 Create Social Media card in Footer
  - _Requirements: 9.6_
  - Add Social Media section with card/panel styling
  - Include Instagram link with icon
  - Include TikTok link with icon
  - Maintain existing social URLs

- [ ] 9.6 Add responsive grid and copyright
  - _Requirements: 9.7, 9.9, 9.10, 9.11, 9.12_
  - Apply responsive grid: `grid sm:grid-cols-2 lg:grid-cols-4 gap-8`
  - Verify logical mobile stacking order
  - Verify tablet 2-column adaptation
  - Verify desktop 4-column layout
  - Add copyright section at bottom with border-top
  - Ensure all links have min 44x44px tap targets on mobile

- [ ] 9.7 Test Footer layout and functionality
  - _Requirements: 7.4, 7.7, 7.8, 9.8-9.12_
  - Test on 360px mobile → verify readable and logical order
  - Test on 768px tablet → verify 2-column grid
  - Test on 1024px desktop → verify 4-column grid
  - Click GoFood link from Footer → verify opens correct URL in new tab
  - Click WhatsApp link → verify opens conversation
  - Verify all navigation links functional
  - Verify no layout overflow on any viewport
  - Commit: "refactor: restructure Footer with organized card layout and GoFood integration"

**Checkpoint 4:** Verify Footer displays organized layout with all 5 GoFood touchpoints functional

### Phase 10: Content Updates

- [ ] 10.1 Update Gallery page title
  - _Requirements: 8.1, 8.2, 8.3_
  - Open `app/galeri/page.tsx`
  - Locate PageHeader component
  - Change title prop from "Foto produk & proses produksi" to "Foto Produk & Suasana Kedai"
  - Verify description and other page content unchanged
  - Commit: "content: update Gallery page title to reflect current content"

- [ ] 10.2 Clean up deprecated Hero decoration config
  - _Requirements: 3.10_
  - Open `data/site.ts`
  - Verify heroDecorations no longer referenced in any component
  - Add comment marking heroDecorations as deprecated OR remove property
  - Run grep/search to confirm no imports or usage remain
  - Commit: "refactor: remove deprecated heroDecorations configuration"

### Phase 11: Quality Assurance - Responsive Testing

- [ ] 11.1 Test 360px mobile viewport
  - _Requirements: 10.1_
  - Open dev tools and set viewport to 360x640px
  - Visit every page: home, produk, tentang, galeri, lokasi
  - Verify no horizontal overflow (body, all sections)
  - Verify all images load correctly
  - Verify text readable and buttons tappable
  - Verify ornaments don't obscure content
  - Document any issues

- [ ] 11.2 Test 390px mobile viewport
  - _Requirements: 10.2_
  - Set viewport to 390x844px
  - Repeat all page visits and verification checks
  - Focus on Hero image top portion visibility
  - Verify gallery 2-column grid displays correctly

- [ ] 11.3 Test 430px mobile viewport
  - _Requirements: 10.3_
  - Set viewport to 430x932px
  - Repeat all page visits and verification checks
  - Verify navbar mobile menu functions correctly

- [ ] 11.4 Test 768px tablet viewport
  - _Requirements: 10.4_
  - Set viewport to 768x1024px
  - Verify gallery 3-column grid
  - Verify footer 2-column layout
  - Verify navbar transitions to desktop layout appropriately

- [ ] 11.5 Test 1024px tablet landscape / small desktop viewport
  - _Requirements: 10.5_
  - Set viewport to 1024x768px
  - Verify gallery 4-column grid
  - Verify footer 4-column layout
  - Verify ornament positioning appropriate

- [ ] 11.6 Test 1280px desktop viewport
  - _Requirements: 10.6_
  - Set viewport to 1280x720px or larger
  - Verify all desktop layouts optimal
  - Verify ornament animations smooth
  - Verify Hero desktop appearance unchanged from original

**Checkpoint 5:** All viewports display correctly without overflow or layout breakage

### Phase 12: Quality Assurance - Functional Testing

- [ ] 12.1 Verify all product images display correctly
  - _Requirements: 1.5, 1.6, 1.7, 10.7_
  - Visit /produk page
  - Verify Paket Serbu uses correct image in catalog
  - Verify Paket Mini uses correct image in catalog
  - Visit homepage FeaturedBento
  - Verify products display with correct images
  - Visit individual product detail pages
  - Verify images load without 404 errors
  - Check browser network tab for image status codes

- [ ] 12.2 Test all GoFood links
  - _Requirements: 7.7, 7.8, 10.8, 10.9, 10.10, 10.11_
  - Desktop Navbar: Click GoFood → verify opens https://gofood.link/a/Tpgw85y
  - Mobile Navbar: Click GoFood → verify opens correct URL
  - Homepage CTA: Click GoFood button → verify opens correct URL
  - About page CTA: Click GoFood button → verify opens correct URL
  - Footer: Click GoFood link → verify opens correct URL
  - Verify all links open in new tab
  - Verify all have rel="noopener noreferrer"

- [ ] 12.3 Test all WhatsApp links
  - _Requirements: 10.12_
  - Click WhatsApp from Desktop Navbar
  - Click WhatsApp from Mobile Navbar/menu
  - Click WhatsApp from Homepage CTA
  - Click WhatsApp from About page CTA
  - Click WhatsApp from Footer
  - Verify all open WhatsApp conversation or web.whatsapp.com

- [ ] 12.4 Test gallery lightbox functionality
  - _Requirements: 10.13, 10.14_
  - Visit homepage gallery preview
  - Click any of the 8 photos
  - Verify lightbox opens with correct photo
  - Use next/previous navigation
  - Verify can navigate through all 8 photos
  - Verify lightbox closes correctly
  - Repeat test on gallery page

- [ ] 12.5 Test ornament animations
  - _Requirements: 10.15_
  - Visit homepage
  - Observe ornament animations in FeaturedBento section
  - Verify smooth floating motion
  - Verify consistent duration and easing
  - Visit other pages if ornaments added elsewhere
  - Verify animation consistency across pages

- [ ] 12.6 Test reduced motion preference
  - _Requirements: 10.16_
  - Open browser settings and enable "Reduce motion" preference
  - Refresh website
  - Verify ornament animations disabled or reduced
  - Verify site remains functional without animations
  - Disable reduced motion and verify animations return

**Checkpoint 6:** All functional requirements verified and passing

### Phase 13: Quality Assurance - Build and Code Quality

- [ ] 13.1 Run ESLint verification
  - _Requirements: 11.1_
  - Execute `npm run lint` in project root
  - Review any errors or warnings
  - Fix any linting issues that appear
  - Re-run until 0 errors reported

- [ ] 13.2 Run production build
  - _Requirements: 11.2_
  - Execute `npm run build` in project root
  - Verify build completes successfully
  - Review any build warnings
  - Verify no TypeScript errors
  - Check build output for page routes

- [ ] 13.3 Verify no unintended data changes
  - _Requirements: 11.3, 11.4, 11.5, 11.6, 11.7, 11.8_
  - Review changes in `data/products.ts`
  - Confirm only image paths changed for paket-serbu and paket-mini
  - Confirm no price changes
  - Confirm no name changes (except intentional)
  - Confirm no slug changes
  - Confirm no category changes
  - Review all modified files for scope adherence

- [ ] 13.4 Verify no broken imports or removed components
  - _Requirements: 11.9_
  - Search codebase for any imports of removed/modified components
  - Verify Hero component still imported correctly
  - Verify no orphaned imports from decoration removal
  - Run TypeScript check to catch any import errors

- [ ] 13.5 Verify design system consistency
  - _Requirements: 11.10_
  - Review all modified components
  - Confirm Tailwind color classes unchanged (brand-red, brand-yellow, etc.)
  - Confirm typography classes consistent (heading-impact, font-display, etc.)
  - Confirm spacing and radius patterns maintained
  - Confirm no hardcoded colors or styles introduced

### Phase 14: Accessibility Verification

- [ ]* 14.1 Verify image alt text
  - Check all product images have descriptive alt text
  - Verify decorative ornaments use alt="" or aria-hidden
  - Verify GoFood logo has appropriate alt or aria-label
  - Verify hero image alt text descriptive

- [ ]* 14.2 Verify link accessibility
  - Check all GoFood links have aria-label or visible text
  - Verify all icon-only buttons have aria-label
  - Verify all external links have descriptive text
  - Run axe DevTools or similar accessibility checker

- [ ]* 14.3 Verify keyboard navigation
  - Tab through Navbar → verify all links reachable
  - Tab through Footer → verify all links reachable
  - Test keyboard activation of CTA buttons
  - Verify focus indicators visible on all interactive elements

- [ ]* 14.4 Verify color contrast
  - Use contrast checker on new Footer sections
  - Verify text on brand-yellow background meets WCAG AA
  - Verify text on brand-red background meets WCAG AA
  - Check GoFood button contrast ratios

**Checkpoint 7:** Accessibility standards met, build successful, code quality verified

### Phase 15: Final Integration Testing

- [ ] 15.1 Perform end-to-end user journey testing
  - Simulate customer journey: Homepage → View products → About → Gallery → Order
  - Test all navigation paths work correctly
  - Verify consistent experience across pages
  - Test on real mobile device if possible

- [ ] 15.2 Cross-browser testing
  - Test on Chrome (primary)
  - Test on Safari (iOS compatibility)
  - Test on Firefox
  - Test on Edge
  - Document any browser-specific issues

- [ ] 15.3 Performance verification
  - Run Lighthouse audit on key pages
  - Verify no significant performance regression
  - Check Core Web Vitals (LCP, FID, CLS)
  - Verify images load efficiently

- [ ] 15.4 Create deployment checklist documentation
  - List all files modified
  - List all new files created
  - Document any assets added
  - Note any configuration changes
  - Prepare rollback plan if needed

- [ ] 15.5 Final visual comparison
  - Take screenshots of key sections before/after
  - Verify all 8 revisions implemented correctly
  - Create comparison document for stakeholder review
  - Document any deviations from original planning

**Final Checkpoint:** All 11 requirements validated, ready for production deployment

## Notes

### Implementation Guidelines

**Code Style:**
- Follow existing TypeScript patterns and naming conventions
- Use Tailwind CSS utility classes; avoid inline styles
- Maintain component composition patterns (Container, FadeIn, etc.)
- Keep components small and focused on single responsibility

**Testing Approach:**
- Test incrementally after each phase
- Use browser DevTools for responsive testing
- Test on real mobile devices when possible for final validation
- Document any unexpected behavior or edge cases

**Git Workflow:**
- Create feature branch from main: `git checkout -b feat/visual-revision`
- Commit after each logical unit of work (per task or small group)
- Use conventional commit format: `feat:`, `fix:`, `refactor:`, `content:`
- Push regularly to backup progress

**Common Pitfalls to Avoid:**
- Don't remove heroDecorations from site.ts until migration complete (task 10.2)
- Don't modify product data beyond specified image path changes
- Don't introduce new dependencies unless absolutely necessary
- Don't skip responsive testing at each checkpoint
- Don't assume animations work correctly without testing reduced motion

**Rollback Strategy:**
If critical issues found during QA:
1. Revert specific component changes via git
2. Keep data configuration changes (low risk)
3. Roll back FloatingFoodDecor if animations cause performance issues
4. Maintain GoFood integration even if ornaments need adjustment

**Performance Considerations:**
- All images already optimized as WebP
- CSS animations use GPU-accelerated transforms
- No new JavaScript bundle weight beyond component code
- Next.js image optimization handles responsive images

**Accessibility Priorities:**
1. Reduced motion preference MUST be respected
2. All interactive elements MUST have adequate contrast and size
3. All images MUST have appropriate alt text
4. Keyboard navigation MUST work for all features

### Asset Checklist

**Required Assets (Verified):**
- ✅ `/public/images/assets/PEMPEK/paket-serbu.webp`
- ✅ `/public/images/assets/PEMPEK/paket-mini.webp`
- ✅ `/public/images/assets/cuko.webp`
- ✅ `/public/images/assets/cabe.webp`
- ✅ `/public/images/assets/timun.webp`
- ✅ `/public/images/assets/Vector-CTA/logo-gofood-baru.webp`

**No New Assets Required:** All necessary assets already exist in repository

### Configuration Changes Summary

**Files Modified:**
- `data/site.ts` - Add gofoodUrl property
- `data/products.ts` - Update 2 product image paths
- `components/home/Hero.tsx` - Remove ornament rendering
- `components/home/FeaturedBento.tsx` - Add ornaments + adjust scale
- `components/home/GalleryPreview.tsx` - Remove slice limit
- `components/home/CtaBanner.tsx` - Add GoFood button
- `components/layout/Navbar.tsx` - Add GoFood option
- `components/layout/Footer.tsx` - Restructure + add GoFood
- `app/galeri/page.tsx` - Update title
- `app/tentang/page.tsx` - Add closing CTA
- `app/globals.css` - Add floating animation

**Files Created:**
- `components/ui/FloatingFoodDecor.tsx` - New reusable component

**No Files Deleted:** All changes are additive or modifications

### Quality Gates

Each checkpoint serves as a quality gate. Do not proceed past a checkpoint if:
- Build fails (`npm run build` errors)
- Lint fails (`npm run lint` errors)
- Visual regression detected on critical viewports
- Functionality broken (links not working, images not loading)
- Accessibility issues introduced

**Checkpoint Decision Criteria:**
- ✅ **Proceed**: All tasks in phase complete, tests pass, no regressions
- ⚠️ **Fix First**: Minor issues found but not blocking
- ❌ **Stop**: Critical issues require investigation before continuing

### Support and Escalation

**If Blockers Encountered:**
1. Document the issue with screenshots/details
2. Check if it's an asset availability issue (refer to Asset Checklist)
3. Verify existing code behavior before assuming regression
4. Consult design document for alternative approaches
5. Escalate to stakeholder if planning assumption invalid

**Common Blocker Resolutions:**
- **Asset not found**: Verify file path case-sensitivity, check actual file location
- **Build error**: Check TypeScript types, verify imports correct
- **Layout breaking**: Revert last change, test incrementally
- **Animation not working**: Check CSS loaded, verify reduced motion not enabled

## Task Dependency Graph

```json
{
  "waves": [
    {
      "id": 0,
      "tasks": ["1.1"]
    },
    {
      "id": 1,
      "tasks": ["1.2", "1.3"]
    },
    {
      "id": 2,
      "tasks": ["2.1"]
    },
    {
      "id": 3,
      "tasks": ["2.2", "2.3"]
    },
    {
      "id": 4,
      "tasks": ["3.1"]
    },
    {
      "id": 5,
      "tasks": ["3.2", "4.1"]
    },
    {
      "id": 6,
      "tasks": ["4.2"]
    },
    {
      "id": 7,
      "tasks": ["4.3", "5.1"]
    },
    {
      "id": 8,
      "tasks": ["5.2", "6.1"]
    },
    {
      "id": 9,
      "tasks": ["6.2", "6.3", "7.1"]
    },
    {
      "id": 10,
      "tasks": ["7.2", "7.3"]
    },
    {
      "id": 11,
      "tasks": ["7.4", "8.1"]
    },
    {
      "id": 12,
      "tasks": ["8.2", "8.3"]
    },
    {
      "id": 13,
      "tasks": ["8.4", "9.1"]
    },
    {
      "id": 14,
      "tasks": ["9.2", "9.3", "9.4", "9.5"]
    },
    {
      "id": 15,
      "tasks": ["9.6"]
    },
    {
      "id": 16,
      "tasks": ["9.7", "10.1", "10.2"]
    },
    {
      "id": 17,
      "tasks": ["11.1", "11.2", "11.3", "11.4", "11.5", "11.6"]
    },
    {
      "id": 18,
      "tasks": ["12.1", "12.2", "12.3", "12.4", "12.5", "12.6"]
    },
    {
      "id": 19,
      "tasks": ["13.1", "13.2", "13.3", "13.4", "13.5"]
    },
    {
      "id": 20,
      "tasks": ["14.1", "14.2", "14.3", "14.4"]
    },
    {
      "id": 21,
      "tasks": ["15.1", "15.2", "15.3", "15.4", "15.5"]
    }
  ]
}
```
