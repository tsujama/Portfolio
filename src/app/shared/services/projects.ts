import { Service, signal } from '@angular/core';
import { Project } from '../interface/project';

@Service()
export class Projects {
    
    projectList = signal<Project[]>([])

    projectDetail = signal<Project>({
        name: "n/a",
        description: "n/a",
        details: "n/a",
        duration: "n/a",
        technologies: [],
        img: "n/a",
        github: "n/a",
        test: "n/a"
    })

      setProjectDetailByName(name:string) {
        let tmpProject = this.projectList().find(project => project.name == name);

        if(tmpProject) this.projectDetail.set(tmpProject);
    }

    constructor() {
        this.projectList.set([
            {
                name: "Join",
                description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum consequatur laboriosam, at minus dolore inventore voluptates sequi deleniti porro sint eum cumque, et praesentium, odit corrupti sunt ullam doloribus veritatis.",
                details: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
                duration: "4 weeks",
                technologies: ["HTML", "SCSS", "Javascript"],
                img: "/assets/img/join.png",
                github: "github",
                test: "test"
            },
            {
                name: "El Pollo Loco",
                description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum consequatur laboriosam, at minus dolore inventore voluptates sequi deleniti porro sint eum cumque, et praesentium, odit corrupti sunt ullam doloribus veritatis.",
                details: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
                duration: "4 weeks",
                technologies: ["HTML", "CSS", "Typescript", "Test"],
                img: "/assets/img/el-pollo-loco.png",
                github: "https://github.com/tsujama/ElPolloLoco",
                test: "https://michellereuter.developerakademie.net/ElPolloLoco/"
            },
            {
                name: "Pokedex",
                description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum consequatur laboriosam, at minus dolore inventore voluptates sequi deleniti porro sint eum cumque, et praesentium, odit corrupti sunt ullam doloribus veritatis.",
                details: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
                duration: "4 weeks",
                technologies: ["Test", "HTML", "CSS", "Javascript"],
                img: "/assets/img/el-pollo-loco.png",
                github: "https://github.com/tsujama/Pokedex",
                test: "https://michellereuter.developerakademie.net/Pokedex/"
            }
        ]);
    }
}
