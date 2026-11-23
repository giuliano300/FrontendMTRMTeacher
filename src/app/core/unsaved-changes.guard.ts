import { CanDeactivateFn, Routes } from '@angular/router';
import { confirmEditorNavigation } from './editor-panel';

export const unsavedChangesGuard: CanDeactivateFn<unknown> = () => confirmEditorNavigation();

export function protectEditorRoutes(routes: Routes): Routes {
  return routes.map(route => ({
    ...route,
    ...(route.component || route.loadComponent ? { canDeactivate: [...(route.canDeactivate ?? []), unsavedChangesGuard] } : {}),
    ...(route.children ? { children: protectEditorRoutes(route.children) } : {})
  }));
}
