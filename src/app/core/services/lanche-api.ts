import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Lanche } from '../models/lanche.model';

@Injectable({
  providedIn: 'root',
})
export class LancheApi {
  private http = inject(HttpClient);
  private apiUrl = "http://localhost:3000/lanches";

  getAll(): Observable<Lanche[]> {
    return this.http.get<Lanche[]>(this.apiUrl);
  }
}
