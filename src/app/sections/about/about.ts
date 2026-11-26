import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../shared/services/language';

/** "About me" section with a short introduction. */
@Component({
  imports: [RouterLink],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {
  /** The selected language. */
  language = inject(Language);

  /** Whether the "Let's talk" button was clicked. Adds the `clicked` CSS class to it. */
  isClicked = false;
}
