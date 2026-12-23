import { toDocId } from './doc-id';

describe('toDocId', () => {
  it('une las palabras en mayúscula inicial', () => {
    expect(toDocId('Battery Manager')).toBe('BatteryManager');
    expect(toDocId('Indra Prácticas')).toBe('IndraPracticas');
  });

  it('quita acentos, símbolos y espacios sobrantes', () => {
    expect(toDocId('  Ñandú & Co. ')).toBe('NanduCo');
  });

  it('respeta los nombres que ya vienen en mayúsculas', () => {
    expect(toDocId('TypeScript')).toBe('TypeScript');
  });

  it('devuelve vacío si no hay caracteres válidos', () => {
    expect(toDocId('¡¿?!')).toBe('');
  });
});
