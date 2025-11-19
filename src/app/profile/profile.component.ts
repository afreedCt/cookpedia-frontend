import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  userDownloadList:any=[]

  profileImage:string="https://img.freepik.com/premium-vector/illustration-upload_498740-5719.jpg"

  
  constructor (private api:ApiService){}
  
  ngOnInit(){
    this.getUserDownloadList()
    let user=JSON.parse(sessionStorage.getItem("user")||"")
    if(user.profile){
      this.profileImage=user.profile
    }
  }
  getUserDownloadList=()=>{
    this.api.getUserDownloadListAPI().subscribe((res:any)=>{
      // console.log(res)
      this.userDownloadList=res
    })
  }

  getFile(e:any){
    let uploadFile=e.target.files[0]
    let fr=new FileReader()
    fr.readAsDataURL(uploadFile)
    fr.onload=(e:any)=>{
      this.profileImage=e.target.result
    }
    console.log(this.profileImage)
  }

  updateUser=()=>{
    this.api.updateUserAPI({profile:this.profileImage}).subscribe((res:any)=>{
      sessionStorage.setItem("user",JSON.stringify(res))
      this.profileImage=res.profile
      alert("proifle upadted successfully")
    })
  }
}
