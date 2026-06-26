import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Lanche } from '../../../core/models/lanche.model';
import { LancheLocal } from '../../../core/services/lanche-local';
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
  private lancheLocalService = inject(LancheLocal);

  lanche?: Lanche;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.lanche = this.lancheLocalService.getById(Number(id));
    }
  }
}
