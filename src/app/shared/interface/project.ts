/** Describes one portfolio project. Texts are stored in English (en) and German (de). */
export interface Project {
    /** Project name, also used in the URL of the detail page. */
    name: string,
    /** Short description for the project card. */
    description: { en: string, de: string },
    /** Longer text for the detail page. */
    details: { en: string, de: string },
    /** How long the project took, e.g. "4 weeks". */
    duration: { en: string, de: string },
    /** Technologies used, e.g. ['HTML', 'CSS']. */
    technologies: string[],
    /** Image path for the preview card. */
    previewImg: string,
    /** Image path for the detail page. */
    img: string,
    /** Link to the GitHub repository ('' if there is none yet). */
    github: string,
    /** Link to the live version ('' if there is none yet). */
    test: string,
    /** Optional: true highlights the project as a featured one. */
    featured?: boolean
}
