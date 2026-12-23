import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SessionService } from '../../../core/services/session.service';
import { EditableComponent } from './editable.component';

@Component({
  imports: [EditableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-editable name="Angular" (edit)="edited = edited + 1" (remove)="removed = removed + 1"><p class="contenido">Hola</p></app-editable>'
})
class Host {
  edited = 0;
  removed = 0;
}

describe('EditableComponent', () => {
  let fixture: ComponentFixture<Host>;
  const el = () => fixture.nativeElement as HTMLElement;

  const setAdmin = (admin: boolean) => {
    TestBed.inject(SessionService).user.set(admin ? { uid: 'u', email: null, perfil: 'admin' } : null);
    fixture.detectChanges();
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
  });

  it('proyecta el contenido sin botones si no hay sesión de administrador', () => {
    expect(el().querySelector('.contenido')).not.toBeNull();
    expect(el().querySelector('.actions')).toBeNull();
  });

  it('un usuario sin perfil admin no ve los botones', () => {
    TestBed.inject(SessionService).user.set({ uid: 'u', email: null, perfil: 'usuario' });
    fixture.detectChanges();
    expect(el().querySelector('.actions')).toBeNull();
  });

  it('con sesión de administrador muestra editar y borrar con su nombre accesible', () => {
    setAdmin(true);

    const labels = Array.from(el().querySelectorAll('.actions button')).map(b => b.getAttribute('aria-label'));
    expect(labels).toEqual(['Editar Angular', 'Borrar Angular']);
  });

  it('emite editar y borrar al pulsar cada botón', () => {
    setAdmin(true);
    const [edit, remove] = Array.from(el().querySelectorAll<HTMLButtonElement>('.actions button'));

    edit.click();
    remove.click();

    expect(fixture.componentInstance.edited).toBe(1);
    expect(fixture.componentInstance.removed).toBe(1);
  });
});
