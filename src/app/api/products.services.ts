import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { environment } from "@envs/environment";
import { Product } from "@shared/models/product.interface";
import { tap } from "rxjs";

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

    // NECESITAMOS EL CONSTRUCTOR PARA EJECUTAR NUESTROS SERVICIOS
    constructor(){
        this.getProducts();
    }
    // AHORA VAMOS A COMENZAR A CREAR NUESTROS METODOS

    public getProducts(): void{
        this._http.get<Product[]>(`${this._endPoint}/products/?sort=desc`)
        .pipe(
            tap((data:Product[]) => this.products.set(data)))
        .subscribe()
    }
    
    // public getProducts(): void{
    //     this._http.get<any[]>(`${this._endPoint}`)
    //     .pipe(
    //         tap((data:any[]) => this.products.set(data)))
    //     .subscribe()
    // }

    public getProductById(id: number){
       return  this._http.get<Product[]>(`${this._endPoint}/products/${id}`);
    }

}