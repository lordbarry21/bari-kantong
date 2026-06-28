# Design System: Kantong MVP

## 1. Visual Theme & Atmosphere
A clean, practical, and highly relatable interface built for Indonesian students. The vibe is "Warung Minimalist" — unpretentious, snappy, and trustworthy. It avoids the generic AI corporate feel by embracing a slightly punchy, local flavor with functional whitespace and a grounded aesthetic. It's built for quick data entry on the go (like grabbing a bite at the kantin).

## 2. Color Palette & Roles
- **Canvas Mute** (`#f8fafc` Slate 50) — Primary background surface for the app.
- **Pure Surface** (`#ffffff` White) — Cards and inputs fill.
- **Ink Dark** (`#0f172a` Slate 900) — Primary text, deep depth.
- **Muted Metal** (`#64748b` Slate 500) — Secondary text, labels, metadata.
- **Whisper Border** (`#e2e8f0` Slate 200) — Structural lines, simple borders.
- **Kantong Emerald** (`#10b981` Emerald 500) — Single primary accent for CTAs, active states, and positive money flow (income).
- **Kantong Rose** (`#f43f5e` Rose 500) — Warning accent for expenses and over-budget states.
- **Kantong Amber** (`#f59e0b` Amber 500) — Attention accent for "approaching limit".

*(No neon glows. No generic AI purple gradients. Straightforward, accessible colors.)*

## 3. Typography Rules
- **Display & Headlines:** `Geist` or standard sans-serif system stack if not loaded. Simple, track-tight, relying on font-weight for hierarchy.
- **Body:** System Sans (Inter is acceptable here as it's a practical dashboard, but we'll stick to native system fonts for maximum performance and a native feel: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`).
- **Mono:** Used for amounts and numbers where alignment matters.

## 4. Component Stylings
- **Buttons:** Flat, tactile. Active state uses `-translate-y-[1px]` or `scale-[0.98]` to feel physical. Accent fill for primary actions. No outer glows.
- **Cards:** Softly rounded (`rounded-2xl` 16px). Diffused minimal shadow (`shadow-sm` or `shadow-md` tinted to Slate). No layered 3D effects.
- **Inputs:** Clean borders, focus ring in `Kantong Emerald`. Labels above the input.
- **Forms:** Large tap targets (minimum 44px) for mobile-first rapid entry.

## 5. Layout Principles
- Mobile-first dashboard. Max width containment (`max-w-md mx-auto`) for the entire app to feel like a mobile PWA even on desktop.
- Vertical stacking for the main flow.
- Generous internal padding within cards (`p-5` or `p-6`).
- Grid/Flex used purely for layout math, no hacky percentages.

## 6. Motion & Interaction
- `DESIGN_VARIANCE: 7`
- `MOTION_INTENSITY: 5`
- `VISUAL_DENSITY: 4`
- Snappy transitions for button presses (`duration-150`).
- Simple stagger reveals for transaction lists if implemented.

## 7. Anti-Patterns (Banned)
- No emojis as core structural elements (use Phosphor icons).
- No pure black (`#000000`).
- No generic serif fonts (this is a fast dashboard).
- No complex multi-column bento grids (it's a linear feed/dashboard).
- No floating labels.
- No purple/neon aesthetics.
