import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ToastContainer } from '@manuacdev/nex-ui';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { HomeComponent } from './features/home/home.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [RouterOutlet, ToastContainer, HeaderComponent, HomeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {}
