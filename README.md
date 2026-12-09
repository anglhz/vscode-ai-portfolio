# Portfolio för Tommy Fernández

En snabb, svensk och lättskött portfolio byggd med **React, Vite och Tailwind CSS 4**. Designen använder egen CSS för att vara enkel att anpassa.

## Kom igång

Kräver Node.js 20.19+ eller 22.12+ (Vite 7).

```bash
npm install
npm run dev
```

Öppna länken som terminalen visar, vanligtvis http://localhost:5173.

## Bygg för publicering

```bash
npm run build
```

Den färdiga statiska webbplatsen hamnar i `dist/`. Ladda upp **innehållet** i den mappen till webbhotellets rotkatalog för `portfolio.fertekz.com`.

Alternativt: anslut GitHub-repot till en statisk hostingtjänst och ange byggkommando `npm run build` och publiceringskatalog `dist`.

## Domän

1. Skapa subdomänen `portfolio.fertekz.com` hos den som hanterar domänens DNS.
2. Lägg in den DNS-post (CNAME eller A) som **din hostingleverantör anger**. Peka inte om huvuddomänen `fertekz.com`.
3. Aktivera HTTPS/SSL för subdomänen.
4. Besök sidan och testa att externa länkar fungerar.

DNS-värden beror på hostingleverantören. Gissa dem inte.

## Uppdatera innehållet

**Projekt:** Öppna `src/data/projects.js`. Kopiera ett befintligt projekt, ge det unikt `id` och `number`, uppdatera namn, kategori, texter och länkar. Ange två tecken i `monogram`, till exempel `['S', 'B']`. Projekt visas automatiskt. Fälten `website` och `note` kan utelämnas. Projekt med `website` märks som ”Live på webben”; projekt utan webblänk märks som ”Android-app”.

**Presentation och bakgrund:** Ändra texterna i `src/App.jsx` i `Hero`, `About` och `Journey`.

**Tekniker:** Ändra listan `skills` i `src/App.jsx`.

**Färger och layout:** Anpassa CSS-variablerna överst i `src/styles.css`.

**Typsnitt:** DM Sans och Space Grotesk levereras lokalt via Fontsource-paketen som importeras i `src/main.jsx`. Ingen anslutning till Google Fonts behövs. Brödtext, knappar och etiketter använder `rem` för att följa besökarens valda grundstorlek.

**Projektbilder:** DrogSök och Serviceboken använder riktiga skärmbilder i `public/projects/`. Ange sökvägen i projektets `image` och en beskrivande alternativtext i `imageAlt`. Bilderna visas i sin helhet och anpassas till skärmens bredd. Projekt utan `image` visar sitt monogram.

**Profilbild:** Lägg en bild i `public/` och byt ut eller komplettera `about-graphic` i `About` när du vill.

**CV:** Lägg ditt CV som `public/tommy-fernandez-cv.pdf` och lägg till en nedladdningslänk i `Header` eller `Contact`, t.ex. `<a href="/tommy-fernandez-cv.pdf" download>Ladda ner CV</a>`.

**LinkedIn:** Lägg till en länk när du har en profil du vill visa.

**SEO:** Ändra sidtitel, beskrivning, domän och sociala medier-data i `index.html` om du byter domän. Ändra också `public/robots.txt` och `public/sitemap.xml`.

## Faktakontroll innan publicering

- Påståendet om användning inom Polismyndigheten kommer från Tommy och är inte ett påstående om ett officiellt samarbete. Bekräfta formuleringen med egen erfarenhet och använd den bara om du är bekväm med att stå bakom den.
- DrogSöks aktuella GitHub-repo (`anglhz/drogsok-se`) använder React, JavaScript, Tailwind CSS och PostgreSQL med Deno Edge Functions.
- Portfolioillustrationen i toppen är en **illustration**, inte en skärmbild från DrogSök.
- Lägg bara till erfarenhet, certifikat och tekniker du faktiskt kan beskriva i en intervju.

## Övrigt

- Ingen backend behövs. Kontaktknappen använder en vanlig `mailto:`-länk.
- Sidan innehåller en mobilmeny, expanderbara projektbeskrivningar och kopiering av e-postadress.
- Inga externa bildtjänster eller analysverktyg används.
