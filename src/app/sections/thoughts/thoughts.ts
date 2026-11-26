import { Component, inject } from '@angular/core';
import { Language } from '../../shared/services/language';

/** Thoughts section: shows feedback (testimonials) from colleagues as tilted cards. */
@Component({
  imports: [],
  selector: 'app-thoughts',
  styleUrl: './thoughts.scss',
  templateUrl: './thoughts.html',
})
export class Thoughts {
  /** The selected language. */
  language = inject(Language);

  // TODO: Replace placeholders with real feedback
  /** The testimonials: text in both languages, author, LinkedIn link, card background and tilt angle. */
  thoughts = [
      {
        text: {
          en: "Michelle really kept our team together with her great organization and clear communication. We would not have got this far without her commitment.",
          de: "Michelle hat unser Team mit ihrer guten Organisation und klaren Kommunikation zusammengehalten. Ohne ihren Einsatz wären wir nicht so weit gekommen.",
        },
        name: "Max Mustermann",
        position: "Frontend Developer",
        linkedin: "https://linkedin.com/",
        backgroundImg: "assets/img/design/testimonial-a.webp",
        rotation: "-3deg"
    },
    {
        text: {
          en: "It was a pleasure to work with Michelle. She motivates the team, shares her knowledge and always brings new ideas to our brainstorming sessions.",
          de: "Die Zusammenarbeit mit Michelle war eine Freude. Sie motiviert das Team, teilt ihr Wissen und bringt immer neue Ideen in unsere Brainstormings ein.",
        },
        name: "Anna Musterfrau",
        position: "UX Designer",
        linkedin: "https://linkedin.com/",
        backgroundImg: "assets/img/design/testimonial-b.webp",
        rotation: "0deg"
    },
    {
        text: {
          en: "Michelle was a reliable team colleague. Her positive attitude and her willingness to take on responsibility helped us a lot to reach our goals.",
          de: "Michelle war eine zuverlässige Teamkollegin. Ihre positive Art und ihre Bereitschaft, Verantwortung zu übernehmen, haben uns sehr geholfen, unsere Ziele zu erreichen.",
        },
        name: "John Doe",
        position: "Project Manager",
        linkedin: "https://linkedin.com/",
        backgroundImg: "assets/img/design/testimonial-a.webp",
        rotation: "3deg"
    },
  ];
}
