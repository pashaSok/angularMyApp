import { Component, OnInit, signal } from '@angular/core';
import { SecondChildComponent } from './second-child-component/second-child.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-second',
  standalone: true,
  templateUrl: './second.component.html',
  imports: [FormsModule, SecondChildComponent],
  styleUrls: ['./second.component.scss'],
})
export class SecondComponent {
  inputMessage = signal('');
  messageFromParentToChild = signal('');
  messageFromChildToParent = signal('');

  sendToChild() {
    this.messageFromParentToChild.set(this.inputMessage());
  }

  takeFromChild(message: string) {
    this.messageFromChildToParent.set(message);
  }
}
