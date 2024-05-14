import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Product } from '@shared/models/product.interface';
export interface CartStore{
    // ESTA SERA NUESTRA LISTA DE PRODUCTOS EN EL CARRITO
    products: Product[]

    // ESTE SERA EL TOTAL DE LA COMPRA DE LOS PRODUCTOS QUE ESTAN EN EL CARRITO
    totalAmount: number;
    // ESTO ES PARA VER EN EL ICONO EL TOTAL DE PRODUCTOS QUE TIENE EL CLIENTE
    productsCount: number;
}

// esta constante sera lo que se cargara por default en caso que el cliente no tenga nada
const initialState: CartStore = {
    products: [],
    totalAmount: 0,
    productsCount: 0,
}

export const CartStore = signalStore(

    {providedIn: 'root'},
    withState(initialState),
    // ESTE METODO NOS VA AYUDAR A RECALCULAR LOS VALORES EN CASO QUE UNA SIGANL CAMBIE
    withComputed(({products})=>({
        productsCount: computed(()=> calculateProductCount(products())),
        totalAmount: computed(()=> calculateTotalAmount(products()))

    })),
    // aca vamos a crear varios metodos uno para añadir al carrito, otro para vaciar el carrito, otro para eliminar un producto del carrtito
    withMethods(({products, ...store})=>({
        addToCart(product: Product){
            // VAMOS A CORREGIR QUE CUANDO SE AGREGUE EL MISMO PRODUCTO NO SE DUPLIQUE SINO QUE SE SUME AL PRODUCTO EXISTENTE
            const isProductInCart = products().find((item:Product)=> item.id === product.id);
            if (isProductInCart) {
                isProductInCart.quantity++;
                isProductInCart.subTotal = isProductInCart.quantity * isProductInCart.price;
                patchState(store, {products:[...products()]});
            }else{

                // UTILIZAMOS UN SPREAD OPERATOR  DONDE RECIBIMOS LOS PRODUCTO Y AGREGAMOS EL NUEVO
                patchState(store, {products:[...products(), product]});
            }
        },
        removeFromCart(id:number){
            const updateProduct = products().filter(product => product.id !== id);
            // Actualimos los productos
            patchState(store, {products: updateProduct});
        },
        clearCart(){
            // AGARRAMOS EL STORE Y LO SETEAMOS PARA VOLVER LOS VALORES COMO ESTABAN
            patchState(store, initialState)
        }
    })),

    );
    function calculateTotalAmount(products:Product[]): number {
        return products.reduce((acc, product)=> acc+product.price * product.quantity, 0);
    }
    function calculateProductCount(products: Product[]): number {
        return products.reduce((acc, product)=> acc + product.quantity, 0);
    }