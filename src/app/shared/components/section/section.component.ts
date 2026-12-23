import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

// Sección de la página: <section> con su id y el contenedor centrado; el contenido se proyecta.
// Con `centered` el contenido se centra en columna. Los espacios se ajustan con --section-*; mientras carga reserva --section-busy-min-height.
@Component({
  selector: 'app-section',
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.centered]': 'centered()',
    '[class.busy]': 'busy()'
  }
})
export class SectionComponent {

  readonly sectionId = input<string>();
  readonly label = input<string>();
  readonly labelledBy = input<string>();
  readonly centered = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });

}
