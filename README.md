# Pensiunea LA NAȘU — site de prezentare

Site static pentru Pensiunea LA NAȘU, Focșani (DN 2, KM 189).
Fără framework, fără pas de build, fără dependențe — doar HTML, CSS și JavaScript.

**Telefon rezervări: 0727 329 624**

---

## Cum îl deschizi

Dublu-click pe `index.html`. Atât.

Pentru o previzualizare mai apropiată de realitate (cu adrese corecte între pagini),
pornește un server local:

```bash
python3 -m http.server 8000
```

Apoi deschide <http://localhost:8000>.

---

## Structura

```
├── index.html          Acasă
├── despre.html         Despre noi
├── camere.html         Camere
├── facilitati.html     Facilități și servicii
├── galerie.html        Galerie foto cu filtre și lightbox
├── contact.html        Contact, formular de rezervare, hartă
├── css/style.css       Toate stilurile, într-un singur fișier
├── js/main.js          Meniu, galerie, lightbox, formular
├── assets/
│   ├── img/            Fotografii (.webp + .jpg, plus miniaturi)
│   ├── logo.svg
│   └── favicon.svg
├── sitemap.xml
└── robots.txt
```

---

## Activarea formularului de rezervare

Formularul din `contact.html` trimite cererile pe e-mail prin **Web3Forms** —
serviciu gratuit, care nu are nevoie de server propriu.

**Până când îl activezi, formularul nu trimite nimic**: afișează un mesaj care
îndrumă vizitatorul să sune la 0727 329 624. Deci pagina funcționează oricum.

Ca să-l activezi:

1. Intră pe <https://web3forms.com> și introdu adresa **anca.ivghenie@yahoo.com**.
2. Vei primi pe e-mail o cheie de acces (*access key*) — un șir de forma
   `a1b2c3d4-....`
3. Deschide `contact.html`, caută linia:

   ```html
   <input type="hidden" name="access_key" value="INLOCUIESTE-CU-CHEIA-WEB3FORMS">
   ```

   și înlocuiește `INLOCUIESTE-CU-CHEIA-WEB3FORMS` cu cheia primită.

Gata. Cererile vor ajunge direct pe e-mail.

---

## Ce mai trebuie completat

- **Tarifele.** Site-ul afișează acum „Tarif la cerere”, ceea ce funcționează bine.
  Dacă vrei prețuri afișate, caută în `camere.html` textul `Tarif la cerere` și
  înlocuiește-l cu suma dorită.
- **Poziția exactă pe hartă.** Harta din `contact.html` este centrată pe căutarea
  „Pensiunea La Nasu, DN2 KM 189, Focsani”. Dacă ai linkul Google Maps al pensiunii,
  înlocuiește adresa din atributul `src` al `<iframe>`-ului.

---

## Cum modifici conținutul

### Textul
Deschide fișierul `.html` corespunzător într-un editor de text și schimbă textul
dintre etichete. Nu e nevoie de nimic altceva.

### Antetul și subsolul
> ⚠️ **Atenție:** fiind un site static fără pas de build, meniul din antet și
> subsolul sunt **repetate identic în toate cele 6 fișiere HTML**.
> Dacă schimbi un link de meniu, numărul de telefon sau ceva din subsol,
> trebuie să faci aceeași modificare în **toate** paginile — altfel se dezsincronizează.
>
> Cel mai sigur e o căutare-și-înlocuire în tot folderul.

### Fotografii
Fiecare imagine există în patru variante:

| Fișier                    | Rol                                 |
|---------------------------|-------------------------------------|
| `nume.webp` / `nume.jpg`   | varianta mare (max 1800 px)        |
| `nume-thumb.webp` / `.jpg` | miniatura pentru grila de galerie  |

Ca să adaugi o poză nouă, generează ambele variante și adaug-o în lista din
`galerie.html`, după modelul celorlalte.

### Culorile
Toate culorile sunt definite ca variabile, la începutul lui `css/style.css`,
în blocul `:root`. Schimbi acolo o valoare și se schimbă în tot site-ul.

---

## Publicarea online

### Varianta simplă — Netlify Drop (gratuit)
1. Intră pe <https://app.netlify.com/drop>.
2. Trage folderul întreg în pagină.
3. Primești pe loc o adresă publică.

### Cu domeniul propriu
Domeniul `pensiunealanasufocsani.ro` poate fi redirecționat către noua găzduire
din panoul de administrare al domeniului. Până faci asta, **site-ul vechi rămâne
neatins** — poți testa liniștit varianta nouă.

### Prin FTP
Copiază tot conținutul folderului în directorul public al găzduirii
(`public_html`, `www` sau similar).

---

## Detalii tehnice

- **Fără dependențe.** Singura resursă externă sunt fonturile Google
  (Fraunces + Inter), cu stive de rezervă locale dacă nu se încarcă.
- **Imagini** în WebP cu rezervă JPEG, încărcate leneș (`loading="lazy"`),
  cu `width`/`height` declarate ca să nu sară pagina la încărcare.
- **Accesibilitate:** navigare completă de la tastatură, link „Sari la conținut”,
  `aria-*` pe meniu și lightbox, contrast verificat, respectă
  `prefers-reduced-motion`.
- **SEO:** titluri și descrieri unice pe fiecare pagină, Open Graph pentru
  previzualizare la partajare pe WhatsApp și Facebook, date structurate
  `LodgingBusiness` (schema.org) în `index.html`, `sitemap.xml` și `robots.txt`.
- **Responsive** de la 320 px în sus. Sub 900 px apare meniul hamburger și
  bara fixă de jos cu „Sunați acum” și „WhatsApp”.

---

© TRIFAN & COMPANY S.R.L. · Nr. Reg. Com. J39/240/1994 · CUI 5536434
