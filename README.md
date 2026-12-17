A continuació el que farem és una activitat d’investigació i sobre com incorporar nous elements a la nostra pàgina web.  
En primer lloc farem l’anàlisi i l'estudi de diferents conceptes, i després farem la seva implantació al nostre lloc web. Aquesta pràctica es realitzarà sobre el projecte Angular que ja esteu desenvolupant. No cal crear una aplicació nova.

# Investigació

## 1. Comunicació entre components i referències en Angular

* **Quina utilitat tenen `input()` i `output()`? Explica com circulen les dades i els esdeveniments entre pare i fill.**

  `input()` y `output()` sirven para comunicar un componente padre con un componente hijo en Angular.
  * **`input()` (de padre a hijo):** sirve para que el hijo reciba datos del padre con `[propiedad]="valor"`. Los datos bajan del padre al hijo y el hijo los lee como un signal (`this.isDark()`). Se puede poner con valor por defecto (`input(true)`) u obligatorio (`input.required<string>()`).
  * **`output()` (de hijo a padre):** sirve para que el hijo avise al padre cuando pasa alguna accion haciendo `.emit(valor)`. El padre escucha ese evento con `(evento)="metodo($event)"` y hace el cambio correspondiente. Los eventos suben del hijo al padre.

  Ejemplo del proyecto (`App` y `Header`): el padre `App` envia `[isDark]="isDark"` y escucha `(toggleTheme)="toggleTheme()"`. Cuando el usuario pulsa el boton en el hijo `Header` este hace `toggleTheme.emit()` y el padre cambia entre modo claro y oscuro.

* **Què és `signal()`? Com es consulta un valor i com es modifica amb `.set()`?**

  Un `signal()` es una variable reactiva de Angular que guarda un valor y avisa automaticamente a la vista cuando cambia para actualizar solo esa parte.
  * Como se crea: `activeFilter = signal('Todos');`
  * Como se consulta: llamandolo con parentesis tanto en TypeScript (`this.activeFilter()`) como en el HTML (`{{ activeFilter() }}`).
  * Como se modifica: usando `.set()` con el nuevo valor, por ejemplo `this.activeFilter.set('Arctic Monkeys')`.

* **Què és una referència de plantilla (`#element`) i quan la utilitzaries?**

  Una referencia de plantilla (`#element`) es un nombre que pones directamente en una etiqueta HTML de Angular para acceder a ese elemento desde la misma plantilla.

  Se usa cuando quieres hacer una accion directa sobre un elemento del DOM sin crear variables extra en TypeScript:
  * Poner el foco en un campo (`cerca.focus()`).
  * Controlar un video o audio (`video.play()`, `video.pause()`).
  * Leer o vaciar un input (`cerca.value`).
  * Hacer scroll hasta una seccion (`seccion.scrollIntoView()`).

* **Fes una taula comparativa entre `signal()` i `#element`, amb la seva funció i un exemple.**

| Caracteristica | `signal()` | Referencia de plantilla (`#element`) |
| :--- | :--- | :--- |
| Funcion principal | Guardar estado reactivo del componente y actualizar la vista cuando cambia. | Apuntar directamente a un elemento HTML dentro de la plantilla para interactuar con el. |
| Donde se declara | En el archivo TypeScript (`.ts`). | Directamente en el HTML (`.html`). |
| Reactividad | Si, actualiza automaticamente la vista y los `computed()`. | No, solo referencia el elemento del DOM. |
| Uso habitual | Filtros, busqueda, contadores, modales o tema claro/oscuro. | Poner foco (`focus()`), controlar un video o leer un input. |
| Ejemplo | `searchQuery = signal('');`<br>`this.searchQuery.set('AM');`<br>`{{ searchQuery() }}` | `<input id="cerca" #cerca>`<br>`<button (click)="cerca.focus()">Ir al buscador</button>` |

---

## 2. Accessibilitat web

* **Què volen dir les sigles WCAG? Quina utilitat tenen? Posa un exemple.**

  WCAG significa *Web Content Accessibility Guidelines* (Pautas de Accesibilidad para el Contenido Web) creadas por el W3C.

  Sirven como guia estandar para hacer paginas web que pueda usar todo el mundo, incluidas personas con problemas de vision, audicion, movilidad o comprension. Se basan en 4 principios (Perceptible, Operable, Comprensible y Robusto) y tienen tres niveles (A, AA y AAA) siendo AA el mas habitual.

  Ejemplo: el criterio de contraste minimo AA pide un contraste de al menos 4,5:1 entre el texto normal y el fondo para que se pueda leer bien.

* **Què volen dir les sigles ARIA? Quina utilitat tenen? Posa un exemple.**

  ARIA significa *Accessible Rich Internet Applications*.

  Son atributos HTML (`role`, `aria-label`, `aria-expanded`, `aria-pressed`, `aria-invalid`) que dan informacion extra a los lectores de pantalla cuando el HTML normal no basta para explicar elementos interactivos como menus desplegables, modales o botones con iconos. Siempre hay que usar primero HTML semantico antes de poner ARIA.

  Ejemplo: en el boton del menu movil para indicar si esta abierto o cerrado y que elemento controla:
  ```html
  <button
    type="button"
    aria-controls="main-navigation"
    [attr.aria-expanded]="menuOpen"
    [attr.aria-label]="menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'"
  >
    {{ menuOpen ? 'Cerrar' : 'Menú' }}
  </button>
  ```

* **Cerca eines gratuïtes o obertes que permetin comprovar o millorar l’accessibilitat d’un lloc web.**

  * **Lighthouse (Chrome DevTools):** herramienta gratuita integrada en Chrome que revisa accesibilidad, contraste, ARIA y etiquetas `alt`.
  * **WAVE:** extension gratuita de navegador y web de WebAIM que muestra visualmente errores de accesibilidad, estructura y contraste.
  * **axe DevTools:** extension gratuita basada en `axe-core` que detecta errores WCAG desde las DevTools.
  * **WebAIM Contrast Checker:** pagina gratuita para comprobar el contraste entre dos colores segun WCAG AA y AAA.
  * **Colour Contrast Analyser (CCA):** programa gratuito para medir contrastes directamente en la pantalla.
  * **Firefox Accessibility Inspector:** herramienta integrada en Firefox para revisar el arbol de accesibilidad, el orden de tabulacion y el contraste.
  * **NVDA:** lector de pantalla gratuito y abierto para Windows para probar la web como una persona ciega.

---

## 3. Disseny responsive

* **Què significa que una pàgina web sigui responsive?**

  Significa que el diseño se adapta automaticamente al tamaño de la pantalla desde donde se mira (movil, tablet u ordenador). Asi el contenido se lee y se navega bien sin hacer zoom ni tener scroll horizontal.

* **Defineix què són les media queries.**

  Las media queries son reglas de CSS (`@media`) que aplican estilos solo cuando se cumple una condicion de la pantalla, como el ancho maximo (`max-width`) o minimo (`min-width`). Los puntos de ancho donde cambia el diseño se llaman breakpoints.

* **Posa un exemple de media query i explica’n l’aplicació.**

  ```css
  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  @media (max-width: 900px) {
    .gallery-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
  }

  @media (max-width: 600px) {
    .gallery-grid {
      grid-template-columns: 1fr;
      gap: 12px;
    }
  }
  ```

  Aplicacion: en pantallas grandes (> 900 px como 1440 px) la galeria se ve en 3 columnas. Cuando baja de 900 px (tablet como 768 px) pasa a 2 columnas con menos separacion. Cuando baja de 600 px (movil como 375 px) pasa a 1 sola columna para aprovechar el ancho sin desbordamiento horizontal.

---

# Pràctica

## Tasca 1 · Comunicació entre components i referències de plantilla

**1.1. Implementació amb component pare i fill (`input()` i `output()`):**

En el proyecto esta comunicacion se hace entre el padre `App` (`src/app/app.ts`, `src/app/app.html`) y el hijo `Header` (`src/app/header/header.ts`, `src/app/header/header.html`):
* El padre `App` pasa el estado del tema al hijo con `[isDark]="isDark"`.
* El hijo `Header` recibe `isDark = input(true)` para mostrar el texto del boton (`Modo claro` o `Modo oscuro`) y tiene `toggleTheme = output<void>()` para avisar cuando el usuario hace clic (`(click)="toggleTheme.emit()"`).
* Cuando el padre recibe `(toggleTheme)="toggleTheme()"` cambia el tema claro/oscuro de toda la web y lo guarda en `localStorage`.

**1.2. Funcionalitat amb referència de plantilla (`#cerca`):**

En la pagina de discografia (`src/app/singlesalbuns/singlesalbuns.html` y `singlesalbuns.ts`) se ha añadido un buscador de albumes y singles con un boton "Ir al buscador" arriba:

```html
<button type="button" (click)="cerca.focus()">Ir al buscador</button>

<label for="cerca">Buscar álbum o single</label>
<input id="cerca" #cerca type="search" [value]="searchQuery()" (input)="setSearch(cerca.value)" />
```

Explicacion breve de que hacen `#cerca`, `(click)` y `focus()`:
* **`#cerca`:** es una referencia de plantilla que apunta directamente al `<input>` del buscador para poder usar `cerca.focus()` o leer `cerca.value` desde el HTML.
* **`(click)`:** escucha cuando el usuario hace clic (o pulsa ENTER/ESPACIO) sobre el boton y ejecuta la accion indicada.
* **`focus()`:** es un metodo del DOM que pone el cursor dentro del `<input>` de `#cerca` con el foco visible para poder escribir directamente.

---

## Tasca 2 · Accessibilitat

**2.1. Integració d'HTML semàntic i atributs ARIA:**

Se han usado etiquetas semanticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, `<footer>`, `<button>`, `<label>`) y atributos ARIA donde hacen falta:
* **`header.html`:** `aria-label="Navegación principal"` en `<nav>`, `aria-controls="main-navigation"`, `[attr.aria-expanded]="menuOpen"` y `[attr.aria-label]` dinamico en el boton del menu movil, y `[attr.aria-pressed]="isDark()"` en el boton de tema.
* **`inicio.html`:** `[attr.aria-invalid]` y `[attr.aria-describedby]` para conectar cada campo del formulario con su error, `role="alert"` en los errores y `role="status" aria-live="polite"` en el mensaje de confirmacion.
* **`gallery.html`:** se ha sacado `<figcaption>` de dentro del `<button>` para que sea hijo directo de `<figure>`, y se han puesto `aria-label` en los botones y `role="dialog" aria-modal="true"` en el modal.
* **`footer.html`:** `alt=""` y `aria-hidden="true"` en los iconos sociales porque ya tienen texto al lado y asi no se leen dos veces.
* **`index.html`:** cambiado `lang="en"` por `lang="es"`.

**2.2. Com les WCAG milloren el projecte i mesures aplicades:**

Aplicar las WCAG hace que la web se lea bien en modo claro y oscuro, se pueda usar solo con teclado y funcione bien con lectores de pantalla.

* **Comprobacion de contraste (WCAG AA minimo 4,5:1):**
  * Antes: `text-amber-500` sobre blanco daba 2,15:1 y `text-amber-600` sobre blanco o gris claro daba 2,90-3,19:1 (no cumplia AA). En modo oscuro `text-zinc-500` sobre `zinc-900` daba 3,67:1 (tampoco cumplia).
  * Despues: cambiado a `text-amber-700` en modo claro (5,02:1 sobre blanco y 4,57:1 sobre `zinc-100`), `dark:text-amber-300` en modo oscuro (13,80:1) y `text-zinc-600 dark:text-zinc-400` (7,73:1 en claro y 6,91:1 en oscuro).
  * Comprobacion documentada en las capturas del apartado de verificacion.
* **Navegacion con teclado y foco visible:**
  * Se ha añadido `:focus-visible` en `src/styles.css` (`outline: 3px solid #b45309` en claro y `#ffd54a` en oscuro, `outline-offset: 3px`) y se han quitado los `outline-none` de los inputs y selects.
  * No se ha puesto ningun `tabindex` positivo y se puede navegar con `TAB`, `SHIFT+TAB`, `ENTER` y `ESPACIO`.
* **Mejoras aplicadas y problema que resuelven:**
  * Mejora del contraste de textos y enlaces activos (resuelve problemas de lectura en modo claro y oscuro).
  * Foco visible en todos los controles interactivos (resuelve no saber donde esta el foco al navegar con teclado).
  * `lang="es"`, jerarquia correcta de titulos (`h1` a `h4`) y errores ARIA en el formulario (resuelve la lectura correcta con tecnologias de asistencia).

---

## Tasca 3 · Responsive amb media queries

Se ha adaptado la Galeria de portadas (`src/app/gallery/gallery.css` y `gallery.html`) con dos breakpoints con `@media`:

* **Escritorio (> 900 px, probado a 1440 px):** cuadricula de 3 columnas (`repeat(3, 1fr)`), `gap: 24px`, titulo de `3rem` y `padding` de `1rem`.
* **Breakpoint 1 (`@media (max-width: 900px)`, probado a 768 px):** pasa a 2 columnas (`repeat(2, 1fr)`), `gap: 16px`, titulo de `2.4rem` y `padding` de `0.85rem`.
* **Breakpoint 2 (`@media (max-width: 600px)`, probado a 375 px):** pasa a 1 columna (`1fr`), `gap: 12px`, titulo de `2rem` y `padding` de `0.75rem`, sin scroll horizontal y con todos los botones accesibles.

---

# Verificació i lliurament

* **Enllaç al repositori GitHub del projecte Angular actualitzat:**  
  https://github.com/KilianCuadrado/P2_ex2-Tecnologies-i-eines-per-al-disseny-i-desenvolupament-web/tree/P4

* **Document breu amb les respostes de la investigació:**  
  Incluido en este mismo documento.

* **Captures que mostrin `input()`/`output()`, la referència de plantilla i les millores d’accessibilitat:**
  * **Captura 1:** Cambio de tema claro/oscuro con `input()` y `output()` entre `App` y `Header`
  ![Web en modo claro](image.png)
  ![Web en modo oscuro](image-1.png)
  * **Captura 2:** Boton "Ir al buscador" enfocando `#cerca` y filtrando la discografia
  ![Boton Ir al buscador inspeccionado en DevTools](image-3.png)
  ![Campo buscador cerca inspeccionado en DevTools](image-4.png)
  ![Buscador cerca filtrando por AM con boton Limpiar](image-19.png)
  * **Captura 3:** Comprobacion de contraste WCAG AA (>= 4,5:1) con WebAIM Contrast Checker
  ![Contraste modo claro amber-700 sobre blanco 5.02:1 Pass](image-5.png)
  ![Contraste modo oscuro amber-300 sobre zinc-950 13.79:1 Pass](image-6.png)
  ![Contraste modo oscuro zinc-400 sobre zinc-900 6.91:1 Pass](image-7.png)
  ![Contraste modo oscuro texto principal sobre zinc-950 18.1:1 Pass](image-13.png)
  * **Captura 4:** Foco visible (`:focus-visible`) navegando con TAB
  ![Foco visible en el campo del buscador navegando con teclado](image-9.png)

* **Captures de les tres amplades de pantalla i explicació dels dos breakpoints:**
  * **Captura 5:** Vista a 1440 px - 3 columnas en la galeria
  ![Vista responsive a 1440 px en 3 columnas](image-20.png)
  * **Captura 6:** Vista a 768 px - 2 columnas (breakpoint `max-width: 900px`)
  ![Vista responsive a 768 px en 2 columnas en la galeria de portadas](image-17.png)
  * **Captura 7:** Vista a 375 px - 1 columna sin scroll horizontal (breakpoint `max-width: 600px`)
  ![Vista responsive a 375 px en 1 columna en la galeria de portadas](image-18.png)

* **Comprovació de la interactivitat en Chrome i Firefox, incloent-hi navegació amb teclat i incidències detectades:**

| Prueba | Chrome | Firefox | Incidencias / Observaciones |
| :--- | :---: | :---: | :--- |
| Cambio de tema (`input()`/`output()`) | `OK` | `OK` | Funciona sin incidencias |
| Buscador `#cerca` + `focus()` | `OK` | `OK` | Funciona de forma esperada |
| Navegacion con teclado (`TAB`, `SHIFT+TAB`, `ENTER`, `ESPACIO`) | `OK` | `OK` | La navegacion funciona de forma correcta sin tener que pasar por cada elemento que no es necesario clickar |
| Foco visible (`:focus-visible`) | `OK` | `OK` | Funciona sin problemas |
| Responsive a 375 px / 768 px / 1440 px (sin scroll horizontal) | `OK` | `OK` | Sirve para todos los tamaños |
