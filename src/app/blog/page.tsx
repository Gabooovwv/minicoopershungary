'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FileText, Calendar, User, ArrowLeft, Tag } from 'lucide-react'

// Mock blog data
const mockPosts = [
  {
    id: 1,
    slug: 'az-elso-mini-cooper-elmenyem',
    title: 'Az első Mini Cooper élményem',
    excerpt: 'Megosztom veletek az első Mini Cooper vezetési élményemet és miért lettem rajongó...',
    content: `
      <p>Az első alkalom, amikor egy Mini Cooper volánjához ültem, soha nem fogom elfelejteni. A kicsi, de erős motor hangja, a precíz kormányzás és az egyedi dizájn azonnal meghódított.</p>
      
      <p>A Mini Cooper nem csak egy autó, hanem egy életérzés. Amikor vezeted, érezni lehet a történelmet és a hagyományokat, amelyek 1959 óta kísérik ezt a legendás márkát.</p>
      
      <h3>Miért a Mini Cooper?</h3>
      <p>A Mini Cooper tökéletes kombinációja a stílusnak és a teljesítménynek. Kicsi mérete ellenére rendkívül praktikus, és a városi forgalomban való manőverezés egy álom.</p>
      
      <p>A BMW által fejlesztett motorok megbízhatóak és gazdaságosak, miközben a sportos vezetési élményt nyújtják. A Mini Cooper Clubman és a Countryman modelljei pedig még több helyet és kényelmet biztosítanak.</p>
      
      <h3>Közösségi élmény</h3>
      <p>A Mini Cooper rajongók egy különleges közösséget alkotnak. Találkozók, túrák és események során mindig találkozni lehet hasonló lelkű emberekkel, akik megértik a Mini iránti szeretetet.</p>
      
      <p>Magyarországon is egyre több Mini Cooper tulajdonos van, és a közösség folyamatosan nő. Remélem, hogy ez a blog segít összehozni a Mini Cooper rajongókat és megosztani tapasztalatainkat.</p>
    `,
    author: { first_name: 'Kovács', last_name: 'János' },
    date_created: '2024-01-15',
    featured_image: '/images/hero.png',
    tags: ['élmény', 'első Mini', 'vezetés']
  },
  {
    id: 2,
    slug: 'mini-cooper-karbantartasi-tippek',
    title: 'Mini Cooper karbantartási tippek',
    excerpt: 'Hogyan tartsuk meg Mini Cooperünket tökéletes állapotban? Megosztom a tapasztalataimat...',
    content: `
      <p>A Mini Cooper megfelelő karbantartása kulcsfontosságú a hosszú életű és megbízható működéshez. Ebben a cikkben megosztom a legfontosabb karbantartási tippeket.</p>
      
      <h3>Rendszeres olajcsere</h3>
      <p>A motorolaj cseréje minden 10-15 ezer kilométerenként javasolt. A minőségi olaj használata és a megfelelő szűrők cseréje hosszú távon megtérül.</p>
      
      <h3>Fékrendszer ellenőrzése</h3>
      <p>A fékbetétek és a fékfolyadék állapotának rendszeres ellenőrzése biztonsági szempontból kritikus. A Mini Cooper sportos vezetési stílusa miatt a fékek gyorsabban kopnak.</p>
      
      <h3>Gumiabroncsok</h3>
      <p>A megfelelő gumiabroncsok kiválasztása és a megfelelő nyomás fenntartása nem csak a biztonság, hanem az üzemanyag-fogyasztás szempontjából is fontos.</p>
    `,
    author: { first_name: 'Nagy', last_name: 'Márta' },
    date_created: '2024-01-10',
    featured_image: '/images/hero.png',
    tags: ['karbantartás', 'tippek', 'technika']
  },
  {
    id: 3,
    slug: 'mini-cooper-tortenelme-magyarorszagon',
    title: 'Mini Cooper történelme Magyarországon',
    excerpt: 'Fedezzük fel a Mini Cooper magyarországi történelmét és a legfontosabb eseményeket...',
    content: `
      <p>A Mini Cooper Magyarországon is hosszú történelmet tudhat maga mögött. Az első Mini Cooper autók az 1960-as években jelentek meg hazánkban.</p>
      
      <h3>Az első évtizedek</h3>
      <p>Az 1960-as és 1970-es években a Mini Cooper főként diplomáciai körökben és a művészvilágban volt népszerű. A kicsi, praktikus autó tökéletesen megfelelt a városi életnek.</p>
      
      <h3>A rendszerváltás után</h3>
      <p>1990 után egyre több Mini Cooper került Magyarországra. Az importált használt autók mellett az új Mini Cooper modelljei is megjelentek a piacon.</p>
      
      <h3>Mai helyzet</h3>
      <p>Ma Magyarországon több Mini Cooper klub és közösség működik, és a márka egyre népszerűbb a fiatalok körében is.</p>
    `,
    author: { first_name: 'Szabó', last_name: 'Péter' },
    date_created: '2024-01-05',
    featured_image: '/images/hero.png',
    tags: ['történelem', 'Magyarország', 'klubok']
  },
  {
    id: 4,
    slug: 'mini-cooper-vs-mas-kisautok',
    title: 'Mini Cooper vs más kisautók',
    excerpt: 'Összehasonlítás a Mini Cooper és más népszerű kisautók között...',
    content: `
      <p>Mikor kisautót választunk, sok opció áll rendelkezésünkre. Ebben a cikkben összehasonlítom a Mini Cooper-t más népszerű kisautókkal.</p>
      
      <h3>Vezetési élmény</h3>
      <p>A Mini Cooper kiemelkedik a vezetési élmény terén. A sportos felfüggesztés és a precíz kormányzás egyedülálló élményt nyújt.</p>
      
      <h3>Költségek</h3>
      <p>Bár a Mini Cooper ára magasabb lehet, mint más kisautóké, a hosszú távú értékmegőrzés és a megbízhatóság kompenzálja ezt.</p>
      
      <h3>Közösség</h3>
      <p>A Mini Cooper rajongói közösség egyedülálló. Más márkák esetében ritkán találunk ilyen erős és aktív közösségeket.</p>
    `,
    author: { first_name: 'Kiss', last_name: 'Anna' },
    date_created: '2023-12-28',
    featured_image: '/images/hero.png',
    tags: ['összehasonlítás', 'kisautók', 'választás']
  },
  {
    id: 5,
    slug: 'mini-cooper-tuning-lehetosegei',
    title: 'Mini Cooper tuning lehetőségei',
    excerpt: 'Milyen tuning lehetőségek állnak rendelkezésre a Mini Cooper tulajdonosok számára?',
    content: `
      <p>A Mini Cooper kiváló alapot nyújt a tuning számára. A kompakt méret és a sportos jelleg lehetővé teszi a kreatív módosításokat.</p>
      
      <h3>Motor tuning</h3>
      <p>A motor teljesítményének növelése chip tuning-gal vagy turbó feltöltéssel lehetséges. Fontos azonban a megbízható szakemberek bevonása.</p>
      
      <h3>Külső módosítások</h3>
      <p>A body kit-ek, a spoiler-ek és a különleges felnik jelentősen megváltoztathatják az autó megjelenését.</p>
      
      <h3>Belső tuning</h3>
      <p>A sportos ülések, a kormánykerék és a hangrendszer módosításai is népszerűek a Mini Cooper tulajdonosok körében.</p>
    `,
    author: { first_name: 'Tóth', last_name: 'Gábor' },
    date_created: '2023-12-20',
    featured_image: '/images/hero.png',
    tags: ['tuning', 'módosítások', 'teljesítmény']
  }
]

export default function BlogPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [selectedPost, setSelectedPost] = useState(mockPosts[0])

  // Redirect to first post on main blog page
  useEffect(() => {
    router.push(`/blog/${mockPosts[0].slug}`)
  }, [router])

    return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mini-green mx-auto mb-4"></div>
        <p className="text-gray-600">Átirányítás...</p>
      </div>
    </div>
  )
} 