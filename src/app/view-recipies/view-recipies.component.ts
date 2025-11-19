import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { ActivatedRoute } from '@angular/router';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import { HeaderComponent } from "../header/header.component";


@Component({
  selector: 'app-view-recipies',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './view-recipies.component.html',
  styleUrl: './view-recipies.component.css'
})
export class ViewRecipiesComponent {

  recipe:any={}
  recipeId:string=""
  loading:boolean=false
  allRelatedRecipes:any=[]

  ngOnInit(){
    this.route.params.subscribe((res:any)=>this.recipeId=res.id)
    console.log(this.recipeId)
    this.getOneRecipe()
  }
  constructor(private api:ApiService,private route:ActivatedRoute){}
  
  getOneRecipe=()=>{
    this.loading=true
    this.api.getOneRecipeAPI(this.recipeId).subscribe(res=>{
      console.log(res)
      this.recipe=res
      this.loading=false
      this.getAllRelatedRecipes(this.recipe.cuisine)
    })
  }

  getAllRelatedRecipes(cuisine:string){
    this.api.relatedRecipeAPI(cuisine).subscribe((res:any)=>{
      this.allRelatedRecipes=res.filter((item:any)=>item._id!=this.recipeId)
      // this.allRelatedRecipes=this.allRelatedRecipes.filter((ite,))
      console.log(this.allRelatedRecipes)
    })
  }

  addSaveToRecipe=(recipeName:string,recipeImage:string)=>{
    const reqBody={
      recipeImage,
      recipeName
    }
    this.api.saveRecipeAPI(this.recipeId,reqBody).subscribe({
      next:(res:any)=>{
        console.log(res)
        alert("successfully recipe added")
      },
      error:(err:any)=>{
        console.log(err)
        alert(err.error)
      }
    })
  }

  generatePDF(){
    const pdf=new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipe.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cuisine : ${this.recipe.cuisine}`,10,20)
    pdf.text(`Servings : ${this.recipe.servings}`,10,25)
    pdf.text(`Mode of Cooking : ${this.recipe.difficulty}`,10,30)
    pdf.text(`Total Preparation Time : ${this.recipe.prepTimeMinutes}`,10,35)
    pdf.text(`Total Cooking Time : ${this.recipe.cookTimeMinutes}`,10,40)
    pdf.text(`Total Calories Per Servings : ${this.recipe.caloriesPerServings}`,10,45)

    let head=[['Ingredients Needed','Cooking Instructions']]
    let body=[]

    body.push([this.recipe.ingredients,this.recipe.instructions])

    autoTable(pdf,{head,body,startY:50})

    pdf.output("dataurlnewwindow")

    pdf.save('download-recipe.pdf')

  }

  downloadRecipe=()=>{
    const reqBody={
      recipeName:this.recipe.name,
      recipeImage:this.recipe.image,
      recipeCuisine:this.recipe.cuisine,
    }
    this.api.downloadRecipeAPI(this.recipeId,reqBody).subscribe((res:any)=>{
      console.log(res)
      this.generatePDF()
    })
  }

}
