import { Component, effect, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginService } from './shared/services/login-service';
import { Layout } from './features/layout/layout';
import { Login } from './shared/components/login/login';


@Component({
  imports: [Layout, Login],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  loginService = inject(LoginService);
  protected readonly shell = viewChild(Layout);
  

}
