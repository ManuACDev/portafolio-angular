'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { initializeTestEnvironment } = require('@firebase/rules-unit-testing');

// Proyecto "demo-*": el emulador no necesita credenciales ni toca producción.
const PROJECT_ID = 'demo-portafolio-web';
const ROOT = path.resolve(__dirname, '..', '..');

function readRules(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function createEnv() {
  return initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules: readRules('firestore.rules') },
    storage: { rules: readRules('storage.rules') },
  });
}

// Visitante anónimo, usuario con sesión y usuario con claim de administrador.
function contexts(env) {
  return {
    anónimo: env.unauthenticatedContext(),
    'usuario con sesión': env.authenticatedContext('alice'),
    'usuario con claim admin': env.authenticatedContext('root', { admin: true }),
  };
}

module.exports = { createEnv, contexts };
