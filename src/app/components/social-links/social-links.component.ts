import { Component, DestroyRef, Input, inject, signal } from '@angular/core';
import { Contacto } from '../../models/contacto.model';

/**
 * Enlaces sociales (LinkedIn, GitHub, correo con botón de copiar y CV).
 * Único punto de verdad para estos enlaces: lo usan "Sobre mí" y "Contacto".
 */
@Component({
  selector: 'app-social-links',
  standalone: true,
  imports: [],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.css',
  host: {
    '[class.variant-contacto]': "variant === 'contacto'"
  }
})
export class SocialLinksComponent {

  /** Tiempo que se muestra la confirmación de copiado. */
  static readonly CONFIRMACION_MS = 2000;

  @Input({ required: true }) contacto!: Contacto;

  /** Variación visual según la sección que lo contiene. */
  @Input() variant: 'sobremi' | 'contacto' = 'sobremi';

  /** Indica si se acaba de copiar el correo (muestra la confirmación). */
  readonly copiado = signal(false);

  private timeoutId?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timeoutId));
  }

  copyToClipboard(email: string): Promise<void> {
    if (!navigator.clipboard) {
      console.error('El portapapeles no está disponible en este navegador.');
      return Promise.resolve();
    }
    return navigator.clipboard.writeText(email).then(() => {
      this.copiado.set(true);
      clearTimeout(this.timeoutId);
      this.timeoutId = setTimeout(() => this.copiado.set(false), SocialLinksComponent.CONFIRMACION_MS);
    }).catch(err => {
      console.error('Error al intentar copiar al portapapeles: ', err);
    });
  }

}
