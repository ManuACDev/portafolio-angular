import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { Contacto } from '../../models/contacto.model';

// Enlaces de LinkedIn, GitHub, correo y CV de "Sobre mí" y "Contacto"
@Component({
  selector: 'app-social-links',
  standalone: true,
  imports: [],
  templateUrl: './social-links.component.html',
  styleUrl: './social-links.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.variant-contacto]': "variant() === 'contacto'"
  }
})
export class SocialLinksComponent {

  static readonly CONFIRMACION_MS = 2000;

  readonly contacto = input.required<Contacto>();
  readonly variant = input<'sobremi' | 'contacto'>('sobremi');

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
