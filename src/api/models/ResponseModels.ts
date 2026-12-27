export interface MessageResponse { responseCode?: number; message?: string }
export interface Product { id: number; name: string; price: string; brand: string; category: { usertype: { usertype: string }; category: string } }
export interface ProductsResponse { responseCode: number; products: Product[] }
export interface BrandsResponse { responseCode: number; brands: Array<{ id: number; brand: string }> }
