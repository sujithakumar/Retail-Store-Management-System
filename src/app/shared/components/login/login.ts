import { Component, inject, output } from '@angular/core';
import {  TranslatePipe } from '@ngx-translate/core';
import { TranslationService } from '../../services/translation-service';
import { FormsModule, NgForm } from '@angular/forms';
import { ILogin } from '../../models/login';
import { LoginService } from '../../services/login-service';


@Component({
  imports: [TranslatePipe, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  translation_service$ = inject(TranslationService);
  login_service$ = inject(LoginService);


  username: string = '';
  password: string = '';
  errorMessage : string = '';
  loginSuccess =  output<boolean>();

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

    if(!result.ok){
      this.errorMessage = result.result;
      return;
    }

    this.emitSuccess();

  }

  resetForm() {
    this.loginOOBJ = {
      username: '',
      password: ''
    }
  }

  emitSuccess(){
    this.loginSuccess.emit(true);
  }

}
