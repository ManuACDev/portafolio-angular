import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastService } from '@manuacdev/nex-ui';
import type { MockedObject } from 'vitest';
import { EditorService } from '../../core/services/editor.service';
import { StorageService } from '../../core/services/storage.service';
import { SkillService } from '../../core/services/skill.service';
import { Skill } from '../../core/models/skill.model';
import { createSpyObj } from '../../testing/test-doubles';
import { EditorPanelComponent } from './editor-panel.component';

describe('EditorPanelComponent', () => {
  let fixture: ComponentFixture<EditorPanelComponent>;
  let editor: EditorService;
  let skills: MockedObject<SkillService>;
  let storage: MockedObject<StorageService>;
  let toast: MockedObject<ToastService>;
  const angular = { id: 2, docId: 'Angular', titulo: 'Angular', img: 'a.png' } as Skill;
  const el = () => fixture.nativeElement as HTMLElement;
  const panel = () => fixture.componentInstance as unknown as {
    save(values: Record<string, unknown>): Promise<void>;
    confirmDelete(): Promise<void>;
    error(): string;
  };

  beforeEach(() => {
    skills = createSpyObj<SkillService>(['create', 'update', 'remove']);
    skills.create.mockResolvedValue({} as Skill);
    skills.update.mockResolvedValue();
    skills.remove.mockResolvedValue();
    storage = createSpyObj<StorageService>(['upload', 'remove']);
    storage.upload.mockResolvedValue('https://storage/new.png');
    storage.remove.mockResolvedValue();
    toast = createSpyObj<ToastService>(['success', 'error']);

    TestBed.configureTestingModule({
      providers: [{ provide: SkillService, useValue: skills }, { provide: StorageService, useValue: storage }, { provide: ToastService, useValue: toast }]
    });
    editor = TestBed.inject(EditorService);
    fixture = TestBed.createComponent(EditorPanelComponent);
    fixture.detectChanges();
  });

  it('cerrado no pinta ni el panel ni el diálogo', () => {
    expect(el().querySelector('.side-panel')).toBeNull();
    expect(el().querySelector('.modal')).toBeNull();
  });

  it('al añadir abre el panel con el formulario vacío', () => {
    editor.edit('skills');
    fixture.detectChanges();

    expect(el().querySelector('.side-panel__title')?.textContent).toContain('Añadir tecnología');
    expect((el().querySelector('input[type="text"]') as HTMLInputElement).value).toBe('');
  });

  it('al editar abre el panel con los datos del elemento', () => {
    editor.edit('skills', angular);
    fixture.detectChanges();

    expect(el().querySelector('.side-panel__title')?.textContent).toContain('Editar tecnología');
    expect((el().querySelector('input[type="text"]') as HTMLInputElement).value).toBe('Angular');
  });

  it('guardar un elemento nuevo lo crea, avisa a la sección y cierra', async () => {
    const changed = editor.version('skills');
    editor.edit('skills');
    fixture.detectChanges();

    const file = new File(['x'], 'r logo.png', { type: 'image/png' });
    await panel().save({ titulo: ' Rust ', img: file });

    expect(storage.upload).toHaveBeenCalledWith(expect.stringMatching(/^Tecnologias\/Rust\/\d+-r-logo\.png$/), file);
    expect(skills.create).toHaveBeenCalledWith({ titulo: 'Rust', img: 'https://storage/new.png' }, 'Rust');
    expect(toast.success).toHaveBeenCalled();
    expect(changed()).toBe(1);
    expect(editor.editing()).toBeNull();
  });

  it('guardar uno existente lo actualiza conservando su id', async () => {
    editor.edit('skills', angular);
    fixture.detectChanges();

    await panel().save({ titulo: 'Angular 21', img: { name: 'a.png', url: 'a.png' } });

    expect(skills.update).toHaveBeenCalledWith({ id: 2, docId: 'Angular', titulo: 'Angular 21', img: 'a.png' });
    expect(skills.create).not.toHaveBeenCalled();
    expect(storage.upload).not.toHaveBeenCalled();
    expect(storage.remove).not.toHaveBeenCalled();
  });

  it('al cambiar la imagen de uno existente borra la anterior', async () => {
    editor.edit('skills', angular);
    fixture.detectChanges();

    await panel().save({ titulo: 'Angular', img: new File(['x'], 'n.png') });

    expect(skills.update).toHaveBeenCalledWith({ ...angular, img: 'https://storage/new.png' });
    expect(storage.remove).toHaveBeenCalledWith('a.png');
  });

  it('si falla el guardado, muestra el error y no cierra ni avisa', async () => {
    skills.update.mockRejectedValue(new Error('denegado'));
    const changed = editor.version('skills');
    editor.edit('skills', angular);
    fixture.detectChanges();

    await panel().save({ titulo: 'X', img: new File(['x'], 'x.png') });

    expect(panel().error()).toContain('No se han podido guardar');
    expect(storage.remove).toHaveBeenCalledWith('https://storage/new.png');
    expect(editor.editing()).not.toBeNull();
    expect(changed()).toBe(0);
  });

  it('borrar pide confirmación y no borra hasta confirmar', () => {
    editor.remove('skills', angular, 'Angular');
    fixture.detectChanges();

    expect(el().querySelector('.modal')?.textContent).toContain('¿Borrar «Angular»?');
    expect(skills.remove).not.toHaveBeenCalled();
  });

  it('confirmar el borrado borra el elemento, avisa a la sección y cierra el diálogo', async () => {
    const changed = editor.version('skills');
    editor.remove('skills', angular, 'Angular');
    fixture.detectChanges();

    await panel().confirmDelete();

    expect(skills.remove).toHaveBeenCalledWith(angular);
    expect(storage.remove).toHaveBeenCalledWith('a.png');
    expect(changed()).toBe(1);
    expect(editor.deleting()).toBeNull();
  });

  it('si falla el borrado, avisa con un toast y cierra el diálogo', async () => {
    skills.remove.mockRejectedValue(new Error('denegado'));
    editor.remove('skills', angular, 'Angular');
    fixture.detectChanges();

    await panel().confirmDelete();

    expect(toast.error).toHaveBeenCalled();
    expect(editor.deleting()).toBeNull();
  });
});
