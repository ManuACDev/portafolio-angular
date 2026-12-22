import { TestBed } from '@angular/core/testing';

import { BrandIconComponent } from './brand-icon.component';

describe('BrandIconComponent', () => {
  const iconOf = (name: 'github' | 'linkedin') => {
    const fixture = TestBed.createComponent(BrandIconComponent);
    fixture.componentRef.setInput('name', name);
    fixture.detectChanges();
    return (fixture.nativeElement as HTMLElement).style.getPropertyValue('--brand-icon');
  };

  it('usa el fichero del icono de GitHub', () => {
    expect(iconOf('github')).toContain('/assets/icons/github.svg');
  });

  it('usa el fichero del icono de LinkedIn', () => {
    expect(iconOf('linkedin')).toContain('/assets/icons/linkedin.svg');
  });
});
