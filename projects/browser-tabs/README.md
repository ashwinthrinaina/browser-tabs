# @ashwinthrinaina/browser-tabs

Browser-style tabs for Angular 22. Supports drag-and-drop reordering, closable and renamable tabs, tabs added at runtime, and horizontal scrolling. It uses your app's Angular Material 3 theme automatically.

## Install

```bash
npm install @ashwinthrinaina/browser-tabs
```

Peer dependencies: `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/cdk` and `@angular/material`, all `^22.3.0`.

## Usage

The components are standalone. Import `TabsFullModule`, or import `TabsFullComponent`, `TabComponent` and `TabContentDirective` individually.

```ts
import { Component } from '@angular/core';
import { TabsFullModule } from '@ashwinthrinaina/browser-tabs';

@Component({
  selector: 'app-root',
  imports: [TabsFullModule],
  template: `
    <app-tabs-full [tabIndicator]="true" [allCloseable]="true">
      @for (tab of tabs; track tab.code) {
        <app-tab [tabTitle]="tab.title" [code]="tab.code" [closeable]="true">
          Content of {{ tab.title }}
        </app-tab>
      }
    </app-tabs-full>
  `,
})
export class AppComponent {
  tabs = [
    { title: 'Tab 1', code: 'one' },
    { title: 'Tab 2', code: 'two' },
  ];
}
```

The tabs component injects `ActivatedRoute`, so your app needs the router (`provideRouter(...)`). The icons use the Material Icons font.

## Theming

You don't need to configure anything. The tabs read the Material 3 system tokens (`--mat-sys-*`) that `mat.theme` defines in your app, so they follow your palette, typography and light/dark mode, and they update when you change the theme at runtime.

```scss
@use "@angular/material" as mat;

html {
  color-scheme: light dark;
  @include mat.theme((color: mat.$violet-palette, typography: Roboto));
}
```

If no Material 3 theme is loaded, the tabs fall back to a neutral light palette. `[darkMode]="true"` forces dark tokens on a single tab strip.

## Inputs and outputs

| Input | Default | Description |
| --- | --- | --- |
| `darkMode` | `false` | Use dark colors for this tab strip |
| `isDraggable` | `true` | Allow reordering tabs by drag-and-drop |
| `dragDropDisabled` | `false` | Turn drag-and-drop off |
| `isScrollable` | `true` | Scroll the tabs horizontally when they overflow |
| `scrollUnit` | `200` | Pixels scrolled per arrow click |
| `showAddTabButton` | `true` | Show the + button |
| `tabIndicator` | `false` | Show a bar on the active tab |
| `tabIndicatorColor` | `var(--mat-sys-primary)` | Color of the active-tab bar |
| `tabIndicatorPosition` | `'top'` | `'top'` or `'bottom'` |
| `isNameEditable` | `true` | Double-click a title to rename the tab |
| `allCloseable` | `false` | Show close buttons on closable tabs |
| `hasCloseableEmit` | `false` | Emit `closeTabButton` and let the parent decide whether to close the tab |
| `closeWithDoubleClick` | `false` | Emit `closeTabWithDoubleClick` when a tab is double-clicked |
| `fullWidth` | `false` | Stretch the tabs to fill the strip |

| Output | Emits when |
| --- | --- |
| `tabSelected` | A tab is selected |
| `closeTabButton` | A close button is clicked (needs `hasCloseableEmit`) |
| `addTabButtonClick` | The + button is clicked |
| `tabNameChanged` | A tab is renamed |
| `closeTabWithDoubleClick` | A tab is double-clicked (needs `closeWithDoubleClick`) |
| `iconClick` | A tab's icon is clicked |

## Building from source

```bash
ng build browser-tabs          # output in dist/browser-tabs
cd dist/browser-tabs && npm publish   # scoped package, published as public
```

## License

MIT. See [LICENSE](LICENSE).
