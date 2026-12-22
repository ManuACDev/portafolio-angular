import { TestBed } from '@angular/core/testing';

import { SkillCardComponent } from './skill-card.component';

describe('SkillCardComponent', () => {
  it('muestra el logo con su texto alternativo y el nombre', () => {
    const fixture = TestBed.createComponent(SkillCardComponent);
    fixture.componentRef.setInput('image', 'angular.png');
    fixture.componentRef.setInput('title', 'Angular');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('img')?.getAttribute('src')).toBe('angular.png');
    expect(el.querySelector('img')?.getAttribute('alt')).toBe('Angular');
    expect(el.querySelector('p')?.textContent?.trim()).toBe('Angular');
  });
});
