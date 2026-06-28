import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.css',
})
export class UsuarioForm implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editingId: string | null = null;
  loading = false;

  form = this.fb.nonNullable.group({
    nome: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    perfil: ['USUARIO' as 'ADMIN' | 'USUARIO', [Validators.required]],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) {
      this.editingId = id;
      this.authService.getById(id).subscribe((user) => {
        this.form.patchValue(user);
        // Ao editar, a senha pode ser opcional ou tratada separadamente
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const userData = this.form.getRawValue();

    const request = this.editingId 
      ? this.authService.update(this.editingId, userData)
      : this.authService.add(userData);

    request.subscribe({
      next: () => {
        this.router.navigate(['/usuarios']);
      },
      error: () => {
        alert('Erro ao salvar usuário.');
        this.loading = false;
      }
    });
  }
}
