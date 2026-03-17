import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavComponent } from '../../components/nav/nav.component';

@Component({
  selector: 'app-auth-demo',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, NavComponent],
  templateUrl: './auth-demo.component.html',
})
export class AuthDemoPage {
  public readonly sidebarMini = signal(false);
  public readonly sidebarRightMini = signal(false);
  public readonly sidebarRightHidden = signal(false);

  toggleSidebar() {
    this.sidebarMini.update((v) => !v);
  }

  toggleSidebarRight() {
    this.sidebarRightMini.update((v) => !v);
    this.sidebarRightHidden.set(false);
  }

  toggleSidebarRightHidden() {
    this.sidebarRightHidden.update((v) => !v);
  }
}
