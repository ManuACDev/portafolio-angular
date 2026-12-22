import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { SectionComponent } from './section.component';

@Component({
  imports: [SectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-section sectionId="demo"><p>Contenido</p></app-section>',
})
class HostComponent {}

describe('SectionComponent', () => {
  it('pinta una section con el id indicado y el contenido proyectado', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.id).toBe('demo');
    expect(section?.querySelector('.container p')?.textContent).toBe('Contenido');
  });

  it('sin id ni etiqueta no pinta esos atributos', () => {
    const fixture = TestBed.createComponent(SectionComponent);
    fixture.detectChanges();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.hasAttribute('id')).toBe(false);
    expect(section?.hasAttribute('aria-label')).toBe(false);
  });

  it('con aria-label y centered lo refleja', () => {
    const fixture = TestBed.createComponent(SectionComponent);
    fixture.componentRef.setInput('label', 'Contacto');
    fixture.componentRef.setInput('centered', true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('section')?.getAttribute('aria-label')).toBe('Contacto');
    expect(el.classList).toContain('centered');
  });
});
