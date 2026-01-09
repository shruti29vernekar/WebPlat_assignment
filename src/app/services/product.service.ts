import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

    private API = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  getProducts(limit: number, skip: number): Observable<any> {
    return this.http.get<any>(`${this.API}?limit=${limit}&skip=${skip}`);
  }
}
