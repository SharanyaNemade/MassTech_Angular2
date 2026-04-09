import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form1',
  imports: [FormsModule,CommonModule],
  templateUrl: './form1.html',
  styleUrl: './form1.scss',
})
export class Form1 {
  SaveEmp(data:any)
  {
    console.log(data);
  }
}
