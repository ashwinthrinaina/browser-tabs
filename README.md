# Browser tab Component

Built with [Angular](https://angular.dev) 22 and Angular Material 22 (Material 3). Tests run on [Vitest](https://vitest.dev).

I greatly appreciate your support and hope you find the component useful. Feel free to check it out and provide any additional feedback you may have. 🚀

# Tabs Component for Angular

This is an Angular component that provides a tabbed interface for your web application. It allows you to create tabs, switch between them, and perform various tab-related actions. It is inspired by the design of modern web browsers and offers a variety of features, including drag-and-drop, tab closing, tab editing, and more.

## Features of the Tabs Component

- Design similar to modern web browsers.
- Customizable appearance and behavior.
- Drag-and-drop functionality to reorder tabs.
- Option to close tabs individually.
- Possibility to edit tab names directly.
- Support for dynamic tabs that can be added at runtime.
- Visual indicator of the active tab for a better user experience.
- Full customization through multiple configuration options.
- **Scrollable Tabs**: Supports both scrollable and non-scrollable tab lists.
- **Tab Content**: Each tab can have its own content, which can be customized.
- **Tab Events**: You can listen to tab events such as tabAdded, tabRemoved, tabSelected, etc.

## Requirements

- Node.js `^22.22.3`, `^24.15.0` or `>=26` (required by Angular 22)
- npm

## Getting started

```bash
npm install
npm start          # dev server at http://localhost:4200
```

| Command | Description |
| --- | --- |
| `npm start` | Start the dev server (`ng serve`) |
| `npm run build` | Production build into `dist/tabs-component` |
| `npm run watch` | Development build in watch mode |
| `npm test` | Run the unit tests once with Vitest (`ng test`) |

## Testing

Unit tests use Vitest through Angular's `@angular/build:unit-test` builder, with jsdom as the DOM environment, so no browser is needed. Spec files are `src/**/*.spec.ts` and use Vitest's globals (`describe`, `it`, `expect`).

```bash
npm test                   # run all tests
npx ng test --watch        # re-run on file changes
```

Components that contain `app-tabs-full` need a router in tests, because the tabs component injects `ActivatedRoute`:

```ts
TestBed.configureTestingModule({
  imports: [AppComponent],
  providers: [provideRouter([])],
});
```

## Theming

The component has no theme settings of its own. It reads the Material 3 system tokens (`--mat-sys-*`) that `mat.theme` defines in the host app, so it follows that app's palette and light/dark mode automatically. If no Material 3 theme is loaded, it falls back to a neutral light palette.

The palette swatches and light/dark toggle in the demo come from `src/app/theme.service.ts`. That service is only part of the demo app; it isn't included in the published package.

## Using the component

The component is the `@ashwinthrinaina/browser-tabs` library in `projects/browser-tabs`; its npm README is `projects/browser-tabs/README.md`. Build it with `ng build browser-tabs` (output in `dist/browser-tabs`). The demo app imports it from `'@ashwinthrinaina/browser-tabs'`, which `tsconfig.json` maps to the library source.

Import `TabsFullModule` into a standalone component (or NgModule). Templates use Angular's built-in control flow (`@for`, `@if`).

## Example of use

```html
<section class="gris-background">
  <app-tabs-full
    (tabSelected)="tabSelected($event)"
    (closeTabButton)="closeTabSelected($event)"
    (addTabButtonClick)="newDynamicTab()"
    [tabIndicator]="true"
    [tabIndicatorPosition]="'top'"
    [isNameEditable]="true"
    [hasCloseableEmit]="true"
    [allCloseable]="true"
  >
    @for (tab of staticTabs; track tab) {
      <app-tab [tabTitle]="tab.title" [closeable]="true" [code]="tab.code">
        @if (tab.template) {
          <ng-container
            [ngTemplateOutlet]="tab.template"
            [ngTemplateOutletContext]="{ data: tab.data }"
          ></ng-container>
        } @else {
          <app-test [(testTitle)]="tab.title" [componentCode]="tab.code">
            <mat-card style="height: 300px"><input type="text" /></mat-card>
          </app-test>
        }
      </app-tab>
    }
  </app-tabs-full>
</section>

<ng-template #newTab let-data="data">
  <app-test [(testTitle)]="data.tabTitle" [componentCode]="data.code">
    <mat-card style="height: 300px"><input type="text" /></mat-card>
  </app-test>
</ng-template>
```

#### Properties

- `darkMode`: Enables dark mode for the tabs component. (Default: `false`)
- `isDraggable`: Enables the ability to drag and drop tabs. (Default: `true`)
- `hasCloseableEmit`: Indicates whether to notify the parent component when closing a tab. (Default: `false`)
- `showAddTabButton`: Shows or hides the button to add new tabs. (Default: `true`)
- `isScrollable`: Enables lateral scrolling of tabs when there are too many to display. (Default: `true`)
- `scrollUnit`: Defines the amount of scrolling when pressing the lateral arrows in scrollable mode. (Default: `200`)
- `tabIndicator`: Indicates whether to show a visual indicator for the active tab. (Default: `false`)
- `tabIndicatorColor`: Color of the active tab indicator. (Default: `'var(--main-color)'`)
- `tabIndicatorPosition`: Position of the active tab indicator (`'top'` or `'bottom'`). (Default: `'top'`)
- `isNameEditable`: Indicates whether tab names can be edited. (Default: `true`)
- `allCloseable`: Indicates whether all tabs can be closed. (Default: `false`)
- `dragDropDisabled`: Disables the drag and drop tabs functionality. (Default: `false`)
- `tabNameChanged`: Emits when a tab name is changed.
- `closeTabButton`: Emits when closing a tab.
- `tabSelected`: Emits when a tab is selected.
- `addTabButtonClick`: Emits when clicking the add tab button.
- ...
## License

MIT. See [LICENSE](LICENSE).
