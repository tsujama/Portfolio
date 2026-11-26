import { Component, Input } from '@angular/core';
import { Logo } from '../logo/logo';

/**
 * Round sticker with the MR logo in the middle and
 * "Frontend Developer • Michelle Reuter •" in a circle around it.
 */
@Component({
  imports: [Logo],
  selector: 'app-round-sticker',
  templateUrl: './round-sticker.html',
  styleUrl: './round-sticker.scss',
})
export class RoundSticker {
  /** Color of the sticker: 'lime' (default) or 'orange'. */
  @Input() color = 'lime';
}
