import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../../shared/components/logo/logo';
import { Language } from '../../shared/services/language';

/** Footer with logo and links. */
@Component({
  imports: [RouterLink, Logo],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  /** Text color: 'white' (default) or 'black'. */
  @Input() textColor = 'white';

  /** The selected language. */
  language = inject(Language);
}
