import { Component, computed, input } from '@angular/core';
import { ART, ArtId } from '../data/art';

/** Imagen del portafolio con dimensiones reservadas para evitar saltos de layout. */
@Component({
  selector: 'app-art',
  template: `<img
    [attr.loading]="eager() ? 'eager' : 'lazy'"
    [src]="'art/' + name() + '.webp'"
    [width]="size()[0]"
    [height]="size()[1]"
    [alt]="alt()"
    decoding="async"
  />`,
  styles: `
    :host { display: block; }
    img { width: 100%; height: 100%; object-fit: contain; }
  `,
})
export class Art {
  readonly name = input.required<ArtId>();
  readonly alt = input('');
  readonly eager = input(false);
  protected readonly size = computed(() => ART[this.name()]);
}
