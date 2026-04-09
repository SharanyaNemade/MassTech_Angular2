import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-form2',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form2.html',
  styleUrl: './form2.scss',
})
export class Form2 {
  empdet=new FormGroup({
    Name:new FormControl('',[Validators.required,Validators.pattern("")]),
    Contact:new FormControl('')
  });

  SaveEmp(data:any)
  {
    console.log(data);
  }

  get Name()
  {
    return this.empdet.controls.Name;
  }

  get Contact()
  {
    return this.empdet.controls.Contact;
  }
}
