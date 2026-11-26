import { Component, inject } from '@angular/core';
import { Projects } from '../../shared/services/projects';
import { Header } from '../../layout/header/header';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Language } from '../../shared/services/language';
import { RoundSticker } from '../../shared/components/round-sticker/round-sticker';

/** Detail page for a single project. Which project is shown comes from the URL, e.g. /project-details/Join. */
@Component({
  imports: [Header, RouterLink, RoundSticker],
  selector: 'app-project-details',
  styleUrl: './project-details.scss',
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  /** The current route, used to read the project name from the URL. */
  private route = inject(ActivatedRoute);

  /** Service that holds all projects and the currently selected one. */
  projectService = inject(Projects);

  /** The selected language. */
  language = inject(Language);

  /** Reads the project name from the URL and selects that project. Runs again whenever the URL changes. */
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const currentName = params.get('name');

      if (currentName) {
        this.projectService.setProjectDetailByName(currentName);
      }
    });
  }

  /**
   * Finds the position of the shown project in the project list.
   *
   * @returns the index of the current project (0, 1, 2 …), or -1 if it is not in the list
   */
  currentIndex() {
    return this.projectService.projectList().findIndex(
      project => project.name === this.detail().name
    );
  }

  /**
   * Finds the name of the next project.
   * After the last project it starts again with the first one.
   *
   * @returns the name of the next project, e.g. "Pokedex"
   */
  nextProjectName() {
    const list = this.projectService.projectList();
    const nextIndex = (this.currentIndex() + 1) % list.length;
    return list[nextIndex].name;
  }

  /** The project that is currently shown. */
  detail = this.projectService.projectDetail;
}
