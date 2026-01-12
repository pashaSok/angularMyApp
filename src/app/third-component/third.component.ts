import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FirstComponent } from '../first-component/first.component';
import { SecondComponent } from '../second-component/second.component';
import { FirstChildComponent } from '../first-component/first-child-component/first-child.component';
import { SecondChildComponent } from '../second-component/second-child-component/second-child.component';

@Component({
  selector: 'app-third',
  standalone: true,
  imports: [
    FormsModule,
    FirstComponent,
    SecondComponent,
    FirstChildComponent,
    SecondChildComponent,
  ],
  templateUrl: './third.component.html',
  styleUrls: ['./third.component.scss'],
})
export class ThirdComponent {}
