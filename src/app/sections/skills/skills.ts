import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})

export class Skills {
  techStack = [
    {
      name: "HTML", img: "/assets/icons/HTML.png"
    },
    {
      name: "CSS", img: "/assets/icons/CSS.png"
    },
    {
      name: "JS", img: "/assets/icons/JS.png"
    },
    {
      name: "TS", img: "/assets/icons/TS.png"
    },
    {
      name: "Angular", img: "/assets/icons/Angular.png"
    },
    {
      name: "Supabase", img: "/assets/icons/Supabase.png"
    },
    {
      name: "Git", img: "/assets/icons/Git.png"
    },
    {
      name: "REST-API", img: "/assets/icons/Rest-Api.png"
    },
    {
      name: "Scrum", img: "/assets/icons/Scrum.png"
    },
    {
      name: "Material Design", img: "/assets/icons/Material Design.png"
    }
  ];

  stickers = [
    '/Design material/03_Stickers/01_Skills - Peel off/Color option 2/A.png',
    '/Design material/03_Stickers/01_Skills - Peel off/Color option 2/B.png',
    '/Design material/03_Stickers/01_Skills - Peel off/Color option 2/C.png'
  ];

  currentSticker = signal(0);
  isFading = signal(false);

  private hasStarted = false;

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
