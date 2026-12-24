# Kota v1 — Design direction

## Visual thesis

**Terracotta editorial luxury, grounded in real wear.**

Kota v1 avoids yellow-gold luxury conventions. Its world is made from burnt
clay, warm silver, ivory, ink, sculptural light and close-cropped portraiture.
Typography behaves like a fashion masthead rather than a catalogue label.
The hero photography carries a translucent terracotta colour wash.

## Audience

UK shoppers looking for expressive, non-gold jewellery that feels considered
enough for an occasion and resilient enough for ordinary life.

## Primary journey

Discover the world → browse the first collection → inspect a piece → add it
to the bag → continue toward checkout.

The page also supports product discovery through category tabs and interactive
lookbook hotspots.

## Hierarchy

1. Establish Kota’s visual and material point of view.
2. Put product within the first two screens.
3. Resolve the main purchase anxiety: material durability and trust.
4. Build desire through balanced product imagery and distinct editorial styling.
5. Finish with care, ownership and email capture.

## Tokens

- Burnt clay: `#963c24`
- Adobe rose: `#bd6d50`
- Pale earthen clay: `#dba08a`
- Kiln brown: `#5f281d`
- Fired ochre: `#cf855b`
- Ink: `#211713`
- Parchment ivory: `#f2eadf`
- Paper clay: `#e5d5c2`
- Muted mineral sage: `#747b65`
- Serif: Iowan Old Style / Bodoni 72 / Didot system stack
- Campaign display: Cormorant Garamond (regular, medium and italic; self-hosted)
- Sans: Helvetica Neue system stack

## Motion

Motion has three jobs:

1. **Desire:** a full-bleed hero portrait uses restrained pointer-controlled
   depth and layered editorial image planes. A continuous light pass travels
   across the header and footer KOTA wordmarks.
2. **Continuity:** the headline and image slices enter on load and when the
   hero returns into view; image wipes and native View Transitions connect
   the catalogue and collection filters.
3. **Tactility:** desktop product cards use a restrained 3D tilt, while the
   material story responds to scroll progress.

Mobile uses the static editorial composition. Every motion path is removed under
`prefers-reduced-motion`, preserving normal content and controls.

## Deliberate exclusions

- No gold gradients
- No decorative AI blobs
- No rounded card system
- No invented reviews, claims or press logos
- No discount-led permanent hero
- No small eyebrow label above the homepage hero headline
- No split text-panel/image-panel homepage hero; the hero uses one full-bleed
  photographic field with oversized type and layered editorial image planes
- No personalisation builder until the real range and fulfilment support it
