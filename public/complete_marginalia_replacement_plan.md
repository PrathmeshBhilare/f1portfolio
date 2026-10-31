# Complete Portfolio Replacement --- Prathmesh Bhilare

**Reference to follow:**
https://21stdev-my-components-one.vercel.app/#marginalia-portfolio-template\
**Direction:** Close visual and structural recreation of the Marginalia
portfolio experience, using original implementation and Prathmesh's own
content.\
**Primary purpose:** Freelance client acquisition.\
**Important:** This document supersedes every earlier portfolio redesign
plan.

## 1. The decision

Do not evolve, reskin, or preserve the old F1 portfolio design. Replace
the old website experience with a new site that closely follows the
reference's visual language, composition, hierarchy, and interaction
style.

The reference is the design target---not merely loose inspiration. The
finished site should feel recognizably like the same design family at
first glance and throughout the page.

Recreate the visual system and layout behavior with original code,
original SVG annotations, and Prathmesh's own content. Do not copy
proprietary source code, logos, exact artwork, or another person's
identity.

## 2. Delete the old identity

Remove all old F1 portfolio styling, structure, copy, and interactions,
including: - F1/racing theme, racing terminology, telemetry, pit-wall
sections, engine-start language, racing lights, racing-inspired
navigation and components. - Old dark theme and orange/cyan color
system. - Chakra Petch typography and old type hierarchy. - Old hero
video and video overlay. - GridStart entry screen, five-light animation,
six-second timer, and entry state. - Audio autoplay and racing audio
behavior. - Any old loading/intro gate or content hidden until animation
completes. - Old section names and metaphors that only make sense in the
racing concept. - Old decorative assets, background effects, and styles
that conflict with the Marginalia target.

Do not keep old UI just because a component already exists. Preserve
only verified content and functionality that belongs in the new site:
real project information, genuine screenshots, working contact
destinations, relevant experience, and useful metadata.

Before deleting shared files, search all references and consumers.
Remove audio context or dependencies only if no other feature uses them.

## 3. Match the reference experience

Recreate the following characteristics across the entire homepage, not
just the hero:

### Global canvas and layout

-   Warm white / light paper-like background.
-   Very subtle grain or dot texture if it can be implemented
    efficiently and does not reduce readability.
-   Large whitespace and editorial composition.
-   Minimal top navigation aligned similarly to the reference.
-   Asymmetric placements and carefully balanced empty space.
-   A full-viewport opening hero with the same sense of scale and visual
    impact.
-   Similar section rhythm and generous spacing as the reference.

### Hero composition

-   A huge, dominant serif "Portfolio" headline spanning most of the
    available width.
-   Handwritten "Prathmesh Bhilare" annotation/signature near the
    headline.
-   Periwinkle hand-drawn arrow/loop/circle pointing to the name or
    role.
-   Small role pill, e.g. "Full-stack Developer · AI/ML Engineer".
-   Minimal metadata around the hero edges, such as year, location, and
    navigation.
-   A small handwritten scroll cue near the bottom.
-   The headline should scale fluidly and preserve the composition on
    mobile; do not simply shrink desktop coordinates.
-   No portrait, video, F1 graphics, old dark background, or unrelated
    hero illustration.

### Typography

-   DM Serif Display (or closest available high-quality editorial serif)
    for display headlines.
-   Poppins or a clean sans-serif for body and navigation.
-   Caveat for handwritten annotations.
-   Large, regular-weight serif typography with tight but responsive
    tracking.
-   Small, precise utility text for navigation and metadata.
-   Use responsive `clamp()` values; never force the extracted 326px
    font size on every viewport.

### Colors

Use a disciplined subset of the reference palette: - Main background:
`#FFFFFF` or warm paper `#F7F6F3`. - Secondary surface: `#F7F6F3`. -
Main text: `#121214`. - Secondary text: `#666666`. - Primary annotation
accent: `#7D84EF`. - Secondary accent: `#E2455F`, sparingly. - Soft
dividers: `#DCDAD4`.

Do not retain old orange `#FF4E00`, cyan `#00E5FF`, charcoal-dark theme,
or muted olive-led previous direction. Do not use every color from the
extracted palette.

### Shapes and controls

-   Friendly pill labels and rounded interactive elements.
-   Hand-drawn circles, arrows, underlines, loops, and small stars.
-   Minimal borders and restrained shadows.
-   Keep controls consistent with the reference's light, playful
    language.
-   Do not use angular F1 clip-path buttons or racing UI.

## 4. Full-site section structure

Follow the reference's visual language and pacing through the entire
page. The exact content order can be adapted to make a developer
portfolio useful, but don't revert to a generic template layout.

1.  **Top navigation:** year/status, concise section navigation,
    Prathmesh Bhilare, and CV only if a real CV file exists.
2.  **Hero:** giant "Portfolio", handwritten name, role pill, sketched
    annotations, small scroll cue.
3.  **Personal introduction:** short statement about building digital
    products for businesses.
4.  **Selected projects:** large editorial project showcases with
    genuine screenshots and details.
5.  **Capabilities/services:** websites, web applications, mobile/PWA,
    AI/ML solutions.
6.  **About/process:** concise background and working process.
7.  **Contact:** expressive final CTA with verified email and optional
    WhatsApp/social links.
8.  **Footer:** simple identity, navigation, contact links, copyright.

Do not add unrelated sections just to fill space. Match the reference's
visual pacing and restraint.

## 5. Project content

Inspect the existing repository and verify project information.
Candidate projects to check: - Salon Management System / PWA. - Jagdamb
Global Logistics website. - Hallucination Detection & Fact Verification
System. - Other genuinely completed website/application work.

For each selected project show: - Name and category. - Short
purpose/problem. - Actual role and contribution. - Real screenshot or
authentic product capture. - Relevant technologies. - Verified live demo
or source link, where available. - Honest status: completed, in
progress, prototype, or concept.

Do not invent clients, testimonials, performance metrics, outcomes,
features, or project screenshots. Do not show fake dashboards. If a real
image is unavailable, use a clean typographic case-study treatment.

## 6. Motion and interactions

Recreate the reference's handcrafted motion language: - Handwritten
signature reveal. - SVG arrows and loops drawing on. - Circle
annotations tracing around labels or role pills. - Small decorative
star/mark appearing subtly. - Gentle text and section reveals. -
Project-image clipping/reveal transitions. - Underlines and directional
arrows on hover and keyboard focus.

Motion must never block content or navigation. Respect
`prefers-reduced-motion`. On mobile, simplify pointer effects and
preserve layout. No autoplay audio, hero video, mandatory loader, forced
scrolling, or heavy 3D.

Use GSAP for SVG path drawing and coordinated timelines if appropriate.
Use Framer Motion for simpler React transitions. Do not animate the same
element with both libraries. Audit Lenis packages; retain at most one if
needed, or remove smooth scrolling.

## 7. Technical constraints

Known stack: Next.js 16, React 19, Tailwind CSS 3.4, Framer Motion,
GSAP, Lenis packages, Lucide React.

-   Keep Next.js and React unless repository inspection proves a change
    necessary.
-   Do not migrate to Vite.
-   Do not upgrade Tailwind to v4 as part of this redesign.
-   Inspect actual config before editing CSS imports.
-   Audit `lenis` and `@studio-freight/lenis`; never initialize both.
-   Audit Framer Motion and GSAP usage; avoid unnecessary duplicate
    systems.
-   Review whether `next lint` is valid for the installed Next.js
    version.
-   Do not add dependencies without a clear need.

## 8. Implementation process

### Audit

Inspect repository tree, package/lock files, Next and Tailwind
configuration, global styles, fonts, layouts, routes, page components,
all section components, audio context, assets, metadata, forms,
analytics, project URLs, and contact links. Search all uses of old F1
components and assets. Run baseline checks and note existing errors.

### Replace

1.  Remove old homepage gate and all F1 experience.
2.  Replace global styles and fonts with the reference-inspired design
    system.
3.  Rebuild top navigation and hero to closely match the supplied
    reference screenshot.
4.  Rebuild the entire remaining page in the same design language.
5.  Replace racing metaphors with real project, capability, about, and
    contact content.
6.  Create original SVG annotations and handwritten details.
7.  Add animations only after static layouts are correct.

### Verify

Test 320, 375, 640, 768, 1024, 1440, and wide screens. Check keyboard
access, reduced motion, contrast, links, contact actions, image/font
loading, console/network errors, lint/type checks, production build,
metadata, and Vercel compatibility.

## 9. Definition of done

-   [ ] Old F1 portfolio design is completely gone.
-   [ ] No old racing copy, colors, components, assets, video, audio, or
    intro gate remain.
-   [ ] The new site closely matches the Marginalia reference's overall
    visual language and page experience.
-   [ ] Hero composition strongly resembles the reference: oversized
    serif Portfolio, handwritten name, periwinkle annotations, role
    pill, minimal nav, scroll cue.
-   [ ] All remaining sections use the same visual language; no generic
    old portfolio sections remain.
-   [ ] Prathmesh's actual projects and verified contact details replace
    the reference content.
-   [ ] Responsive behavior is composed for mobile, not merely scaled
    down.
-   [ ] Animations are polished, accessible, and non-blocking.
-   [ ] Build and checks pass, or pre-existing issues are clearly
    reported.
-   [ ] Final report lists deleted/replaced components, changed files,
    dependencies, tests, issues, and deployment status.
