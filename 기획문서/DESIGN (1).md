---
name: Academic Precision
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#006242'
  on-tertiary: '#ffffff'
  tertiary-container: '#007d55'
  on-tertiary-container: '#bdffdb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  slate-deep: '#0F172A'
  slate-surface: '#1E293B'
  slate-border: '#E2E8F0'
  slate-canvas: '#F8FAFC'
  accent-royal: '#2563EB'
  accent-indigo: '#3B82F6'
  grammar-amber: '#F59E0B'
  syntax-purple: '#8B5CF6'
  danger-rose: '#EF4444'
  success-mint: '#10B981'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-reading:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 30px
  body-default:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  code-diff:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 22px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is tailored for an intensive, high-focus EdTech web application engineered for secondary school students (grades 8–12) preparing for school curriculum and mock exam English. It rejects gamified gimmicks, excessive celebration loops, and public ranking anxieties. Instead, it positions itself as a dependable, calm, and intellectually rigorous academic workstation. 

The aesthetic is Modern Corporate EdTech mixed with high-information-density Utilitarianism:
- **Tone**: Focused, academically authoritative, objective, and emotionally reassuring.
- **Visual Style**: Crisp low-contrast surfaces layered on structured slate hues, razor-sharp typographic hierarchy, high-contrast pedagogical color tagging, and clear state delineations without sensory clutter.
- **Pedagogical Clarity**: Information is organized into dual-pane cognitive zones, keeping the source reference immutable on the left while dynamic cognitive interactions (chunking, fill-in-the-blank, error diffs) occur smoothly on the right.

## Colors

The palette balances structural calm with high-clarity semantic accents. Backgrounds and canvas surfaces rely on clean, neutral slates to prevent cognitive fatigue during hours of deep reading.

### Functional Roles
- **Primary (`#2563EB`)**: Drives primary learning activations, CTA buttons, active state indications, and focus rings.
- **Secondary (`#0F172A`)**: Anchor tone for structural text, primary navigation headers, and authoritative contextual dividers.
- **Tertiary (`#10B981`)**: Confirmed correct answers (`status.success`), mastered cards, and verified inline matches.
- **Pedagogical Accents (`named_colors`)**:
  - `grammar-amber` (`#F59E0B`): Grammatical points, inflection rules, and syntax warnings requiring manual student review.
  - `syntax-purple` (`#8B5CF6`): Chunking boundaries (끊어읽기), sentence clauses, and deep structural parsing.
  - `danger-rose` (`#EF4444`): Exact discrepancy highlights, missing tokens, and hard validation alerts.
  - `slate-surface` / `slate-deep`: Used for high-legibility dark utility bars and split-screen code-like reading headers.

Color is never the sole carrier of meaning: every state marker must pair an accent color with a high-contrast label badge, typographic style, or structural bounding box.

## Typography

Typography prioritizes long-form reading stamina and rapid syntactic scanning. The default Latin type system is driven by **Inter**, with fallbacks configured for system-native Korean sans-serifs (Pretendard / Apple SD Gothic Neo).

- **`body-reading`**: Specially configured with an extended line height (30px on 17px font) to facilitate inline visual chunking dividers (`/`), bracket notes, and superscripts without line-clipping.
- **`code-diff`**: Monospaced font reserved for character-by-character spelling discrepancy inspections, word order inversion matrices, and local storage state dumps.
- **Hierarchy Rules**: Display headings are reserved for document structure and stage transitions. In-passage text sizes remain firmly anchored between 15px and 18px to prevent visual scaling disorientation between original passages and practice exercises.

## Layout & Spacing

The structural layout uses a desktop-first responsive split-view architecture:

- **Desktop (1024px and above)**: 
  - Dual-pane parallel split with a continuous 1:1 or 5:6 ratio. The left pane hosts the immutable source passage and chunking toggles; the right pane holds practice modules, fill-in inputs, and the on-demand Q&A drawer.
  - Gutters between reading panes are fixed to `space-xl` (`2.5rem`) to maintain clear mental separation between passive observation and active output.
- **Tablet (768px - 1023px)**:
  - Synchronized split layout with collapsible utility sidebars and reduced padding (`margin: 1.5rem`, `gutter: 1rem`).
- **Mobile (Below 768px)**:
  - Stacked vertical container managed by a sticky top segmented tab control (`[원문 보기]` vs `[학습 풀이]`). Horizontal scrolling inside question passages is strictly banned.
- **Spacing Rhythm**: 
  - Standard micro-rhythm uses an 8pt base unit. `space-xs` (4px) separates badge glyphs from copy; `space-sm` (8px) separates inline blank targets; `space-md` (16px) establishes internal card content offsets.

## Elevation & Depth

Visual hierarchy uses clean tonal layers combined with low-diffusion ambient borders rather than heavy drop shadows:

- **Level 0 (Canvas Base)**: `#F8FAFC` — Overall application background.
- **Level 1 (Card & Split Pane)**: `#FFFFFF` with a crisp 1px perimeter border of `#E2E8F0` and an ultra-subtle ambient shadow (`0 1px 3px rgba(15, 23, 42, 0.04)`).
- **Level 2 (Active Highlighting & Floating Overlays)**: `#FFFFFF` elevated with `0 4px 12px rgba(15, 23, 42, 0.08)`, applied to the text selection grammar tooltip and prompt autocomplete drawers.
- **Level 3 (Modals & Slide-in Q&A Panels)**: `#FFFFFF` surfaced over an ambient slate backdrop blur (`backdrop-filter: blur(4px); background-color: rgba(15, 23, 42, 0.4)`), using directional elevation (`-4px 0 24px rgba(15, 23, 42, 0.12)`).

## Shapes

The design uses balanced, modern curves (`roundedness: 2` = 0.5rem base) with intentional scaling across structural hierarchies:

- **Standard Elements (Buttons, Inputs, Tooltips)**: 0.5rem (`8px`) for a crisp, organized appearance.
- **Major Containers (Question Cards, Split View Panels)**: 1rem (`rounded-lg` / `16px`) to frame comprehensive reading units softly without wasting corner space.
- **Interactive Micro-tokens (Chunk delimiters, Inline blanks, Grammar badges)**: Pill-style full radius (`9999px`) to distinguish interactive linguistic tokens from rigid passage structure.

## Components

### 1. Buttons
- **Primary**: Solid `#2563EB` fill, white text, 8px radius, height 44px (touch friendly). State changes apply subtle brightness shifts rather than dramatic movements.
- **Secondary / Action**: Ghost container with `#E2E8F0` border, `#0F172A` text, hovering to `#F1F5F9`.
- **Destructive**: Outlined `#EF4444` border with soft red tint background (`#FEF2F2`) on hover.

### 2. Inline Fill-in Inputs
- Embedded directly within the typography line height.
- Elastic width scaling with minimum width 64px, bottom border 2px solid `#3B82F6` in edit state. Correct answers transition to filled pill `#ECFDF5` with `#065F46` text and an inline check icon. Incorrect submissions reveal the original character diff in `#EF4444` strikethrough.

### 3. Sentence Chunking (끊어읽기) & Highlights
- Visual slashes (`/`) styled in `#8B5CF6` with 60% opacity and 4px lateral margin.
- Selected grammar segments use a soft tinted highlight (`#FEF3C7` for grammar rules, `#EDE9FE` for clause boundaries) and trigger a floating tooltip displaying grammatical role breakdowns.

### 4. Cards & Question Containers
- Bordered white surface (`1px solid #E2E8F0`, 16px corner radius). 
- Card headers provide structured metadata: Question Type, Target Sentence Index, and Attempt Counter.
- Footers feature step-by-step hint disclosure buttons (`[첫 글자 힌트]` → `[단어 힌트]` → `[원문 대조]`).

### 5. Checkboxes & Multiple Choice (4지선다)
- Radio/Checkbox cards maintain a minimal height of 48px with full-row clickability.
- Selected state: Border shifts to 2px `#2563EB`, background shifts to `#EFF6FF`.
- Post-submission state: Correct option tagged with `#10B981` border and badge; incorrect selection tagged with `#EF4444`.

### 6. Review & Error Cards (오답 카드)
- Bordered left accent bar: 4px solid `#EF4444` for incorrect answers, `#F59E0B` for items needing manual confirmation (`status.review`).
- Contains side-by-side comparison panels: Student Answer vs. Ground Truth Answer with missing words flagged via monospace pill badges.