import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Login } from './shared/components/login/login';

@Component({
  imports: [Login, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  showLogin = true;
  router = inject(Router);
  loginSuccess(e: boolean) {
    if (e) {
      this.showLogin = false;
      this.navigateToDashBoard();
    }
  }

  navigateToDashBoard() {
    this.router.navigate(['/dashboard']);
  }
}
