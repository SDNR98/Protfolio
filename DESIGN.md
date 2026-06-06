# Visual Design Tokens & Source of Truth

This document serves as our local visual source of truth, containing the color palette, typography scales, spacing rules, and asset metadata extracted from the Google Stitch project (`16334911887450044621`).

---

## 1. Color Palette (Dark Theme Mode)

| Token Name | Hex Value | Description / Usage |
| :--- | :--- | :--- |
| `surface` | `#0e131d` | Default dark app background |
| `surface-dim` | `#0e131d` | Darker surface backing |
| `surface-bright` | `#343944` | Highlighted surface area |
| `surface-container-lowest` | `#090e18` | Ultra-dark backing for code blocks/terminals |
| `surface-container-low` | `#171c26` | Low-priority container backgrounds |
| `surface-container` | `#1b202a` | Default container layout backing |
| `surface-container-high` | `#252a34` | Mid-high-contrast container backing |
| `surface-container-highest`| `#30353f` | Highest-contrast container background |
| `primary` | `#e9feff` | Main text header color |
| `primary-container` | `#00f5ff` | High-contrast neon cyan accent color (glows, primary buttons) |
| `primary-fixed-dim` | `#00dce5` | Muted cyan accent |
| `secondary` | `#b8c8da` | Secondary actions / body text backing |
| `secondary-container` | `#394857` | Secondary accent container color |
| `tertiary` | `#faf9ff` | Muted text highlight |
| `tertiary-container` | `#dcdde6` | Tertiary element backgrounds |
| `on-surface` | `#dee2f0` | Standard body text color |
| `on-surface-variant` | `#b9caca` | Muted descriptions and secondary text |
| `outline` | `#849495` | Divider borders and form fields boundaries |
| `outline-variant` | `#3a494a` | Subdued border dividing line |
| `error` | `#ffb4ab` | Error status text / details |
| `error-container` | `#93000a` | Error container fill |

---

## 2. Typography

We use two primary font families from Google Fonts:
- **Headers, Labels, Code**: `JetBrains Mono`
- **Body / Interface text**: `Inter`

### Type Scale

| Size Token | Font Family | Size (px) | Line Height (px) | Weight / Styles |
| :--- | :--- | :--- | :--- | :--- |
| `headline-xl` | `JetBrains Mono` | `48px` | `56px` | `700` (Bold), `-0.02em` Letter Spacing |
| `headline-lg` | `JetBrains Mono` | `32px` | `40px` | `600` (Semi-Bold), `-0.01em` Letter Spacing |
| `headline-lg-mobile`| `JetBrains Mono` | `28px` | `36px` | `600` (Semi-Bold) |
| `body-lg` | `Inter` | `18px` | `28px` | `400` (Regular) |
| `body-md` | `Inter` | `16px` | `24px` | `400` (Regular) |
| `label-md` | `JetBrains Mono` | `14px` | `20px` | `500` (Medium) |
| `code-sm` | `JetBrains Mono` | `13px` | `18px` | `400` (Regular) |

---

## 3. Spacing & Boundaries

| Token Name | Value | Usage |
| :--- | :--- | :--- |
| `container-max` | `1200px` | Center container bounding box max-width |
| `section-gap` | `80px` | Spacing between page sections |
| `gutter` | `24px` | Left/right page margins |
| `margin-mobile` | `16px` | Page margins on mobile devices |
| `base` | `8px` | Grid spacing unit |

### Border Radius
- `DEFAULT`: `0.125rem` (2px)
- `lg`: `0.25rem` (4px)
- `xl`: `0.5rem` (8px)
- `full`: `0.75rem` (12px)

---

## 4. Visual Styles & Key Effects

### Glassmorphism Card
- **Background**: `rgba(26, 31, 41, 0.8)`
- **Blur**: `backdrop-filter: blur(12px)`
- **Border**: `1px solid rgba(255, 255, 255, 0.05)`
- **Hover Transitions**: Translate Y (-2px), outline border glows in `#00f5ff` (opacity 0.3), shadows expand.

### Glitch Status Check
- Text shadows with cyan and magenta shifts (`#00f5ff`, `#ff00c1`).
- Bounces randomly using a micro-transform keyframe animation.

### Neural Background Canvas
- Found on `/` (Home page)
- Implemented as a `<canvas id="neural-bg">` element. This canvas renders an interactive 3D particle node network mapped directly to the camera scroll context.

---

## 5. Assets Metadata

### Hero Images
1. **Server Room Visualization (Projects Bento Grid)**:
   - **Type**: Raster Image (PNG/JPG)
   - **URL**: `https://lh3.googleusercontent.com/aida/AP1WRLvCKjglWrb1v9mEQSG1d6xsll5D4fl8ULxSZQf41cz6O4Z3fSIIIRri4Bx7cCxttDZIh3hbk5aXRxjC0lvz59CTzbI93HKfKB0RQZW375j9mLa6sULutjnvpDvvlufqaNbgUog9IUsYSTHHVGYFyZJc0-Z5EQzeC1mUzNqlICPKPoqb1k4Zuo9scSKwQi7oZD-jc1i5Ochstr4W9hGJE7itGRJW1il4GmIKyBd0MRAuGBPpWP8BGAHB0Yfp`
   - **Description**: A high-tech server room visualization with rows of blinking servers and blue neon lights. Cold cyan and deep charcoal tones.
