import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {
  
  recipeList:any=[]
  searchRecipe:string=""

  constructor (private api:ApiService){}

  ngOnInit(){
    this.getRecipes()
  }
  getRecipes=()=>{
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      console.log(res)
      this.recipeList=res.recipes
    })
  }

}
