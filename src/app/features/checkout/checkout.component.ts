import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartStore } from '@shared/store/shopping-cart.store';
import { CheckoutService } from './services/checkout.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export default class CheckoutComponent {
  // INYECTAMOS EL CARTSTORE PARA PODER ACCEDER A TODOS SUS METODOS Y ELEMENTOS
  cartStore = inject(CartStore);
  private readonly _checkoutSvc = inject(CheckoutService)

  // Metodos uno para procesar el pago y otro para remover un producto del carrito
  onProceedToPay(): void {
    this._checkoutSvc.onProceedToPay();
  }
  removeItem(id:number): void {
    this.cartStore.removeFromCart(id);
  }

  clearAll(): void {
    this.cartStore.clearCart();
  }
}
