import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimelineItemComponent } from './timeline-item.component';

describe('TimelineItemComponent', () => {
  let fixture: ComponentFixture<TimelineItemComponent>;
  let compiled: HTMLElement;

  const create = (inputs: Record<string, unknown> = {}) => {
    fixture = TestBed.createComponent(TimelineItemComponent);
    const base = {
      image: 'logo.png',
      imageAlt: 'Empresa',
      heading: 'Puesto',
      subheading: 'Empresa, Madrid',
      startDate: '2020',
      endDate: '2022',
      ...inputs,
    };
    Object.entries(base).forEach(([name, value]) => fixture.componentRef.setInput(name, value));
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [TimelineItemComponent] }));

  it('pinta el logo, el título, el subtítulo y el periodo', () => {
    create();

    expect(compiled.querySelector('img')?.getAttribute('src')).toBe('logo.png');
    expect(compiled.querySelector('img')?.getAttribute('alt')).toBe('Empresa');
    expect(compiled.querySelector('h3')?.textContent?.trim()).toBe('Puesto');
    expect(compiled.querySelector('h4')?.textContent?.trim()).toBe('Empresa, Madrid');
    expect(compiled.querySelector('.period')?.textContent?.trim()).toBe('2020 - 2022');
  });

  it('solo pinta las fechas que existen', () => {
    create({ endDate: null });
    expect(compiled.querySelector('.period')?.textContent?.trim()).toBe('2020');

    create({ startDate: undefined, endDate: '2022' });
    expect(compiled.querySelector('.period')?.textContent?.trim()).toBe('2022');
  });

  it('no pinta el periodo si no hay fechas', () => {
    create({ startDate: null, endDate: null });

    expect(compiled.querySelector('.period')).toBeNull();
  });

  it('no pinta el destacado ni la descripción si no se indican', () => {
    create();

    expect(compiled.querySelectorAll('p')).toHaveLength(0);
  });

  it('pinta el destacado y la descripción si se indican', () => {
    create({ highlight: 'Proyecto', description: 'Descripción' });

    const texts = Array.from(compiled.querySelectorAll('p')).map((el) => el.textContent?.trim());
    expect(texts).toEqual(['Proyecto', 'Descripción']);
  });

  it('pinta una etiqueta por cada tag', () => {
    create({ tags: ['Angular', 'Firebase'] });

    const texts = Array.from(compiled.querySelectorAll('.tags nex-tag')).map((el) => el.textContent?.trim());
    expect(texts).toEqual(['Angular', 'Firebase']);
  });

  it('pinta un elemento por cada punto de la lista', () => {
    create({ items: ['Uno', 'Dos'] });

    const texts = Array.from(compiled.querySelectorAll('li')).map((el) => el.textContent?.trim());
    expect(texts).toEqual(['Uno', 'Dos']);
  });
});
