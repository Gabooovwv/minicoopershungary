export interface MockPost {
    id: string;
    title: string;
    content: string;
    excerpt: string;
    featured_image?: string;
    author: {
        first_name: string;
        last_name: string;
    };
    date_created: string;
    tags: string[];
}

export const mockPosts: MockPost[] = [
    {
        id: '1',
        title: 'Az első Mini Cooper élményeim',
        content: `Amikor először ültem be egy Mini Cooper-be, azonnal megértettem, miért olyan különleges ez az autó. A kompakt mérete ellenére hihetetlenül tágas a belső tere, és a vezetési élmény egyszerűen fantasztikus.

A Mini Cooper nem csak egy autó, hanem egy életérzés. A városi forgalomban könnyedén manőverez, a parkolás egyszerű, és mégis elegáns megjelenése van. A belső kialakítás is tökéletes - minden mindenhol van, ahova kell.

A legjobb azonban a vezetési élmény. A Mini Cooper olyan, mintha az autó egy kiterjesztése lenne a testemnek. Minden kanyar, minden fékezés, minden gyorsítás természetes és intuitív.`,
        excerpt: 'Megosztom veletek az első Mini Cooper élményeimet és tapasztalataimat...',
        featured_image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
        author: {
            first_name: 'Kovács',
            last_name: 'János'
        },
        date_created: '2024-01-15T10:00:00Z',
        tags: ['élmény', 'első Mini', 'vezetés']
    },
    {
        id: '2',
        title: 'Mini Cooper tuning ötletek',
        content: `A Mini Cooper tuning egy igazi művészet. Az autó alapvetően már tökéletes, de néhány apró módosítással még jobbá tehetjük.

Kezdjük a külsővel: egy sportos hátsó szárny, fekete felnik és egy finomabb kipufogórendszer már sokat dob az autó megjelenésén. A belsőben pedig sportos ülések és egy új vezetőkerék adhatnak hozzá a hangulathoz.

A teljesítmény tekintetében érdemes megfontolni egy sportos szűrőt és egy finomhangolt ECU-t. Ezek nem drasztikus változtatások, de érezhetően javítják a vezetési élményt.`,
        excerpt: 'Néhány praktikus ötlet a Mini Cooper tuninghoz...',
        featured_image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        author: {
            first_name: 'Nagy',
            last_name: 'Péter'
        },
        date_created: '2024-01-10T14:30:00Z',
        tags: ['tuning', 'módosítások', 'teljesítmény']
    },
    {
        id: '3',
        title: 'Mini Cooper története - 1959-től napjainkig',
        content: `A Mini Cooper története 1959-ben kezdődött, amikor Alec Issigonis tervezte meg az eredeti Mini-t. Az autó forradalmi koncepciója - a motor keresztben elhelyezve, a kerekek a sarkokban - lehetővé tette, hogy egy kompakt autóban maximális belső teret biztosítson.

1961-ben John Cooper, a híres versenyautó-készítő, észrevette az autó versenyzési potenciálját. A Cooper Car Company által módosított Mini Cooper azonnal sikert aratott a versenyeken, és a legendás Monte Carlo Rally-n is győzött.

A Mini Cooper azóta is a stílus és a teljesítmény szimbóluma maradt. Minden generáció megtartotta az eredeti Mini jellemzőit, miközben modern technológiával és komforttal gazdagította őket.`,
        excerpt: 'Fedezd fel a Mini Cooper gazdag történelmét...',
        featured_image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
        author: {
            first_name: 'Szabó',
            last_name: 'Anna'
        },
        date_created: '2024-01-05T09:15:00Z',
        tags: ['történelem', 'John Cooper', 'versenyzés']
    },
    {
        id: '4',
        title: 'Mini Cooper karbantartási tippek',
        content: `A Mini Cooper megfelelő karbantartása kulcsfontosságú a hosszú életkorhoz és a megbízható működéshez. Íme néhány fontos tipp:

1. Olajcsere: Rendszeres olajcsere minden 10-15 ezer kilométerenként
2. Fékek: A fékbetétek és fékfolyadék ellenőrzése évente
3. Gumik: A gumiabroncsok állapotának és nyomásának rendszeres ellenőrzése
4. Szűrők: A levegő- és üzemanyagszűrők cseréje a javasolt időközönként
5. Hűtőfolyadék: A hűtőrendszer ellenőrzése és a folyadék cseréje

A Mini Cooper egy megbízható autó, de mint minden jármű, rendszeres karbantartást igényel.`,
        excerpt: 'Fontos karbantartási tippek a Mini Cooper tulajdonosoknak...',
        featured_image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop',
        author: {
            first_name: 'Kiss',
            last_name: 'Márta'
        },
        date_created: '2024-01-01T16:45:00Z',
        tags: ['karbantartás', 'tulajdonosok', 'típusok']
    },
    {
        id: '5',
        title: 'Mini Cooper vs más kompakt autók',
        content: `A Mini Cooper egyedülálló a kompakt autók között. Míg a többség csak praktikus közlekedési eszköz, a Mini Cooper egy életérzés.

Összehasonlítva más kompakt autókkal:
- A Mini Cooper vezetési élménye felülmúlja a versenytársakat
- A belső tér kihasználása zseniális
- A minőség és a stílus egyedülálló
- A közösség és a kultúra körülötte nem található meg máshol

A Mini Cooper nem csak egy autó, hanem egy életstílus. Ez az, ami megkülönbözteti a többi kompakt autótól.`,
        excerpt: 'Miért különleges a Mini Cooper más kompakt autókhoz képest...',
        featured_image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
        author: {
            first_name: 'Tóth',
            last_name: 'Gábor'
        },
        date_created: '2023-12-28T11:20:00Z',
        tags: ['összehasonlítás', 'kompakt autók', 'életstílus']
    },
    {
        id: '6',
        title: 'Mini Cooper gyűjtői kiadások',
        content: `A Mini Cooper gyűjtői kiadásai mindig különlegesek voltak. Ezek a limitált példányszámú modellek nem csak autók, hanem művészeti alkotások.

A legismertebb gyűjtői kiadások:
- Mini Cooper S John Cooper Works GP
- Mini Cooper SE Electric
- Mini Cooper Clubman All4
- Mini Cooper Countryman

Ezek a modellek különleges színekkel, extra felszerelésekkel és egyedi részletekkel rendelkeznek. A gyűjtők között nagy a kereslet ezekre a ritka példányokra.`,
        excerpt: 'Fedezd fel a Mini Cooper legkülönlegesebb gyűjtői kiadásait...',
        featured_image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        author: {
            first_name: 'Varga',
            last_name: 'István'
        },
        date_created: '2023-12-25T13:10:00Z',
        tags: ['gyűjtői kiadások', 'limitált sorozat', 'különleges modellek']
    }
]; 