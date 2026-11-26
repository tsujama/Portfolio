import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../shared/services/language';
// "as ProjectService" because this component is also called "Projects"
import { Projects as ProjectService } from '../../shared/services/projects';

/** Projects section: shows a preview card for each project with a link to its detail page. */
@Component({
  imports: [RouterLink],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  /** The selected language. */
  language = inject(Language);

  /** All projects, taken from the project service. */
  projects = inject(ProjectService).projectList();
}
