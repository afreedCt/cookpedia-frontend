import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-saved-recipies',
  standalone: true,
  imports: [RouterLink, HeaderComponent],
  templateUrl: './saved-recipies.component.html',
  styleUrl: './saved-recipies.component.css'
})
export class SavedRecipiesComponent {
  savedRecipes:any=[]
  deleteLoding:string="false"

  ngOnInit(){
    this.getSavedRecipe()
  }

  constructor(private api:ApiService){}

  getSavedRecipe=()=>{
    this.api.userSavedRecipesAPI().subscribe((res:any)=>{
      console.log(res)
      this.savedRecipes=res
    })
  }

  deleteSavedRecipe=(id:string)=>{
    this.deleteLoding=id
    this.api.deleteSavedRecipeAPI(id).subscribe((res:any)=>{
      console.log("deleted successfully : ",res)
      this.getSavedRecipe()
      this.deleteLoding="false"
    })
    this.deleteLoding="false"
  }
}
