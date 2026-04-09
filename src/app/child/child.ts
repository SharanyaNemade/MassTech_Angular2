import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  imports: [FormsModule],
  templateUrl: './child.html',
  styleUrl: './child.scss',
})
export class Child {
  @Input() CData :any={num1:0, num2:0};


  @Output() color = new EventEmitter<string>();
  @Output() num = new EventEmitter<number>();

  func() {
    this.color.emit("red");
  }

  n1:any;
  n2:any;
  func1(){
    this.num.emit(this.n1-this.n2);
  }
}
