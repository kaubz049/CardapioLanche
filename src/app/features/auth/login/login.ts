import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = '';
  loading = false;

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const { email, senha } = this.form.getRawValue();

    this.authService.login(email, senha).subscribe({
      next: (success) => {
        if (success) {
          this.router.navigate(['/lanches']);
        } else {
          this.errorMessage = 'E-mail ou senha inválidos.';
        }
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Erro ao conectar com o servidor.';
        this.loading = false;
      }
    });
  }
}
