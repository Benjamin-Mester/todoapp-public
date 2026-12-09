import { CanDeactivateFn } from '@angular/router';

export interface CanLeaveComponent {

  canDeactivate(): boolean | Promise<boolean>;

}

export const unsavedChangesGuard:
  CanDeactivateFn<CanLeaveComponent> = (component) => {

    return component.canDeactivate();

};
