import { computed, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, Observable, of } from 'rxjs';

export interface LoadedResource<T> {
  readonly data: Signal<T>;
  readonly loading: Signal<boolean>;
  readonly failed: Signal<boolean>;
}

type State<T> = { status: 'loading' | 'error' } | { status: 'ready'; data: T };

// Convierte una lectura en señales de datos, carga y error; debe llamarse en un contexto de inyección
export function loadResource<T>(source$: Observable<T>, errorMessage: string, initial: T): LoadedResource<T> {
  const state = toSignal(
    source$.pipe(
      map((data): State<T> => ({ status: 'ready', data })),
      catchError(error => {
        console.error(errorMessage, error);
        return of<State<T>>({ status: 'error' });
      })
    ),
    { initialValue: { status: 'loading' } as State<T> }
  );

  return {
    data: computed(() => {
      const current = state();
      return current.status === 'ready' ? current.data : initial;
    }),
    loading: computed(() => state().status === 'loading'),
    failed: computed(() => state().status === 'error')
  };
}
