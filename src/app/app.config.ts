import {  ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideKeycloak } from 'keycloak-angular';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {  provideHttpClient, withFetch, } from '@angular/common/http';
import { keycloakConfig } from './init/keycloak.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(withFetch(),
    //  withInterceptors([
    //     includeBearerTokenInterceptor,
    //   ])
    ),
      // keycloak
    provideKeycloak(keycloakConfig),
  ],
};
