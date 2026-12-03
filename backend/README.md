# Registro Pixel Lab · OS3

`OS3.gs` está publicado en la versión 7 del servicio existente «OS5 — Expedientes y trimestre», el 3 de diciembre de 2026. Reutiliza `db_()`, la hoja privada y las funciones `safe_()` y `hash_()` existentes. No crea otra base ni cambia permisos.

La única modificación de Código.gs fue añadir `p.app==='os3'?os3Api_(p):` al comienzo de la expresión que entrega la respuesta de `doPost`, dentro de su bloqueo. Los módulos y envoltorios de OS1, OS2, OS4, OS5 y OS6 permanecen en el proyecto.

OS3 añade OS3_Resumen y OS3_Envios al panel existente; OS3_Accesos y OS3_Avance quedan ocultas. El estado se divide en bloques de hasta 40 000 caracteres para respetar el límite de las celdas. Los reportes se identifican por UUID y secuencia por sesión para evitar duplicados o sobreescritura con reportes antiguos.

Operaciones: os3_register (nombre), os3_save (sesión y token, reporte) y os3_load (sesión y token). No hay listados públicos ni recuperación de datos por nombre. El mismo nombre normalizado reúne logros de sesiones distintas en el resumen del profesor; no autentica a un alumno.

La lectura autenticada del estado está disponible para comprobar persistencia. La interfaz continúa automáticamente desde la copia local del mismo navegador. En otro navegador se inicia otro perfil local.

Los nombres PRUEBA TÉCNICA PIXEL 03DIC2026 y PRUEBA NAVEGADOR PIXEL A/B son registros ficticios de verificación.
