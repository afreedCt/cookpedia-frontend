import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]*')]],
    });
  }

  handleLogin() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      // console.log(email,password)

      this.api.loginAPI({ email, password }).subscribe({
        next: (res: any) => {
          // console.log('res', res);
          sessionStorage.setItem('token', res.token);
          sessionStorage.setItem('user', JSON.stringify(res.user));
          // this.toastr.success(`hello ${res.user.name} , welcome to cookpedia`)
          alert('successfully logined');
          if (res.user.role === 'User') {
            this.router.navigateByUrl('/');
          } else {
            this.router.navigateByUrl('/admin')
            // alert('admin page');
          }
        },
        error: (err) => {
          alert(err.error);
          console.log('err', err);
        },
      });
    }
  }
}
