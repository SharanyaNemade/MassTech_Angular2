import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-second',
  imports: [FormsModule],
  templateUrl: './second.html',
  styleUrl: './second.scss',
})
export class Second {
  myimg="img.gif";
  col="red";

  cols="color:blue;background:yellow;text-decoration:underline";

  sclass="c1";

  mclass="c1 c2 c3";

  data:any;
  TestFun(mycolor:any)
  {
    this.data=mycolor;
  }

  tcol:any;
  fno:any;
  sno:any;
  op:any;
  res:any;
  calci()
  {
    if(this.op=="+")
    {
      this.res=this.fno+this.sno;
    }
    if(this.op=="-")
    {
      this.res=this.fno-this.sno;
    }
    if(this.op=="*")
    {
      this.res=this.fno*this.sno;
    }
    if(this.op=="/")
    {
      this.res=this.fno/this.sno;
    }
  }


}
