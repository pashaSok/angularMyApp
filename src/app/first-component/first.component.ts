import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FirstChildComponent } from './first-child-component/first-child.component';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-first',
  standalone: true,
  imports: [FormsModule, FirstChildComponent],
  templateUrl: './first.component.html',
  styleUrls: ['./first.component.scss'],
})
export class FirstComponent {
  inputMessage = '';
  messageFromParentToChild = '';
  messageFromChildToParent = '';
  sendToChild() {
    this.messageFromParentToChild = this.inputMessage;
  }
  takeFromChild(message: string) {
    this.messageFromChildToParent = message;
  }
}
