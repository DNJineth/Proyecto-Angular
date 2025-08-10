import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

// Si tienes appConfig, usa: bootstrapApplication(App, appConfig)
bootstrapApplication(App)
  .catch(err => console.error(err));


