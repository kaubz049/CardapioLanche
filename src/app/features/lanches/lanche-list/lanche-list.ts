import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Lanche } from '../../../core/models/lanche.model';
import { LancheApi } from '../../../core/services/lanche-api';
import { MoedaBrPipe } from '../../../shared/pipes/moeda-br.pipe';
import { DestaqueDirective } from '../../../shared/directives/destaque.directive';

@Component({
  selector: 'app-lanche-list',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, MoedaBrPipe, DestaqueDirective],
  templateUrl: './lanche-list.html',
  styleUrl: './lanche-list.css',
})
export class LancheList implements OnInit {
  private lancheApiService = inject(LancheApi);
  private router = inject(Router);

  lanches: Lanche[] = [];
  lanchesFiltrados: Lanche[] = [];
  
  filtroNome: string = '';
  filtroCategoria: string = '';
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadLanches();
  }

  loadLanches(): void {
    this.loading = true;
    this.errorMessage = '';
    this.lancheApiService.getAll().subscribe({
      next: (data) => {
        this.lanches = data;
        this.aplicarFiltros();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erro ao carregar o cardápio do Firebase.';
        this.loading = false;
      }
    });
  }

  aplicarFiltros(): void {
    this.lanchesFiltrados = this.lanches.filter(lanche => {
      const matchNome = lanche.nome.toLowerCase().includes(this.filtroNome.toLowerCase());
      const matchCategoria = this.filtroCategoria === '' || lanche.categoria === this.filtroCategoria;
      return matchNome && matchCategoria;
    });
  }

  detail(id: number): void {
    this.router.navigate(['/lanches', id]);
  }

  edit(id: number): void {
    this.router.navigate(['/cadastrar-lanche'], {
      queryParams: { id },
    });
  }

  remove(id: number): void {
    if (confirm('Deseja realmente excluir este lanche?')) {
      this.lancheApiService.delete(id).subscribe({
        next: () => {
          this.loadLanches();
        },
        error: () => {
          alert('Erro ao excluir o lanche no Firebase.');
        }
      });
    }
  }
}
