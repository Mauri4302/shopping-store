import { Routes } from '@angular/router';
// AHORTA VAMOS A DEFINIR NUESTRAS RUTAS
// El orden de las rutas influye

/**
 * loadComponent: ()=> import('./features/products/products.component') esto
 * me devuelve una promesa y para no hacer la promesa lo que hacemos
 * es hacer por default en la exportacion del componente
 * asi queda: export default class ProductsComponent {}
 */
// export const routes: Routes = [
//     {path:'products',
//      loadComponent: ()=> import('./features/products/products.component')
//     },
//     {path:'products-details/:id',
//      loadComponent: ()=> import('./features/products/details/details.component')
//     },
//     {path:'checkout',
//      loadComponent: ()=> import('./features/checkout/checkout.component')
//     },
//     {path:'', redirectTo:'products', pathMatch:'full'},
//     {path:'**', redirectTo:'products', pathMatch:'full'}
// ];


export const routes: Routes = [
    {path:'products',
     loadChildren: () => import('./features/products/products.route')
    },
    {path:'checkout',
     loadComponent: ()=> import('./features/checkout/checkout.component')
    },
    {path:'', redirectTo:'products', pathMatch:'full'},
    {path:'**', redirectTo:'products', pathMatch:'full'}
];