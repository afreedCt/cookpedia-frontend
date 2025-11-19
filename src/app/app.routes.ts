import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { RecipiesComponent } from './recipies/recipies.component';
import { ProfileComponent } from './profile/profile.component';
import { SavedRecipiesComponent } from './saved-recipies/saved-recipies.component';
import { ViewRecipiesComponent } from './view-recipies/view-recipies.component';

export const routes: Routes = [
    {
        path:'admin',loadChildren:()=>import('./admin/admin.module').then(m=>m.AdminModule)
    },
    {path:"",component:HomeComponent,title:"Home"},
    {path:"about",component:AboutComponent,title:"About"},
    {path:"contact",component:ContactComponent,title:"Contact"},
    {path:"login",component:LoginComponent,title:"Login"},
    {path:"register",component:RegisterComponent,title:"Register"},
    {path:"recipies",component:RecipiesComponent,title:"Recipies"},
    {path:"profile",component:ProfileComponent,title:"Profile"},
    {path:"saved-collection",component:SavedRecipiesComponent,title:"Recipe collection"},
    {path:"view/recipe/:id",component:ViewRecipiesComponent,title:"Recipe Details"},
];
