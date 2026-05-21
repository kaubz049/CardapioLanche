import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LancheLocal } from '../../../core/services/lanche-local';

@Component({
  selector: 'app-lanche-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lanche-form.html',
  styleUrl: './lanche-form.css',
})
export class LancheForm implements OnInit {
  private fb = inject(FormBuilder);
  private lancheLocalService = inject(LancheLocal);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editingId: number | null = null;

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
      const lanche = this.lancheLocalService.getById(this.editingId);
      if (lanche) {
        this.form.patchValue({
          nome: lanche.nome,
          ingredientes: lanche.ingredientes,
          categoria: lanche.categoria,
          preco: lanche.preco,
          imagemUrl: lanche.imagemUrl,
        });
      }
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const formValue = this.form.getRawValue();
    if (this.editingId !== null) {
      this.lancheLocalService.update({
        id: this.editingId,
        nome: formValue.nome,
        ingredientes: formValue.ingredientes,
        categoria: formValue.categoria,
        preco: formValue.preco,
        imagemUrl: formValue.imagemUrl,
      });
    } else {
      this.lancheLocalService.add({
        id: Date.now(),
        nome: formValue.nome,
        ingredientes: formValue.ingredientes,
        categoria: formValue.categoria,
        preco: formValue.preco,
        imagemUrl: formValue.imagemUrl,
      });
    }

    this.router.navigate(['/lanches']);
  }
}
