# CinePrompt Pro - Design Guidelines

## Application Purpose
A professional cinematic prompt generator for AI image generation tools (Midjourney, Stable Diffusion), designed for filmmakers, digital artists, and AI enthusiasts. The app combines user input with randomized technical cinematography details to create high-quality, professional prompts.

## Architecture Decisions

### Authentication
**No Authentication Required**
- This is a single-user utility tool focused on local prompt generation
- All data stored locally using AsyncStorage
- No backend API integration needed

### Navigation
**Stack-Only Navigation**
- Single-screen app with scrollable content
- No tab bar or drawer navigation
- Modal overlays for:
  - Saved prompts library (triggered by bookmark button in header)
  - Save prompt dialog (name input)
  - Edit prompt name dialog
  - Confirmation dialogs for deletions

### Information Architecture
1. **Main Generator Screen** (app/index.tsx)
   - Header with logo, version, status indicator, and saved prompts button
   - Core concept input section
   - Style selector (horizontal scroll)
   - Collapsible advanced cinematography options panel
   - Technical enhancers toggles
   - Aspect ratio selection
   - Generate button
   - Output section with 4 prompt variants
   - Generation history log

2. **Saved Prompts Library** (Modal Overlay)
   - List of saved prompts with names and timestamps
   - Edit, delete, preview, and copy actions per prompt
   - Empty state when no prompts saved

## Design System

### Color Palette
**Primary Colors:**
- Deep Black Background: `#0f0f11` (primary surface)
- Charcoal Gray: `#1a1a1d` (secondary surface, panels)
- Red Accent: `#ef4444` (primary interactive color, glow effects)
- Soft Red: `#dc2626` (darker red for pressed states)

**Text Colors:**
- Primary Text: `#e2e8f0` (light gray, high contrast)
- Secondary Text: `#94a3b8` (muted gray for labels)
- Dim Text: `#64748b` (darker gray for timestamps)
- Error/Warning: `#ef4444` (red accent)

**Borders & Overlays:**
- Panel Border: `rgba(239, 68, 68, 0.2)` (subtle red glow)
- Active Border: `rgba(239, 68, 68, 0.6)` (stronger red glow)
- Glass Overlay: `rgba(15, 15, 17, 0.8)` (dark semi-transparent)

### Typography
**Font Families:**
- UI Text: `Inter` (system default acceptable fallback)
- Monospace/Code: `JetBrains Mono` or `Courier New` for prompts and console output

**Font Sizes:**
- Header Title: 24px, weight 700
- Section Headers: 14px, weight 600, uppercase, letter-spacing 2px
- Body Text: 16px, weight 400
- Labels: 12px, weight 600, uppercase
- Monospace Output: 13px, weight 400, line-height 20px
- Button Text: 14px, weight 600

### Visual Design

**Panel Style (Glass-morphism):**
- Background: `#1a1a1d`
- Border: 1px solid `rgba(239, 68, 68, 0.2)`
- Border radius: 12px
- Padding: 20px
- Margin between sections: 16px

**Interactive Elements:**
- All touchable components must have visual feedback
- Pressed state: reduce opacity to 0.7 or change to darker red (`#dc2626`)
- No blurred shadows except for floating action button
- Use red glow effect (`shadowColor: #ef4444, shadowOpacity: 0.3, shadowRadius: 8`) for active states

**Buttons:**
- Primary (Generate): Red background `#ef4444`, white text, 16px vertical padding, full width, border-radius 10px, glow effect
- Secondary (Save, Copy): Dark background `#1a1a1d`, red border, red text, 12px vertical padding, border-radius 8px
- Icon Buttons: Circular, 40px diameter, centered icon, red when active

**Input Fields:**
- Background: `#0f0f11`
- Border: 1px solid `rgba(239, 68, 68, 0.3)`
- Border radius: 8px
- Padding: 16px
- Text color: `#e2e8f0`
- Placeholder: `#64748b`
- Focus state: border color `rgba(239, 68, 68, 0.6)`, red glow

**Checkboxes (Custom):**
- Unchecked: Dark background, red border
- Checked: Red background `#ef4444`, white checkmark icon
- Size: 20x20px, border-radius 4px

**Style Selector Pills:**
- Horizontal scrollable row
- Unselected: Dark background `#1a1a1d`, gray text, gray border
- Selected: Red background `#ef4444`, white text, red glow
- Padding: 12px vertical, 20px horizontal
- Border-radius: 20px (fully rounded)
- Margin: 8px between pills

**Modal Dialogs:**
- Full-screen overlay with `rgba(0, 0, 0, 0.8)` background
- Centered content panel with glass-morphism style
- Close button (X) in top-right corner
- Action buttons at bottom with spacing

### Layout Specifications

**Main Screen:**
- Root ScrollView with safe area insets
  - Top inset: `insets.top + 16px`
  - Bottom inset: `insets.bottom + 16px`
  - Horizontal padding: 16px
- Header:
  - Height: auto (content-based)
  - Fixed at top with transparent background (no separate header component)
  - Logo + version on left, bookmark button on right
  - Animated status dot (pulsing red)
- Content sections stacked vertically with 16px spacing
- Collapsible panel animates height from 0 to auto
- Output section has 4 variant cards stacked vertically

**Saved Prompts Library Modal:**
- Full screen overlay
- Content centered vertically
- List of saved prompts with 12px spacing
- Each prompt card: glass panel style, name (editable), timestamp, action buttons in row

### Component Specifications

**Core Concept Input:**
- Multiline TextInput, minimum 4 rows
- Monospace font for prompt-like feel
- Auto-focus on mount optional

**Advanced Options Panel:**
- Header button to toggle: "ADVANCED CINEMATOGRAPHY ▼" / "▲"
- Smooth height animation (200ms)
- Contains multiple horizontal ScrollViews for option pills
- Sections: Camera, Shot Type, Movement, Focal Length, Aperture, Color Grade, Time, Weather, Film Stock

**Prompt Output Cards:**
- Each variant in separate panel
- Header with variant name (bold, red accent)
- Monospace prompt text with scroll if long
- Copy button (icon + "COPY" label) at bottom-right
- Variant A: Master prompt
- Variant B: Glitch POV variant
- Variant C: Wide cinematic variant
- Variant D: PRO CINE (uses advanced settings)

**Generation Log:**
- Timestamp in small gray text
- Divider line between generations
- "Clear Log" button at top
- Empty state: "No prompts generated yet. Configure your settings and tap GENERATE!"

### Accessibility
- All interactive elements have minimum 44pt touch target
- Text contrast ratio meets WCAG AA (white/light gray on dark backgrounds)
- Input fields have clear focus indicators
- Modal overlays dismissible with back button on Android

### Icon Usage
- Use Feather icons from `@expo/vector-icons`
- Common icons: Bookmark, Copy, Trash, Edit, Check, X, ChevronDown, ChevronUp
- Icon sizes: 18px for inline buttons, 24px for header buttons
- Icon color: `#ef4444` when active, `#94a3b8` when inactive

### Animations
- Smooth transitions: 200-300ms duration
- Status dot pulse: infinite loop, scale 1.0 to 1.2, 2s duration
- Panel expand/collapse: height animation with easing
- Button press: opacity change (instant) or scale down slightly
- No excessive animations; focus on professional, subtle feedback

### Empty States
- Centered content with icon, message, and optional action
- Use red icon with reduced opacity
- Gray descriptive text
- Example: "No saved prompts yet" with bookmark icon

This design creates a professional, immersive tool that feels like cutting-edge film production software while remaining intuitive and mobile-optimized.