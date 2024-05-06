import { Routes } from '@angular/router';
// AHORTA VAMOS A DEFINIR NUESTRAS RUTAS
// El orden de las rutas influye

/**
 * loadComponent: ()=> import('./features/products/products.component') esto
 * me devuelve una promesa y para no hacer la promesa lo que hacemos
 * es hacer por default en la exportacion del componente
 * asi queda: export default class ProductsComponent {}
 */
const routes: Routes = [
    {path:'',
     loadComponent: ()=> import('./products.component')
    },
    {path:':id',
     loadComponent: ()=> import('./details/details.component')
    }
];

export default routes;

