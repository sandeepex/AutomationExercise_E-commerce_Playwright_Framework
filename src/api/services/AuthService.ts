import { APIClient } from '../clients/APIClient';
import { APIEndpoints } from '../endpoints/APIEndpoints';
import { LoginRequest, AccountRequest } from '../models/RequestModels';
import { MessageResponse } from '../models/ResponseModels';

export class AuthService {
  constructor(private readonly client: APIClient) {}
  verifyLogin(request: LoginRequest) {
    const form: Record<string, string> = { password: request.password };
    if (request.email) form.email = request.email;
    return this.client.requestTyped<MessageResponse>({
      method: 'POST',
      path: APIEndpoints.verifyLogin,
      form,
    });
  }
  createAccount(request: AccountRequest) {
    return this.client.requestTyped<MessageResponse>({
      method: 'POST',
      path: APIEndpoints.createAccount,
      form: Object.fromEntries(Object.entries(request).map(([key, value]) => [key, String(value)])),
    });
  }
  updateAccount(request: AccountRequest) {
    return this.client.requestTyped<MessageResponse>({
      method: 'PUT',
      path: APIEndpoints.updateAccount,
      form: Object.fromEntries(Object.entries(request).map(([key, value]) => [key, String(value)])),
    });
  }
  deleteAccount(email: string, password: string) {
    return this.client.requestTyped<MessageResponse>({
      method: 'DELETE',
      path: APIEndpoints.deleteAccount,
      form: { email, password },
    });
  }
  getUserDetail(email: string) {
    return this.client.requestTyped<Record<string, unknown>>({
      method: 'GET',
      path: APIEndpoints.getUserDetail,
      query: { email },
    });
  }
}
