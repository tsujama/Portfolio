import { Component } from '@angular/core';
import { Header } from '../../layout/header/header';

@Component({
  imports: [Header],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  isClicked = false;
}
