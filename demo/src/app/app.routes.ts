import { Routes } from '@angular/router';
import { DemoPage } from './pages/home/demo-page.component';
import { AuthDemoPage } from './pages/auth-demo/auth-demo.component';
import { CenterBoxDemoPage } from './pages/center-box-demo/center-box-demo.component';
import { LoginDemoPage } from './pages/login-demo/login-demo.component';

export const routes: Routes = [
  { path: '', component: DemoPage },
  { path: 'auth', component: AuthDemoPage },
  { path: 'center-box', component: CenterBoxDemoPage },
  { path: 'login', component: LoginDemoPage },
];
