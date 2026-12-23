import { TestBed } from '@angular/core/testing';
import { EditorService } from './editor.service';

describe('EditorService', () => {
  let service: EditorService;

  beforeEach(() => {
    service = TestBed.inject(EditorService);
  });

  it('edit abre un elemento nuevo o uno existente y closeEdit lo cierra', () => {
    service.edit('skills');
    expect(service.editing()).toEqual({ section: 'skills', item: undefined });

    service.edit('projects', { id: '1', docId: 'PolyBank', img: '' });
    expect(service.editing()?.item?.docId).toBe('PolyBank');

    service.closeEdit();
    expect(service.editing()).toBeNull();
  });

  it('remove pide confirmar el borrado de un elemento y closeDelete lo cancela', () => {
    service.remove('skills', { id: 1, docId: 'Git', img: '' }, 'Git');
    expect(service.deleting()?.item.docId).toBe('Git');
    expect(service.deleting()?.name).toBe('Git');

    service.closeDelete();
    expect(service.deleting()).toBeNull();
  });

  it('changed avisa solo a la sección afectada', () => {
    const skills = service.version('skills');
    const projects = service.version('projects');

    service.changed('skills');
    service.changed('skills');

    expect(skills()).toBe(2);
    expect(projects()).toBe(0);
  });
});
