import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavComponent } from '../../components/nav/nav.component';

@Component({
  selector: 'app-demo-page',
  standalone: true,
  imports: [CommonModule, RouterLink, NavComponent],
  templateUrl: './demo-page.component.html',
})
export class DemoPage {}
