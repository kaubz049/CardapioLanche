import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Lanche } from '../models/lanche.model';

@Injectable({
  providedIn: 'root',
})
export class LancheApi {
  private http = inject(HttpClient);
  
  // URL base do Firebase (o usuário deve substituir pela sua própria URL)
  private apiUrl = 'https://cardapiolanches-11e5e-default-rtdb.firebaseio.com/lanches';
  private sufix = '.json';

  getAll(): Observable<Lanche[]> {
    return this.http.get<{ [key: string]: Lanche }>(this.apiUrl + this.sufix).pipe(
      map((response) => {
        const lanches: Lanche[] = [];
        for (const key in response) {
          if (response.hasOwnProperty(key)) {
            lanches.push({ ...response[key], id: Number(key) || Date.now() });
          }
        }
        return lanches;
      })
    );
  }

  getById(id: number): Observable<Lanche> {
    return this.getAll().pipe(
      map((lanches) => {
        const lanche = lanches.find((l) => l.id === id);
        if (!lanche) {
          throw new Error('Lanche não encontrado');
        }
        return lanche;
      })
    );
  }

  add(lanche: Lanche): Observable<any> {
    return this.http.post(this.apiUrl + this.sufix, lanche);
  }

  update(lanche: Lanche): Observable<any> {
    // No Firebase REST, para atualizar um item específico em uma lista sem IDs de chave, 
    // geralmente precisaríamos da chave gerada pelo Firebase. 
    // Seguindo o modelo simplificado, vamos filtrar e atualizar.
    return this.http.put(`${this.apiUrl}/${lanche.id}${this.sufix}`, lanche);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}${this.sufix}`);
  }
}
