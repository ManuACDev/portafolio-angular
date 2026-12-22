import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

export interface NavSection {
  id: string;
  title: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onWindowScroll()',
    '(document:keydown.escape)': 'onEscape()'
  }
})
export class HeaderComponent {

  readonly sections: readonly NavSection[] = [
    { id: 'sobremi', title: 'Sobre Mí' },
    { id: 'tecnologias', title: 'Tecnologías' },
    { id: 'experiencia', title: 'Experiencia' },
    { id: 'proyectos', title: 'Proyectos' },
    { id: 'formacion', title: 'Formación' },
    { id: 'contacto', title: 'Contacto' },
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

}
