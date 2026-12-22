import { Component, inject, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslationService } from '../../services/translation-service';
import { FormsModule, NgForm } from '@angular/forms';
import { ILogin } from '../../models/login';
import { LoginService } from '../../services/login-service';
import { Router } from '@angular/router';


@Component({
  imports: [TranslatePipe, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  translation_service$ = inject(TranslationService);
  login_service$ = inject(LoginService);
  router = inject(Router);

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  loginOOBJ: ILogin = {
    username: '',
    password: ''
  }

  switchLanguage() {
    this.translation_service$.SwitchLanguage();
  }

  submitData(formData: NgForm) {
    let data = formData.value;
    let payload: ILogin = {
      username: data.username,
      password: data.password
    }
    let result = this.login_service$.processLogin(payload);

    if (!result.ok) {
      this.errorMessage = result.result;
      return;
    }

    this.router.navigate(['/dashboard'])
      .then(
        (navigated) => {
          this.login_service$.setLoggedIn(true);
        }
        //   (err) => console.error('navigation error:', err)
      );
  }

  resetForm() {
    this.loginOOBJ = {
      username: '',
      password: ''
    }
  }


}
