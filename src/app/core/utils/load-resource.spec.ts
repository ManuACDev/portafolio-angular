import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';

import { loadResource } from './load-resource';

describe('loadResource', () => {
  const create = <T>(source$: Parameters<typeof loadResource<T>>[0], initial: T) =>
    TestBed.runInInjectionContext(() => loadResource(source$, 'Error: ', initial));

  it('empieza cargando, con el valor inicial', () => {
    const resource = create(new Subject<number[]>(), []);

    expect(resource.loading()).toBe(true);
    expect(resource.failed()).toBe(false);
    expect(resource.data()).toEqual([]);
  });

  it('al llegar los datos deja de cargar y los expone', () => {
    const resource = create(of([1, 2]), []);

    expect(resource.loading()).toBe(false);
    expect(resource.failed()).toBe(false);
    expect(resource.data()).toEqual([1, 2]);
  });

  it('si falla, registra el error y lo marca sin romper', () => {
    const error = new Error('sin conexión');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const resource = create(throwError(() => error), []);

    expect(resource.failed()).toBe(true);
    expect(resource.loading()).toBe(false);
    expect(resource.data()).toEqual([]);
    expect(consoleError).toHaveBeenCalledWith('Error: ', error);
  });
});
