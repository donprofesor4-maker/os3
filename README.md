# OS3

Clic a clic: 18 misiones para tercero de primaria, con instrucciones explícitas de mouse, archivos y presentaciones.

Todos los archivos y sitios son simulados en el navegador. La práctica se reinicia al recargar.

## Archivo de actividades

Abre `actividades/` desde «Mis actividades» en el escritorio o en Inicio.

- `actividades/academia-dragones/`: multiplicación de dos cifras por una, cuatro niveles, 24 misiones, casillas guiadas y pistas. Progreso local en el navegador.
- Para añadir trabajos, crea una subcarpeta en `actividades/` y agrega su tarjeta al índice.

El archivo reúne actividades; no es una entrega de archivos ni un registro de resultados por alumno.

- `actividades/pizzeria-monstruos/`: restaurante con 24 pedidos en 4 turnos. Multiplicación por descomposición, representación C/D/U, cambios de diez, cocina y decoración. Progreso local; sin datos personales.

## Pixel Lab · integración permanente, 3 de diciembre de 2026

Acceso desde el escritorio, Inicio y Mis actividades. Las aplicaciones anteriores se conservan. OS3 pide nombre y apellido al iniciar; Pixel Lab reutiliza esa sesión al abrirse desde el escritorio.

- Ocho niveles con cinco misiones: coordenadas, simetría, multiplicaciones, patrones, binario, programación e integración avanzada. Los niveles se desbloquean en orden.
- Modo Hacker disponible desde el inicio: intérprete propio, sin eval, con instrucciones de color, puntos, movimientos y ciclos limitados.
- Diseñador libre de 32 × 32 siempre disponible. Dibujo con mouse, tacto o flechas y espacio; ocho colores, borrador, deshacer y PNG de 1024 × 1024 sin cuadrícula.
- Expediente por nombre con misiones, verificaciones, errores, fechas, modos y diseños. Descarga JSON de consulta.
- Guardado local por alumno y envío automático al servicio existente. Los pendientes sobreviven a la recarga y se reintentan al conectar. La confirmación se muestra solo cuando el servidor responde.
- Panel del profesor: `docente/`, con acceso a OS3_Resumen en la hoja privada existente. No cambia su acceso. Los datos del grupo no se publican en el sitio.

El registro por nombre es para clase supervisada. En la misma computadora y navegador, el mismo nombre recupera su perfil; otro nombre tiene otro expediente. En otra computadora se inicia una sesión local diferente, cuyos logros se reúnen por nombre en el panel privado. Para cambiar de alumno se espera a terminar los envíos pendientes. Las otras actividades conservan sus mecanismos anteriores.

### Verificación

`node tests/pixel.cjs`: las 40 misiones, comprobación exacta del diseño y respuesta, simetría, programas ejecutables, errores y límites del intérprete y recuperación de diseños.

`node tests/pixel-backend.cjs`: aislamiento de alumnos, token, lectura persistente, idempotencia, secuencias, validación y resumen docente.

`node tests/pixel-client.cjs`: guardado sin red, cola persistente tras recarga, reenvío con el mismo identificador y separación de perfiles.

`node tests/pizzeria.cjs`: regresión de los 24 pedidos existentes.

Verificación en producción del backend v7 con alumno ficticio: alta, guardado, recuperación del píxel del diseñador, reenvío sin duplicado, rechazo de token incorrecto y conservación de las rutas de los otros grados. La hoja privada muestra el reporte en OS3_Resumen y OS3_Envios.

Verificación en navegador: completar misión mediante Hacker, recargar, cambiar a un segundo alumno vacío y recuperar el primero; diseñador 32 × 32, descarga de PNG real de 1024 × 1024 y expediente individual.

## Pixel Lab en una pantalla

El área de juego se ajusta al ancho y a la altura disponibles del navegador. Paleta, lienzo, instrucciones, botones y estado del alumno permanecen dentro de la ventana. En ventanas estrechas, el selector de niveles reemplaza la columna lateral. El expediente conserva su propia vista de consulta. El código se edita dentro de su cuadro; las instrucciones extensas del manual se abren en un panel flotante.

La guía LED, las misiones, los diseños y los perfiles conservan sus datos. Prueba visual en ventanas de 1366 × 768, 1024 × 600, 562 × 750 y 390 × 844; comprobación de límites del lienzo, botones, pregunta final y barra inferior. La primera misión se completó y se recuperó al recargar con la nueva distribución.
