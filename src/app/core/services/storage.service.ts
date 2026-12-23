import { Injectable, InjectionToken, inject } from '@angular/core';
import { FirebaseApp } from '@angular/fire/app';

type StorageSdk = typeof import('firebase/storage');

// Carga del SDK de Storage; un token permite sustituirla en los tests
export const STORAGE_SDK = new InjectionToken<() => Promise<StorageSdk>>('STORAGE_SDK', {
  factory: () => () => import('firebase/storage')
});

// El SDK de Storage se carga bajo demanda: solo lo descarga quien edita
@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private readonly app = inject(FirebaseApp);

  private readonly loadSdk = inject(STORAGE_SDK);

  private sdk?: Promise<StorageSdk>;

  // Sube el archivo y devuelve su URL de descarga
  async upload(path: string, file: File): Promise<string> {
    const sdk = await this.load();
    const fileRef = sdk.ref(sdk.getStorage(this.app), path);
    await sdk.uploadBytes(fileRef, file, { contentType: file.type });
    return sdk.getDownloadURL(fileRef);
  }

  // Borra por URL; si no es de Storage (p. ej. un enlace a Drive) o ya no existe, no hace nada
  async remove(url: string): Promise<void> {
    if (!url.includes('firebasestorage.googleapis.com')) {
      return;
    }
    try {
      const sdk = await this.load();
      await sdk.deleteObject(sdk.ref(sdk.getStorage(this.app), url));
    } catch (error) {
      console.warn('No se ha podido borrar la imagen:', error);
    }
  }

  private load(): Promise<StorageSdk> {
    return (this.sdk ??= this.loadSdk());
  }

}
