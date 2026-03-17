import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { App } from '../../app.component';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="i-btn i-btn--sm" (click)="toggleTheme()">
      {{ isDark() ? 'light_mode' : 'dark_mode' }}
    </div>
    <nav class="btn-group">
      <a
        routerLink="/"
        class="btn-group__item"
        routerLinkActive="active"
        [routerLinkActiveOptions]="{ exact: true }"
      >
        Components
      </a>
      <a routerLink="/auth" class="btn-group__item" routerLinkActive="active"> Auth </a>
      <a routerLink="/center-box" class="btn-group__item" routerLinkActive="active"> Center </a>
      <a routerLink="/login" class="btn-group__item" routerLinkActive="active"> Split </a>
    </nav>
  `,
})
export class NavComponent {
  private app = inject(App);

  isDark() {
    return this.app.isDark();
  }
  toggleTheme() {
    this.app.toggleTheme();
  }
}
