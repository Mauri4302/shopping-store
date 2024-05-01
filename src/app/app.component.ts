import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsService } from './api/products.services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // ACA VAMOS A CREAR LA INJECCION DE DEPENDENCIA PARA COMENZAR A CARGAR LOS PRODUCTOS
  private readonly productSvc = inject(ProductsService);
  // Como ahora se usa signal entonces que de la siguiente manera.

  products = this.productSvc.products;
}
