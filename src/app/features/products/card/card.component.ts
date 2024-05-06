import { CurrencyPipe, SlicePipe } from '@angular/common';
import { Component, EventEmitter, input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@shared/models/product.interface';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CurrencyPipe, SlicePipe, RouterLink],
// templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  template:`
  <div
      class="p-4 mt-2 mb-6 overflow-hidden rounded-b-lg shadow-none hover:shadow-xl"
    >
      <a
        class="relative block h-48 overflow-hidden rounded"
        [routerLink]="['/products', product().id]"
      >
        <img
          class="w-full transition duration-500 transform hover:scale-105"
          src="{{ product().image }}"
          alt="{{ product().title }}"
        />
      </a>

      <div class="mt-4">
        <h3 class="mb-1 text-xs tracking-widest text-gray-500 title-font">
        
        </h3>
        <h2 class="py-4 text-lg font-medium text-gray-900 title-font">
          <a [routerLink]="['/products', product().id]"
            >
          </a>
        </h2>
        <div class="flex items-center justify-between mt-1">
          <p class="text-2xl font-bold text-orange-500">
            {{ product().price | currency }}
          </p>
          <button (click)="onAddToCart()"
            
            class="px-2 py-1 text-white bg-orange-500 rounded hover:bg-orange-700"
          >
             {{ 'Agregar' | slice: 0 : 30 }}
          </button>
        </div>
      </div>
    </div>
  `
})
export class CardComponent {

  product = input.required<Product>();
  // vamos a usar un decorador para escuchar un evento
  // 
  @Output() addToCartEvent = new EventEmitter<Product>();
  onAddToCart(): void{
    // Aca vamos a emitir el evento que al final la variable product es un signal.
    this.addToCartEvent.emit(this.product());
  }

}
