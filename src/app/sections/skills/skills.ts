import { Component, inject, signal } from '@angular/core';
import { Language } from '../../shared/services/language';

/** Skills section: shows the tech stack and a sticker that can be peeled off. */
@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})

export class Skills {
  /** The selected language. */
  language = inject(Language);

  /** Technologies I work with, each with name and icon path. */
  techStack = [
    {
      name: "HTML", img: "assets/icons/HTML.png"
    },
    {
      name: "CSS", img: "assets/icons/CSS.png"
    },
    {
      name: "JavaScript", img: "assets/icons/JS.png"
    },
    {
      name: "TypeScript", img: "assets/icons/TS.png"
    },
    {
      name: "Angular", img: "assets/icons/Angular.png"
    },
    {
      name: "Supabase", img: "assets/icons/Supabase.png"
    },
    {
      name: "Git", img: "assets/icons/Git.png"
    },
    {
      name: "REST-API", img: "assets/icons/Rest-Api.png"
    },
    {
      name: "Scrum", img: "assets/icons/Scrum.png"
    },
    {
      name: "Material Design", img: "assets/icons/Material Design.png"
    }
  ];

  /** The three sticker images, from "not peeled" (A) to "fully peeled" (C). */
  stickers = [
    'assets/img/design/peel-a.webp',
    'assets/img/design/peel-b.webp',
    'assets/img/design/peel-c.webp'
  ];

  /** Index of the sticker image that is currently shown (0, 1 or 2). */
  currentSticker = signal(0);

  /** Whether the current sticker image is fading out right now. */
  isFading = signal(false);

  /** Whether the peel animation has already run (it should only run once). */
  private hasStarted = false;

  /** Peels off the sticker once: image A → B → C, with a short fade between the steps. */
  peelSticker() {
    if (this.hasStarted) return;

    this.hasStarted = true;
    this.isFading.set(true);

    setTimeout(() => {
      this.currentSticker.set(1);
      this.isFading.set(false);
    }, 20);

    setTimeout(() => {
      this.isFading.set(true);
    }, 50);

    setTimeout(() => {
      this.currentSticker.set(2);
      this.isFading.set(false);
    }, 100);
  }
}
