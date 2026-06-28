import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Usuario } from '../models/usuario.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private apiUrl = 'https://cardapiolanches-11e5e-default-rtdb.firebaseio.com/usuarios';
  private sufix = '.json';

  private usuarioLogadoSubject = new BehaviorSubject<Usuario | null>(null);
  usuarioLogado$ = this.usuarioLogadoSubject.asObservable();

  constructor() {
    const userJson = localStorage.getItem('usuarioLogado');
    if (userJson) {
      this.usuarioLogadoSubject.next(JSON.parse(userJson));
    }
  }

  login(email: string, senha: string): Observable<boolean> {
    return this.http.get<{ [key: string]: Usuario }>(this.apiUrl + this.sufix).pipe(
      map((response) => {
        for (const key in response) {
          const user = response[key];
          if (user.email === email && user.senha === senha) {
            const usuarioSemSenha = { ...user, id: key };
            delete usuarioSemSenha.senha;
            
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioSemSenha));
            this.usuarioLogadoSubject.next(usuarioSemSenha);
            return true;
          }
        }
        return false;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('usuarioLogado');
    this.usuarioLogadoSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.usuarioLogadoSubject.value !== null;
  }

  getUsuarioLogado(): Usuario | null {
    return this.usuarioLogadoSubject.value;
  }

  // Métodos para o CRUD de Usuários (Requisito da Release 3)
  getAll(): Observable<Usuario[]> {
    return this.http.get<{ [key: string]: Usuario }>(this.apiUrl + this.sufix).pipe(
      map((response) => {
        const usuarios: Usuario[] = [];
        for (const key in response) {
          usuarios.push({ ...response[key], id: key });
        }
        return usuarios;
      })
    );
  }

  getById(id: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}${this.sufix}`);
  }

  add(usuario: Usuario): Observable<any> {
    return this.http.post(this.apiUrl + this.sufix, usuario);
  }

  update(id: string, usuario: Usuario): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}${this.sufix}`, usuario);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}${this.sufix}`);
  }
}
