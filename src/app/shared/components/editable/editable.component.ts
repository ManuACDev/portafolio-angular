import { ChangeDetectionStrategy, Component, booleanAttribute, inject, input, output } from '@angular/core';
import { Button } from '@manuacdev/nex-ui';
import { SessionService } from '../../../core/services/session.service';

// Envuelve un elemento editable: con sesión de administrador muestra los botones de editar y borrar.
// Con `inline` van debajo del contenido; si no, flotan en la esquina.
@Component({
  selector: 'app-editable',
  imports: [Button],
  templateUrl: './editable.component.html',
  styleUrl: './editable.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.inline]': 'inline()'
  }
})
export class EditableComponent {

  protected readonly session = inject(SessionService);

  readonly name = input.required<string>();
  readonly inline = input(false, { transform: booleanAttribute });
  readonly edit = output<void>();
  readonly remove = output<void>();

}
