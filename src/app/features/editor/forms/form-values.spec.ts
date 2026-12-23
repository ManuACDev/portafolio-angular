import { fromRows, fileUrl, text, textOrNull, textOrUndefined, toFileValue, toRows } from './form-values';

describe('form-values', () => {
  it('text recorta y devuelve vacío si no hay valor', () => {
    expect(text({ a: '  hola ' }, 'a')).toBe('hola');
    expect(text({}, 'a')).toBe('');
    expect(text({ a: null }, 'a')).toBe('');
  });

  it('textOrNull y textOrUndefined distinguen el vacío', () => {
    expect(textOrNull({ a: ' ' }, 'a')).toBeNull();
    expect(textOrNull({ a: 'x' }, 'a')).toBe('x');
    expect(textOrUndefined({ a: '' }, 'a')).toBeUndefined();
    expect(textOrUndefined({ a: ' y ' }, 'a')).toBe('y');
  });

  it('toRows y fromRows convierten la lista y descartan las filas vacías', () => {
    expect(toRows(['a', 'b'])).toEqual([{ texto: 'a' }, { texto: 'b' }]);
    expect(toRows(undefined)).toEqual([]);
    expect(fromRows({ l: [{ texto: ' a ' }, { texto: '' }, { texto: 'b' }] }, 'l')).toEqual(['a', 'b']);
    expect(fromRows({}, 'l')).toEqual([]);
  });
});

describe('toFileValue', () => {
  it('sin URL no hay archivo', () => {
    expect(toFileValue(undefined)).toBeNull();
  });

  it('muestra el nombre del archivo de Storage', () => {
    const url = 'https://firebasestorage.googleapis.com/v0/b/x/o/Tecnologias%2Fandroid.webp?alt=media&token=t';
    expect(toFileValue(url)).toEqual({ name: 'android.webp', url });
  });
});

describe('fileUrl', () => {
  it('lee la URL de texto o del archivo guardado', () => {
    expect(fileUrl({ img: ' https://x/a.png ' })).toBe('https://x/a.png');
    expect(fileUrl({ img: { name: 'a.png', url: 'https://x/a.png' } })).toBe('https://x/a.png');
    expect(fileUrl({ img: null })).toBe('');
    expect(fileUrl({ video: 'https://x/v.mp4' }, 'video')).toBe('https://x/v.mp4');
  });
});
