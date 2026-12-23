import { TestBed } from '@angular/core/testing';
import { FirebaseApp } from '@angular/fire/app';
import { STORAGE_SDK, StorageService } from './storage.service';

describe('StorageService', () => {
  const sdk = {
    getStorage: vi.fn(() => 'storage'),
    ref: vi.fn((_storage: unknown, path: string) => ({ path })),
    uploadBytes: vi.fn(),
    getDownloadURL: vi.fn(),
    deleteObject: vi.fn()
  };
  let service: StorageService;

  beforeEach(() => {
    vi.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [
        { provide: FirebaseApp, useValue: {} },
        { provide: StorageService, useClass: StorageService },
        { provide: STORAGE_SDK, useValue: () => Promise.resolve(sdk) }
      ]
    });
    service = TestBed.inject(StorageService);
  });

  it('sube el archivo y devuelve su URL', async () => {
    const file = new File(['x'], 'a.png', { type: 'image/png' });
    sdk.uploadBytes.mockResolvedValue({});
    sdk.getDownloadURL.mockResolvedValue('https://storage/a.png');

    expect(await service.upload('Tecnologias/A/a.png', file)).toBe('https://storage/a.png');
    expect(sdk.uploadBytes).toHaveBeenCalledWith({ path: 'Tecnologias/A/a.png' }, file, { contentType: 'image/png' });
  });

  it('borra por URL', async () => {
    sdk.deleteObject.mockResolvedValue(undefined);

    await service.remove('https://firebasestorage.googleapis.com/v0/b/x/o/a.png');

    expect(sdk.ref).toHaveBeenCalledWith('storage', 'https://firebasestorage.googleapis.com/v0/b/x/o/a.png');
    expect(sdk.deleteObject).toHaveBeenCalled();
  });

  it('ignora las URLs que no son de Storage', async () => {
    await service.remove('https://drive.google.com/file/d/1/view');

    expect(sdk.deleteObject).not.toHaveBeenCalled();
  });

  it('si no puede borrar, avisa y no falla', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    sdk.deleteObject.mockRejectedValue(new Error('no existe'));

    await expect(service.remove('https://firebasestorage.googleapis.com/v0/b/x/o/a.png')).resolves.toBeUndefined();
    expect(warn).toHaveBeenCalled();
  });
});
