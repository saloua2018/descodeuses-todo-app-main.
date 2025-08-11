import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.errorMsg = '';
    const credentials = this.loginForm.value;

    this.authService.login(credentials).subscribe({
      next: (res) => {
        // on laisse AuthService gérer la session (token)
        this.authService.setSession(res.token);

        // (optionnel) si tu veux garder le username séparément:
        // sessionStorage.setItem('username', credentials.username);

        // redirection après login
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        console.error('Erreur de connexion', err);
        this.errorMsg = 'Identifiants incorrects.';
        this.loading = false;
      },
      complete: () => (this.loading = false),
    });
  }
}
