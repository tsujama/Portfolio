import { Service, signal } from '@angular/core';
import { Project } from '../interface/project';

/** All projects. Used on the home page and on the project detail page. */
@Service()
export class Projects {
  /** List of all projects, in the order they are shown. */
  projectList = signal<Project[]>([
    {
      name: 'Join',
      featured: true,
      description: {
        en: 'Task manager inspired by the Kanban system. Create and organize tasks using drag and drop, and assign contacts and categories.',
        de: 'Aufgabenverwaltung nach dem Kanban-Prinzip. Aufgaben lassen sich anlegen, per Drag-and-drop organisieren sowie Kontakten und Kategorien zuweisen.',
      },
      // TODO: better fitting text
      details: {
        en: 'The board shows at a glance which tasks are open, in progress, waiting for feedback or done. The layout adapts to desktop and mobile screens.',
        de: 'Das Board zeigt auf einen Blick, welche Aufgaben offen, in Arbeit, in Prüfung oder erledigt sind. Das Layout passt sich an Desktop- und Mobilgeräte an.',
      },
      duration: { en: '4 weeks', de: '4 Wochen' },
      technologies: ['HTML', 'SCSS', 'JavaScript'],
      previewImg: 'assets/img/Laptop.png',
      img: 'assets/img/join.png',
      // TODO: add the links once Join is published
      github: '',
      test: '',
    },
    {
      name: 'El Pollo Loco',
      description: {
        en: 'Jump, run and throw game with an object-oriented approach. Help Pepe collect coins and salsa bottles to defeat the crazy hen.',
        de: 'Jump-and-run-Spiel mit objektorientiertem Aufbau. Hilf Pepe, Münzen und Salsaflaschen zu sammeln, um das verrückte Huhn zu besiegen.',
      },
      details: {
        en: 'The character, enemies, clouds and the game world are built as JavaScript classes. Shared behaviour for movable objects lives in a common base class.',
        de: 'Spielfigur, Gegner, Wolken und Spielwelt sind als JavaScript-Klassen aufgebaut. Gemeinsames Verhalten beweglicher Objekte liegt in einer Basisklasse.',
      },
      duration: { en: '4 weeks', de: '4 Wochen' },
      technologies: ['JavaScript', 'HTML', 'CSS'],
      previewImg: 'assets/img/el-pollo-loco.png',
      img: 'assets/img/el-pollo-loco.png',
      github: 'https://github.com/tsujama/ElPolloLoco',
      test: 'https://michellereuter.developerakademie.net/ElPolloLoco/',
    },
    {
      name: 'Pokedex',
      description: {
        en: 'A Pokémon encyclopedia based on the PokéAPI. Browse Pokémon cards, search by name and open a card to see more details.',
        de: 'Ein Pokémon-Lexikon auf Basis der PokéAPI. Pokémon-Karten durchstöbern, nach Namen suchen und per Klick weitere Details ansehen.',
      },
      details: {
        en: 'The data is loaded asynchronously from a REST API and cached, so that Pokémon which were already loaded are not requested again.',
        de: 'Die Daten werden asynchron von einer REST-API geladen und zwischengespeichert, damit bereits geladene Pokémon nicht erneut angefragt werden.',
      },
      duration: { en: '4 weeks', de: '4 Wochen' },
      technologies: ['JavaScript', 'HTML', 'CSS', 'REST-API'],
      previewImg: 'assets/img/pokedex.webp',
      img: 'assets/img/pokedex.webp',
      github: 'https://github.com/tsujama/Pokedex',
      test: 'https://michellereuter.developerakademie.net/Pokedex/',
    },
  ]);

  /** The project currently shown on the detail page. Starts with the first project. */
  projectDetail = signal<Project>(this.projectList()[0]);

  /**
   * Selects the project with the given name for the detail page.
   * If no project has this name, nothing changes.
   *
   * @param name - the project name, e.g. "Join"
   */
  setProjectDetailByName(name: string) {
    const project = this.projectList().find(project => project.name === name);

    if (project) this.projectDetail.set(project);
  }
}
