# CinePrompt Pro

## Overview

CinePrompt Pro is a professional cinematic prompt generator for AI image generation tools (Midjourney, Stable Diffusion, etc.). Built with React Native and Expo, it provides filmmakers, digital artists, and AI enthusiasts with a sophisticated tool to generate detailed, cinematic prompts by combining user input with professional cinematography techniques.

The app operates as a single-user utility tool with no backend dependencies, storing all data locally on the device. It features a clean, dark-themed interface inspired by professional filmmaking tools, with red accent colors and a focus on usability.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### November 2025 - Enhanced Features Release
1. **Quick-Start Templates**: Added 10 pre-configured cinematic templates (Sci-Fi Battle, Romantic Sunset, Horror Scene, Fantasy Epic, Urban Grit, Dreamscape, Action Chase, Intimate Portrait, Nature Majesty, Retro Vibes)
2. **Prompt Weight Controls**: Implemented fine-tuning controls with 5 weight levels (0.5, 0.75, 1.0, 1.5, 2.0) for Lighting, Color, Composition, Atmosphere, and Detail
3. **Favorites System**: Added star/favorite functionality to saved prompts with isFavorite field and toggle capability
4. **Search and Filter**: Implemented text search and favorites-only filter in saved prompts modal
5. **Export All**: Added export functionality that formats and copies all saved prompts to clipboard as formatted text
6. **Accessibility Improvements**: Added WCAG-compliant aria attributes and testIDs for better testing and assistive technology support
7. **Data Migration**: Implemented automatic migration for backward compatibility with prompts saved before favorites feature

## Feature List

### Prompt Generation
- **12 Cinematic Style Presets**: Cyberpunk Noir, Biopunk, Clean Sci-Fi, Cinematic Realism, Dark Fantasy, Analog Horror, Wes Anderson, Film Noir, IMAX Epic, Ghibli, A24 Indie, Stop Motion
- **10 Quick-Start Templates**: Pre-configured templates for common cinematic scenarios with concept, style, and settings
- **4 Creative Variants**: Master prompt plus 4 variations (Glitch POV, Wide Cinematic, Pro Cine, Macro)
- **Weight Controls**: Fine-tune prompt emphasis with 5-level weight system for 5 key elements
- **Advanced Settings**: Collapsible panel with cinematography options and technical enhancers
- **Aspect Ratio Presets**: Square, Portrait, Landscape, Cinematic, Ultra-wide, Vertical options

### Saved Prompts Management
- **Local Storage**: All prompts saved to device using AsyncStorage
- **Favorites System**: Star prompts for quick access with visual indicators
- **Search Functionality**: Filter prompts by name with real-time search
- **Favorites Filter**: Show only starred prompts with toggle button
- **Edit Names**: Rename saved prompts inline
- **Export All**: Copy all prompts as formatted text to clipboard
- **Delete**: Remove unwanted prompts with confirmation

### Accessibility
- **ARIA Attributes**: Proper aria-checked, aria-pressed, and aria-labels for screen readers
- **Test IDs**: Stable testID attributes for automated testing
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Visual Indicators**: Color coding and icon states for favorites and filters

## System Architecture

### Frontend Framework
- **React Native with Expo SDK 54**: Cross-platform mobile app supporting iOS, Android, and Web
- **New Architecture Enabled**: Uses React Native's new architecture for improved performance
- **React 19.1**: Latest React version with experimental compiler support
- **TypeScript**: Full type safety across the codebase

### Navigation Architecture
- **Stack-Only Navigation**: Single-screen app using React Navigation's native stack
- **No Tab Bar or Drawer**: Simplified navigation focused on modal overlays
- **Modal Overlays**: Used for saved prompts library, dialogs, and confirmations
- **Header**: Custom HeaderTitle component with app logo, version badge, and saved prompts button

### State Management
- **Context API**: SavedPromptsContext manages all saved prompt data
- **React Hooks**: useState and useEffect for local component state
- **No Redux/MobX**: Simplified state management using built-in React features

### Local Data Storage
- **AsyncStorage**: All user data persisted locally using `@react-native-async-storage/async-storage`
- **No Authentication**: Single-user app with no user accounts or backend API
- **Data Structure**: SavedPrompt objects with id, name, timestamp, variants, and favorite flag
- **Storage Key**: `@cineprompt_saved_prompts`

### UI/UX Design System
- **Dark Theme Only**: Professional dark UI with colors defined in `constants/theme.ts`
- **Color Palette**:
  - Background Root: `#0f0f11`
  - Background Default: `#1a1a1d`
  - Background Secondary: `#2a2a2d`
  - Accent Red: `#ef4444`
  - Text: `#e2e8f0`
- **Animations**: Reanimated 4 for smooth, native animations with spring physics
- **Gesture Handling**: React Native Gesture Handler for touch interactions
- **Keyboard Management**: react-native-keyboard-controller for keyboard-aware scrolling

### Component Architecture
- **Themed Components**: ThemedText and ThemedView for consistent styling
- **Reusable Components**: Button, Card, Spacer for UI consistency
- **Screen Wrappers**: ScreenScrollView, ScreenKeyboardAwareScrollView, ScreenFlatList with built-in safe area handling
- **Error Boundary**: Class component wrapping app for error handling with ErrorFallback UI

### Safe Area Handling
- **react-native-safe-area-context**: Manages insets for notches and system UI
- **useScreenInsets Hook**: Calculates padding based on header height and safe area insets
- **Platform-Specific**: Different handling for iOS, Android, and Web

### Platform Compatibility
- **iOS**: Full support with tab navigation and native gestures
- **Android**: Edge-to-edge mode with predictive back gestures disabled
- **Web**: Single-page output with fallbacks for native-only features
- **Replit Deployment**: Custom build scripts for hosting on Replit infrastructure

### Prompt Generation Logic
- **Style Presets**: 12 cinematic styles (cyberpunk, film noir, Ghibli, etc.)
- **Style Configuration**: Each style has materials, optics, lighting, and physics arrays
- **Advanced Options**: Collapsible panel with cinematography settings
- **Technical Enhancers**: Toggle-based options for camera settings
- **Aspect Ratios**: Preset aspect ratio selection
- **Four Variants**: Master prompt generates 4 variations (A, B, C, D)

### Utilities
- **Clipboard**: expo-clipboard for copying prompts
- **Haptics**: expo-haptics for tactile feedback
- **Blur Effects**: expo-blur for iOS-style UI elements
- **Icons**: @expo/vector-icons (Feather icon set)

### Development Tools
- **ESLint**: Code linting with Expo config and Prettier integration
- **Prettier**: Code formatting with custom configuration
- **Babel**: Module resolver for `@/` path aliasing
- **TypeScript Compiler**: Strict mode enabled

### Build Configuration
- **app.json**: Expo configuration with splash screen, icons, and platform-specific settings
- **Dark Mode Only**: userInterfaceStyle set to "dark"
- **Plugins**: expo-splash-screen and expo-web-browser
- **React Compiler**: Experimental feature enabled