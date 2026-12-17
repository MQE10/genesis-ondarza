import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LangService } from './core/lang';
import { CONTACT } from './data/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <a class="skip" href="#contenido" (click)="skip($event, main)">{{ i18n.t({ es: 'Saltar al contenido', en: 'Skip to content' }) }}</a>

    <header>
      <div class="wrap bar">
        <a class="name" routerLink="/" [attr.aria-label]="i18n.t({ es: 'Génesis Ondarza, inicio', en: 'Génesis Ondarza, home' })">
          <b>Génesis</b> Ondarza
        </a>
        <nav [attr.aria-label]="i18n.t({ es: 'Principal', en: 'Main' })">
          @for (l of links; track l.id) {
            <a [routerLink]="l.id === 'contacto' ? [] : ['/']" [fragment]="l.id">{{ i18n.t(l.label) }}</a>
          }
        </nav>
        <button
          type="button"
          class="lang"
          (click)="i18n.toggle()"
          [attr.aria-label]="i18n.lang() === 'es' ? 'Switch to English' : 'Cambiar a español'"
        >
          <span [class.on]="i18n.lang() === 'es'">ES</span>
          <span [class.on]="i18n.lang() === 'en'">EN</span>
        </button>
      </div>
    </header>

    <main id="contenido" tabindex="-1" #main><router-outlet /></main>

    <footer id="contacto">
      <div class="wrap">
        <h2>{{ i18n.t({ es: 'Conversemos', en: 'Let’s talk' }) }}</h2>
        <p>
          {{ i18n.t({
            es: 'Si tu equipo busca diseño gráfico con criterio de comunicación, escríbeme.',
            en: 'If your team is looking for graphic design with a communicator’s judgement, write to me.'
          }) }}
        </p>
        <a class="btn solid" [href]="'mailto:' + c.email">{{ i18n.t({ es: 'Escribir un correo', en: 'Send an email' }) }}</a>
        <ul>
          <li><a [href]="'mailto:' + c.email">{{ c.email }}</a></li>
          <li><a [href]="c.phoneHref">{{ c.phone }}</a></li>
          <li><a [href]="c.linkedinHref" target="_blank" rel="noopener">{{ c.linkedin }}</a></li>
        </ul>
      </div>
    </footer>
  `,
  styles: `
    .skip { position: fixed; left: 16px; top: -80px; z-index: 30; background: var(--ink); color: #fff; padding: 12px 20px; border-radius: var(--radius); }
    .skip:focus { top: 14px; }
    main:focus { outline: none; }

    header { position: sticky; top: 0; z-index: 20; background: var(--paper); }
    header::after { content: ''; display: block; height: 2px; background: var(--grad); }
    .bar { height: calc(var(--header) - 2px); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; }
    .name { font-size: 1.125rem; font-weight: 300; color: var(--ink); white-space: nowrap; justify-self: start; padding-block: 10px; }
    .name b { font-weight: 500; }
    nav { display: flex; gap: 8px; }
    nav a { padding: 10px 14px; font-size: 0.9375rem; color: var(--text); transition: color 0.2s; }
    nav a:hover { color: var(--accent); }
    .lang { justify-self: end; display: flex; min-height: 44px; align-items: center; font-size: 0.875rem; }
    .lang span { padding: 5px 11px; border-radius: 999px; color: var(--text); transition: background-color 0.2s, color 0.2s; }
    .lang .on { background: var(--ink); color: #fff; }

    footer { background: var(--grad); color: var(--ink); text-align: center; padding-block: var(--section) 56px; }
    h2 { font-size: clamp(2.75rem, 8vw, 6.5rem); font-weight: 200; line-height: 1.05; letter-spacing: -0.03em; }
    footer p { max-width: 34rem; margin: 20px auto 32px; font-size: 1.125rem; }
    ul { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: clamp(56px, 8vw, 104px); border-top: 1px solid rgb(43 16 25 / 0.35); padding-top: 20px; }
    li a { display: inline-block; padding: 10px 0; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 5px; transition: text-decoration-color 0.2s; }
    li a:hover { text-decoration-color: currentColor; }

    @media (max-width: 820px) {
      .bar { grid-template-columns: 1fr auto; height: auto; padding-top: 8px; row-gap: 0; column-gap: 12px; }
      nav { grid-row: 2; grid-column: 1 / -1; justify-content: space-between; gap: 0; }
      nav a { padding: 11px 0; font-size: 0.875rem; }
      ul { grid-template-columns: 1fr; }
    }
  `,
})
export class App {
  protected readonly i18n = inject(LangService);
  protected readonly c = CONTACT;
  protected readonly links = [
    { id: 'proyectos', label: { es: 'Proyectos', en: 'Work' } },
    { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
    { id: 'experiencia', label: { es: 'Experiencia', en: 'Experience' } },
    { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
  ];

  protected skip(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
