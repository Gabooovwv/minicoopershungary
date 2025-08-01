# Mini Coopers Hungary

A Mini Cooper rajongók közösségi oldala Magyarországon. Blog bejegyzések, autó galéria, eladó autók és történelmi tartalmak.

## Funkciók

- **Blog rendszer**: Bejegyzések írása és olvasása
- **Autó galéria**: Felhasználók autóinak megjelenítése
- **Eladó autók**: Mini Cooper autók hirdetése
- **Történelmi tartalmak**: Mini Cooper történelmi információk
- **Felhasználói rendszer**: Regisztráció és bejelentkezés
- **Hozzászólások**: Blog bejegyzésekhez való hozzászólás

## Technológiai stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Backend**: Directus CMS
- **Database**: Directus által kezelt adatbázis

## Telepítés

1. Klónozd le a repository-t:
```bash
git clone <repository-url>
cd minicoopershungary.hu
```

2. Telepítsd a függőségeket:
```bash
npm install
```

3. Indítsd el a fejlesztői szervert:
```bash
npm run dev
```

4. Nyisd meg a böngészőben: [http://localhost:3000](http://localhost:3000)

## Környezeti változók

Hozz létre egy `.env.local` fájlt a projekt gyökerében:

```env
NEXT_PUBLIC_DIRECTUS_URL=http://81.2.236.129:8088
```

## Adatbázis struktúra

A Directus CMS a következő collection-öket használja:

- **directus_users**: Felhasználók
- **posts**: Blog bejegyzések
- **comments**: Hozzászólások
- **cars**: Felhasználók autói (galéria)
- **for_sale**: Eladó autók
- **historical_content**: Történelmi tartalmak

## Projekt struktúra

```
src/
├── app/                    # Next.js App Router
│   ├── blog/              # Blog oldalak
│   ├── gallery/           # Galéria oldal
│   ├── history/           # Történelem oldal
│   ├── for-sale/          # Eladó autók oldal
│   ├── login/             # Bejelentkezés
│   ├── register/          # Regisztráció
│   ├── globals.css        # Globális stílusok
│   ├── layout.tsx         # Fő layout
│   └── page.tsx           # Főoldal
├── components/            # React komponensek
│   ├── ui/               # UI komponensek
│   ├── Header.tsx        # Fejléc
│   └── Footer.tsx        # Lábléc
├── lib/                  # Segédfüggvények
│   ├── directus.ts       # Directus API integráció
│   └── utils.ts          # Utility függvények
└── types/                # TypeScript típusok
```

## Mini Cooper színek

A projekt a hivatalos Mini Cooper színeket használja:

- **Mini Red**: #E31837
- **Mini Blue**: #005BA8
- **Mini Green**: #00A651
- **Mini Yellow**: #FFD700
- **Mini Black**: #1A1A1A
- **Mini White**: #FFFFFF

## Fejlesztés

### Új oldal hozzáadása

1. Hozz létre egy új mappát a `src/app/` könyvtárban
2. Hozz létre egy `page.tsx` fájlt a mappában
3. Exportálj egy React komponenst

### Új komponens hozzáadása

1. Hozz létre egy új fájlt a `src/components/` könyvtárban
2. Használd a TypeScript és Tailwind CSS-t
3. Kövesd a meglévő komponensek stílusát

### API hívások

A Directus API hívásokat a `src/lib/directus.ts` fájlban kezeljük. Új endpoint-okat itt kell hozzáadni.

## Build és deployment

### Production build

```bash
npm run build
```

### Production szerver indítása

```bash
npm start
```

## Közreműködés

1. Fork-öld a repository-t
2. Hozz létre egy feature branch-et
3. Commit-old a változtatásaidat
4. Push-old a branch-et
5. Hozz létre egy Pull Request-et

## Licenc

Ez a projekt MIT licenc alatt áll.

## Kapcsolat

- **Email**: info@minicoopershungary.hu
- **Telefon**: +36 30 123 4567
- **Helyszín**: Budapest, Magyarország

## Köszönet

Köszönjük a Mini Cooper közösségnek és minden rajongónak, aki hozzájárul ehhez a projekthez! 