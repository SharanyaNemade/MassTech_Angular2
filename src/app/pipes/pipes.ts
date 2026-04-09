import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule],
  templateUrl: './pipes.html',
  styleUrl: './pipes.scss',
})
export class Pipes {
  name="masstech";
  dt=new Date();
  amt=100;
  
  arrobj=[
    {id:101,name:'John',salary:10000},
    {id:102,name:'Ram',salary:20000},
    {id:103,name:'Shyam',salary:30000},
  ]
}
