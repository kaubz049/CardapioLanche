import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LancheApi } from '../../../core/services/lanche-api';

@Component({
  selector: 'app-lanche-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lanche-form.html',
  styleUrl: './lanche-form.css',
})
export class LancheForm implements OnInit {
  private fb = inject(FormBuilder);
  private lancheApiService = inject(LancheApi);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editingId: number | null = null;
  loading = false;
  errorMessage = '';

  form = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    ingredientes: ['', [Validators.required, Validators.minLength(10)]],
    categoria: ['', [Validators.required]],
    preco: [0, [Validators.required, Validators.min(0.01)]],
    imagemUrl: ['', [Validators.required]],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) {
      this.editingId = Number(id);
      this.loading = true;
      this.lancheApiService.getById(this.editingId).subscribe({
        next: (lanche) => {
          this.form.patchValue({
            nome: lanche.nome,
            ingredientes: lanche.ingredientes,
            categoria: lanche.categoria,
            preco: lanche.preco,
            imagemUrl: lanche.imagemUrl,
          });
          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Erro ao carregar dados do lanche.';
          this.loading = false;
        }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.loading = true;
    const formValue = this.form.getRawValue();
    const lancheData = {
      id: this.editingId || Date.now(),
      ...formValue
    };

    const request = this.editingId !== null 
      ? this.lancheApiService.update(lancheData)
      : this.lancheApiService.add(lancheData);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/lanches']);
      },
      error: () => {
        this.errorMessage = 'Erro ao salvar no Firebase.';
        this.loading = false;
      }
    });
  }
}
