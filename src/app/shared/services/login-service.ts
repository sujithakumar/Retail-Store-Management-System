import { inject, Service, signal } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { ILogin, LoginResult } from '../models/login';

@Service()
export class LoginService {

    private readonly USERNAME = 'admin';
    private readonly PASSWORD = 'admin';
    isLoggedIn = signal(false);
    loggedInUser = signal<string>('')

    check(inpUser: string, inpPass: string): LoginResult {
        if (inpUser !== this.USERNAME) {
            return { ok: false, result: 'LOGIN.ERROR_USERNAME' };
        }
        if (inpPass !== this.PASSWORD) {
            return { ok: false, result: 'LOGIN.ERROR_PASSWORD' };
        }
        this.loggedInUser.set(inpUser);
        return { ok: true, result: 'LOGIN.SUCCESS' };
    }

    processLogin(payload: ILogin): LoginResult {
        return this.check(payload.username, payload.password);
    }

    setLoggedIn(value: boolean){
         this.isLoggedIn.set(value);
    }

}
