'use strict';

const { assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const { deleteObject, getBytes, ref, uploadBytes } = require('firebase/storage');
const { createEnv, contexts } = require('./helpers');

const PNG = { contentType: 'image/png' };
const bytes = (size) => new Uint8Array(size);

describe('Reglas de Storage', () => {
  let env;

  before(async () => {
    env = await createEnv();
  });

  beforeEach(async () => {
    await env.clearStorage();
    await env.withSecurityRulesDisabled(async (context) => {
      await uploadBytes(ref(context.storage(), 'Proyectos/p1/foto.png'), bytes(10), PNG);
      await uploadBytes(ref(context.storage(), 'Otra/foto.png'), bytes(10), PNG);
    });
  });

  after(() => env.cleanup());

  const storage = (who) => contexts(env)[who].storage();

  for (const who of ['anónimo', 'usuario con sesión', 'usuario con claim admin']) {
    it(`puede leer las imágenes de las carpetas de la web: ${who}`, async () => {
      await assertSucceeds(getBytes(ref(storage(who), 'Proyectos/p1/foto.png')));
    });

    it(`no puede leer fuera de esas carpetas: ${who}`, async () => {
      await assertFails(getBytes(ref(storage(who), 'Otra/foto.png')));
    });
  }

  for (const who of ['anónimo', 'usuario con sesión']) {
    it(`no puede subir, sobrescribir ni borrar: ${who}`, async () => {
      await assertFails(uploadBytes(ref(storage(who), 'Proyectos/p1/nueva.png'), bytes(10), PNG));
      await assertFails(uploadBytes(ref(storage(who), 'Proyectos/p1/foto.png'), bytes(10), PNG));
      await assertFails(deleteObject(ref(storage(who), 'Proyectos/p1/foto.png')));
    });
  }

  describe('administrador', () => {
    const admin = () => storage('usuario con claim admin');

    it('sube, sobrescribe y borra imágenes de las cuatro carpetas', async () => {
      for (const folder of ['Tecnologias', 'Experiencias', 'Proyectos', 'Formaciones']) {
        const file = ref(admin(), `${folder}/x/nueva.png`);
        await assertSucceeds(uploadBytes(file, bytes(10), PNG));
        await assertSucceeds(uploadBytes(file, bytes(20), PNG));
        await assertSucceeds(deleteObject(file));
      }
    });

    it('no sube archivos que no son imagen', async () => {
      await assertFails(uploadBytes(ref(admin(), 'Proyectos/p1/doc.pdf'), bytes(10), { contentType: 'application/pdf' }));
    });

    it('no sube imágenes de 5 MB o más', async () => {
      await assertFails(uploadBytes(ref(admin(), 'Proyectos/p1/grande.png'), bytes(5 * 1024 * 1024), PNG));
      await assertSucceeds(uploadBytes(ref(admin(), 'Proyectos/p1/justa.png'), bytes(5 * 1024 * 1024 - 1), PNG));
    });

    it('sube vídeos solo en Proyectos y de menos de 100 MB', async () => {
      const MP4 = { contentType: 'video/mp4' };
      await assertSucceeds(uploadBytes(ref(admin(), 'Proyectos/p1/demo.mp4'), bytes(1024), MP4));
      await assertFails(uploadBytes(ref(admin(), 'Tecnologias/x/demo.mp4'), bytes(1024), MP4));
      await assertFails(uploadBytes(ref(admin(), 'Proyectos/p1/grande.mp4'), bytes(100 * 1024 * 1024), MP4));
    });

    it('no escribe ni borra fuera de las cuatro carpetas', async () => {
      await assertFails(uploadBytes(ref(admin(), 'Otra/nueva.png'), bytes(10), PNG));
      await assertFails(deleteObject(ref(admin(), 'Otra/foto.png')));
    });
  });
});
