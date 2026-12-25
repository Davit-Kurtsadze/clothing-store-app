import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      Object.values(this.loginForm.controls).forEach(control => control.markAsTouched());
      return;
    }

    const { email, password, rememberMe } = this.loginForm.value;
    this.loading = true;
    this.errorMessage = '';

    this.auth.login(email, password, rememberMe).subscribe({
      next: () => this.router.navigate(['/home']),
      error: err => {
        this.loading = false;
        this.errorMessage =
          err.error?.errors?.email?.[0] ??
          err.error?.message ??
          'სერვერთან დაკავშირება ვერ მოხერხდა';
      }
    });
  }
}