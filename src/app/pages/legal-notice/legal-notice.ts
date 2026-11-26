import { Component, inject } from '@angular/core';
import { Footer } from '../../layout/footer/footer';
import { Header } from '../../layout/header/header';
import { RouterLink } from '@angular/router';
import { Language } from '../../shared/services/language';

/** Legal notice page (imprint and privacy information). */
@Component({
  imports: [Header, Footer, RouterLink],
  selector: 'app-legal-notice',
  styleUrl: './legal-notice.scss',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  /** The selected language. */
  language = inject(Language);
}
