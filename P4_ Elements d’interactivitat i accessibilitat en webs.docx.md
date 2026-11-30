`A continuació el que farem és una activitat d’investigació i sobre com incorporar nous elements a la nostra pàgina web.`  
`En primer lloc farem l’anàlisi i l'estudi de diferents concepts, i després farem la seva implantació al nostre lloc web. Aquesta pràctica es realitzarà sobre el projecte Angular que ja esteu desenvolupant. No cal crear una aplicació nova.` 

# `Investigació`

## `1. Comunicació entre components i referències en Angular`

* `Quina utilitat tenen input() i output()? Explica com circulen les dades i els esdeveniments entre pare i fill.`  
* `Què és signal()? Com es consulta un valor i com es modifica amb .set()?`  
* `Què és una referència de plantilla (#element) i quan la utilitzaries?`  
* `Fes una taula comparativa entre signal() i #element, amb la seva funció i un exemple.`

## `2. Accessibilitat web`  

* `Què volen dir les sigles WCAG? Quina utilitat tenen? Posa un exemple.`  
* `Què volen dir les sigles ARIA? Quina utilitat tenen? Posa un exemple.`  
* `Cerca eines gratuïtes o obertes que permetin comprovar o millorar l’accessibilitat d’un lloc web.`

## `3. Disseny responsive`  

* `Què significa que una pàgina web sigui responsive?`  
* `Defineix què són les media queries.`  
* `Posa un exemple de media query i explica’n l’aplicació.`

`Pràctica`

## `Tasca 1 · Comunicació entre components i referències de plantilla`  

`1.1. Implementeu una funcionalitat amb un component pare i un fill: el pare envia dades mitjançant input(), el fill emet una acció mitjançant output() i el pare mostra un canvi visible en rebre-la. La funcionalitat implementada ha de tenir una utilitat real dins del projecte i provocar un canvi visible quan l'usuari interactua amb el component.` 

`Exemple orientatiu (fragment del fill, TypeScript):`

`nom = input.required<string>();`  
`seleccionat = output<string>();`  
`seleccionar() { this.seleccionat.emit(this.nom()); }`

`Exemple orientatiu (fill HTML i pare HTML, respectivament):`

`<button (click)="seleccionar()">{{ nom() }}</button>`  
`<app-element [nom]="nomElement" (seleccionat)="mostrarElement($event)" />`

`El pare ha de declarar nomElement i el mètode mostrarElement(), i el fill ha de tenir el selector app-element. Adapteu els noms i la funcionalitat al vostre projecte.`

`1.2. Afegiu una funcionalitat amb una referència de plantilla (#element): situar el focus en un camp, controlar la reproducció d’un vídeo o una interacció equivalent.`

`<label for="cerca">Cerca</label>`  
`<input id="cerca" #cerca>`  
`<button type="button" (click)="cerca.focus()">Anar al cercador</button>`

`Expliqueu breument què fan #cerca, (click) i focus().`

## `Tasca 2 · Accessibilitat`  

`2.1. Integreu atributs ARIA quan siguin necessaris per millorar l’accessibilitat. Prioritzeu les etiquetes HTML semàntiques: <button> per a accions, <nav> per a navegació i <label> per als camps de formulari.`

`Exemple: un botó que només mostra una icona necessita un nom accessible:`

`<button type="button" aria-label="Obrir el menú">☰</button>`

`Eviteu substituir un botó natiu per un <div role="button">: aquest últim requereix afegir manualment comportament de teclat i focus. Tampoc cal role="navigation" quan ja utilitzeu <nav>.`

`2.2. Expliqueu com les WCAG milloren el vostre projecte i quines mesures heu aplicat.`

* `Reviseu el contrast de text normal respecte del fons (referència WCAG AA: 4,5:1). Documenteu una comprovació amb una eina de contrast.`  
* `Comproveu la navegació amb TAB, SHIFT+TAB, ENTER i ESPAI, segons el control. El focus ha de ser visible.`  
* `Apliqueu almenys una millora d’accessibilitat al vostre projecte i expliqueu quin problema resol o quin benefici aporta. No afegiu tabindex positiu.`

`Exemple de focus visible:`

`button:focus-visible, a:focus-visible, input:focus-visible {`  
  `outline: 3px solid #ffd54a;`  
  `outline-offset: 3px;`  
`}`

## `Tasca 3 · Responsive amb media queries`  

`Trieu una part del vostre projecte i adapteu-la amb almenys dos punts de ruptura. Els canvis han de ser perceptibles: disposició de targetes o imatges, menú, tipografia o altres elements.`

`Exemple orientatiu de galeria:`

`.galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }`  
`@media (max-width: 900px) {`  
  `.galeria { grid-template-columns: repeat(2, 1fr); }`  
`}`  
`@media (max-width: 600px) {`  
  `.galeria { grid-template-columns: 1fr; }`  
`}`  
`Proveu el disseny a 375 px, 768 px i 1440 px amb les eines de desenvolupament. Comproveu que no hi hagi desbordament horitzontal i que tots els elements interactius siguin accessibles.`

`Verificació i lliurament`

* `Enllaç al repositori GitHub del projecte Angular actualitzat.`  
* `Document breu amb les respostes de la investigació.`  
* `Captures que mostrin input()/output(), la referència de plantilla i les millores d’accessibilitat.`  
* `Captures de les tres amplades de pantalla i explicació dels dos breakpoints.`  
* `Comprovació de la interactivitat en Chrome i Firefox, incloent-hi navegació amb teclat i incidències detectades.`

