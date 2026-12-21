import { inject, Service } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { ILogin, LoginResult } from '../models/login';

@Service()
export class LoginService {

    private readonly USERNAME = 'admin';
    private readonly PASSWORD = 'admin@123';

    check(inpUser: string, inpPass: string): LoginResult {
        if (inpUser !== this.USERNAME) {
            return { ok: false, result: 'LOGIN.ERROR_USERNAME' };
        }
        if (inpPass !== this.PASSWORD) {
            return { ok: false, result: 'LOGIN.ERROR_PASSWORD' };
        }
        return { ok: true, result: 'LOGIN.SUCCESS' };
    }

    processLogin(payload: ILogin): LoginResult {
        return this.check(payload.username, payload.password);
    }

}
