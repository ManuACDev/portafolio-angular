import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { SectionTitleComponent } from './section-title.component';

@Component({
  imports: [SectionTitleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<app-section-title icon="user">Sobre mí</app-section-title>',
})
class HostComponent {}

describe('SectionTitleComponent', () => {
  it('pinta el texto proyectado en un h2 con icono', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe('Sobre mí');
    expect(compiled.querySelector('h2 nex-icon')).not.toBeNull();
  });
});
