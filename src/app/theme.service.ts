import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

/** Palettes emitted in `styles.scss` (keep both lists in sync). */
export const THEME_PALETTES = [
  { name: 'green', swatch: '#3a8a28' },
  { name: 'azure', swatch: '#0061a4' },
  { name: 'violet', swatch: '#7343c4' },
  { name: 'rose', swatch: '#b52e5c' },
  { name: 'orange', swatch: '#9a4600' },
  { name: 'cyan', swatch: '#006a6a' },
] as const;

export type ThemePalette = (typeof THEME_PALETTES)[number]['name'];

const STORAGE_KEY = 'browser-tabs-theme';

/**
 * Switches the Material 3 theme at runtime by toggling classes on <html>:
 * `theme-<palette>` (see `styles.scss`) and `mode-light|dark|system`.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  readonly palette = signal<ThemePalette>('green');
  readonly mode = signal<ThemeMode>('light');

  constructor() {
    const saved = this.load();
    if (saved?.palette && THEME_PALETTES.some((p) => p.name === saved.palette)) {
      this.palette.set(saved.palette);
    }
    if (saved?.mode && ['light', 'dark', 'system'].includes(saved.mode)) {
      this.mode.set(saved.mode);
    }

    effect(() => {
      const palette = this.palette();
      const mode = this.mode();
      const classes = [...this.root.classList].filter(
        (c) => !c.startsWith('theme-') && !c.startsWith('mode-')
      );
      this.root.className = [...classes, `theme-${palette}`, `mode-${mode}`].join(' ');
      this.save({ palette, mode });
    });
  }

  private load(): { palette?: ThemePalette; mode?: ThemeMode } | null {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    } catch {
      return null;
    }
  }

  private save(value: { palette: ThemePalette; mode: ThemeMode }): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Storage unavailable (private mode, etc.): theme still applies for this session.
    }
  }
}
