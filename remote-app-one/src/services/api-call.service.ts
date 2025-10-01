import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiCallService {
  
  http = inject(HttpClient);

  getProductDeatilsById(id: number): Observable<any> {
    return this.http.get<any>(`https://fakestoreapi.com/products/${id}`);
  }

  getUsersData(): Observable<any> {
    return this.http.get<any>(`http://localhost:4200/data.json`);
  }
}
