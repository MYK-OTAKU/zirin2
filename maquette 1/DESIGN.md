---
name: Heritage Hearth
colors:
  surface: '#fff8f0'
  surface-dim: '#dfd9d0'
  surface-bright: '#fff8f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f3ea'
  surface-container: '#f4ede4'
  surface-container-high: '#eee7de'
  surface-container-highest: '#e8e2d9'
  on-surface: '#1e1b16'
  on-surface-variant: '#594238'
  inverse-surface: '#33302a'
  inverse-on-surface: '#f7f0e7'
  outline: '#8d7166'
  outline-variant: '#e0c0b2'
  surface-tint: '#a33e00'
  primary: '#9f3d00'
  on-primary: '#ffffff'
  primary-container: '#c74e00'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb596'
  secondary: '#865300'
  on-secondary: '#ffffff'
  secondary-container: '#fda62a'
  on-secondary-container: '#694000'
  tertiary: '#844f2b'
  on-tertiary: '#ffffff'
  tertiary-container: '#a16741'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcd'
  primary-fixed-dim: '#ffb596'
  on-primary-fixed: '#360f00'
  on-primary-fixed-variant: '#7c2e00'
  secondary-fixed: '#ffddb9'
  secondary-fixed-dim: '#ffb963'
  on-secondary-fixed: '#2b1700'
  on-secondary-fixed-variant: '#663e00'
  tertiary-fixed: '#ffdbc8'
  tertiary-fixed-dim: '#feb78a'
  on-tertiary-fixed: '#321300'
  on-tertiary-fixed-variant: '#6b3a18'
  background: '#fff8f0'
  on-background: '#1e1b16'
  surface-variant: '#e8e2d9'
typography:
  display-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Be Vietnam Pro
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 16px
  margin-mobile: 20px
---

## Brand & Style

The design system is centered on the concept of the "Baobab under the Sun"—a digital gathering place for African oral traditions. The brand personality is warm, communal, and educational, bridging the gap between ancient storytelling and modern accessibility. It aims to evoke a sense of wonder and comfort, like sitting around a hearth at dusk.

The design style is **Modern Tactile**. It blends clean, systematic layouts with soft, organic shapes and subtle depth. By using a warm, high-contrast palette and readable typography, the interface ensures that users of all ages—from children discovering riddles to adults preserving tales—feel welcomed. The visual language avoids cold, clinical minimalism in favor of a "rich-earth" aesthetic that feels grounded and culturally resonant.

## Colors

The palette is derived from natural pigments and the landscape of the Sahel. 

- **Primary (Burnt Orange):** Used for primary actions and key brand moments. It represents energy and the oral tradition's vitality.
- **Secondary (Amber):** Used for highlights, soft badges, and secondary interactive elements. It evokes the glow of a fire or the setting sun.
- **Tertiary (Earth Brown):** Reserved for deep contrast, heavy borders, or prominent headings. It provides a grounded, archival feel.
- **Neutral (Cream):** The primary background color. It is softer on the eyes than pure white, providing a "parchment" feel that enhances readability for long-form tales.

For accessibility, use Earth Brown for text on Cream backgrounds to maintain high legibility while keeping the "warm" profile of the brand.

## Typography

This design system utilizes **Be Vietnam Pro** for headlines to provide a friendly yet contemporary character. Its slightly geometric but warm terminals reflect the brand's modern-cultural blend. For body text and functional labels, **Plus Jakarta Sans** is used due to its exceptional readability and soft, approachable curves.

For children's accessibility, the `body-lg` role is preferred for story content to reduce eye strain. All headlines should utilize the Tertiary Brown color to ensure they anchor the page effectively.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a mobile-first philosophy. On mobile devices, the system uses a 4-column grid with 20px side margins to allow the "warmth" of the cream background to frame the content. As the screen scales to desktop, the system expands to a 12-column grid with a maximum container width of 1280px.

Spacing is governed by an 8px base unit. 
- **Internal Card Padding:** Use `md` (24px) to ensure content feels breathable and accessible.
- **Section Vertical Spacing:** Use `lg` (40px) to clearly delineate between different tales or categories.
- **Touch Targets:** Minimum height of 48px for all interactive elements to accommodate younger users and mobile interactions.

## Elevation & Depth

To maintain the tactile, organic feel, the design system avoids harsh, technical shadows. Instead, it uses **Tonal Layers** and **Soft Ambient Shadows**.

1.  **Level 0 (Base):** The Cream background.
2.  **Level 1 (Cards/Surface):** Elements sit on a white or slightly lighter cream surface with a very soft, diffused Amber-tinted shadow (6% opacity, 12px blur). This creates a "lifted" paper effect.
3.  **Level 2 (Active/Modals):** Elements use a more pronounced shadow to indicate focus, with a slight vertical offset (Y: 4px) to mimic physical depth.

Outlines are used sparingly, primarily in Tertiary Brown at low opacity (10-15%) to define card boundaries without creating visual noise.

## Shapes

The shape language is **Rounded**, reflecting the organic nature of the Baobab tree and the circular tradition of village gatherings. 

- **Standard Components:** Use a 0.5rem (8px) radius (Buttons, Inputs).
- **Cards & Featured Content:** Use a 1rem (16px) radius to emphasize a friendly, safe appearance.
- **Badges & Tags:** Use a pill-shape (full radius) to distinguish them from actionable buttons.
- **Imagery:** Photos of artifacts or storytellers should always use the `rounded-lg` (16px) or `rounded-xl` (24px) corners to avoid sharp, aggressive edges.

## Components

### Buttons
- **Primary:** Burnt Orange background with white text. High-contrast, bold, and uses the 8px corner radius.
- **Secondary:** Transparent background with a Tertiary Brown border or Amber text.
- **Interactive States:** Buttons should subtly scale down (0.98x) on press to provide tactile feedback.

### Cards
Cards are the primary vehicle for tales and riddles. They feature a white background, soft Amber-tinted shadows, and 16px corner radius. Headlines within cards should be `headline-md` in Earth Brown.

### Soft Badges
Used for categories (e.g., "Mali," "Animal Fable"). These use the Amber color at 15% opacity with Earth Brown text. The pill shape ensures they are not confused with buttons.

### Input Fields
Inputs use a Cream-darker-tint background with a subtle Earth Brown border (1px). Focus states are indicated by a 2px Burnt Orange ring.

### Audio Player (Specific to Zirin)
As an oral tradition platform, the audio player is a core component. It should feature a large, circular play button in Burnt Orange and a thick, rounded progress bar in Amber to be easily manipulated by children.