# Claim admin

Asigna el custom claim `admin: true` a una cuenta de Firebase Authentication. Las reglas de Firestore y Storage y la web (`adminGuard`) lo exigen para editar.

1. En la consola de Firebase, Authentication, Sign-in method: activar Correo/contraseña y añadir el usuario.
2. En Configuración del proyecto, Cuentas de servicio: generar una clave privada y guardarla **fuera del repositorio**.
3. Desde esta carpeta:

```bash
npm ci
GOOGLE_APPLICATION_CREDENTIALS=/ruta/a/la-clave.json npm run set-admin -- correo@ejemplo.com
```

Para retirarlo, añadir `--remove`. Hay que cerrar sesión y volver a entrar para que el token recoja el cambio.
