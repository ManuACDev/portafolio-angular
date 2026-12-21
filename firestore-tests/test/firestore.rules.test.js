'use strict';

const { assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const { collection, deleteDoc, doc, getDoc, getDocs, setDoc, updateDoc } = require('firebase/firestore');
const { createEnv, contexts } = require('./helpers');

const PUBLIC = ['Usuario', 'Tecnologias', 'Experiencias', 'Proyectos', 'Formaciones'];

describe('Reglas de Firestore', () => {
  let env;

  before(async () => {
    env = await createEnv();
  });

  beforeEach(async () => {
    await env.clearFirestore();
    await env.withSecurityRulesDisabled(async (context) => {
      for (const name of [...PUBLIC, 'Otra']) {
        await setDoc(doc(context.firestore(), name, 'uno'), { id: 1 });
      }
    });
  });

  after(() => env.cleanup());

  const anonymous = () => env.unauthenticatedContext().firestore();

  for (const name of PUBLIC) {
    it(`cualquiera puede leer ${name}`, async () => {
      await assertSucceeds(getDoc(doc(anonymous(), name, 'uno')));
      await assertSucceeds(getDocs(collection(anonymous(), name)));
    });
  }

  it('no se puede leer ninguna otra colección', async () => {
    await assertFails(getDoc(doc(anonymous(), 'Otra', 'uno')));
    await assertFails(getDocs(collection(anonymous(), 'Otra')));
  });

  for (const who of ['anónimo', 'usuario con sesión', 'usuario con claim admin']) {
    it(`no puede escribir: ${who}`, async () => {
      const db = contexts(env)[who].firestore();
      for (const name of [...PUBLIC, 'Otra']) {
        await assertFails(setDoc(doc(db, name, 'nuevo'), { id: 2 }));
        await assertFails(updateDoc(doc(db, name, 'uno'), { id: 2 }));
        await assertFails(deleteDoc(doc(db, name, 'uno')));
      }
    });
  }
});
