import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { LangService } from '../core/lang';
import { ART, ArtId } from '../data/art';
import { CHAPTERS, PROJECTS } from '../data/projects';
import { Art } from '../ui/art';
import { Lightbox } from '../ui/lightbox';

const GAP = 24;
/** Las filas no superan esta ampliación sobre el tamaño real del archivo, para no perder nitidez. */
const MAX_UPSCALE = 1.15;
const MAX_ROW_HEIGHT = 760;
/** Las filas más anchas que esto comparten borde izquierdo y derecho; las menores van centradas. */
const FULL_ROW = 900;

@Component({
  selector: 'app-project',
  imports: [RouterLink, Art, Lightbox],
  template: `
    @if (project(); as p) {
      <article class="wrap">
        <header>
          <a class="back" routerLink="/" [fragment]="p.chapter">{{ i18n.t(chapter().title) }}</a>
          <h1>{{ i18n.t(p.title) }}</h1>
          <p class="summary">{{ i18n.t(p.summary) }}</p>
          <dl>
            <div>
              <dt>{{ i18n.t({ es: 'Cliente', en: 'Client' }) }}</dt>
              <dd>{{ p.client }}</dd>
            </div>
            <div>
              <dt>{{ i18n.t({ es: 'Entregable', en: 'Deliverable' }) }}</dt>
              <dd>{{ i18n.t(p.deliverables) }}</dd>
            </div>
            @if (p.year) {
              <div>
                <dt>{{ i18n.t({ es: 'Año', en: 'Year' }) }}</dt>
                <dd>{{ p.year }}</dd>
              </div>
            }
          </dl>
        </header>

        <div class="gallery">
          @for (row of rows(); track $index) {
            <div class="row" [class.many]="row.items.length > 2" [style.max-width.px]="row.maxWidth">
              @for (i of row.items; track i.id) {
                <button
                  type="button"
                  [style.flex-grow]="i.ratio"
                  [style.aspect-ratio]="i.ratio"
                  (click)="box.show(i.id)"
                  [attr.aria-label]="i18n.t({ es: 'Ampliar pieza', en: 'Enlarge piece' }) + ' ' + i.n + ', ' + i18n.t(p.title)"
                >
                  <app-art [name]="i.id" [eager]="i.n < 3" />
                </button>
              }
            </div>
          }
        </div>
      </article>

      <nav class="wrap" [attr.aria-label]="i18n.t({ es: 'Otros proyectos', en: 'Other projects' })">
        <div class="pager">
          <a [routerLink]="['/proyecto', around().prev.slug]">
            <small>{{ i18n.t({ es: 'Anterior', en: 'Previous' }) }}</small>{{ i18n.t(around().prev.title) }}
          </a>
          <a [routerLink]="['/proyecto', around().next.slug]">
            <small>{{ i18n.t({ es: 'Siguiente', en: 'Next' }) }}</small>{{ i18n.t(around().next.title) }}
          </a>
        </div>
      </nav>

      <app-lightbox #box [pieces]="pieces()" [label]="i18n.t(p.title)" />
    }
  `,
  styles: `
    header { text-align: center; padding-block: clamp(40px, 6vw, 80px) clamp(36px, 5vw, 64px); }
    .back { display: inline-block; padding: 10px 0; color: var(--accent); font-weight: 500; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 5px; transition: text-decoration-color 0.2s; }
    .back:hover { text-decoration-color: currentColor; }
    h1 { font-size: clamp(2.25rem, 6vw, 5rem); line-height: 1.06; letter-spacing: -0.035em; margin-top: 4px; }
    .summary { max-width: 42rem; margin: 22px auto 0; font-size: 1.0625rem; }
    dl { display: flex; justify-content: center; flex-wrap: wrap; gap: 20px clamp(28px, 5vw, 72px); margin-top: 32px; }
    dt { font-size: 0.875rem; }
    dd { color: var(--ink); font-weight: 500; line-height: 1.5; }

    .gallery { display: grid; gap: 24px; }
    .row { display: flex; gap: 24px; width: 100%; margin-inline: auto; }
    .row button { flex: 1 1 0; min-width: 0; display: block; cursor: zoom-in; box-shadow: 0 0 0 1px var(--line); transition: box-shadow 0.25s; }
    .row button:hover { box-shadow: 0 16px 36px -14px rgb(43 16 25 / 0.4); }

    .pager { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gap); margin-block: var(--section); }
    .pager a { border-top: 1px solid var(--ink); padding-top: 14px; color: var(--ink); font-size: clamp(1.125rem, 2.4vw, 1.75rem); line-height: 1.3; transition: color 0.2s; }
    .pager a:last-child { text-align: right; }
    .pager a:hover { color: var(--accent); }
    small { display: block; font-size: 0.875rem; color: var(--text); margin-bottom: 4px; }

    @media (max-width: 600px) {
      .gallery, .row { gap: 12px; }
      .row:not(.many) { flex-direction: column; }
      .row:not(.many) button { flex: none; width: 100%; }
      .row.many { flex-wrap: wrap; justify-content: center; }
      .row.many button { flex: 0 0 calc(50% - 6px) !important; }
    }
  `,
})
export class ProjectPage {
  protected readonly i18n = inject(LangService);
  readonly slug = input.required<string>();

  private readonly position = computed(() => PROJECTS.findIndex((p) => p.slug === this.slug()));
  protected readonly project = computed(() => PROJECTS.find((p) => p.slug === this.slug()));
  protected readonly chapter = computed(() => CHAPTERS.find((c) => c.id === this.project()?.chapter) ?? CHAPTERS[0]);
  protected readonly around = computed(() => {
    const i = this.position();
    const n = PROJECTS.length;
    return { prev: PROJECTS[(i - 1 + n) % n], next: PROJECTS[(i + 1) % n] };
  });
  protected readonly pieces = computed(() => this.project()?.rows.flat() ?? []);
  protected readonly rows = computed(() => {
    let n = 0;
    const rows = (this.project()?.rows ?? []).map((ids: ArtId[]) => {
      const items = ids.map((id) => ({ id, ratio: ART[id][0] / ART[id][1], n: ++n }));
      const height = Math.min(MAX_ROW_HEIGHT, MAX_UPSCALE * Math.min(...ids.map((id) => ART[id][1])));
      const ratios = items.reduce((sum, i) => sum + i.ratio, 0);
      return { items, maxWidth: Math.round(height * ratios + GAP * (ids.length - 1)) };
    });
    const edge = Math.min(...rows.map((r) => r.maxWidth).filter((w) => w >= FULL_ROW));
    return rows.map((r) => ({ ...r, maxWidth: Math.min(r.maxWidth, edge) }));
  });

  constructor() {
    const title = inject(Title);
    const router = inject(Router);
    effect(() => {
      const p = this.project();
      if (p) title.setTitle(`${this.i18n.t(p.title)} | Génesis Ondarza`);
      else router.navigateByUrl('/');
    });
  }
}
