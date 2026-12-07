# ECOpuerto V3 — Registro de cambios

## Cómo desplegar
1. Borra el contenido del repo `eco-puerto` (o reemplaza archivos) y sube TODO el contenido de esta carpeta (incluye `.nojekyll`).
2. GitHub Pages → rama `main` / raíz. Prueba en https://clamper2006.github.io/eco-puerto/ (forzar recarga: Ctrl+Shift+R).

## Correcciones de la V2 (visuales y de estructura)
- **Franja blanca a la derecha en móvil**: eliminada. Causa: etiquetas flotantes con posición negativa (`right:-14px`, `left:-22px`) y tarjeta del hero con `bottom:-26px`. Ahora todo queda dentro del contenedor + `overflow-x:clip`. Verificado: ancho de página = ancho de pantalla (390px y 1366px).
- **Diseño mobile-first**: el CSS se reescribió desde móvil hacia arriba (breakpoints 700px y 960px).
- **Menú móvil**: antes los enlaces desaparecían en celular; ahora hay botón hamburguesa con menú desplegable.
- **Botón de WhatsApp flotante**: antes era una barra verde ancha que tapaba contenido; ahora es un botón circular en móvil y con texto en laptop.
- **Hero**: titular, botones (a todo el ancho en móvil), estadísticas en 3 columnas ordenadas y ecografía animada con proporción fija (`aspect-ratio`) y etiquetas dentro de los bordes.
- **Preparación previa**: en móvil las opciones pasan a una fila deslizable (chips) en lugar de una lista larga; buscador con mensaje "no encontramos ese estudio" que lleva a WhatsApp; en laptop, lista lateral + panel.
- **Tarjetas, formularios y secciones**: una columna en móvil, 2 en tablet, 4/3 en laptop; campos de 16px (evita zoom automático en iPhone).
- **Datos corregidos**: se quitó "0 esperas" (afirmación no respaldada) y se reemplazó por "+14 servicios" (cuenta del flyer) y "Lun–Sáb".

## Mejoras nuevas
- **Sección "Agenda tu estudio en 4 simples pasos"** (referencia scan.com): línea vertical que se rellena con el scroll, círculos numerados que se activan, texto que aparece suave y tarjetas ilustrativas (chat de WhatsApp, checklist de preparación, mapa de ubicación, informe ecográfico). Colores ECOpuerto (azul marino #0A3945 + celeste + dorado). En laptop: texto | imagen. Respeta "reducir movimiento".
- **Preparación**: nuevas entradas — Obstétrica/perinatología, ECG y ecocardiograma, Holter del ritmo y de presión (MAPA).
- **Estudios cardiovasculares**: sección propia con Electrocardiograma, Ecocardiograma, Holter del ritmo, Holter de presión (MAPA, analizado por cardiólogo) y valoración preoperatoria (del txt de mensajes).
- **Salud ocupacional (planes para empresas)**: sección con 3 pasos y formulario propio (empresa, contacto, teléfono, nº de trabajadores) que abre WhatsApp con el mensaje redactado.
- **Preguntas frecuentes** (acordeón), solo con datos confirmados (horario, dirección, citas, resultados, empresas).
- Formulario de cita incluye todos los estudios nuevos; los botones "Agendar este estudio" preseleccionan el estudio.
- Menú: Cómo agendar · Preparación · Estudios · Consultas · Empresas · Ubicación.

## Pendiente / por validar con el consultorio
- **Audio de la dueña (1:43)**: no pude transcribirlo (sin herramienta de voz a texto en mi entorno). Si me pegas la transcripción, lo aplico en una V3.1.
- **Preparaciones nuevas** (ECG/eco cardio, Holter/MAPA, obstétrica): son indicaciones generales; que la doctora las confirme.
- Respuestas de FAQ sobre **orden médica, precios, seguros y formas de pago**: no las incluí por no tener el dato.
- Textos de los chats/ilustraciones de los pasos son ejemplos; puedes cambiarlos por fotos reales del consultorio (carpeta `assets/`).
- Los textos de la tecnología/misión vienen de la versión de Jhon.
