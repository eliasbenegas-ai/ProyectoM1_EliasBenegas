# 🎨 ColorFly Studio

**ColorFly Studio** es una aplicación web interactiva diseñada para la generación, exploración y gestión de paletas de colores en tiempo real. Desarrollada íntegramente con tecnologías web estándar (**HTML5**, **CSS3** y **Vanilla JavaScript**), ofrece un flujo de trabajo ágil para diseñadores y desarrolladores que buscan construir combinaciones cromáticas sin depender de herramientas externas pesadas.

**Demo:** [Abrir ColorFly](https://eliasbenegas-ai.github.io/ProyectoM1_EliasBenegas/)
---

## 📋 Tabla de Contenidos
1. [Características Principales](#-características-principales)
2. [Guía de Uso Paso a Paso](#-guía-de-uso-paso-a-paso)
3. [Arquitectura y Funcionamiento Técnico](#-arquitectura-y-funcionamiento-técnico)
4. [Estructura del Proyecto](#-estructura-del-proyecto)
5. [Bitácora de Desarrollo y Uso de IA](#-bitácora-de-desarrollo-y-uso-de-ia)

---

## ✨ Características Principales

* **Generación Dinámica de Paletas:** Creación instantánea de combinaciones aleatorias en el espacio RGB con conversión matemática precisa a los formatos **HEX** y **HSL**.
* **Cambio de Formato No Destructivo:** Alterna entre visualización en código hexadecimal (`#RRGGBB`) o formato HSL (`hsl(H, S%, L%)`) conservando intactos los colores actuales en pantalla.
* **Control de Cantidad Inteligente:** Permite ajustar dinámicamente el número de colores visibles en la paleta sin perder aquellos que el usuario haya marcado como favoritos.
* **Copiado Rápido con Feedback Visual:** Con un solo clic sobre cualquier tarjeta de color se copia su código al portapapeles del sistema, mostrando una confirmación visual temporal (`¡Copiado!`).
* **Sistema de Bloqueo de Colores (Lock/Unlock):** Permite fijar colores específicos mediante un botón de candado (`🔒` / `🔓`) para regenerar únicamente el resto de la paleta. Si se reduce la cantidad de tarjetas, el sistema rescata y reubica automáticamente los colores bloqueados para evitar su pérdida.
* **Gestión de Paletas Guardadas y Persistencia:**
  * Asignación de nombres personalizados mediante un formulario integrado.
  * Validación automática para evitar el guardado de paletas duplicadas.
  * Almacenamiento persistente en el navegador mediante `localStorage`.
  * Restauración completa de cualquier paleta guardada en la grilla principal con un clic.
  * Eliminación individual de paletas almacenadas.

---

## 📖 Guía de Uso Paso a Paso

### 1. Generar y personalizar la paleta principal
1. Al ingresar a la aplicación, se genera automáticamente una paleta inicial en formato **HEX**.
2. Hacé clic en el botón **Generar paleta** para obtener una nueva combinación de colores aleatorios.
3. Utilizá el **selector de cantidad** para aumentar o disminuir la cantidad de tarjetas de color mostradas en pantalla.
4. Usá los botones de formato (**HEX** / **HSL**) para cambiar la nomenclatura de los códigos en todas las tarjetas al instante, sin alterar los tonos generados.

### 2. Copiar códigos de color
1. Hacé clic directamente sobre el cuerpo de cualquier tarjeta de color.
2. El código mostrado en esa tarjeta se copiará automáticamente a tu portapapeles (listo para pegar con `Ctrl + V` / `Cmd + V`).
3. La tarjeta mostrará temporalmente el aviso **"¡Copiado!"** durante `1.2 segundos` antes de volver a exhibir su código original.

### 3. Bloquear colores favoritos
1. Si te gusta uno o varios colores de la paleta actual, hacé clic en el botón del **candado** (`🔓`) ubicado en la esquina superior derecha de esa tarjeta.
2. El candado cambiará a cerrado (`🔒`) y la tarjeta adquirirá un indicador visual de bloqueo.
3. Al presionar nuevamente **Generar paleta**, los colores bloqueados permanecerán fijos mientras que solo se renovarán los desbloqueados.
4. *Nota:* Si reducís la cantidad total de colores en el selector (por ejemplo, de `9` a `6`) teniendo bloqueado un color de las últimas posiciones, la aplicación lo reubicará automáticamente dentro de los lugares visibles.

### 4. Guardar, restaurar y eliminar paletas
1. **Guardar:** Hacé clic en **Guardar paleta** en la sección inferior. Se desplegará un cuadro de texto donde podés escribir un nombre descriptivo (o dejarlo en blanco para asignar un nombre correlativo automático) y confirmar con el botón **Confirmar** o la tecla `Enter`.
   * *Control de duplicados:* Si intentás guardar una combinación idéntica a una ya almacenada, aparecerá la advertencia `"¡Esta paleta ya esta guardada!"`.
2. **Restaurar:** Hacé clic sobre cualquier tarjeta dentro de **Paletas guardadas** para volver a cargarla en el área de trabajo principal con sus colores, cantidad y estados de bloqueo originales.
3. **Eliminar:** Presioná el botón **Eliminar** dentro de la tarjeta guardada que deseás quitar. El cambio se actualizará tanto en pantalla como en la memoria del navegador.

---

## ⚙️ Arquitectura y Funcionamiento Técnico

El proyecto separa de forma clara la estructura semántica, la presentación visual y la lógica de estado:

* **Gestión de Estado Centralizada:** Un arreglo global (`coloresActuales`) almacena objetos con la estructura `{ hex, hsl, bloqueado }`. Toda acción de renderizado lee desde este estado en lugar de depender del texto impreso en el DOM.
* **Control de Propagación de Eventos:** En componentes interactivos anidados (como el botón de candado dentro de la tarjeta copiable, o el botón *Eliminar* dentro de la tarjeta restaurable), se emplea `event.stopPropagation()` para aislar cada acción y evitar ejecuciones cruzadas.
* **Persistencia Local (`localStorage`):** Las paletas guardadas se serializan en formato JSON bajo una clave dedicada, permitiendo recuperar la colección completa tras cerrar o recargar el navegador.

---

## 📁 Estructura del Proyecto

```text
colorfly-studio/
├── index.html          # Estructura semántica, controles principales y sección de guardados
├── css/
│   └── style.css       # Estilos de grilla, tarjetas, estados de bloqueo/copiado y formularios
|
|─── app.js          # Lógica de generación HEX/HSL, eventos, bloqueos y localStorage
├── docs/
│   └── ia/             # Capturas de pantalla del proceso de desarrollo asistido por IA
└── README.md           # Documentación general del proyecto
```

---


## 🤖 Bitácora de Desarrollo y Uso de IA

> *Completá cada bloque reemplazando las rutas de ejemplo con tus capturas guardadas en `docs/ia/`.*

### Etapa 1: Generación de colores, conversión HEX/HSL y copiado
* **Objetivo:** Implementar la generación aleatoria de colores con conversión matemática entre formatos y copiado al portapapeles con confirmación visual.
* **Resultado y verificación:** Se desacopló la generación del renderizado para permitir alternar entre HEX y HSL sin perder los colores visibles, verificando el funcionamiento de la `Clipboard API`.
* **Evidencia:**
  ![Generación y copiado de colores](docs/ia/01-generacion-y-copiado.png)

### Etapa 2: Bloqueo individual y rescate al redimensionar
* **Objetivo:** Permitir fijar colores individuales y evitar su pérdida al reducir la cantidad de tarjetas de la paleta.
* **Resultado y verificación:** Se incorporó la propiedad `bloqueado` por color, el uso de `stopPropagation()` en el botón de candado y la reubicación automática al achicar la paleta.
* **Evidencia:**
  ![Sistema de bloqueo de colores](docs/ia/02-bloqueo-colores.png)

### Etapa 3: Guardado con nombre, validación de duplicados y persistencia
* **Objetivo:** Permitir almacenar paletas con nombre propio, evitar duplicados, persistirlas en `localStorage` y eliminarlas individualmente.
* **Ajuste técnico documentado:** Durante la implementación del botón de borrado en `.forEach()`, se corrigió la recepción del parámetro `indice` para que `splice(indice, 1)` eliminara exactamente la paleta seleccionada y sincronizara `localStorage`.
* **Evidencia:**
  ![Paletas guardadas y localStorage](docs/ia/03-paletas-guardadas.png)