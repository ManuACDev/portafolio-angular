import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Button, Link } from '@manuacdev/nex-ui';
import { SessionService } from '../../core/services/session.service';

export interface NavSection {
  id: string;
  title: string;
}

@Component({
  selector: 'app-header',
  imports: [Button, Link],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onWindowScroll()',
    '(document:keydown.escape)': 'onEscape()'
  }
})
export class HeaderComponent {

  protected readonly session = inject(SessionService);

  readonly sections: readonly NavSection[] = [
    { id: 'about', title: 'Sobre Mí' },
    { id: 'skills', title: 'Tecnologías' },
    { id: 'experience', title: 'Experiencia' },
    { id: 'projects', title: 'Proyectos' },
    { id: 'education', title: 'Formación' },
    { id: 'contact', title: 'Contacto' },
  ];

  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);

  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.isMenuOpen.update(isOpen => !isOpen);
  }

  // El scroll suave lo hace styles.scss (scroll-behavior)
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  async logout(): Promise<void> {
    this.closeMenu();
    await this.session.logout();
  }

}
