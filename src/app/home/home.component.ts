import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  allRecipe:any=[]
  allTestimony:any=[]
  constructor(private api:ApiService){}
  
  ngOnInit(){
    this.getAllRecipe()
    this.getAllTestimony()
  }
  
  getAllRecipe(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipe=res.recipes.slice(0,6)
      // console.log(this.allRecipe)
    })
  }

  getAllTestimony=()=>{
    this.api.getApprovedTestiomonialsAPI().subscribe((res:any)=>{
      console.log(res)
      this.allTestimony=res
    })
  }
}
