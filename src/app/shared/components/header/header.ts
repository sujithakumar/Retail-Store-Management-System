import { Component, inject, signal } from '@angular/core';
import { LoginService } from '../../services/login-service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  imports: [RouterLink, CommonModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  login_service$ = inject(LoginService);
  username = this.login_service$.loggedInUser;

  logout() {
    this.login_service$.setLoggedIn(false);
  }
}
