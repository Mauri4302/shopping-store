import { HttpClient } from "@angular/common/http";
import { EnvironmentInjector, inject, Injectable, runInInjectionContext, signal } from "@angular/core";
import { environment } from "@envs/environment";
import { Product } from "@shared/models/product.interface";
import { map, tap } from "rxjs";
import { toSignal } from '@angular/core/rxjs-interop';

// Como es un servicio tiene que ser injectable
@Injectable({providedIn:'root'})

export class ProductsService{
// AQUI IRAN LOS METODOS QUE COMSUMIRAN LA API
// getProducts
// getProductById
// VAMOS A UTILIZAR signal que reemplaza el state
    public products = signal<Product[]>([]);
    // AHORA NOS VAMOS A CONECTAR A NUESTRA API

    private readonly _http = inject(HttpClient);
    // AHORA NECESITAMOS EL ENDPOINT QUE NECESITAMOS CONSULTAR
    private readonly _endPoint = environment.apiURL;

    // Vamos a crear un variable que nos permitira obtener el contexto y solo sera de lectura
    private readonly _injector = inject(EnvironmentInjector);

    // NECESITAMOS EL CONSTRUCTOR PARA EJECUTAR NUESTROS SERVICIOS
    constructor(){
        this.getProducts();
    }
    // AHORA VAMOS A COMENZAR A CREAR NUESTROS METODOS

    // public getProducts(): void{
    //     this._http.get<Product[]>(`${this._endPoint}/products/?sort=desc`)
    //     .pipe(
    //         tap((data:Product[]) => this.products.set(data)))
    //     .subscribe()
    // }

    // METODO MODIFICADO PARA QUE FUNCIONE COMO INTERMEDIARIO PARA CAPTURAR LA CANTIDAD

    public getProducts(): void{
        this._http.get<Product[]>(`${this._endPoint}/products/?sort=desc`)
        .pipe(
            map((products: Product[])=> products.map((product:Product)=> ({...product, quantity:1}))),
            tap((products:Product[]) => this.products.set(products)))
        .subscribe()
    }
    
    // public getProducts(): void{
    //     this._http.get<any[]>(`${this._endPoint}`)
    //     .pipe(
    //         tap((data:any[]) => this.products.set(data)))
    //     .subscribe()
    // }

    // Este metodo devuelve un observable pero ahora ocupamos que nos devuelva un signal
    // public getProductById(id: number){
    //    return  this._http.get<Product[]>(`${this._endPoint}/products/${id}`);
    // }
    
    // Este es le metodo refactorizado
    public getProductById(id: number){
    //    const product$ = this._http.get<Product>(`${this._endPoint}/products/${id}`);
    //    return toSignal(product$);
        // Aca vamos hacer la injeccion del contexto
        // Vamos a devolver implicitamente el signal
      return  runInInjectionContext(this._injector, ()=> 
      toSignal<Product>(this._http.get<Product>(`${this._endPoint}/products/${id}`))
      );
    }

}