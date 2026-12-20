# Barkath Portfolio — Architecture & Design

## Direction
A self-contained responsive portfolio for Barkaththunisha J R, a fresher full-stack developer. One inline `index.html` contains the HTML, CSS, JavaScript, embedded portrait, and embedded certificate/internship images. Only Google Fonts and Three.js are external runtime resources.

## Visual language
The new premium system uses midnight navy and graphite as the base, champagne gold as the signature interaction color, warm ivory for display text, and muted blue/coral glows for depth. Sora provides a sharper modern display voice; Manrope keeps body copy polished and readable; DM Mono is reserved for technical microcopy and labels. The prior teal palette has been fully replaced.

## Portrait treatment
The supplied portrait is embedded in the single file and presented as an editorial crop inside a rounded arch frame with offset mint/gold orbit rings and a subtle hover lift. It is integrated into the 3D field rather than treated as a generic avatar card.

## 3D scene and motion
A fixed Three.js canvas sits behind the content with flat-shaded geometry, particles, fog, ambient/directional/warm lighting, scroll-driven camera descent and orbit, slow object rotation, and gentle bobbing. Pointer movement steers the scene; pressing and dragging on the canvas adds direct camera orbit and vertical movement. Mobile uses fewer objects and particles, with device orientation support where available. A readable CSS fallback remains available if WebGL or the CDN is unavailable.

## Interaction
The header includes a persistent accessible dark/light theme switcher with localStorage memory. The hero name uses a no-wrap single-line flex lockup and hoverable letter spans. Projects include compact GitHub and Live demo controls with icon badges. Contact details include visual icon badges for resume, email, phone, LinkedIn, and GitHub. Certificate cards open full-size images in a semantic dialog with Close, Escape, and backdrop-click behavior.

## Information architecture
Hero, about, skills, education and journey, internships, selected projects, certificates, contact. Smooth scrolling, a top progress bar, reduced-motion support, responsive safe-area spacing, and no sideways overflow remain required.

## Latest refinement
A new “What I bring” section adds product sense, systems thinking, and always-learning capability cards, plus a currently-exploring line. The 3D field is tuned for a calmer premium rhythm: 44 desktop shapes / 20 mobile shapes, 700 desktop particles / 240 mobile particles, slower rotation, gentler bobbing, and softer camera easing. Vite preview forwarding is explicitly allowed for interactive verification.
