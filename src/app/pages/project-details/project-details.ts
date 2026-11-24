import { Component, inject } from '@angular/core';
import { Projects } from '../../shared/services/projects';
import { Header } from '../../layout/header/header';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [Header, RouterLink],
  selector: 'app-project-details',
  styleUrl: './project-details.scss',
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  private route = inject(ActivatedRoute);
  projectService = inject(Projects);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
        let currentName = params.get("name");

        if (currentName) {
            this.projectService.setProjectDetailByName(currentName);
        }
    });
}

  currentIndex() {
    return this.projectService.projectList().findIndex(
        project => project.name === this.detail().name
    );
}

  detail = this.projectService.projectDetail;
}
