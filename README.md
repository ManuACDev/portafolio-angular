## Despliegue

Solo despliega la CI: cada PR genera una preview de Firebase Hosting (caduca en 7 días) y el merge en `main` publica en producción. Las previews usan los datos de producción.

### Vuelta atrás

1. Consola de Firebase (proyecto `portafolioweb-6b7c2`) → **Hosting** → **Historial de versiones**.
2. En el menú de la última versión buena, **Restaurar** (*Rollback*). El cambio es inmediato.
3. Abrir una PR que revierta el cambio problemático; si no, el siguiente merge en `main` volverá a publicarlo.

La vuelta atrás de Hosting no revierte las reglas: se recuperan en la consola (**Firestore** o **Storage** → **Reglas**, historial) o con una PR que revierta el cambio.

## Reglas de Firestore y Storage

[firestore.rules](firestore.rules) y [storage.rules](storage.rules) se despliegan desde la CI al mergear en `main`; los cambios hechos en la consola se pisan. La preview de una PR usa las reglas de producción. Los tests están en [firestore-tests/](firestore-tests/README.md).
