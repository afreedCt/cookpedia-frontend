import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-recipies',
  standalone: true,
  imports: [RouterLink, SearchPipe, FormsModule, NgxPaginationModule, HeaderComponent],
  templateUrl: './recipies.component.html',
  styleUrl: './recipies.component.css',
})
export class RecipiesComponent {
  allRecipe: any = [];
  dummyAllRecipe:any=[]
  allCusine: string[] = [];
  allMealType: string[] = [];
  searchKey:string=""
  p: number = 1;

  constructor(private api: ApiService,private router:Router) {}

  ngOnInit() {
    this.getAllRecipe();
  }
  getAllRecipe() {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      this.allRecipe = res.recipes;
      this.dummyAllRecipe=res.recipes
      console.log('hello', this.allRecipe);
      this.allRecipe.forEach(
        (item: any) =>
          !this.allCusine.includes(item.cuisine) &&
          this.allCusine.push(item.cuisine)
      );
      console.log(this.allCusine);
      this.allRecipe.forEach((item: any) =>
        item.mealType.forEach(
          (deep: any) =>
            !this.allMealType.includes(deep) &&
            this.allMealType.push(deep)
        )
      );
      console.log(this.allMealType)
    });
  }

  filterRecipe(key:string,value:string){
    this.allRecipe=this.dummyAllRecipe.filter((item:any)=>item[key].includes(value))
  }

  viewRecipe=(id:string)=>{
    if(sessionStorage.getItem("token")){
      this.router.navigateByUrl(`/view/recipe/${id}`)
    }else{
      alert("please login to get full access to our Recipe Details")
    }
  }

}
