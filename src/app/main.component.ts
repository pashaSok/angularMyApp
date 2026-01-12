import { Component } from '@angular/core';
import { FirstComponent } from './first-component/first.component';
import { SecondComponent } from './second-component/second.component';
import { FormsModule } from '@angular/forms';
import { ThirdComponent } from './third-component/third.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, FirstComponent, SecondComponent, ThirdComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent {}
