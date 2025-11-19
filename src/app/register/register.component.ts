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
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm: FormGroup;
  constructor(private fb: FormBuilder, private api: ApiService,private router:Router) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z]*')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]*')]],
    });
  }

  handleRegister() {
    // console.log(this.registerForm);
    if (this.registerForm.valid) {
      const name = this.registerForm.value.name;
      const email = this.registerForm.value.email;
      const password = this.registerForm.value.password;

      this.api.registerAPI({name,email,password}).subscribe({
        next:(res:any)=>{
          console.log("response",res)
          alert(`Welcome ${res.name},please login to explore our recipies`)
          this.router.navigateByUrl('/login')
          // this.registerForm.reset()
        },
        error:((err=>{
          console.log("error",err)
          alert(err.error)
          this.registerForm.reset()
        }))
      })
    }
  }
}
