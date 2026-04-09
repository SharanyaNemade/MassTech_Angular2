import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Emp } from '../emp';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
declare var $:any;

@Component({
  selector: 'app-apitest',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './apitest.html',
  styleUrl: './apitest.scss',
})
export class Apitest implements OnInit {
  constructor(private eserv:Emp,private cd:ChangeDetectorRef){}

  empdet=new FormGroup({
    ename:new FormControl(''),
    esalary:new FormControl(''),
    mid:new FormControl('')
  });

  SaveEmp(data:any)
  {
    this.eserv.AddNewEmp(data).subscribe({
      next:res=>{

        alert(res.message);
        this.FetchEmp();
        $("#exampleModal").modal('hide');
        this.cd.detectChanges();
        this.empdet.reset();
      },
      error:err=>{
        console.log(err);
      }
    });
  }

  ngOnInit(): void {
    this.FetchEmp();
    this.FetchManagers();
  }

  OpenModal()
  {
    $("#exampleModal").modal('show');
  }


  allemp:any;
  FetchEmp()
  {
    this.eserv.FetchEmpList().subscribe({
      next:res=>{
        this.allemp=res;
        console.log(res);
        this.cd.detectChanges();
      },
      error:err=>{
        console.log(err);
      }
    });
  }


  allmanagers:any;
  FetchManagers()
  {
    this.eserv.FetchManagerList().subscribe({
      next:res=>{
        this.allmanagers=res;
        //console.log(res);
      },
      error:err=>{
        console.log(err);
      }
    });
  }
  DeleteEmp(id:any){
    this.eserv.DeleteEmp(id).subscribe({
      next:res=>{
        alert(res.message)
        this.cd.detectChanges();
      },
      error:err=>{
        console.log(err);
      }
    });
  }
}
