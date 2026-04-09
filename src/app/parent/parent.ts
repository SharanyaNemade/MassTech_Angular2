import { Component } from '@angular/core';
import { Child } from "../child/child";
import { FormsModule } from '@angular/forms';
import { Apitest } from "../apitest/apitest";

@Component({
  selector: 'app-parent',
  imports: [Child, FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.scss',
})
export class Parent {
  obj={
    num1:0,
    num2:0
  };
  name:any;
  p:any;
  res:any;
}
