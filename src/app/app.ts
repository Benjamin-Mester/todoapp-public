import {
  Component,
  inject
} from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { ToastModule } from 'primeng/toast';

import { LanguageService } from './services/language';


@Component({

  selector: 'app-root',

  standalone: true,

  imports: [
    RouterOutlet,
    ToastModule
  ],

  templateUrl: './app.html',

  styleUrls: ['./app.css']

})

export class App {

  // ============================================================
  // LANGUAGE INITIALIZATION
  // ============================================================

  readonly languageService =
    inject(LanguageService);

}