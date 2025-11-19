import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  serverUrl="http://localhost:3000"
  constructor(private http:HttpClient) { }

  getAllRecipeAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/all-recipes`)
  }

  addTestimonyAPI(reqBody:any){
    console.log("reqBody",reqBody)
    return this.http.post(`${this.serverUrl}/api/add-testimony`,reqBody)
  }

  registerAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/register`,reqBody)
  }
  loginAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/login`,reqBody)
  }

  appendToken(){
    let headers=new HttpHeaders
    const token=sessionStorage.getItem("token")
    if(token){
      headers=headers.append('authorization',`Bearer ${token}`)
    }
    return {headers}
  }

  getOneRecipeAPI(id:string){
    return this.http.get(`${this.serverUrl}/api/single-recipe/${id}`,this.appendToken())
  }

  relatedRecipeAPI=(cuisine:string)=>{
    return this.http.get(`${this.serverUrl}/api/related-recipes?cuisine=${cuisine}`,this.appendToken())
  }

  saveRecipeAPI=(recipeId:string,reqBody:any)=>{
    return this.http.post(`${this.serverUrl}/api/save/${recipeId}`,reqBody,this.appendToken())
  }

  userSavedRecipesAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/saved-recipes`,this.appendToken())
  }
  
  // delete a saved recipe
  deleteSavedRecipeAPI=(id:string)=>{
    return this.http.delete(`${this.serverUrl}/api/saved-recipes/remove/${id}`,this.appendToken())
  }

  downloadRecipeAPI=(recipeId:string,reqBody:any)=>{
    return this.http.post(`${this.serverUrl}/api/download/recipe/${recipeId}`,reqBody,this.appendToken())
  }

  getUserDownloadListAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/download/recipe`,this.appendToken())
  }

  updateUserAPI=(reqBody:any)=>{
    return this.http.put(`${this.serverUrl}/api/update`,reqBody,this.appendToken())
  }

  getAllUsersAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/admin/all-users`,this.appendToken())
  }
  
  getAllDownloadsAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/admin/all-downloads`,this.appendToken())
  }
  getAllTestimonialsAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/admin/all-testimonials`,this.appendToken())
  }
  
  updateTestimonyStatusAPI=(id:string,status:string)=>{
    return this.http.put(`${this.serverUrl}/api/admin/update-testimony/${id}?status=${status}`,{},this.appendToken())
  }
  
  getApprovedTestiomonialsAPI=()=>{
    return this.http.get(`${this.serverUrl}/api/all-testimony`)
  }
  
  addRecipeAPI=(reqBody:any)=>{
    return this.http.post(`${this.serverUrl}/api/admin/add-recipe`,reqBody,this.appendToken())

  }
}
