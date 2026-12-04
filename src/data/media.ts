export type Language = 'sr' | 'en';

export type GalleryCategory = 'all' | 'exterior' | 'interior' | 'details' | 'night';

export type SeasonKey = 'winter' | 'spring' | 'summer' | 'autumn';

export const BRAND_LINKS = {
  brandName: 'Huut Vacation Homes Zlatibor',
  // TODO: Upiši konačan produkcijski domen sajta (bez kose crte na kraju)
  siteUrl: 'https://huutzlatibor.rs',
  ogImagePath: '/assets/aistudio/769111006_71fcab8e.jpg',
  address: 'Gajevi bb, 31315 Zlatibor, Srbija',
  geo: {
    lat: 43.729,
    lng: 19.701,
  },
  location: {
    sr: 'Gajevi, Zlatibor, Srbija',
    en: 'Gajevi, Zlatibor, Serbia',
  },
  bookingRating: '9.9',
  bookingReviewCount: 175,
  googleMapsUrl: 'https://maps.app.goo.gl/zZ317d2ebybZ8Hjx5',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=43.729,19.701&z=14&output=embed',
  instagramReelsUrl: 'https://www.instagram.com/huut_zlatibor/reels/?hl=en',
  instagramHandle: '@huut_zlatibor',
  // TODO: Proveri i po potrebi izmeni WhatsApp broj (format bez + i razmaka)
  whatsappNumber: '381649467016',
  // TODO: Upiši tačan broj telefona za prikaz i direktan poziv
  phoneDisplay: '+381 64 946 7016',
  phoneHref: 'tel:+381649467016',
  // TODO: Privremena e-mail adresa za prijem upita — zameniti adresom vlasnika po dogovoru
  email: 'malonefrankie@gmail.com',
  bookingComUrl:
    'https://www.booking.com/hotel/rs/huut.en-gb.html?aid=311984&label=huut-fGJjejj3rYTTdtzu0PEk0gS675418771149%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-2405972234569%3Alp1028595%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YXdX6HrtnYy-Ml68sH-ljtU&sid=17b6f51dbb513ca877c535fbdf4705d5&dest_id=362444&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1796379717&srpvid=3b05a0f361689ed72239179017f99de7&type=total&ucfs=1&',
  // TODO: Upiši stvarnu početnu cenu noćenja u evrima za mobilnu donju traku
  startingPriceEur: 95,
  // TODO: Upiši stvarne cene po sezonama u evrima po noćenju
  seasonalPricing: {
    offSeason: '95€',
    midSeason: '115€',
    peakSeason: '140€',
    holidays: '170€',
  },
} as const;

/**
 * Authentic Huut Vacation Homes Zlatibor photography and Reels video catalog.
 */
export const PHOTO_ASSETS = {
  // Architectural exteriors & Zlatibor panoramas
  heroArchitecture: '/assets/aistudio/769111006_71fcab8e.jpg',
  summerPanorama: '/assets/aistudio/778754998_74713582.jpg',
  winterAerial: '/assets/aistudio/792973070_de905c98.jpg',
  winterValley: '/assets/aistudio/783357194_e5478bb7.jpg',
  gardenPathway: '/assets/aistudio/873647002_7830e90e.jpg',
  petFriendlyMeadow: '/assets/aistudio/779377795_113b1370.jpg',
  springWildflowers: '/assets/aistudio/873696227_fc98327c.jpg',
  pergolaDining: '/assets/aistudio/873645811_1959fedd.jpg',
  loungersMeadow: '/assets/aistudio/873707568_85638e2e.jpg',
  summerSwing: '/assets/aistudio/779377807_b43946e1.jpg',
  bbqLoungers: '/assets/aistudio/873646875_236f67e3.jpg',

  // Interiors & loft rooms
  livingWinterView: '/assets/aistudio/792815463_01919d06.jpg',
  octagonalReadingCorner: '/assets/aistudio/769772756_498ad7ae.jpg',
  masterBedroomPanoramic: '/assets/aistudio/779394355_fbd00c12.jpg',
  openPlanKitchenStairs: '/assets/aistudio/597076475_376447a4.jpg',
  modernKitchenFront: '/assets/aistudio/597076652_ba26b79c.jpg',
  secondBedroomLoft: '/assets/aistudio/792801172_fddee113.jpg',
  hammockLounge: '/assets/aistudio/778215553_b9fd1681.jpg',
  bathroomWoodVanity: '/assets/aistudio/769135177_30f7edfc.jpg',
  bathroomOverview: '/assets/aistudio/433873766_f99028c3.jpg',

  // Details & lifestyle moments
  balconyGoldenCoffee: '/assets/aistudio/769110995_2d2e802d.jpg',
  balconyMistyMorning: '/assets/aistudio/461805073_d77e089c.jpg',
  terraceWinterTable: '/assets/aistudio/792977202_e01e925d.jpg',
  autumnWindowLamp: '/assets/aistudio/781262641_fdea0895.jpg',

  // Twilight & evening atmosphere
  twilightFacade: '/assets/aistudio/410197179_9a282d1a.jpg',
  twilightLivingRoom: '/assets/aistudio/666160268_62b5b42f.jpg',
  eveningMiniTree: '/assets/aistudio/779402755_b5850214.jpg',
  eveningLoungeGlow: '/assets/aistudio/792815530_5b9da8d5.jpg',
} as const;

export const VIDEO_ASSETS = {
  petFriendlyRhythm:
    '/assets/aistudio/6_minuta_od_centra_Zlatibora__a_sasvim_druga_iji_ritam__zlatibor__huutzlatibor__petfriendly_cf91d40b.mp4',
  slowLivingDay:
    '/assets/aistudio/Negde_gde_dan_izgleda_malo_druga_ije__zlatibor__huutzlatibor__slowliving_cca24e9e.mp4',
  winterScenery:
    '/assets/aistudio/Zlatibor_je_jutros_promenio_scenografiju___zlatibor__winter__huutzlatibor_11168133.mp4',
} as const;

export const HERO_MEDIA = {
  videoUrl: VIDEO_ASSETS.slowLivingDay,
  posterUrl: PHOTO_ASSETS.heroArchitecture,
  alt: {
    sr: 'Huut Vacation Homes Zlatibor — moderna planinska arhitektura u Gajevima na Zlatiboru',
    en: 'Huut Vacation Homes Zlatibor — modern mountain architecture in Gajevi, Zlatibor',
  },
} as const;

export interface ReelItem {
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  duration: string;
  durationSeconds: number;
  posterUrl: string;
  videoUrl: string;
  objectPosition?: string;
  instagramUrl: string;
}

export const REELS_DATA: ReelItem[] = [
  {
    id: 'six-minutes-rhythm',
    title: {
      sr: '6 minuta od centra, sasvim drugačiji ritam',
      en: '6 minutes from town, a world apart',
    },
    subtitle: {
      sr: 'Jutarnja kafa na livadi, ljubimci u slobodi i veče u toplini Huut kućica.',
      en: 'Morning coffee on the meadow, pet-friendly freedom, and twilight calm.',
    },
    duration: '0:08',
    durationSeconds: 8,
    posterUrl: PHOTO_ASSETS.petFriendlyMeadow,
    videoUrl: VIDEO_ASSETS.petFriendlyRhythm,
    objectPosition: '50% center',
    instagramUrl: BRAND_LINKS.instagramReelsUrl,
  },
  {
    id: 'slow-living-day',
    title: {
      sr: 'Negde gde dan izgleda malo drugačije',
      en: 'Where the day unfolds slowly',
    },
    subtitle: {
      sr: 'Zlatiborski proplanci, planinski potok, topli čaj i knjiga uz oktogonalni prozor.',
      en: 'Rolling Zlatibor pastures, mountain creek, warm tea, and quiet reading.',
    },
    duration: '0:13',
    durationSeconds: 13,
    posterUrl: PHOTO_ASSETS.octagonalReadingCorner,
    videoUrl: VIDEO_ASSETS.slowLivingDay,
    objectPosition: 'center center',
    instagramUrl: BRAND_LINKS.instagramReelsUrl,
  },
  {
    id: 'winter-scenery',
    title: {
      sr: 'Zlatibor je jutros promenio scenografiju',
      en: 'When winter transforms Zlatibor',
    },
    subtitle: {
      sr: 'Prvi sneg na padinama, tragovi ispred kućica i večernja vatra pod zvezdama.',
      en: 'Fresh snow over the pines, footsteps outside, and an evening hearth fire.',
    },
    duration: '0:12',
    durationSeconds: 12,
    posterUrl: PHOTO_ASSETS.winterAerial,
    videoUrl: VIDEO_ASSETS.winterScenery,
    objectPosition: 'center center',
    instagramUrl: BRAND_LINKS.instagramReelsUrl,
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  gridClass: string;
  aspectClass: string;
  objectPosition?: string;
}

/**
 * 16 curated real HUUT photographs balanced across 4 categories (4 per category)
 * and mathematically aligned to a seamless 4-column desktop bento grid.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Row 1–2 (8 cells)
  {
    id: 'huut-architecture-hero',
    src: PHOTO_ASSETS.heroArchitecture,
    category: 'exterior',
    title: {
      sr: 'Prepoznatljiva arhitektura',
      en: 'Signature Huut silhouette',
    },
    caption: {
      sr: 'Tamni kosi krov, topla drvena fasada, kameni temelj i karakterističan oktogonalni prozor.',
      en: 'Dark standing-seam roof, warm cedar facade, stone base, and signature octagonal window.',
    },
    gridClass: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
    objectPosition: 'center center',
  },
  {
    id: 'balcony-sunrise-coffee',
    src: PHOTO_ASSETS.balconyGoldenCoffee,
    category: 'details',
    title: {
      sr: 'Jutarnja kafa na balkonu',
      en: 'Golden-hour balcony coffee',
    },
    caption: {
      sr: 'Prvi zraci sunca preko zlatiborskih proplanaka uz toplu ćebad i mirno jutro.',
      en: 'First light across Zlatibor hills with warm throws and unhurried morning coffee.',
    },
    gridClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
    objectPosition: 'center center',
  },
  {
    id: 'living-winter-panorama',
    src: PHOTO_ASSETS.livingWinterView,
    category: 'interior',
    title: {
      sr: 'Dnevni boravak sa pogledom',
      en: 'Panoramic living lounge',
    },
    caption: {
      sr: 'Skulpturalne stepenice, toplo drvo i balkonska vrata koja otvaraju ceo horizont.',
      en: 'Floating oak stairs, warm ambient light, and floor-to-ceiling mountain views.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'octagonal-reading-nook',
    src: PHOTO_ASSETS.octagonalReadingCorner,
    category: 'interior',
    title: {
      sr: 'Kutak uz oktogonalni prozor',
      en: 'Octagonal window reading nook',
    },
    caption: {
      sr: 'Fotelja na suncu i okvir koji zlatiborske padine pretvara u živu sliku.',
      en: 'Sunlit armchair framing the rolling Zlatibor hills like a living canvas.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },

  // Row 3–4 (8 cells)
  {
    id: 'twilight-facade-glow',
    src: PHOTO_ASSETS.twilightFacade,
    category: 'night',
    title: {
      sr: 'Toplina doma u sumrak',
      en: 'Twilight facade glow',
    },
    caption: {
      sr: 'Kada se spusti planinski mrak, velike staklene površine zrače mekom kućnom toplinom.',
      en: 'As mountain dusk settles, wide glass doors radiate warm interior light onto the terrace.',
    },
    gridClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
    objectPosition: 'center center',
  },
  {
    id: 'summer-village-panorama',
    src: PHOTO_ASSETS.summerPanorama,
    category: 'exterior',
    title: {
      sr: 'Mirni proplanak u Gajevima',
      en: 'Secluded hillside in Gajevi',
    },
    caption: {
      sr: 'Kućice smeštene na otvorenoj padini Zlatibora sa nesmetanim pogledom u daljinu.',
      en: 'Homes nestled into an open Zlatibor hillside with uninterrupted views of the plateau.',
    },
    gridClass: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'center 60%',
  },
  {
    id: 'twilight-living-stairs',
    src: PHOTO_ASSETS.twilightLivingRoom,
    category: 'night',
    title: {
      sr: 'Plavi sat u dnevnoj sobi',
      en: 'Blue hour indoors',
    },
    caption: {
      sr: 'Drvene grede, mirno večernje svetlo i duboko plavetnilo zlatiborskog sutona.',
      en: 'Exposed timber beams, soft evening lamps, and deep twilight blue beyond the terrace.',
    },
    gridClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
    objectPosition: 'center center',
  },
  {
    id: 'panoramic-master-bedroom',
    src: PHOTO_ASSETS.masterBedroomPanoramic,
    category: 'interior',
    title: {
      sr: 'Spavaća soba na spratu',
      en: 'Upstairs panoramic bedroom',
    },
    caption: {
      sr: 'Buđenje uz sunce kroz dvostruke poglede na planinu, brodski pod i drvene grede.',
      en: 'Sun-filled upstairs suite with twin mountain windows, pine floors, and exposed beams.',
    },
    gridClass: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'center center',
  },

  // Row 5–6 (8 cells)
  {
    id: 'winter-roofs-aerial',
    src: PHOTO_ASSETS.winterAerial,
    category: 'exterior',
    title: {
      sr: 'Zimski mir pod snegom',
      en: 'Snow-covered winter retreat',
    },
    caption: {
      sr: 'Huut kućice ušuškano prate bele padine i zimzelene borove Zlatibora.',
      en: 'Huut roofs blanketed in fresh snow beneath sweeping white slopes and evergreens.',
    },
    gridClass: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'center center',
  },
  {
    id: 'balcony-mist-drinks',
    src: PHOTO_ASSETS.balconyMistyMorning,
    category: 'details',
    title: {
      sr: 'Jutarnja izmaglica na terasi',
      en: 'Misty mountain morning',
    },
    caption: {
      sr: 'Trenuci bez žurbe na privatnom balkonu dok se magla podiže sa brda.',
      en: 'Unhurried moments on the private balcony as morning fog drifts across the hills.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'live-edge-bathroom',
    src: PHOTO_ASSETS.bathroomWoodVanity,
    category: 'details',
    title: {
      sr: 'Prirodno drvo i kamen',
      en: 'Live-edge oak & stone detail',
    },
    caption: {
      sr: 'Ručno obrađena hrastova ploča, crne mat baterije i geometrijska keramika.',
      en: 'Handcrafted live-edge wood vanity, matte black fixtures, and geometric stonework.',
    },
    gridClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
    objectPosition: 'center center',
  },
  {
    id: 'kitchen-dining-stairs',
    src: PHOTO_ASSETS.openPlanKitchenStairs,
    category: 'interior',
    title: {
      sr: 'Kuhinja i trpezarija',
      en: 'Open kitchen & dining',
    },
    caption: {
      sr: 'Potpuno opremljena kuhinja, masivni drveni sto i otvorena galerija.',
      en: 'Fully equipped modern kitchen, solid timber dining table, and sculptural loft stairs.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'evening-ambient-hammock',
    src: PHOTO_ASSETS.eveningMiniTree,
    category: 'night',
    title: {
      sr: 'Večernji ambijent',
      en: 'Cozy night atmosphere',
    },
    caption: {
      sr: 'Meke lampice, viseća fotelja i mir planinske večeri nakon dana u prirodi.',
      en: 'Soft warm lights, indoor hammock swing, and serene mountain stillness after dusk.',
    },
    gridClass: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'center center',
  },

  // Row 7 (4 cells)
  {
    id: 'pet-friendly-pasture',
    src: PHOTO_ASSETS.petFriendlyMeadow,
    category: 'exterior',
    title: {
      sr: 'Sloboda za ljubimce',
      en: 'Pet-friendly meadows',
    },
    caption: {
      sr: 'Kućni ljubimci su dobrodošli bez doplate — prostrane livade počinju odmah iza praga.',
      en: 'Pets stay free — endless alpine pastures begin just steps from the terrace.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'outdoor-bbq-loungers',
    src: PHOTO_ASSETS.bbqLoungers,
    category: 'details',
    title: {
      sr: 'Ležaljke i zidani roštilj',
      en: 'Sun loungers & brick BBQ',
    },
    caption: {
      sr: 'Drvene ležaljke okrenute ka brdima i uređeni prostor za pripremu roštilja na otvorenom.',
      en: 'Wooden sun loungers facing the valley alongside an outdoor brick barbecue hearth.',
    },
    gridClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'evening-lounge-sconce',
    src: PHOTO_ASSETS.eveningLoungeGlow,
    category: 'night',
    title: {
      sr: 'Veče u dnevnom boravku',
      en: 'Warm evening lounge',
    },
    caption: {
      sr: 'Toplo zidno svetlo, udoban kauč i drveni plafon koji poziva na opuštanje.',
      en: 'Warm sconce light, plush seating, and timber ceilings built for slow evenings.',
    },
    gridClass: 'md:col-span-2 md:row-span-1',
    aspectClass: 'aspect-[16/9]',
    objectPosition: 'center center',
  },
];

export interface CabinSlide {
  id: string;
  src: string;
  width: number;
  height: number;
  objectPosition?: string;
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export const CABIN_SLIDES: CabinSlide[] = [
  {
    id: 'slide-living',
    src: PHOTO_ASSETS.livingWinterView,
    width: 1024,
    height: 768,
    objectPosition: 'center center',
    label: {
      sr: 'Dnevni boravak sa terasom',
      en: 'Panoramic living room & terrace',
    },
    detail: {
      sr: 'Staklena vrata ka zlatiborskim brdima, kauč na razvlačenje i galerija',
      en: 'Full-height balcony doors, sofa bed, and sculptural loft stairs',
    },
  },
  {
    id: 'slide-bedroom',
    src: PHOTO_ASSETS.masterBedroomPanoramic,
    width: 1024,
    height: 676,
    objectPosition: 'center center',
    label: {
      sr: 'Spavaća soba sa panoramom',
      en: 'Panoramic upstairs bedroom',
    },
    detail: {
      sr: 'Dve odvojene spavaće sobe sa velikim bračnim krevetima i pogledom na prirodu',
      en: 'Two separate bedrooms with king beds and sweeping mountain views',
    },
  },
  {
    id: 'slide-kitchen',
    src: PHOTO_ASSETS.modernKitchenFront,
    width: 1024,
    height: 683,
    objectPosition: 'center center',
    label: {
      sr: 'Potpuno opremljena kuhinja',
      en: 'Fully equipped modern kitchen',
    },
    detail: {
      sr: 'Rerna, ploča za kuvanje, frižider, ketler, toster i kompletno posuđe',
      en: 'Bosch oven, induction hob, refrigerator, kettle, toaster, and cookware',
    },
  },
  {
    id: 'slide-hammock',
    src: PHOTO_ASSETS.hammockLounge,
    width: 1024,
    height: 768,
    objectPosition: 'center center',
    label: {
      sr: 'Kutak za čitanje i ljuljaška',
      en: 'Reading corner & indoor swing',
    },
    detail: {
      sr: 'Viseća fotelja, ljuljaška za odmor i tihi detalji od punog drveta',
      en: 'Indoor hammock chair, rocking armchair, and warm natural wood accents',
    },
  },
  {
    id: 'slide-bathroom',
    src: PHOTO_ASSETS.bathroomOverview,
    width: 576,
    height: 768,
    objectPosition: 'center 48%',
    label: {
      sr: 'Dizajn kupatilo',
      en: 'Boutique natural-wood bathroom',
    },
    detail: {
      sr: 'Walk-in tuš kabina, masivna drvena ploča, peškiri i fen za kosu',
      en: 'Walk-in rain shower, live-edge oak counter, fresh linens, and hairdryer',
    },
  },
  {
    id: 'slide-pergola',
    src: PHOTO_ASSETS.pergolaDining,
    width: 768,
    height: 768,
    objectPosition: 'center 42%',
    label: {
      sr: 'Privatna pergola i dvorište',
      en: 'Private pergola & mountain yard',
    },
    detail: {
      sr: 'Natkriveni sto na otvorenom, zidani roštilj, ležaljke i dečija ljuljaška',
      en: 'Covered outdoor dining pergola, brick BBQ, sun loungers, and kids play area',
    },
  },
];

export interface SeasonScene {
  key: SeasonKey;
  label: Record<Language, string>;
  period: Record<Language, string>;
  headline: Record<Language, string>;
  description: Record<Language, string>;
  imageUrl: string;
  objectPosition?: string;
}

export const SEASONS_DATA: SeasonScene[] = [
  {
    key: 'winter',
    label: { sr: 'Zima', en: 'Winter' },
    period: { sr: 'Decembar — Februar', en: 'December — February' },
    headline: {
      sr: 'Bele padine i topla tišina doma',
      en: 'Snowy slopes and warm stillness',
    },
    description: {
      sr: 'Dok sneg prekriva zlatiborske brežuljke oko Gajevima, iza velikih stakala čeka topao dom, pogled na belu dolinu i tišina bez gradske vreve. Savršena polazna tačka za skijanje i zimske šetnje.',
      en: 'While fresh snow blankets the rolling hills around Gajevi, warmth and panoramic white horizons wait indoors. An effortless winter sanctuary close to skiing and quiet snowy trails.',
    },
    imageUrl: PHOTO_ASSETS.winterValley,
    objectPosition: 'center center',
  },
  {
    key: 'spring',
    label: { sr: 'Proleće', en: 'Spring' },
    period: { sr: 'Mart — Maj', en: 'March — May' },
    headline: {
      sr: 'Procvat livada i svež planinski vazduh',
      en: 'Wildflower meadows and crisp mountain air',
    },
    description: {
      sr: 'Proleće u Huut kućicama boji okolne padine u žuto i zeleno, uz prve tople dane na drvenim ležaljkama i mirisne jutarnje kafe na balkonu. Idealno vreme za duge šetnje sa porodicom i ljubimcima.',
      en: 'Spring paints the hills outside Huut in yellow wildflowers and fresh green, inviting slow afternoons on the wooden loungers. The ideal season for unhurried walks with family and pets.',
    },
    imageUrl: PHOTO_ASSETS.springWildflowers,
    objectPosition: 'center center',
  },
  {
    key: 'summer',
    label: { sr: 'Leto', en: 'Summer' },
    period: { sr: 'Jun — Avgust', en: 'June — August' },
    headline: {
      sr: 'Zlatni dani i prijatne letnje noći',
      en: 'Sunlit pastures and cool mountain nights',
    },
    description: {
      sr: 'Dugi sunčani sati u hladu pergole, roštilj u dvorištu, ljuljaška za najmlađe i prijatna planinska svežina čim padne veče. Na samo 6 minuta od centra Zlatibora, a daleko od gužve.',
      en: 'Long sunlit afternoons under the pergola, outdoor barbecue dinners, and crisp alpine air as evening falls. Just 6 minutes from Zlatibor center yet completely removed from the crowds.',
    },
    imageUrl: PHOTO_ASSETS.summerPanorama,
    objectPosition: 'center 55%',
  },
  {
    key: 'autumn',
    label: { sr: 'Jesen', en: 'Autumn' },
    period: { sr: 'Septembar — Novembar', en: 'September — November' },
    headline: {
      sr: 'Jutarnja izmaglica i meko svetlo lampe',
      en: 'Misty horizons and soft lamplight',
    },
    description: {
      sr: 'Zlatiborska jesen donosi mirne maglovite zore, čaj na balkonu i spore večeri uz knjigu pored oktogonalnog prozora. Najtiše i najintimnije doba godine za pravi odmor.',
      en: 'Autumn brings tranquil misty mornings, warm tea on the balcony, and slow evenings with a good book beside the octagonal window. The quietest, most atmospheric time to unwind.',
    },
    imageUrl: PHOTO_ASSETS.autumnWindowLamp,
    objectPosition: 'center center',
  },
];
