// Como solo lo vamos a usar en este modelo no es necesario exportar el rating
interface Rating{
    rate: number;
    count: number;
}

export interface Product{
    id: number;
    title: string;
    price: number;
    category: string;
    description: string;
    image: string;

    // PROPIEDADES EXTRAS
    rating: Rating;
    quantity: number;
    subTotal: number;

}