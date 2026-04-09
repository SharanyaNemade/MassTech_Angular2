import { Component } from '@angular/core';

@Component({
  selector: 'app-first',
  imports: [],
  templateUrl: './first.html',
  styleUrl: './first.scss',
})
export class First {
    name="Masstech";

    arr=[10,20,30,40]

    obj={
      id:101,
      name:'John',
      salary:10000
    }

    arrobj=[
      {id:101,name:'Ram'},
      {id:102,name:'Shyam'},
      {id:103,name:'Nadeem'}
    ]
}
