import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang';
import { Project } from '../data/projects';
import { Art } from './art';

/** Portada completa, sin recortes, centrada sobre un paspartú de proporción fija. */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink, Art],
  template: `
    <a [routerLink]="['/proyecto', project().slug]">
      <div class="mat" [style.background-color]="project().mat"><app-art [name]="project().cover" /></div>
      <h3>{{ i18n.t(project().title) }}</h3>
      <p>{{ i18n.t(project().deliverables) }}</p>
    </a>
  `,
  styles: `
    :host { display: block; }
    a { display: block; }
    .mat { position: relative; aspect-ratio: var(--mat-ratio, 4 / 3); border-radius: var(--radius); overflow: hidden; }
    app-art { position: absolute; inset: 9%; transition: transform 0.45s var(--ease); filter: drop-shadow(0 10px 18px rgb(43 16 25 / 0.16)); }
    a:hover app-art, a:focus-visible app-art { transform: scale(1.04); }
    h3 { margin-top: 16px; font-size: 1.125rem; font-weight: 500; line-height: 1.35; transition: color 0.2s; }
    a:hover h3 { color: var(--accent); }
    p { font-size: 0.9375rem; line-height: 1.5; margin-top: 2px; }
  `,
})
export class ProjectCard {
  protected readonly i18n = inject(LangService);
  readonly project = input.required<Project>();
}
