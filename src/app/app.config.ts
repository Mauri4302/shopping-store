import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // VAMOS A CREAR NUESTRO PROPIO PROVEEDOR DE SERVICIO
    provideHttpClient(withFetch())
  ]
};
