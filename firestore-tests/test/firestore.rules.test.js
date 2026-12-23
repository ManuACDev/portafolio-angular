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

  const EDITABLE = ['Tecnologias', 'Experiencias', 'Proyectos', 'Formaciones'];
  const READ_ONLY = ['Usuario', 'Otra'];

  for (const who of ['anónimo', 'usuario con sesión']) {
    it(`no puede escribir: ${who}`, async () => {
      const db = contexts(env)[who].firestore();
      for (const name of [...PUBLIC, 'Otra']) {
        await assertFails(setDoc(doc(db, name, 'nuevo'), { id: 2 }));
        await assertFails(updateDoc(doc(db, name, 'uno'), { id: 2 }));
        await assertFails(deleteDoc(doc(db, name, 'uno')));
      }
    });
  }

  it('el administrador puede crear, editar y borrar tecnologías, experiencias, proyectos y formación', async () => {
    const db = contexts(env)['usuario con claim admin'].firestore();
    for (const name of EDITABLE) {
      await assertSucceeds(setDoc(doc(db, name, 'nuevo'), { id: 2 }));
      await assertSucceeds(updateDoc(doc(db, name, 'uno'), { id: 3 }));
      await assertSucceeds(deleteDoc(doc(db, name, 'uno')));
    }
  });

  it('el administrador no puede escribir en Usuario ni en otras colecciones', async () => {
    const db = contexts(env)['usuario con claim admin'].firestore();
    for (const name of READ_ONLY) {
      await assertFails(setDoc(doc(db, name, 'nuevo'), { id: 2 }));
      await assertFails(updateDoc(doc(db, name, 'uno'), { id: 2 }));
      await assertFails(deleteDoc(doc(db, name, 'uno')));
    }
  });

  it('un claim admin falso (distinto de true) no da permisos', async () => {
    const db = env.authenticatedContext('x', { admin: 'true' }).firestore();
    await assertFails(setDoc(doc(db, 'Proyectos', 'nuevo'), { id: 2 }));
  });
});
