import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-first-child',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './first-child.component.html',
  styleUrls: ['./first-child.component.scss'],
})
export class FirstChildComponent {
  @Input() messageFromParentToChild: string = '';
  @Output() childMessageEvent = new EventEmitter<string>();

  messageFromChildToParent = '';

  sendToParent() {
    this.childMessageEvent.emit(this.messageFromChildToParent);
  }
}
