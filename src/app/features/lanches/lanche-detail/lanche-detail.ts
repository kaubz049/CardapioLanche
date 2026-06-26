import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Lanche } from '../../../core/models/lanche.model';
import { LancheApi } from '../../../core/services/lanche-api';
import { MoedaBrPipe } from '../../../shared/pipes/moeda-br.pipe';

@Component({
  selector: 'app-lanche-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MoedaBrPipe],
  templateUrl: './lanche-detail.html',
  styleUrl: './lanche-detail.css',
})
export class LancheDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private lancheApiService = inject(LancheApi);

  lanche?: Lanche;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loading = true;
      this.lancheApiService.getById(Number(id)).subscribe({
        next: (data) => {
          this.lanche = data;
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Lanche não encontrado no Firebase.';
          this.loading = false;
        }
      });
    }
  }
}
