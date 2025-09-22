import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app.config';
import { AppComponent } from './app.component';
import { enUS, registerLanguageDictionary } from 'handsontable/i18n';

registerLanguageDictionary(enUS);
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
