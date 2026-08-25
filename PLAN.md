# Site nou — Pensiunea LA NAȘU (Focșani)

## Context

Pensiunea are un site existent pe `pensiunealanasufocsani.ro`, construit pe o platformă șablon (FCR Media / rentasite.ro). Problemele lui: layout de template generic din anii 2010, imaginile nu se încarcă corect (lazy-load rupt — pe pagina principală apar ca placeholder-uri goale), tipografie inconsistentă, textul e scris cu diacritice amestecate și greșeli („supreveghere", „meses"), iar structura promisă în meniu nu există — link-urile *Despre noi*, *Servicii* și *Contact* dau 404. Singura pagină reală în afară de home este `/galerie`.

Construim de la zero un site static, modern, care păstrează tot conținutul real (13 camere, facilități, contact) și pune în valoare fotografiile existente. Directorul de lucru este gol — nu există cod de reutilizat.

**Rezultat urmărit:** un site rapid, curat, care se încarcă instant, arată profesionist pe telefon și convinge vizitatorul să sune la **0727 329 624**.

### Decizii confirmate
- **Structură:** multi-pagină clasic
- **Tehnologie:** HTML + CSS + JS static, fără build, fără dependențe
- **Rezervări:** telefon + WhatsApp **și** formular de cerere
- **Limbă:** doar română

---

## Materialul disponibil (deja extras și verificat)

**16 fotografii** descărcate din `/lib/kbh1v9/` la rezoluție bună (majoritatea 1600×1200, una 2048×1536). Sunt în scratchpad la `.../scratchpad/poze/` și se copiază în proiect la primul pas.

| # | Conținut | Calitate | Folosire |
|---|---|---|---|
| 04 | Fațadă, acoperiș roșu, cer albastru | **excelentă** | **Hero pagina principală** |
| 11 | Cameră dublă, perete teracotă, lenjerie roșie | **excelentă** | Hero pagina Camere |
| 10 | Verandă panoramică, fotolii roșii, lumină | **excelentă** | Facilități / Despre |
| 06 | Intrare cu terasă, bancă și măsuță | foarte bună | Despre noi |
| 14 | Solar cu plante, geamuri panoramice | foarte bună | Facilități |
| 08 | Alee cu copaci, parcare | bună | Facilități (parcare) |
| 05 | Recepție, birou lemn | bună | Despre noi |
| 01 | Sala de mese | bună | Facilități (sala de mese) |
| 09 | Lounge, grinzi de lemn, fotolii roșii | bună | Facilități |
| 02 | Lounge/verandă cu canapele | bună | Galerie |
| 07 | Cameră cu TV și masă | acceptabilă | Camere |
| 03 | Baie (verticală) | slabă | Camere, format mic |
| 13 | Cameră, contrajur puternic | slabă | doar Galerie |
| 15 | Cameră 3 paturi, contrajur + obiecte vizibile | slabă | doar Galerie |
| 12 | Hol gol | slabă | **de omis** |
| 16 | Logo (223×168, cu text ars în imagine) | prea mic | **de înlocuit** — vezi mai jos |

**Text preluat integral** de pe site (descriere, listă facilități, date firmă, program).

**Date de contact confirmate:**
- Telefon: **0727 329 624** · Email: anca.ivghenie@yahoo.com
- Adresă: Cal. Moldovei, DN 2, KM 189, Focșani, 620024, jud. Vrancea
- Program: Luni–Duminică, 07:00–22:00
- Firmă: TRIFAN & COMPANY S.R.L. · J39/240/1994 · CUI 5536434

---

## Identitate vizuală

Paleta e derivată din culorile dominante extrase efectiv din fotografii (`#661F17`, `#862619` din acoperiș și lenjerie; `#6C5E52`, `#604C35` din lemn; `#EDF1F0` din pereți; `#769ACE` din cer) — deci site-ul se va potrivi natural cu pozele, exact cum ai cerut.

```css
--caramiziu:    #7A2318   /* principal — acoperiș, fotolii, lenjerie */
--teracota:     #B4472C   /* accent, butoane hover */
--lemn:         #6B5B4E   /* borduri, text secundar */
--crem:         #F7F3EC   /* fundal pagină */
--crem-inchis:  #EDE5D8   /* fundal secțiuni alternate */
--carbune:      #1F1B18   /* text principal */
--salvie:       #6B7A5E   /* accent secundar, iconuri */
```

**Tipografie:** `Fraunces` (serif cald, cu caracter) pentru titluri + `Inter` pentru text — ambele de pe Google Fonts, cu stive de fallback locale. Combinația dă „modern dar primitor", nu corporate rece.

**Elemente de stil:** colțuri rotunjite generoase, umbre difuze subtile, imagini cu overlay gradient cald, animații discrete de apariție la scroll (respectând `prefers-reduced-motion`), separatoare fine în teracotă.

**Logo:** cel existent e 223×168 px cu textul ars în JPEG — inutilizabil la retina. Îl înlocuiesc cu un lockup tipografic SVG („Pensiunea **LA NAȘU**" + rând mic „Focșani · DN 2") care scalează perfect. Păstrez forma acoperișului ca element grafic minimal deasupra.

---

## Structura fișierelor

```
Pensiunea La Nasu/
├── index.html          Acasă
├── despre.html         Despre noi
├── camere.html         Camere
├── facilitati.html     Facilități & servicii
├── galerie.html        Galerie
├── contact.html        Contact + formular + hartă
├── css/
│   └── style.css       un singur fișier, organizat pe secțiuni
├── js/
│   └── main.js         meniu mobil, lightbox, scroll reveal, formular
├── assets/
│   ├── img/            poze optimizate (.webp + .jpg fallback)
│   ├── logo.svg
│   └── favicon.svg
└── README.md           instrucțiuni de publicare și întreținere
```

---

## Pașii de execuție

### 1. Pregătirea imaginilor
Copiez pozele din scratchpad și le procesez cu Python/PIL (deja verificat că e disponibil, versiunea 12.2.0):
- redimensionare la max 1800px pe latura mare
- generare `.webp` (calitate 82) + `.jpg` fallback
- variante thumbnail 600px pentru grila de galerie
- redenumire descriptivă: `fatada.webp`, `camera-dubla.webp`, `veranda.webp`, `sala-mese.webp` etc. — bun și pentru SEO
- **corecție de expunere** (autocontrast blând) pe pozele 13 și 15, care sunt puternic în contrajur
- poza 12 (hol gol) nu se include

### 2. Fundația CSS
`css/style.css` cu variabilele de mai sus, reset modern, scară tipografică fluidă (`clamp()`), sistem de spațiere consistent, utilitare de layout (container, grid, secțiune). Mobile-first, breakpoint-uri la 640/900/1200px.

### 3. Componente comune
Header cu logo + navigație (meniu hamburger sub 900px), footer cu date de contact și date firmă, buton flotant de apel/WhatsApp vizibil pe mobil. Fiind site static fără build, marcajul header/footer se repetă în fiecare fișier — îl scriu identic peste tot, iar `README.md` explică asta ca să nu se dezincronizeze la editări viitoare.

### 4. Paginile

**`index.html`** — hero cu fațada (poza 04) și overlay cald, titlu + telefon proeminent cu click-to-call; bandă cu 4 argumente-cheie (13 camere · baie proprie · parcare păzită · Wi-Fi peste tot); scurtă introducere; preview camere (3 carduri → `camere.html`); bandă de facilități cu iconuri; preview galerie (6 poze → `galerie.html`); secțiune finală de contact cu telefon, WhatsApp și hartă.

**`despre.html`** — povestea pensiunii (textul original, rescris curat, cu diacritice corecte și greșelile îndreptate), poze cu recepția și intrarea, datele firmei, programul.

**`camere.html`** — cele două tipuri: **cameră cu 2 locuri** (11 disponibile) și **cameră cu 3 locuri** (2 disponibile). Fiecare cu galerie proprie, listă de dotări (baie proprie, aer condiționat, TV, încălzire proprie, Wi-Fi) și buton de rezervare. Notă vizibilă despre animalele de companie acceptate.

**`facilitati.html`** — grilă cu: sala de mese, grătar, parcare gratuită închisă cu supraveghere video, Wi-Fi, aer condiționat, TV, încălzire proprie, animale de companie acceptate, spații de relaxare exterioare. Fiecare cu icon SVG inline și fotografia potrivită.

**`galerie.html`** — grilă masonry responsivă cu toate cele 15 poze păstrate, filtrabilă pe categorii (Toate / Camere / Spații comune / Exterior), cu lightbox la click (navigare cu săgeți, închidere cu Esc, swipe pe mobil).

**`contact.html`** — date complete, formular de cerere rezervare (nume, telefon, email, data sosirii, data plecării, nr. persoane, mesaj), butoane telefon + WhatsApp, hartă încorporată cu locația de pe DN 2 KM 189, program.

### 5. JavaScript (`js/main.js`)
Vanilla, fără biblioteci: toggle meniu mobil, lightbox galerie, filtrare categorii, scroll reveal pe `IntersectionObserver`, validare formular pe client, evidențierea paginii curente în meniu. Tot cu atenție la accesibilitate (focus trap în lightbox, `aria-expanded` pe meniu).

### 6. Formularul de rezervare
Folosesc **Web3Forms** — gratuit, fără server, fără cont de plată. Formularul trimite direct pe `anca.ivghenie@yahoo.com`. Îl construiesc complet funcțional, cu un `access_key` placeholder clar marcat; în `README.md` scriu cei 3 pași prin care se obține cheia (durează ~1 minut, doar cu emailul). Până când cheia e completată, formularul afișează un mesaj care îndrumă vizitatorul către telefon — deci pagina nu e niciodată ruptă.

### 7. SEO și metadate
Pe fiecare pagină: `<title>` și `<meta description>` specifice, Open Graph + Twitter Card (pentru previzualizare la partajare pe WhatsApp/Facebook), `canonical`, `lang="ro"`. Pe `index.html` adaug **JSON-LD schema.org `LodgingBusiness`** cu adresa, telefonul, programul și facilitățile — asta ajută direct la apariția în Google Maps și în rezultatele locale, unde ajunge cea mai mare parte din trafic pentru o pensiune la drum european. Plus `sitemap.xml` și `robots.txt`.

### 8. Verificare
- pornesc un server local și deschid site-ul în panoul Browser
- parcurg toate cele 6 pagini, verific vizual fiecare secțiune
- testez la trei lățimi: **375px** (telefon), **768px** (tabletă), **1280px** (desktop)
- verific: meniul mobil se deschide/închide, lightbox-ul navighează și se închide, filtrele galeriei funcționează, click-to-call are `tel:` corect, linkul WhatsApp deschide numărul corect
- verific consola pentru erori și rețeaua pentru imagini care nu se încarcă (exact problema site-ului actual)
- verific contrastul textului pe fundalurile colorate și pe overlay-urile peste imagini

---

## Ce trebuie să-mi dai tu

Două lucruri pe care nu le pot inventa — construiesc site-ul complet fără ele și le marchez vizibil ca placeholder:

1. **Tarifele.** Site-ul actual nu afișează niciun preț. Las structura de prețuri gata făcută în `camere.html` cu marcaje `[TARIF]` evidente. Dacă preferi să nu afișezi prețuri deloc (mulți proprietari preferă să le comunice la telefon), spune-mi și scot complet zona — nu e o problemă, „Preț la cerere · sunați la 0727 329 624" funcționează bine.

2. **Coordonatele exacte** ale pensiunii pentru hartă. Deocamdată centrez harta pe DN 2 KM 189 Focșani. Dacă îmi dai linkul de Google Maps al pensiunii, fixez pinul exact.

Opțional, dacă ai: poze mai noi și mai bune (mai ales cu camerele — trei dintre cele actuale sunt în contrajur), și eventuale recenzii de la clienți, care ar merge foarte bine ca secțiune de testimoniale.

---

## Publicare

Site-ul fiind static, se deschide direct din fișier și se publică gratuit prin drag-and-drop pe Netlify, sau pe orice găzduire prin FTP. Domeniul existent `pensiunealanasufocsani.ro` poate fi redirecționat către noua găzduire când ești mulțumit de rezultat — până atunci site-ul actual rămâne neatins. Pașii îi scriu în `README.md`.
