import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Lanche } from '../../../core/models/lanche.model';
import { LancheLocal } from '../../../core/services/lanche-local';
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
  private lancheLocalService = inject(LancheLocal);
  private router = inject(Router);

  lanches: Lanche[] = [];
  lanchesFiltrados: Lanche[] = [];
  
  filtroNome: string = '';
  filtroCategoria: string = '';

  ngOnInit(): void {
    this.loadLanches();
  }

  loadLanches(): void {
    this.lanches = this.lancheLocalService.getAll();
    this.aplicarFiltros();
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
      this.lancheLocalService.delete(id);
      this.loadLanches();
    }
  }
}
