import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-third',
  imports: [CommonModule,FormsModule],
  templateUrl: './third.html',
  styleUrl: './third.scss',
})
export class Third {
  block=false;
  no:any;

  arrobj=[
    {id:101,name:'John',salary:10000},
    {id:102,name:'Ram',salary:20000},
    {id:103,name:'Shyam',salary:30000},
  ]
}
