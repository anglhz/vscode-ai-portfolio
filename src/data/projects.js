/**
 * Lägg till fler projekt i listan. Alla projekt visas automatiskt på startsidan.
 * Skriv bara sådant du själv kan stå för och länka endast till riktiga sidor.
 */
export const projects = [
  {
    id: 'drogsok',
    number: '01',
    category: 'Webbapplikation / Sökverktyg',
    name: 'DrogSök.se',
    monogram: ['D', 'S'],
    image: '/projects/drogsok-search.png',
    imageAlt: 'DrogSöks sökresultat för Stesolid med substans och klassificering.',
    shortDescription:
      'Ett självinitierat sökverktyg för att hitta information om läkemedel och narkotikaklassade substanser.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'PostgreSQL'],
    website: 'https://drogsok.se/',
    github: 'https://github.com/anglhz/drogsok-se',
    challenge:
      'Göra det enklare att söka efter och identifiera preparat i en informationsmängd som annars kan vara svår att överblicka.',
    solution:
      'Jag byggde ett sökgränssnitt i React och JavaScript med Tailwind CSS. Sökningen hämtar läkemedelsuppgifter från en PostgreSQL-databas och använder pg_trgm för stavfeltoleranta träffar när den vanliga sökningen inte hittar något. Backendlogik körs i Deno Edge Functions.',
    result:
      'Projektet började som ett personligt initiativ och har enligt min kännedom även fått användare inom Polismyndigheten. Det är ett fristående projekt utan officiell koppling till myndigheten.',
    note:
      'Tjänstens uppgifter bör kontrolleras mot aktuella myndighetskällor vid beslut där korrekt klassificering är viktig.',
  },
  {
    id: 'serviceboken',
    number: '02',
    category: 'Digital servicebok',
    name: 'Serviceboken',
    monogram: ['S', 'B'],
    image: '/projects/serviceboken-garage.png',
    imageAlt: 'Servicebokens demogarage med tre fordon och deras registrerade servicetillfällen.',
    shortDescription:
      'En digital servicebok som samlar fordonens servicehistorik, reparationer, kostnader och dokument på ett ställe. Håll koll på vad som har gjorts och när det är dags för nästa service.',
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'n8n'],
    website: 'https://servicebok.fertekz.com/',
    github: 'https://github.com/anglhz/servicebok-garagemaster',
    challenge:
      'Servicehistorik, kvitton och rekommenderade serviceintervall blir lätt utspridda. Jag ville samla informationen och göra det enklare att hålla koll på underhållet för ett eller flera fordon.',
    solution:
      'Jag byggde en React- och TypeScript-app med Supabase för inloggning, databas och dokumentlagring. Service och reparationer loggas med datum, mätarställning, verkstad och kostnad. Ett n8n-flöde hämtar fordonsuppgifter och servicerekommendationer utifrån registreringsnumret.',
    result:
      'En samlad överblick över fordonens historik, kostnader och kommande underhåll, med export till PDF och Excel. Appen har ett demoläge som kan provas utan konto, stöd för installation som PWA och en mobilanpassning med Capacitor.',
  },
  {
    id: 'lg-remote',
    number: '03',
    category: 'Android / TV-styrning',
    name: 'Fertekz IT LG Remote',
    monogram: ['L', 'G'],
    shortDescription:
      'En reklamfri Android-fjärrkontroll för LG webOS-TV. Styr TV:n direkt via hemnätverket, med sparade TV-profiler och utan konto, molntjänst eller abonnemang.',
    tags: ['Android', 'Java', 'JavaScript', 'WebSocket', 'Wake-on-LAN'],
    github: 'https://github.com/anglhz/Fertekz-IT-LG-Remote',
    challenge:
      'Jag ville skapa en enkel fjärrkontroll som ansluter direkt till TV:n och fungerar utan reklam eller externa tjänster. Anslutningen behövde också hantera webOS-TV:ns självsignerade certifikat och parkoppling.',
    solution:
      'Jag byggde gränssnittet i HTML, CSS och JavaScript i en Android WebView. Ett Java-lager sköter krypterade WebSocket-anslutningar, parkoppling och Wake-on-LAN. Efter parkoppling sparas TV:ns certifikatavtryck och kontrolleras vid återanslutning.',
    result:
      'Appen har navigering, volym- och uppspelningskontroller, app- och ingångsval samt sparade profiler för flera TV-apparater. En utvecklingsversion finns som APK i GitHub-repot och har testats på en LG 55QNED85T6C.',
    note:
      'Ett fristående projekt utan officiell koppling till LG. Kräver en LG webOS-TV med stöd för krypterad fjärrstyrning på port 3001. Funktioner kan variera mellan TV-modeller och appar; fler fysiska modeller är ännu inte testade.',
  },
]
