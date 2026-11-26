import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../layout/header/header';
import { Language } from '../../shared/services/language';

/** Hero section: the first screen with the big title and the "Get in touch" button. */
@Component({
  imports: [Header, RouterLink],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  /** The selected language. */
  language = inject(Language);

  /** Whether the "Get in touch" button was clicked. Adds the `clicked` CSS class to it. */
  isClicked = false;

  /** The two lines of the title. Each letter gets its own <span>. */
  titleLines = ['Frontend', 'DEVELOPER'];

  /**
   * Turns an uppercase letter into lowercase and vice versa.
   * Used for the hover effect of the title.
   *
   * @param letter - a single letter, e.g. "F"
   * @returns the letter in the other case, e.g. "f"
   */
  swapCase(letter: string) {
    if (letter === letter.toUpperCase()) {
      return letter.toLowerCase();
    }
    return letter.toUpperCase();
  }
}
