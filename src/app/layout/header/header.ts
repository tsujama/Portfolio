import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../../shared/components/logo/logo';
import { Language } from '../../shared/services/language';

/** Header with logo, navigation and language switch. */
@Component({
  imports: [RouterLink, Logo],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  /** The selected language. */
  language = inject(Language);

  /** Whether the mobile menu is open. */
  menuOpen = false;

  /** Opens or closes the mobile menu and locks page scrolling while it is open. */
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  /** Closes the mobile menu and allows page scrolling again. */
  closeMenu() {
    this.menuOpen = false;
    document.body.style.overflow = '';
  }
}
