import { Component, OnInit, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-second-child',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './second-child.component.html',
  styleUrls: ['./second-child.component.scss'],
})
export class SecondChildComponent {
  messageFromParentToChild = input.required<string>();
  childMessageEvent = output<string>();
  childInputMessage = signal('');

  sendToParent() {
    this.childMessageEvent.emit(this.childInputMessage());
  }
}
