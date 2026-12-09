import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot
} from '@angular/router';

import {
  unsavedChangesGuard,
  CanLeaveComponent
} from './unsaved-changes-guard';

describe('unsavedChangesGuard', () => {

  it('should allow navigation', () => {

    const component: CanLeaveComponent = {

      canDeactivate: () => true

    };

    const result = unsavedChangesGuard(
      component,
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot,
      {} as RouterStateSnapshot
    );

    expect(result).toBe(true);

  });

  it('should prevent navigation', () => {

    const component: CanLeaveComponent = {

      canDeactivate: () => false

    };

    const result = unsavedChangesGuard(
      component,
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot,
      {} as RouterStateSnapshot
    );

    expect(result).toBe(false);

  });

    it('should allow asynchronous navigation', async () => {

    const component: CanLeaveComponent = {

      canDeactivate: () => Promise.resolve(true)

    };

    const result = unsavedChangesGuard(
      component,
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot,
      {} as RouterStateSnapshot
    );

    expect(await result).toBe(true);

  });


  it('should prevent asynchronous navigation', async () => {

    const component: CanLeaveComponent = {

      canDeactivate: () => Promise.resolve(false)

    };

    const result = unsavedChangesGuard(
      component,
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot,
      {} as RouterStateSnapshot
    );

    expect(await result).toBe(false);

  });
});
