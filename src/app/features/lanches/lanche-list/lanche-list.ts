import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Lanche } from '../../../core/models/lanche.model';
import { LancheApi } from '../../../core/services/lanche-api';
import { LancheLocal } from '../../../core/services/lanche-local';

@Component({
  selector: 'app-lanche-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './lanche-list.html',
  styleUrl: './lanche-list.css',
})
export class LancheList implements OnInit {
  private lancheApiService = inject(LancheApi);
  private lancheLocalService = inject(LancheLocal);
  private router = inject(Router);

  lanches: Lanche[] = [];
  ngOnInit(): void {
    this.loadLanches();
  }

  loadLanches(): void {
    this.lancheApiService.getAll().subscribe({
      next: (response) => {
        this.lanches = response;
      },
      error: (error) => {
        console.error('Erro ao buscar lanches da API, tentando local...', error);
        this.lanches = this.lancheLocalService.getAll();
      },
    });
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
