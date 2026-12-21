import { Service, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Service()
export class TranslationService {

    private i18n = inject(TranslateService);
    private currentLanguage: any;

    constructor() {
        this.i18n.setFallbackLang('en')
        this.i18n.use(this.i18n.getBrowserLang() ?? 'en');
    }


    SwitchLanguage() {
        const next = this.i18n.currentLang() === 'fr' ? 'en' : 'fr';
        this.i18n.use(next);
    }
}
