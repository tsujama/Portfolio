import { computed, Service, signal } from '@angular/core';
import { DE, EN } from '../i18n/translations';

/**
 * Remembers whether English or German is selected.
 *
 * Usage in a component:
 *   language = inject(Language);
 * and in the HTML:
 *   {{ language.texts().hero.hello }}
 */
@Service()
export class Language {
  /**
   * The selected language. <'en' | 'de'> means: only 'en' or 'de' are allowed.
   * Initial value: the last selected language, otherwise English.
   */
  current = signal<'en' | 'de'>(localStorage.getItem('language') === 'de' ? 'de' : 'en');

  /** All texts in the selected language. Updates automatically when the language changes. */
  texts = computed(() => (this.current() === 'de' ? DE : EN));

  /** Sets the page language (<html lang>) when the page loads, so it matches the saved choice. */
  constructor() {
    document.documentElement.lang = this.current();
  }

  /** Switches between English and German and saves the choice in the browser. */
  toggle() {
    if (this.current() === 'en') {
      this.current.set('de');
    } else {
      this.current.set('en');
    }
    localStorage.setItem('language', this.current());
    document.documentElement.lang = this.current();
  }
}
