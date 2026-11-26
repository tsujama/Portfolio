import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';

/** Global configuration of the application (router, error listeners). */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Scrolls to anchors like "#about" and starts new pages at the top again
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Makes a second click on the same menu item scroll there again
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
  ],
};
