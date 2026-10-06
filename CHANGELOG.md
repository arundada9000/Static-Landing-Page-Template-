# Changelog

What changed in Sajilo Store, newest first.

## [2.0.0] - 2026-12-31

The landing page template became a shop. Almost everything was rebuilt.

### Added

- A shop front with a shutter you can pull, a garland, and a shopkeeper who watches your pointer
- Haggling with Sahuji, with moods, four offers and a price that is kept for a day
- The jhola, a cart that fills up, and a bill you tear off to send on WhatsApp
- The khata for past orders and the patro for dates, reminders and calendar files
- Search in plain words with prices, a tape measure price filter, a comparison scale and quick look
- A delivery scooter you drive by scrolling, from the shop to a front door
- Products that behave like themselves when noticed, shelves that rearrange when filtered, and icons that act out what they do
- Sixteen articles, a help page, a developer page, an install page and this changelog
- Six paints, day and night, generated sounds, vibration, gestures, shortcuts, and a switch for each
- Offline support, app icons, app shortcuts and share pictures for every article
- llms.txt, a feed, structured data and a sitemap with images
- A stockroom for editing products, with import, export and undo

### Fixed

- Search engines are now sent to one address. Before, the site named an old domain as the real one
- Seven product photos were dead links, and many others showed the wrong thing
- Nine of the fourteen categories were missing from the filter
- Double-click for quick look could never fire
- Two manifests disagreed about the name and icons
- The data entry export produced a file that did not import

### Removed

- Ratings, customer counts and guarantees that nobody had earned
- Payment QR codes that belonged to someone else
- Framer Motion, Lucide and Sonner. The site now has three runtime dependencies

## [1.1.0] - 2026-08-25

### Fixed

- **FadeIn direction inversion**: `left`/`right` direction offsets were swapped: animations now slide from the correct direction
- **ShareProduct Tailwind conflicts**: Removed conflicting `w-full h-[46px]` and `w-4 h-4` overrides that made buttons wrong size on all breakpoints
- **Footer mobile visibility**: Brand name was invisible on mobile (dark text on dark footer background): now always white
- **CartDrawer scroll lock leak**: Body scroll lock now properly cleans up on component unmount
- **CartDrawer stale UI**: Replaced array index React keys with composite keys based on product ID + selected options
- **ProductClient invalid class**: `bottom-15` replaced with valid `bottom-[60px]`
- **ProductClient hardcoded colors**: Replaced hardcoded `#4F46E5` with CSS variable `var(--color-primary)` for thumbnail borders and focus rings
- **ProductClient unused import**: Removed unused `useRouter` import
- **Products.tsx unused imports**: Removed unused `Tag` and `ShoppingBag` imports
- **wishlist/page.tsx type safety**: Replaced `any` types with proper `ShopProduct` types
- **Shop page pagination**: Fixed broken ellipsis logic that caused page buttons to disappear or show incorrectly
- **Shop page unused code**: Removed unused `loadMoreRef` and `fetchPriority` prop
- **Navbar invisible background**: Replaced overly transparent glass effect with solid white premium background with subtle shadow

### Changed

- **globals.css**: Complete redesign with iOS SF-style design tokens, depth system (xs-2xl shadows), spring curves, glass morphism tokens, and 15+ micro-interaction utilities
- **Navbar**: Solid premium white background with pill segmented control nav, animated hamburger/close icon, iOS-style tab bar with spring animations
- **Hero**: Multi-layer parallax on scroll, mouse-reactive glow blobs, staggered cinematic entrance with spring physics, animated scroll indicator
- **Product cards**: iOS-style press animations (`ios-press`, `ios-press-deep`), 3D tilt hover effect, magnetic CTA buttons, hover overlay with Quick View + Wishlist buttons
- **CartDrawer**: iOS sheet presentation with spring animation, swipe-to-dismiss via drag gesture, layout-animated item list, iOS stepper quantity controls
- **Shop page**: iOS segmented control filter pills, `ios-hover-lift` on product cards, fixed pagination with proper ellipsis algorithm
- **FAQ**: Spring-animated chevron rotation, `whileTap` press feedback on accordion items
- **CTA**: iOS magnetic button effects on all CTAs
- **Benefits**: Staggered card entrance animations with spring physics
- **Process**: `ios-hover-lift` on process cards
- **Trust**: Clean hover states with iOS-style transitions

### Added

- **QuickView modal**: Full product preview modal with image gallery, option selectors, add-to-cart: triggered by double-click or hover button
- **ContextMenu**: Right-click context menu on product cards with Quick View, Add to Cart, Wishlist, Copy Link, Share actions
- **404 page**: Animated not-found page with 8 random funny messages, parallax 404 number, mouse-reactive decorative elements
- **error.tsx**: Error boundary page with animated warning icon, retry and home buttons
- **BackToTop button**: Floating scroll-to-top with live progress ring showing scroll position
- iOS micro-interaction CSS utilities: `ios-press`, `ios-press-deep`, `ios-hover-lift`, `ios-tilt`, `ios-magnetic`
- Glass morphism utilities: `glass`, `glass-heavy`, `glass-dark`, `ios-gradient-border`
- Advanced interaction keyframes: `double-click-flash`, `swipe-reveal`, `long-press-scale`, `ripple-expand`, `shake`, `success-pop`, `swipe-hint`, `badge-bounce`
- iOS spring curves: `--ease-spring`, `--ease-bounce`, `--ease-ios`, `--ease-smooth`

## [1.0.7] - 2025-06-01

### Fixed

- Various minor UI improvements

## [1.0.0] - 2025-01-01

### Added

- Initial release
