import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavComponent } from '../../components/nav/nav.component';

@Component({
  selector: 'app-login-demo',
  standalone: true,
  imports: [CommonModule, NavComponent],
  templateUrl: './login-demo.component.html',
})
export class LoginDemoPage {}
