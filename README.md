# Portfolio – Michelle Reuter

Mein Portfolio als Frontend Developer, gebaut mit Angular 22 und SCSS.

## Befehle

| Befehl          | Wirkung                                              |
| --------------- | ---------------------------------------------------- |
| `npm install`   | Abhängigkeiten installieren                          |
| `npm start`     | Entwicklungsserver auf `http://localhost:4200`       |
| `npm run build` | Produktions-Build nach `dist/Portfolio/browser`      |
| `npm run build:da` | Build für den Unterordner `/portfolio/` (Developer Akademie) |
| `npm test`      | Tests ausführen                                      |

## Ordnerstruktur

```
src/app/
├── layout/            Header und Footer
├── pages/             Seiten: home, project-details, legal-notice
├── sections/          Abschnitte der Startseite (hero, about, skills, ...)
├── shared/
│   ├── components/    logo, round-sticker
│   ├── i18n/          translations.ts (Texte EN/DE)
│   ├── interface/     Typen
│   └── services/      language.ts, projects.ts
└── styles/            Variablen, Mixins, Animationen, Buttons, Hilfsklassen
public/
├── assets/            Bilder und Icons, die die Website benutzt
├── contact.php        verschickt die Nachrichten des Kontaktformulars
└── .htaccess          HTTPS und Routing auf Apache-Servern
```

## Wo ändere ich was?

| Ich will ... ändern              | Datei                                          |
| -------------------------------- | ---------------------------------------------- |
| Texte der Oberfläche (EN/DE)     | `shared/i18n/translations.ts`                  |
| Projekte, Projekttexte, Links    | `shared/services/projects.ts`                  |
| Rückmeldungen aus dem Team       | `sections/thoughts/thoughts.ts`                |
| E-Mail, GitHub, LinkedIn         | direkt im HTML von Header, Hero und Footer     |
| Anschrift und Hosting-Anbieter   | `pages/legal-notice/legal-notice.html` (grün) |
| Impressum und Datenschutz        | `pages/legal-notice/legal-notice.html`         |
| Farben, Abstände, Schriftgrößen  | `styles/_variables.scss`                       |

## So funktioniert die Übersetzung

1. `shared/i18n/translations.ts` enthält zwei Objekte: `EN` und `DE`. `DE` hat den Typ von `EN`,
   deshalb meldet TypeScript jeden fehlenden Eintrag.
2. Der Service `Language` merkt sich im Signal `current`, ob `'en'` oder `'de'` gewählt ist.
   Das berechnete Signal `texts` liefert dazu das passende Objekt.
3. Komponenten holen sich die Texte so:

   ```ts
   language = inject(Language);
   ```

   ```html
   <h2>{{ language.texts().about.title }}</h2>
   ```

4. Der Schalter im Header ruft `language.toggle()` auf. Weil alles Signals sind,
   aktualisieren sich alle Texte sofort. Die Wahl wird im `localStorage` gespeichert.
5. Texte, die zu Daten gehören (Projekte, Rückmeldungen), haben die Form `{ en: '...', de: '...' }`
   und werden mit `project.description[language.current()]` ausgegeben.
6. Die Rechtstexte sind zu lang für die Übersetzungsdatei. Sie stehen in der HTML-Datei in einem
   `@if (language.current() === 'de') { ... } @else { ... }`.

**Neuen Text hinzufügen:** Eintrag in `EN` anlegen, denselben in `DE` ergänzen,
im Template mit `{{ language.texts().bereich.name }}` verwenden.

## Design

- **Breakpoint:** Ab `1024px` gilt das Desktop-Layout: `@media (min-width: vars.$breakpoint-desktop) { ... }`.
- **Widescreen:** `.content-wrapper` begrenzt den Inhalt, die Hintergründe bleiben bildschirmbreit.
- **Animationen:** `underline-wipe` und `arrow-wipe` in `styles/_animations.scss`.
  Bei der Systemeinstellung "Bewegung reduzieren" werden Animationen abgeschaltet.
- **Hero:** Das Foto wird mit derselben Verzögerung (1.5s) farbig, mit der "Hello world" wechselt.
- **Hover auf der Überschrift:** Jeder Buchstabe ist ein `<span>`. Die andere Schreibweise steht im
  Attribut `data-swap` und wird beim Hover eingeblendet.

## Kontaktformular

1. `contact.ts` prüft die Eingaben. Fehler erscheinen erst, wenn ein Feld verlassen wurde (`touched`).
2. Die Daten gehen als JSON per `POST` an `contact.php`.
3. `contact.php` prüft sie erneut und verschickt sie mit `mail()`.
4. Das Formular zeigt eine Erfolgs- oder Fehlermeldung.

Mit `npm start` läuft kein PHP, deshalb erscheint lokal immer die Fehlermeldung.

## Veröffentlichen

1. Grün markierte Platzhalter in `legal-notice.html` ausfüllen.
2. In `public/contact.php` bei `$sender` eine Adresse der eigenen Domain eintragen.
3. `npm run build`
4. Den **Inhalt** von `dist/Portfolio/browser/` auf den Webspace laden
   (auch die versteckte Datei `.htaccess`).
5. SSL-Zertifikat beim Hosting-Anbieter aktivieren.
6. Testen: Unterseite neu laden, Formular absenden, Mail-Eingang und Spam-Ordner prüfen.

**Website in einem Unterordner** (z. B. `michellereuter.developerakademie.net/portfolio/`):
statt `npm run build` den Befehl `npm run build:da` verwenden und den Inhalt von
`dist/Portfolio/browser/` in den Ordner `portfolio` hochladen. Heißt der Ordner anders,
in `package.json` beim Skript `build:da` den Ordnernamen anpassen.
Sonst ändert sich nichts: Alle Bildpfade sind relativ (`assets/...` ohne `/` am Anfang)
und funktionieren deshalb im Unterordner und direkt auf einer Domain.

## Code-Dokumentation

Klassen, Methoden, Eigenschaften und Typen sind mit [TSDoc](https://tsdoc.org/)-Kommentaren
(`/** ... */`) beschrieben. VS Code zeigt sie beim Darüberfahren an.
