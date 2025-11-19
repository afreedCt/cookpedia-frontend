import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { RecipeModel } from '../../interfaces/recipe-model';

@Component({
  selector: 'app-manage-recipe',
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css',
})
export class ManageRecipeComponent {
  recipeDetails: RecipeModel = {};

  cuisineArray: any = [];
  mealArray: any = [];

  ingredientsArray: any = [];
  instructionsArray: any = [];
  mealTypeArray: any = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.getAllRecipes();
    // console.log(this.recipeDetails)
  }

  getAllRecipes = () => {
    this.api.getAllRecipeAPI().subscribe((res: any) => {
      // console.log(res.recipes);
      res.recipes.forEach(
        (item: any) =>
          !this.cuisineArray.includes(item.cuisine) &&
          this.cuisineArray.push(item.cuisine)
      );

      res.recipes.forEach((item: any) =>
        item.mealType.forEach(
          (deep: any) =>
            !this.mealArray.includes(deep) && this.mealArray.push(deep)
        )
      );

      // console.log(this.cuisineArray,this.mealArray)
    });
  };

  addIngredient = (input: any) => {
    if (input.value) {
      this.ingredientsArray.push(input.value);
      input.value = '';
    }
  };
  addInstruction = (instruInput: any) => {
    if (instruInput.value) {
      this.instructionsArray.push(instruInput.value);
      instruInput.value = '';
    }
  };

  deleteInstruction(index: number) {
    // console.log(index)
    this.instructionsArray = this.instructionsArray.filter(
      (item: any, i: any) => i != index
    );
  }

  deleteIgredient(index: number) {
    this.ingredientsArray = this.ingredientsArray.filter(
      (item: any, i: any) => i != index
    );
  }

  addMealType = (e: any) => {
    if (e.target.checked) {
      this.mealTypeArray.push(e.target.name);
    } else {
      this.mealTypeArray = this.mealTypeArray.filter(
        (item: any) => item != e.target.name
      );
    }
    // console.log(this.mealTypeArray)
  };

  addRecipe() {
    this.recipeDetails.ingredients = this.ingredientsArray;
    this.recipeDetails.instructions = this.instructionsArray;
    this.recipeDetails.mealType = this.mealTypeArray;
    const {
      name,
      ingredients,
      instructions,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image,
      mealType,
    } = this.recipeDetails;

    console.log(this.recipeDetails);
    if (
      name &&
      ingredients!.length>0 &&
      instructions!.length>0 &&
      prepTimeMinutes &&
      cookTimeMinutes &&
      servings &&
      difficulty &&
      cuisine &&
      caloriesPerServing &&
      image && 
      mealType!.length==0
    ) {
      alert("api call")
    }else{
      alert("Enter all fields")

    }
    
  }
}
