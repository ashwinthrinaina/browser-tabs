import { NgModule } from '@angular/core';
import { TabsFullComponent } from './tabs-full.component';
import { TabComponent } from './components/tab/tab.component';
import { TabContentDirective } from './directives/tab-content.directive';

/**
 * Convenience module. The components are standalone, so you can also import
 * `TabsFullComponent`, `TabComponent` and `TabContentDirective` directly.
 */
@NgModule({
  imports: [TabsFullComponent, TabComponent, TabContentDirective],
  exports: [TabsFullComponent, TabComponent, TabContentDirective],
})
export class TabsFullModule {}
