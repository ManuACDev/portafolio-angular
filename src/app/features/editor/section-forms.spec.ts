import { Education } from '../../core/models/education.model';
import { Experience } from '../../core/models/experience.model';
import { Project } from '../../core/models/project.model';
import { EDUCATION_FORM } from './forms/education.form';
import { EXPERIENCE_FORM } from './forms/experience.form';
import { PROJECT_FORM } from './forms/project.form';
import { SECTION_FORMS } from './section-forms';

describe('formularios de sección', () => {
  it('hay un formulario por cada sección editable', () => {
    expect(Object.keys(SECTION_FORMS).sort()).toEqual(['education', 'experience', 'projects', 'skills']);
  });

  describe('experiencia', () => {
    const experience = {
      id: 2, docId: 'Indra', empresa: 'Indra', puesto: 'Ingeniero', ubicacion: 'Madrid', img: 'i.png',
      fechaInicio: null, fechaFin: null, proyecto: 'Proyecto X', descripcion: 'Texto', responsabilidades: ['A', 'B']
    } as Experience;

    it('lleva el modelo al formulario con las responsabilidades como filas y las fechas vacías', () => {
      const values = EXPERIENCE_FORM.toValues(experience);

      expect(values['fechaInicio']).toBe('');
      expect(values['responsabilidades']).toEqual([{ texto: 'A' }, { texto: 'B' }]);
    });

    it('al guardar sin cambios devuelve los mismos datos', () => {
      const { id, docId, ...data } = experience;

      expect(EXPERIENCE_FORM.toData(EXPERIENCE_FORM.toValues(experience))).toEqual(data);
      expect([id, docId]).toEqual([2, 'Indra']);
    });

    it('las fechas vacías se guardan como null y los textos opcionales vacíos se omiten', () => {
      const data = EXPERIENCE_FORM.toData({ ...EXPERIENCE_FORM.toValues(experience), fechaInicio: ' ', proyecto: '', descripcion: '', responsabilidades: [{ texto: 'X' }, { texto: '' }] });

      expect(data.fechaInicio).toBeNull();
      expect(data.proyecto).toBeUndefined();
      expect(data.descripcion).toBeUndefined();
      expect(data.responsabilidades).toEqual(['X']);
    });

    it('el nombre del documento sale de la empresa', () => {
      expect(EXPERIENCE_FORM.nameOf({ empresa: ' Indra ' })).toBe('Indra');
    });
  });

  describe('formación', () => {
    const education = {
      id: '1', docId: 'CampusFP', grado: 'DAM', academia: 'Campus FP', ubicacion: 'Getafe', img: 'c.webp',
      fechaInicio: 'oct. 2020', fechaFin: 'jun. 2022', aptitudes: ['Java, MySQL', 'Angular, Git']
    } as Education;

    it('conserva fechas y aptitudes al guardar sin cambios', () => {
      const { id, docId, ...data } = education;

      expect(EDUCATION_FORM.toData(EDUCATION_FORM.toValues(education))).toEqual(data);
      expect([id, docId]).toEqual(['1', 'CampusFP']);
    });

    it('el nombre del documento sale del centro', () => {
      expect(EDUCATION_FORM.nameOf({ academia: 'Campus FP' })).toBe('Campus FP');
    });
  });

  describe('proyecto', () => {
    const project = {
      id: '3', docId: 'PolyBank', nombre: 'PolyBank', descripcion: 'App', img: 'p.png',
      botonCodigo: { activo: true, url: 'https://git/x' }, botonDemo: { activo: false }, botonVideo: { activo: true, video: 'https://v/x' }
    } as Project;

    it('aplana los tres botones en el formulario', () => {
      const values = PROJECT_FORM.toValues(project);

      expect(values).toMatchObject({ codigoActivo: true, codigoUrl: 'https://git/x', demoActivo: false, demoUrl: '', videoActivo: true, videoFile: { name: 'https://v/x', url: 'https://v/x' } });
    });

    it('al guardar sin cambios devuelve la misma estructura de botones', () => {
      const data = PROJECT_FORM.toData(PROJECT_FORM.toValues(project));

      expect(data.botonCodigo).toEqual({ activo: true, url: 'https://git/x' });
      expect(data.botonDemo).toEqual({ activo: false });
      expect(data.botonVideo).toEqual({ activo: true, video: 'https://v/x' });
    });

    it('un botón desactivado no guarda su URL aunque quede escrita', () => {
      const data = PROJECT_FORM.toData({ ...PROJECT_FORM.toValues(project), codigoActivo: false });

      expect(data.botonCodigo).toEqual({ activo: false });
    });

    it('las URL solo se piden y se muestran con su botón activo', () => {
      const demoUrl = PROJECT_FORM.fields.find(field => field.key === 'demoUrl')!;

      expect(demoUrl.visibleWhen!({ demoActivo: false })).toBe(false);
      expect(demoUrl.visibleWhen!({ demoActivo: true })).toBe(true);
    });
  });
});
