# Diseño de la interfaz y experiencia de usuario — ConectaEstudio

> **Responsable:** Sucel Del Valle Jacas — Diseñadora UI/UX  
> **Proyecto:** ConectaEstudio  
> **Estado del documento:** propuesta inicial para revisión del equipo  
> **Última actualización:** 29 de diciembre de 2026

## 1. Propósito del documento

Este documento define los criterios de diseño visual y de experiencia de usuario de ConectaEstudio. Su objetivo es servir como referencia común para mantener una interfaz coherente, comprensible y adaptable durante la implementación del frontend.

La propuesta se basa en el alcance funcional descrito para el proyecto: facilitar que estudiantes universitarios que necesitan apoyo académico encuentren compañeros que puedan ofrecerlo y coordinen solicitudes de tutoría.

**Importante:** el informe técnico establece las funcionalidades y pantallas previstas, pero no fija una paleta cromática, una familia tipográfica ni un sistema visual definitivo. Por ello, los valores y criterios visuales de este documento se presentan como una propuesta inicial que el equipo debe revisar antes de considerarlos definitivos.

## 2. Objetivos de diseño

- Hacer que las funciones principales se entiendan sin instrucciones adicionales.
- Facilitar la búsqueda de compañeros por asignatura.
- Diferenciar claramente a quienes necesitan ayuda de quienes la ofrecen.
- Reducir los pasos necesarios para consultar un perfil y enviar una solicitud de tutoría.
- Mostrar de forma clara el estado de las solicitudes enviadas y recibidas.
- Mantener una experiencia consistente en computadoras, tabletas y teléfonos.
- Utilizar textos directos, controles reconocibles y mensajes que ayuden al usuario a corregir errores.

## 3. Principios de experiencia de usuario

### 3.1. Claridad

Cada pantalla debe tener un propósito principal. Los títulos, botones y etiquetas deben describir acciones concretas, por ejemplo: **Buscar compañeros**, **Ofrezco ayuda** o **Necesito ayuda**.

### 3.2. Consistencia

Los botones, campos, tarjetas, colores de estado y espacios deben conservar el mismo aspecto y comportamiento en toda la aplicación.

### 3.3. Retroalimentación

Después de una acción importante, el sistema debe informar qué ocurrió. Por ejemplo, al enviar una solicitud debe mostrarse una confirmación; si faltan datos en un formulario, deben señalarse los campos que necesitan corrección.

### 3.4. Prevención de errores

Los formularios deben indicar los datos obligatorios y validar la información antes de enviarla. Las acciones que cambian el estado de una solicitud deben mostrar claramente su consecuencia.

### 3.5. Adaptabilidad

La interfaz debe reorganizarse según el ancho disponible sin ocultar funciones esenciales ni exigir desplazamiento horizontal.

## 4. Identidad visual propuesta

### 4.1. Concepto

La identidad visual debe transmitir colaboración, confianza, aprendizaje y cercanía entre estudiantes. Se propone una apariencia académica contemporánea, sencilla y amigable, evitando una estética excesivamente formal o recargada.

### 4.2. Paleta de colores propuesta

| Token | Color | Código | Uso recomendado |
|---|---|---|---|
| Primario | Azul | `#2457C5` | Acciones principales, enlaces y elementos de navegación activos. |
| Primario oscuro | Azul marino | `#173B7A` | Estados de énfasis, encabezados destacados y variaciones del color primario. |
| Secundario | Verde azulado | `#0F766E` | Indicadores de colaboración y acciones secundarias destacadas. |
| Fondo | Gris muy claro | `#F5F7FB` | Fondo general de la aplicación. |
| Superficie | Blanco | `#FFFFFF` | Tarjetas, formularios, ventanas y paneles. |
| Texto principal | Gris azulado oscuro | `#1E293B` | Títulos, párrafos y etiquetas principales. |
| Texto secundario | Gris | `#64748B` | Ayudas, descripciones y metadatos. |
| Bordes | Gris claro | `#DCE3EC` | Separadores, contornos de campos y tarjetas. |
| Éxito | Verde oscuro | `#0F766E` | Confirmaciones y solicitudes aceptadas. |
| Advertencia | Ámbar oscuro | `#B45309` | Avisos y solicitudes pendientes que requieran atención. |
| Error | Rojo oscuro | `#B91C1C` | Errores de validación, acciones fallidas y solicitudes rechazadas. |

Los colores de estado no deben comunicarse únicamente mediante el color. Deben acompañarse de texto o de un icono con significado comprensible.

### 4.3. Tipografía propuesta

Se propone utilizar **Inter** como tipografía principal, con fuentes de sistema como alternativa para mantener la legibilidad si Inter no está disponible.

```css
font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Jerarquía tipográfica recomendada:

| Elemento | Tamaño orientativo | Peso |
|---|---:|---|
| Título principal de página | 32–40 px | 700 |
| Título de sección | 24–28 px | 600–700 |
| Título de tarjeta | 18–20 px | 600 |
| Texto normal | 16 px | 400 |
| Texto auxiliar | 14 px | 400 |
| Etiquetas y botones | 14–16 px | 500–600 |

Se debe mantener un interlineado cómodo, especialmente en párrafos, mensajes de ayuda y descripciones de perfiles.

### 4.4. Forma y espaciado

- Utilizar una escala de espaciado basada en múltiplos de 8 px: 8, 16, 24, 32 y 40 px.
- Usar bordes suaves y radios moderados, entre 8 y 12 px, en campos y tarjetas.
- Reservar las sombras para separar superficies cuando sea necesario; evitar efectos decorativos excesivos.
- Mantener una anchura de lectura cómoda para formularios y bloques de texto.
- Alinear los elementos de una misma sección y conservar espacios consistentes entre ellos.

## 5. Estructura de navegación

La navegación debe permitir llegar a las funciones principales desde cualquier pantalla autenticada.

### 5.1. Secciones principales

| Sección | Función |
|---|---|
| Inicio | Resumen y acceso a las funciones principales. |
| Buscar compañeros | Localizar estudiantes que ofrecen ayuda por asignatura. |
| Solicitudes | Consultar solicitudes enviadas y recibidas, así como sus estados. |
| Mi perfil | Consultar y editar la información académica propia. |
| Cerrar sesión | Finalizar la sesión del usuario. |

La navegación puede mostrarse en una barra superior en pantallas amplias y en un menú compacto en pantallas pequeñas. La opción correspondiente a la sección actual debe distinguirse visualmente.

### 5.2. Acceso público y acceso autenticado

Antes de iniciar sesión, las opciones principales deben ser **Iniciar sesión** y **Crear cuenta**. Después de autenticarse, el usuario debe tener acceso a Inicio, Buscar compañeros, Solicitudes y Mi perfil.

## 6. Especificación de las pantallas

Las siguientes pautas describen el contenido y el comportamiento visual esperado. Son una guía para la implementación y pueden ajustarse tras la revisión del equipo.

### 6.1. Pantalla principal

**Objetivo:** explicar rápidamente qué ofrece ConectaEstudio y orientar al visitante hacia el registro o el inicio de sesión.

**Elementos recomendados:**

- Nombre e identidad visual de ConectaEstudio en el encabezado.
- Navegación pública con acceso a **Iniciar sesión** y **Crear cuenta**.
- Mensaje principal que explique que la plataforma conecta estudiantes para compartir ayuda académica.
- Acciones principales visibles: **Encontrar ayuda** y **Ofrecer ayuda**. Ambas pueden dirigir al registro cuando el visitante no haya iniciado sesión.
- Un bloque breve que explique el funcionamiento: crear perfil, buscar por asignatura y solicitar tutoría.
- Pie de página sencillo con el nombre del proyecto.

**Criterio UX:** el visitante debe comprender el propósito del sistema y cómo comenzar sin tener que leer grandes bloques de texto.

### 6.2. Registro de estudiantes

**Objetivo:** permitir que un estudiante cree una cuenta.

**Campos previstos:**

| Campo | Tipo de control | Comportamiento |
|---|---|---|
| Nombre | Texto | Obligatorio. |
| Correo electrónico | Email | Obligatorio; debe tener formato válido y no estar registrado. |
| Contraseña | Contraseña | Obligatorio; debe cumplir los requisitos mínimos definidos por el sistema. |

**Elementos de interfaz:**

- Título: **Crear cuenta**.
- Etiquetas visibles para todos los campos.
- Indicaciones breves sobre los datos requeridos.
- Botón principal **Registrarme**.
- Enlace para usuarios que ya tienen cuenta: **Ya tengo una cuenta**.
- Mensajes de validación junto al campo correspondiente.
- Confirmación visible cuando el registro se complete correctamente.

**Criterio UX:** conservar los datos introducidos cuando ocurra un error de validación, siempre que sea seguro hacerlo. La contraseña no debe mostrarse en texto plano.

### 6.3. Inicio de sesión

**Objetivo:** permitir que un estudiante registrado acceda a la plataforma.

**Campos:** correo electrónico y contraseña.

**Elementos de interfaz:**

- Título: **Iniciar sesión**.
- Campos con etiquetas visibles.
- Botón principal **Entrar**.
- Enlace para crear una cuenta.
- Mensaje claro cuando las credenciales sean incorrectas.
- Indicador de carga mientras se procesa el acceso, para evitar envíos repetidos.

### 6.4. Perfil del estudiante

**Objetivo:** mostrar la información académica y las asignaturas en las que el estudiante necesita u ofrece ayuda.

**Información prevista en el perfil:**

- Nombre.
- Carrera.
- Año académico.
- Datos de contacto.
- Asignaturas seleccionadas.
- Indicador por asignatura: **Necesito ayuda** u **Ofrezco ayuda**.

**Organización recomendada:**

1. Encabezado con nombre del estudiante y datos académicos básicos.
2. Sección de asignaturas.
3. Distinción visual entre asignaturas en las que necesita ayuda y asignaturas en las que la ofrece.
4. Acción **Editar perfil**, disponible para el propietario del perfil.
5. Acción **Solicitar tutoría**, visible al consultar el perfil de otro estudiante que ofrece ayuda.

**Criterio UX:** las acciones disponibles deben depender del contexto. Un usuario no debe ver controles para editar el perfil de otra persona.

### 6.5. Búsqueda de compañeros

**Objetivo:** encontrar estudiantes que ofrecen ayuda en una asignatura determinada.

**Elementos de interfaz:**

- Título: **Buscar compañeros**.
- Selector o campo de búsqueda por asignatura.
- Botón **Buscar** o actualización de resultados al seleccionar una asignatura.
- Listado de resultados en tarjetas.
- Cada tarjeta debe mostrar, como mínimo, el nombre y la información relevante del perfil para decidir si contactar a esa persona.
- Acción para consultar el perfil.
- Estado vacío cuando no existan estudiantes que ofrezcan ayuda en la asignatura seleccionada.

**Contenido recomendado para una tarjeta:** nombre, carrera o año cuando estén disponibles, asignatura relacionada y distintivo **Ofrece ayuda**.

**Criterio UX:** los resultados deben ser fáciles de comparar. No se debe presentar como resultado a un estudiante que no haya indicado que ofrece ayuda en la asignatura buscada.

### 6.6. Solicitudes de tutoría

**Objetivo:** permitir que el usuario gestione las solicitudes que envió y recibió.

**Organización recomendada:** separar las solicitudes en dos vistas o pestañas:

- **Recibidas:** solicitudes enviadas por otros estudiantes al usuario.
- **Enviadas:** solicitudes que el usuario ha enviado a otros estudiantes.

Cada solicitud debe presentar:

- Nombre del otro estudiante.
- Asignatura.
- Tema o motivo de la ayuda.
- Mensaje asociado, cuando corresponda.
- Fecha o información temporal, si el sistema la proporciona.
- Estado visible: **Pendiente**, **Aceptada** o **Rechazada**.

En las solicitudes recibidas que estén pendientes deben aparecer las acciones **Aceptar** y **Rechazar**. En las solicitudes enviadas debe mostrarse su estado, sin ofrecer acciones que corresponden al destinatario.

**Criterio UX:** utilizar etiquetas de texto y estilos coherentes para distinguir los estados. Después de aceptar o rechazar, actualizar el estado y mostrar una confirmación.

### 6.7. Detalle y envío de una solicitud

**Objetivo:** ofrecer el contexto necesario para solicitar apoyo académico a otro estudiante.

**Datos que debe incluir la solicitud:**

- Estudiante destinatario.
- Asignatura sobre la que se solicita ayuda.
- Tema que necesita comprender.
- Mensaje para explicar brevemente la necesidad.

**Acciones:**

- **Enviar solicitud** como acción principal.
- **Cancelar** o volver al perfil como acción secundaria.

**Criterio UX:** antes del envío, comprobar que la asignatura y el tema estén definidos. Tras el envío, informar que la solicitud fue registrada y que podrá consultarse en la sección **Solicitudes**.

### 6.8. Valoración de la ayuda

La valoración se considera una funcionalidad opcional. Cuando esté disponible, debe permitir registrar una puntuación y un comentario opcional sobre la experiencia de ayuda.

La interfaz debe indicar que valorar es voluntario y no debe bloquear el uso de las demás funciones si el estudiante decide no hacerlo.

## 7. Componentes reutilizables

Para mantener la consistencia, se recomienda implementar un conjunto común de componentes visuales:

| Componente | Uso | Estados que debe contemplar |
|---|---|---|
| Botón primario | Acción principal de una pantalla o formulario. | Normal, hover, foco, deshabilitado y cargando. |
| Botón secundario | Acción alternativa o de navegación. | Normal, hover, foco y deshabilitado. |
| Campo de texto | Entrada de nombre, correo, tema y otros datos. | Normal, foco, error, deshabilitado. |
| Selector | Selección de asignaturas. | Normal, abierto, seleccionado y sin opciones. |
| Tarjeta de estudiante | Presentación de resultados de búsqueda. | Normal y foco. |
| Distintivo | Indicar si necesita u ofrece ayuda. | Necesita ayuda / Ofrece ayuda. |
| Etiqueta de estado | Mostrar el estado de una solicitud. | Pendiente / Aceptada / Rechazada. |
| Mensaje de alerta | Comunicar errores, avisos y confirmaciones. | Error, información, advertencia y éxito. |
| Navegación | Acceso a las secciones principales. | Activa, normal y compacta. |

Los componentes deben conservar las mismas etiquetas, tamaños, colores y reglas de interacción en todas las pantallas.

## 8. Estados generales de la interfaz

Además del contenido habitual, cada pantalla debe contemplar los estados que pueden aparecer durante el uso:

- **Carga:** mostrar una señal de actividad mientras se consultan o envían datos.
- **Vacío:** explicar qué significa que no haya resultados y, cuando sea posible, indicar cómo continuar.
- **Error:** utilizar un mensaje comprensible y señalar la acción que puede realizar el usuario para recuperarse.
- **Éxito:** confirmar acciones como crear una cuenta, guardar el perfil o enviar una solicitud.
- **Deshabilitado:** diferenciar visualmente los controles que no pueden utilizarse en ese momento.

Los mensajes deben ser breves, específicos y estar redactados en español claro. Se deben evitar mensajes técnicos dirigidos al usuario final.

## 9. Diseño adaptable (responsive)

La aplicación debe funcionar en computadoras, tabletas y teléfonos.

### 9.1. Pantallas amplias

- Utilizar una barra de navegación visible.
- Organizar los formularios y contenidos en una columna central o en paneles cuando resulte útil.
- Mostrar los resultados en una cuadrícula o lista con espacio suficiente.

### 9.2. Tabletas

- Reducir el número de columnas cuando el ancho no permita leer cómodamente.
- Mantener visibles las acciones principales.
- Evitar que los formularios queden demasiado estrechos.

### 9.3. Teléfonos

- Utilizar una sola columna para formularios, perfiles y solicitudes.
- Convertir la navegación en un menú compacto.
- Hacer que los botones principales ocupen un ancho cómodo para pulsarlos.
- Evitar textos, tablas o tarjetas que obliguen a desplazarse horizontalmente.
- Mantener etiquetas y mensajes legibles sin necesidad de ampliar la pantalla.

Los puntos de corte concretos se definirán durante la implementación, comprobando el diseño en varios anchos de pantalla y no únicamente en un dispositivo.

## 10. Accesibilidad y legibilidad

- Mantener contraste suficiente entre texto y fondo. Como referencia, procurar una relación mínima de 4.5:1 para texto normal.
- No utilizar únicamente el color para explicar estados; incluir palabras o iconos comprensibles.
- Asociar cada campo de formulario con una etiqueta visible.
- Permitir navegar por los controles mediante teclado y conservar un indicador de foco visible.
- Utilizar textos claros en botones y enlaces, evitando etiquetas ambiguas como **Aquí** o **Ver más** cuando no expliquen su destino.
- Proporcionar mensajes de error cerca del campo correspondiente.
- Mantener un tamaño de texto cómodo y áreas de interacción adecuadas para dispositivos táctiles.
- Utilizar una estructura lógica de títulos para facilitar la lectura y navegación asistida.

## 11. Flujos principales de usuario

### 11.1. Estudiante que necesita ayuda

1. Accede a ConectaEstudio.
2. Se registra o inicia sesión.
3. Completa o actualiza su perfil y selecciona la asignatura correspondiente.
4. Indica que necesita ayuda en esa asignatura.
5. Busca compañeros que ofrezcan ayuda.
6. Consulta un perfil.
7. Envía una solicitud con la asignatura, el tema y un mensaje.
8. Consulta el estado de la solicitud desde **Solicitudes**.

### 11.2. Estudiante que ofrece ayuda

1. Accede a ConectaEstudio.
2. Se registra o inicia sesión.
3. Completa o actualiza su perfil.
4. Indica las asignaturas en las que puede ofrecer ayuda.
5. Consulta las solicitudes recibidas.
6. Revisa la asignatura, el tema y el mensaje de cada solicitud.
7. Acepta o rechaza la solicitud.

## 12. Relación entre diseño y requisitos

Esta tabla permite comprobar que las pantallas contempladas cubren las funcionalidades recogidas en el informe técnico.

| Requisito | Necesidad de interfaz | Pantalla o componente relacionado |
|---|---|---|
| RF01 — Registro de estudiantes | Formulario de creación de cuenta y validaciones. | Registro. |
| RF02 — Inicio y cierre de sesión | Formulario de acceso y acción para cerrar sesión. | Inicio de sesión y navegación. |
| RF03 — Crear y modificar perfiles | Vista de perfil y formulario de edición. | Perfil del estudiante. |
| RF04 — Seleccionar asignaturas | Control para agregar o quitar asignaturas. | Perfil del estudiante. |
| RF05 — Indicar si necesita u ofrece ayuda | Selector o distintivo por asignatura. | Perfil del estudiante. |
| RF06 — Buscar estudiantes por asignatura | Selector de asignatura, resultados y estado vacío. | Búsqueda de compañeros y tarjetas. |
| RF07 — Enviar solicitudes de tutoría | Formulario con asignatura, tema y mensaje. | Detalle y envío de solicitud. |
| RF08 — Aceptar o rechazar solicitudes | Acciones disponibles en solicitudes recibidas pendientes. | Solicitudes de tutoría. |
| RF09 — Consultar el estado de solicitudes | Etiquetas de estado y separación entre enviadas y recibidas. | Solicitudes de tutoría. |
| RF10 — Valorar la ayuda | Control de puntuación y comentario opcional. | Valoración de la ayuda. |

## 13. Criterios de aceptación del diseño

El diseño podrá considerarse preparado para su implementación cuando se compruebe que:

- [ ] La identidad visual propuesta ha sido revisada por el equipo.
- [ ] Las pantallas principales están descritas y sus elementos son coherentes con los requisitos.
- [ ] Se distingue claramente entre **Necesito ayuda** y **Ofrezco ayuda**.
- [ ] Los formularios identifican los campos obligatorios y contemplan errores y confirmaciones.
- [ ] Las tarjetas de búsqueda muestran información suficiente para identificar a los compañeros disponibles.
- [ ] Las solicitudes permiten reconocer las acciones disponibles y sus estados.
- [ ] La navegación permite llegar a las funciones principales sin pasos innecesarios.
- [ ] La interfaz se adapta a computadoras, tabletas y teléfonos.
- [ ] Los textos, controles y estados mantienen criterios básicos de accesibilidad.
- [ ] El equipo de frontend ha revisado esta documentación y puede utilizarla como guía de implementación.

## 14. Coordinación con el desarrollo frontend

La diseñadora UI/UX debe entregar y mantener actualizadas las decisiones visuales y las especificaciones de las pantallas. La desarrolladora frontend utilizará este documento como referencia para implementar la estructura, los estilos, los formularios, la navegación y la adaptación a diferentes tamaños de pantalla.

Cuando se modifique una decisión de diseño, debe actualizarse esta documentación para evitar diferencias entre lo acordado por el equipo y lo implementado.

## 15. Alcance y aspectos pendientes de validar

Las siguientes decisiones requieren revisión del equipo antes de tratarse como definitivas:

- Aprobación de la paleta de colores y de la identidad visual.
- Confirmación de la tipografía y de los tamaños finales.
- Definición de los datos de contacto que podrán mostrarse en los perfiles.
- Confirmación de cómo se seleccionarán y organizarán las asignaturas.
- Definición de los detalles que se mostrarán en las tarjetas de búsqueda.
- Confirmación de los mensajes y reglas de validación de los formularios.
- Ajuste de la navegación y de los puntos de corte responsive durante las pruebas de implementación.

Este documento no afirma que las pantallas estén implementadas ni que las decisiones propuestas hayan sido aprobadas. Su finalidad es dejar definida una base de diseño verificable para orientar el trabajo de UI/UX y frontend.

---

**Responsable de diseño UI/UX:** Sucel Del Valle Jacas  
**Proyecto:** ConectaEstudio — Plataforma web de apoyo académico entre estudiantes
