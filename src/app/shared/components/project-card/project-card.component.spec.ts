import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectCardComponent } from './project-card.component';
import { Project } from '../../../core/models/project.model';

describe('ProjectCardComponent', () => {
  let fixture: ComponentFixture<ProjectCardComponent>;

  const render = (project: Project) => {
    fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', project);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  const base: Project = {
    id: 1,
    nombre: 'Proyecto',
    img: 'a.png',
    descripcion: 'Descripción',
    botonVideo: { activo: false },
    botonDemo: { activo: false },
    botonCodigo: { activo: false },
  };

  beforeEach(() => TestBed.configureTestingModule({ imports: [ProjectCardComponent] }));

  it('muestra nombre, descripción e imagen', () => {
    const el = render(base);

    expect(el.querySelector('h3')?.textContent?.trim()).toBe('Proyecto');
    expect(el.querySelector('p')?.textContent?.trim()).toBe('Descripción');
    expect(el.querySelector('img')?.getAttribute('alt')).toBe('Proyecto');
  });

  it('no muestra botones si ninguno está activo', () => {
    expect(render(base).querySelectorAll('nex-button').length).toBe(0);
  });

  it('muestra solo los botones activos con su enlace', () => {
    const el = render({
      ...base,
      botonCodigo: { activo: true, url: 'https://example.com/codigo' },
      botonVideo: { activo: true, video: 'https://example.com/video' },
    });

    expect(el.querySelector('.link-code a')?.getAttribute('href')).toBe('https://example.com/codigo');
    expect(el.querySelector('.link-video a')?.getAttribute('href')).toBe('https://example.com/video');
    expect(el.querySelector('.link-demo')).toBeNull();
  });
});
