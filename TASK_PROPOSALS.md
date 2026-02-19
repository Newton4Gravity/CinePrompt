# Task Proposals from Codebase Review

## 1) Typo fix task
- **Task:** Correct the screen entry path typo in `design_guidelines.md` from `app/index.tsx` to the real entry file (`App.tsx`) to avoid misleading contributors.
- **Why:** The documented path does not exist in this repo and appears to be a mistaken filename/path reference.
- **Evidence:** `design_guidelines.md` references `app/index.tsx`, while the codebase uses `App.tsx` at the project root.

## 2) Bug fix task
- **Task:** Prevent prompt history race conditions by switching `setGeneratedPrompts([generated, ...generatedPrompts])` to a functional state update.
- **Why:** The current update captures a stale `generatedPrompts` value. Rapid taps on **GENERATE** can drop entries because each call prepends to an outdated array snapshot.
- **Suggested fix:** `setGeneratedPrompts((prev) => [generated, ...prev]);`

## 3) Documentation discrepancy task
- **Task:** Align `replit.md` “Feature List” style names with actual implemented styles.
- **Why:** Docs claim styles include **A24 Indie** and **Stop Motion**, but the code defines **Vintage 60s** and **Claymation**.
- **Evidence:** `replit.md` style list does not match `STYLE_CONFIG` keys and names in `screens/GeneratorScreen.tsx`.

## 4) Test improvement task
- **Task:** Add tests for `SavedPromptsContext` persistence/migration behavior, especially for backward-compatible favorite migration.
- **Why:** `loadPrompts()` mutates loaded data (`isFavorite` defaulting, name fallback, corrupted storage reset) and writes migration results back to storage, but this behavior is currently untested.
- **Suggested coverage:**
  1. loads valid prompts and injects `isFavorite: false` when missing,
  2. replaces invalid non-array payloads with `[]`,
  3. ensures name fallback to `"Untitled Prompt"`,
  4. verifies `toggleFavorite` persists updates.
