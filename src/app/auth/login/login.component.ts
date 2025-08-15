import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  error = '';
  role: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    this.route.queryParams.subscribe(params => {
      this.role = params['role'] || null;
    });
  }

  onSubmit() {
    debugger;
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = '';
      // Print role in console after login
      console.log('Logged in as', this.role);
      // Simulate login success
      localStorage.setItem('token', 'dummy-token');
      this.router.navigate(['/cmrpages']);
    }
  }
}
