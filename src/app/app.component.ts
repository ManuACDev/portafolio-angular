import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastContainer } from '@manuacdev/nex-ui';
import { RouterOutlet } from '@angular/router';
import { SessionService } from './core/services/session.service';
import { EditorPanelComponent } from './features/editor/editor-panel.component';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [RouterOutlet, ToastContainer, HeaderComponent, EditorPanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {

  protected readonly session = inject(SessionService);

}
