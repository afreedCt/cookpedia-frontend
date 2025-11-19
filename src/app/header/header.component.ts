import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isLogedIn:boolean=false
  userName:string=""

  constructor(private router:Router){}

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem("user")){
      this.isLogedIn=true;
      this.userName=JSON.parse(sessionStorage.getItem("user") || "{}").name
    }else{
      this.isLogedIn=false;
      this.userName=""
    }
  }

  handleLogout(){
    // console.log("first")
    sessionStorage.clear()
    this.userName=""
    this.isLogedIn=false
    this.router.navigateByUrl('/')
  }

}
