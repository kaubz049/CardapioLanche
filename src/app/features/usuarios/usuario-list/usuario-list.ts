import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Usuario } from '../../../core/models/usuario.model';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './usuario-list.html',
  styleUrl: './usuario-list.css',
})
export class UsuarioList implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  usuarios: Usuario[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadUsuarios();
  }

  loadUsuarios(): void {
    this.loading = true;
    this.authService.getAll().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.loading = false;
      },
      error: () => {
        alert('Erro ao carregar usuários.');
        this.loading = false;
      }
    });
  }

  edit(id: string): void {
    this.router.navigate(['/cadastrar-usuario'], { queryParams: { id } });
  }

  remove(id: string): void {
    if (confirm('Deseja realmente excluir este usuário?')) {
      this.authService.delete(id).subscribe({
        next: () => this.loadUsuarios(),
        error: () => alert('Erro ao excluir usuário.')
      });
    }
  }
}
