'use strict';

const { cert, initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const fs = require('node:fs');

// Uso: node set-admin.js <correo> [--remove]
// La clave de servicio se indica con GOOGLE_APPLICATION_CREDENTIALS (ruta al JSON); nunca va en el repositorio.
async function main() {
  const [email, flag] = process.argv.slice(2);
  const remove = flag === '--remove';
  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!email || (flag && !remove)) {
    throw new Error('Uso: node set-admin.js <correo> [--remove]');
  }
  if (!keyFile || !fs.existsSync(keyFile)) {
    throw new Error('Indica la clave de servicio en GOOGLE_APPLICATION_CREDENTIALS (ruta al JSON).');
  }

  initializeApp({ credential: cert(JSON.parse(fs.readFileSync(keyFile, 'utf8'))) });
  const auth = getAuth();
  const user = await auth.getUserByEmail(email);

  const claims = { ...(user.customClaims || {}) };
  if (remove) {
    delete claims.admin;
  } else {
    claims.admin = true;
  }
  await auth.setCustomUserClaims(user.uid, claims);

  console.log(`${remove ? 'Retirado' : 'Asignado'} el claim admin a ${email} (${user.uid}).`);
  console.log('Cierra sesión y vuelve a entrar en la web para que el token lo recoja.');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
