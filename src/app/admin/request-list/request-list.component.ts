import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-request-list',
  templateUrl: './request-list.component.html',
  styleUrl: './request-list.component.css'
})
export class RequestListComponent {

  allTestimonials:any=[]
  updateLoading:boolean=false

  constructor (private api:ApiService){}

  ngOnInit(){
    this.getAllTestimonials()
  }

  getAllTestimonials=()=>{
    this.api.getAllTestimonialsAPI().subscribe((res:any)=>{
      console.log(res)
      this.allTestimonials=res
    })
  }

  updateTestimonyStatus=(id:string,status:string)=>{
    this.updateLoading=true;
    this.api.updateTestimonyStatusAPI(id,status).subscribe((res:any)=>{
      console.log(res)
      this.getAllTestimonials()
      this.updateLoading=false
    })
    this.updateLoading=false
  }

}
