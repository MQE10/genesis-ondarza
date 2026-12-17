import { Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang';
import { ART, ArtId } from '../data/art';
import { ABOUT, CONTACT, JOBS, SKILLS } from '../data/profile';
import { CHAPTERS, projectsOf } from '../data/projects';
import { Art } from '../ui/art';
import { Heading } from '../ui/heading';
import { ProjectCard } from '../ui/project-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Art, Heading, ProjectCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly i18n = inject(LangService);
  protected readonly chapters = CHAPTERS.map((c) => ({ ...c, projects: projectsOf(c.id) }));
  protected readonly about = ABOUT;
  protected readonly jobs = JOBS;
  protected readonly skills = SKILLS;
  protected readonly cv = CONTACT.cv;
  protected readonly art = ART;

  /** Cinco piezas 4:5 en composición simétrica alrededor de la central. */
  protected readonly covers: { art: ArtId; slug: string; name: string }[] = [
    { art: 'piel-lista', slug: 'piel-humana', name: 'Piel Humana' },
    { art: 'cop30-vertical', slug: 'cop30-redes', name: 'COP30' },
    { art: 'trayectorias', slug: 'trayectorias-que-inspiran', name: 'Trayectorias que inspiran' },
    { art: 'piel-club', slug: 'piel-humana', name: 'Piel Humana, Club de bienestar' },
    { art: 'piel-taller', slug: 'piel-humana', name: 'Piel Humana, taller' },
  ];

  constructor() {
    const title = inject(Title);
    effect(() =>
      title.setTitle(
        this.i18n.t({
          es: 'Génesis Ondarza | Portafolio de diseño gráfico',
          en: 'Génesis Ondarza | Graphic design portfolio',
        }),
      ),
    );
  }
}
