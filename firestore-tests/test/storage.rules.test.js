'use strict';

const { assertFails } = require('@firebase/rules-unit-testing');
const { getBytes, ref, uploadString } = require('firebase/storage');
const { createEnv, contexts } = require('./helpers');

describe('Reglas de Storage', () => {
  let env;

  before(async () => {
    env = await createEnv();
  });

  after(() => env.cleanup());

  for (const who of ['anónimo', 'usuario con sesión', 'usuario con claim admin']) {
    it(`no puede leer ni escribir: ${who}`, async () => {
      const file = ref(contexts(env)[who].storage(), 'archivo.txt');
      await assertFails(uploadString(file, 'x'));
      await assertFails(getBytes(file));
    });
  }
});
