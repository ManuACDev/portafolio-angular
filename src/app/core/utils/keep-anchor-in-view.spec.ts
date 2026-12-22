import type { Mock } from 'vitest';
import { keepAnchorInView } from './keep-anchor-in-view';

describe('keepAnchorInView', () => {
  let resize: () => void;
  let disconnect: Mock;
  let scrollIntoView: Mock;

  beforeEach(() => {
    disconnect = vi.fn();
    scrollIntoView = vi.fn();
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback: () => void) { resize = callback; }
      observe(): void { /* sin efecto */ }
      disconnect = disconnect;
    });
    document.body.innerHTML = '<section id="skills"></section>';
    document.getElementById('skills')!.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.location.hash = '';
  });

  it('vuelve a la sección del hash cuando cambia la altura', () => {
    window.location.hash = '#skills';
    keepAnchorInView();
    resize();
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant' });
  });

  it('se detiene con el primer gesto del usuario', () => {
    window.location.hash = '#skills';
    keepAnchorInView();
    window.dispatchEvent(new Event('wheel'));
    expect(disconnect).toHaveBeenCalled();
  });

  it('no observa nada si no hay hash', () => {
    window.location.hash = '';
    const stop = keepAnchorInView();
    stop();
    expect(disconnect).not.toHaveBeenCalled();
  });
});
