import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { registerLocaleData } from '@angular/common';
import localeEsCo from '@angular/common/locales/es-CO';
import { LOCALE_ID } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  ...appConfig,
  providers: [ provideHttpClient(),
    ...(appConfig.providers || []),
    { provide: LOCALE_ID, useValue: 'es-CO' }
  ]
})
  .catch((err) => console.error(err));

registerLocaleData(localeEsCo);