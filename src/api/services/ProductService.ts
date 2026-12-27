import { APIClient } from '../clients/APIClient';
import { APIEndpoints } from '../endpoints/APIEndpoints';
import { BrandsResponse, ProductsResponse } from '../models/ResponseModels';

export class ProductService {
  constructor(private readonly client: APIClient) {}
  getAllProducts() {
    return this.client.requestTyped<ProductsResponse>({ method: 'GET', path: APIEndpoints.products });
  }
  getAllBrands() {
    return this.client.requestTyped<BrandsResponse>({ method: 'GET', path: APIEndpoints.brands });
  }
  searchProduct(searchProduct?: string) {
    return this.client.requestTyped<ProductsResponse>({
      method: 'POST',
      path: APIEndpoints.searchProduct,
      form: searchProduct ? { search_product: searchProduct } : undefined,
    });
  }
}
