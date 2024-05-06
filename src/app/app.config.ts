import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

// Vamos a utilizar la nueva forma de leer el id de la url en la nueva version
// pasando al provideRouter withComponentInputBinding()
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    // VAMOS A CREAR NUESTRO PROPIO PROVEEDOR DE SERVICIO
    provideHttpClient(withFetch())
  ]
};
