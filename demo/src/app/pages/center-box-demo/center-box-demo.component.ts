import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavComponent } from '../../components/nav/nav.component';

@Component({
  selector: 'app-center-box-demo',
  standalone: true,
  imports: [CommonModule, RouterLink, NavComponent],
  templateUrl: './center-box-demo.component.html',
})
export class CenterBoxDemoPage {}
