import { Language, GalleryCategory } from './media';

export interface Translations {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    gallery: string;
    homes: string;
    experience: string;
    testimonials: string;
    location: string;
    book: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationTag: string;
    ratingTag: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
    prevVideo: string;
    nextVideo: string;
  };
  reels: {
    eyebrow: string;
    title: string;
    subtitle: string;
    followCta: string;
    watchLabel: string;
    openOnInstagram: string;
    prevReel: string;
    nextReel: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    close: string;
    swipeHint: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      photos: string;
      videos: string;
    };
    filters: Record<GalleryCategory, string>;
    openPhoto: string;
    prevPhoto: string;
    nextPhoto: string;
    closeLightbox: string;
    showAllPhotos: string;
    showFewerPhotos: string;
  };
  homes: {
    eyebrow: string;
    title: string;
    lead: string;
    awardNote: string;
    specs: {
      capacityLabel: string;
      capacityValue: string;
      bedroomsLabel: string;
      bedroomsValue: string;
      ratingLabel: string;
      ratingValue: string;
    };
    amenitiesTitle: string;
    amenities: {
      panoramicGlass: { title: string; desc: string };
      twoBedrooms: { title: string; desc: string };
      privateTerrace: { title: string; desc: string };
      petFriendly: { title: string; desc: string };
      equippedKitchen: { title: string; desc: string };
      highSpeedWifi: { title: string; desc: string };
      privateParking: { title: string; desc: string };
    };
    cta: string;
    prevSlide: string;
    nextSlide: string;
    showAmenityDetails: string;
    hideAmenityDetails: string;
  };
  seasons: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  locationSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    loadMapBtn: string;
    openMapsBtn: string;
    mapPreviewNote: string;
    distancesTitle: string;
    swipeHint: string;
    distances: Array<{
      id: string;
      place: string;
      time: string;
      detail: string;
      icon: 'center' | 'gondola' | 'shop' | 'dining' | 'city' | 'highway' | 'airport';
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    ratingSummary: string;
    ratingMeta: string;
    prevLabel: string;
    nextLabel: string;
    starsAriaLabel: string;
    items: Array<{
      id: string;
      quote: string;
      author: string;
      origin: string;
      stayContext: string;
      rating: number;
    }>;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whyDirectTitle: string;
    whyDirectItems: Array<{
      id: 'price' | 'flex' | 'host';
      title: string;
      desc: string;
    }>;
    checkIn: string;
    checkOut: string;
    guests: string;
    guestSingular: string;
    guestPlural: string;
    childrenUnder10Label: string;
    childrenUnder10Summary: string;
    childrenUnder10AriaDecrease: string;
    childrenUnder10AriaIncrease: string;
    childrenUnder10AriaInput: string;
    fullName: string;
    fullNamePlaceholder: string;
    contact: string;
    contactPlaceholder: string;
    note: string;
    notePlaceholder: string;
    submitWhatsapp: string;
    submitEmail: string;
    directTitle: string;
    directBody: string;
    instagramBtn: string;
    mapsBtn: string;
    bookingComBtn: string;
    stayDetailsTitle: string;
    checkInOutTime: string;
    privateLocation: string;
    petPolicy: string;
    responseTime: string;
    errors: {
      datesRequired: string;
      invalidDateOrder: string;
      nameRequired: string;
      contactInvalid: string;
    };
    sentState: {
      eyebrow: string;
      title: string;
      message: string;
      datesLabel: string;
      nightsLabel: string;
      guestsLabel: string;
      openWhatsappAgain: string;
      sendEmailFallback: string;
      newInquiry: string;
    };
    rulesTitle: string;
    rulesSubtitle: string;
    rulesItems: Array<{
      id: 'pricing' | 'minStay' | 'checkInOut' | 'cancellation';
      title: string;
      summary: string;
      details: string;
    }>;
  };
  stickyBar: {
    pricePrefix: string;
    priceUnit: string;
    whatsappBtn: string;
    callBtn: string;
    whatsappPrefill: string;
  };
  footer: {
    tagline: string;
    locationCardLabel: string;
    locationCardTitle: string;
    locationCardAddress: string;
    locationCardDesc: string;
    openMapsBtn: string;
    instagramBtn: string;
    bookingComLink: string;
    navTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  sr: {
    seo: {
      title: 'Huut Vacation Homes Zlatibor – Planinske kuće u Gajevima',
      description:
        'Moderne planinske kuće u Gajevima na 6 minuta od centra Zlatibora. Ocena 9.9/10, 2 spavaće sobe, do 6 gostiju, pet-friendly bez doplate. Rezervišite direktno.',
      ogTitle: 'Huut Vacation Homes Zlatibor – Planinske kuće u Gajevima',
      ogDescription:
        'Moderne planinske kuće u Gajevima na 6 minuta od centra Zlatibora. Ocena 9.9/10, do 6 gostiju, pet-friendly bez doplate. Rezervišite direktno kod domaćina.',
    },
    nav: {
      gallery: 'Galerija',
      homes: 'Smeštaj',
      experience: 'Doživljaj',
      testimonials: 'Utisci',
      location: 'Lokacija',
      book: 'Rezerviši',
      openMenu: 'Otvori meni',
      closeMenu: 'Zatvori meni',
    },
    hero: {
      locationTag: 'Gajevi, Zlatibor',
      ratingTag: 'Booking.com 9.9 · 175 recenzija',
      headlineLine1: 'Mir borove šume.',
      headlineLine2: 'Arhitektura za pamćenje.',
      subheadline:
        'Na 6 minuta od centra Zlatibora, a sasvim drugačiji ritam — moderne planinske kuće sa panoramskim pogledom i potpunim mirom.',
      primaryCta: 'Proveri dostupnost',
      secondaryCta: 'Kadrovi iz dana',
      scrollLabel: 'Istraži',
      prevVideo: 'Prethodni pozadinski video',
      nextVideo: 'Sledeći pozadinski video',
    },
    reels: {
      eyebrow: '@huut_zlatibor · Video priče',
      title: 'Kadrovi iz našeg dana',
      subtitle:
        'Autentični vertikalni zapisi jutra, zlatiborskih proplanaka i zimskih večeri — ritam koji se najbolje oseti u pokretu.',
      followCta: 'Prati @huut_zlatibor na Instagramu',
      watchLabel: 'Pusti video',
      openOnInstagram: 'Pogledaj na Instagramu',
      prevReel: 'Prethodni video',
      nextReel: 'Sledeći video',
      play: 'Pusti',
      pause: 'Pauziraj',
      mute: 'Isključi zvuk',
      unmute: 'Uključi zvuk',
      close: 'Zatvori plejer',
      swipeHint: 'Prevuci za više videa',
    },
    gallery: {
      eyebrow: 'Galerija',
      title: 'Svetlost, drvo i tišina',
      subtitle:
        'Istražite Huut kućice kroz fotografije arhitekture i enterijera ili autentične video kadrove iz našeg dana na Zlatiboru.',
      tabs: {
        photos: 'Slike',
        videos: 'Video',
      },
      filters: {
        all: 'Sve',
        exterior: 'Eksterijer & Priroda',
        interior: 'Enterijer',
        details: 'Detalji',
        night: 'Noćna atmosfera',
      },
      openPhoto: 'Otvori fotografiju',
      prevPhoto: 'Prethodna fotografija',
      nextPhoto: 'Sledeća fotografija',
      closeLightbox: 'Zatvori galeriju',
      showAllPhotos: 'Prikaži sve fotografije',
      showFewerPhotos: 'Prikaži manje',
    },
    homes: {
      eyebrow: 'Naše kućice',
      title: 'Prostor projektovan za mir',
      lead: 'Svaka Huut kuća spaja dve spavaće sobe na spratu, otvoren dnevni boravak sa galerijom, potpuno opremljenu kuhinju i terasu okrenutu ka proplancima Zlatibora.',
      awardNote: 'Booking.com Traveller Review Awards · Ocena 9.9 / 10 (Lokacija 10.0 · Osoblje 10.0)',
      specs: {
        capacityLabel: 'Kapacitet',
        capacityValue: 'Do 6 gostiju',
        bedroomsLabel: 'Raspored',
        bedroomsValue: '2 spavaće sobe',
        ratingLabel: 'Ocena gostiju',
        ratingValue: '9.9 / 10 (175)',
      },
      amenitiesTitle: 'Komfor za bezbrižan boravak',
      amenities: {
        panoramicGlass: {
          title: 'Panoramski prozori & balkon',
          desc: 'Oktogonalni i panoramski prozori sa direktnim pogledom na zlatiborske padine.',
        },
        twoBedrooms: {
          title: 'Dve spavaće sobe & galerija',
          desc: 'Dva velika bračna kreveta, kauč na razvlačenje i viseća fotelja za čitanje.',
        },
        privateTerrace: {
          title: 'Terasa, pergola & zidani roštilj',
          desc: 'Drvene ležaljke, natkriveni sto na otvorenom i dečije igralište u dvorištu.',
        },
        petFriendly: {
          title: 'Pet friendly bez doplate',
          desc: 'Kućni ljubimci su dobrodošli — prostrane livade počinju odmah ispred kuće.',
        },
        equippedKitchen: {
          title: 'Potpuno opremljena kuhinja',
          desc: 'Rerna, ploča, frižider, električno kuvalo, toster i sto za ručavanje.',
        },
        highSpeedWifi: {
          title: 'Izuzetan besplatan Wi-Fi',
          desc: 'Stabilna konekcija (ocena gostiju 9.7) i flat-screen TV sa satelitskim kanalima.',
        },
        privateParking: {
          title: 'Besplatan privatan parking',
          desc: 'Obezbeđen parking u okviru objekta i lak prilaz u svim godišnjim dobima.',
        },
      },
      cta: 'Pošalji upit za termin',
      prevSlide: 'Prethodna slika',
      nextSlide: 'Sledeća slika',
      showAmenityDetails: 'Prikaži detalje sadržaja',
      hideAmenityDetails: 'Sakrij detalje',
    },
    seasons: {
      eyebrow: 'Zlatibor tokom cele godine',
      title: 'Četiri lica iste tišine',
      subtitle: 'Izaberite godišnje doba i pogledajte stvarnu atmosferu u Huut kućicama na Zlatiboru.',
    },
    locationSection: {
      eyebrow: 'Lokacija i okolina',
      title: 'Gajevi bb — na 6 minuta od centra Zlatibora',
      subtitle:
        'Smeštene na otvorenoj padini u mirnom naselju Gajevi, Huut kućice pružaju potpuni mir bez gužve, dok su centar Zlatibora, Gold Gondola i prodavnice udaljeni svega nekoliko minuta vožnje.',
      addressLabel: 'Gajevi bb, 31315 Zlatibor · 43.729° N, 19.701° E',
      loadMapBtn: 'Učitaj interaktivnu mapu',
      openMapsBtn: 'Otvori u Google Maps',
      mapPreviewNote: 'Kliknite za prikaz interaktivne Google mape lokacije',
      distancesTitle: 'Udaljenost automobilom',
      swipeHint: 'Prevuci kartice za sve udaljenosti',
      distances: [
        {
          id: 'center',
          place: 'Centar Zlatibora',
          time: '6 min autom',
          detail: 'oko 3,8 km · jezero i šetalište',
          icon: 'center',
        },
        {
          id: 'gondola',
          place: 'Gold Gondola',
          time: '7 min autom',
          detail: 'oko 4,2 km · polazna stanica ka Torniku',
          icon: 'gondola',
        },
        {
          id: 'shop',
          place: 'Najbliža prodavnica',
          time: '4 min autom',
          detail: 'oko 2,2 km · market i pekara',
          icon: 'shop',
        },
        {
          id: 'dining',
          place: 'Restorani i kafići',
          time: '5–7 min autom',
          detail: 'domaća kuhinja i restorani u centru',
          icon: 'dining',
        },
        {
          id: 'uzice',
          place: 'Užice',
          time: '25 min autom',
          detail: 'oko 24 km · magistralnim putem',
          icon: 'city',
        },
        {
          id: 'belgrade',
          place: 'Beograd',
          time: '~2h 45 min',
          detail: 'oko 225 km · auto-putem Miloš Veliki',
          icon: 'highway',
        },
        {
          id: 'airport',
          place: 'Aerodrom Nikola Tesla',
          time: '~2h 50 min',
          detail: 'oko 230 km · Beograd (BEG)',
          icon: 'airport',
        },
      ],
    },
    faq: {
      eyebrow: 'Česta pitanja',
      title: 'Sve što je važno pre dolaska',
      subtitle:
        'Kratki i jasni odgovori o boravku sa ljubimcima, zimskom prilazu, parkingu, grejanju i uslovima direktne rezervacije.',
      items: [
        {
          id: 'pets',
          question: 'Da li su kućni ljubimci dozvoljeni i da li postoji doplata?',
          answer:
            'Da, kućni ljubimci su dobrodošli u Huut kućicama bez ikakve doplate. Odmah ispred objekta prostiru se otvorene livade pogodne za šetnju, samo vas molimo da najavite dolazak sa ljubimcem prilikom upita.',
        },
        {
          id: 'parking',
          question: 'Da li objekat ima obezbeđen privatan parking?',
          answer:
            'Svaka kuća ima besplatan privatan parking direktno u okviru objekta, bez potrebe za prethodnom rezervacijom mesta.',
        },
        {
          id: 'wifi',
          question: 'Kakav je Wi-Fi internet i da li je pogodan za rad na daljinu?',
          answer:
            'Gosti su Wi-Fi ocenili sa 9.7/10. Konekcija je stabilna i brza za video pozive, rad na daljinu i striming sadržaja u svim prostorijama.',
        },
        {
          id: 'heating',
          question: 'Kako funkcioniše grejanje tokom zime?',
          answer:
            'Kuće su odlično termoizolovane i opremljene pouzdanim grejanjem sa regulacijom temperature, tako da je prostor topao i prijatan i kada su na Zlatiboru niske zimske temperature.',
        },
        {
          id: 'winter-road',
          question: 'Kakav je prilazni put do Gajeva kada padne sneg?',
          answer:
            'Prilaz do Gajeva se redovno čisti tokom zimske sezone i prohodan je za standardna putnička vozila sa obaveznim zimskim gumama. U slučaju jačih snežnih padavina domaćin je dostupan za savet oko dolaska.',
        },
        {
          id: 'min-stay',
          question: 'Koliki je minimalan broj noćenja?',
          answer:
            'Standardan minimalan boravak je 2 noćenja, dok je tokom praznika, zimskog raspusta i špica letnje sezone minimalan boravak 3 ili 4 noćenja.',
        },
        {
          id: 'cancellation',
          question: 'Kakva je politika otkazivanja za direktne rezervacije?',
          answer:
            'Besplatno otkazivanje ili pomeranje termina mogući su do 7 dana pre datuma dolaska. Za praznične termine uslovi se jasno potvrđuju sa domaćinom pre konačnog dogovora.',
        },
        {
          id: 'children',
          question: 'Da li su kućice pogodne za boravak sa decom?',
          answer:
            'Da, kuće primaju do 6 osoba, imaju dve odvojene spavaće sobe, opremljenu kuhinju, mirno dvorište sa dečijom ljuljaškom i otvorene livade daleko od saobraćaja.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Utisci gostiju',
      title: 'Reči onih koji su pronašli svoj mir',
      ratingSummary: '9.9',
      ratingMeta: '175 recenzija na Booking.com · Lokacija 10.0 · Osoblje 10.0',
      prevLabel: 'Prethodni utisak',
      nextLabel: 'Sledeći utisak',
      starsAriaLabel: 'Ocena 5 od 5 zvezdica',
      items: [
        {
          id: 't-milica',
          quote:
            'Buđenje uz pogled na zlatiborske padine pod snegom i potpunu tišinu bilo je neprocenjivo. Kuća je besprekorno čista, topla i osmišljena sa toliko ukusa da nismo imali želju ni da izađemo u centar.',
          author: 'Milica & Marko',
          origin: 'Beograd',
          stayContext: 'Zimski boravak · Par',
          rating: 5,
        },
        {
          id: 't-jelena',
          quote:
            'Na samo šest minuta od gužve, a osećaj je kao da ste na potpuno drugoj planini. Naš pas je uživao na livadama ispred kuće, a mi u jutarnjoj kafi na terasi i zalascima sunca iznad Gajeva.',
          author: 'Jelena V.',
          origin: 'Novi Sad',
          stayContext: 'Prolećni vikend · Pet-friendly boravak',
          rating: 5,
        },
        {
          id: 't-nikola',
          quote:
            'Arhitektura koja se savršeno uklapa u prirodu — puno prirodnog drveta, panoramski prozori i viseća fotelja u kojoj sam proveo celo popodne. Domaćini su izuzetno predusretljivi i nenametljivi.',
          author: 'Nikola D.',
          origin: 'Beograd',
          stayContext: 'Porodični odmor · Leto',
          rating: 5,
        },
        {
          id: 't-ana',
          quote:
            'Najlepši smeštaj na Zlatiboru u kom smo boravili. Kuhinja ima sve što vam može zatrebati, kreveti su izuzetno udobni, a večeri pod zvezdanim nebom uz zidani roštilj ostaće nam u sećanju.',
          author: 'Ana & Stefan',
          origin: 'Niš',
          stayContext: 'Jesenji beg · 4 noćenja',
          rating: 5,
        },
        {
          id: 't-tamar',
          quote:
            'Retko se desi da prostor uživo izgleda još lepše nego na fotografijama. Besprekorna čistoća, brz internet za rad sa planine i mir koji vam zaista napuni baterije za samo jedan vikend.',
          author: 'Tamara K.',
          origin: 'Podgorica',
          stayContext: 'Produženi vikend · 6 gostiju',
          rating: 5,
        },
      ],
    },
    booking: {
      eyebrow: 'Direktan upit za rezervaciju',
      title: 'Rezervišite direktno kod domaćina',
      subtitle:
        'Izaberite datume i pošaljite upit direktno na WhatsApp ili mejl — bez posrednika i bez provizija.',
      whyDirectTitle: 'Zašto rezervisati direktno',
      whyDirectItems: [
        {
          id: 'price',
          title: '10–15% niža cena',
          desc: 'Bez provizije posredničkih platformi kada rezervišete direktno kod nas.',
        },
        {
          id: 'flex',
          title: 'Fleksibilniji check-in i check-out',
          desc: 'Raniji dolazak ili kasniji odlazak kad god raspored to dozvoljava, po dogovoru.',
        },
        {
          id: 'host',
          title: 'Direktan kontakt sa domaćinom',
          desc: 'Brz odgovor na sva pitanja o kući, putu do Gajeva i dolasku sa ljubimcima.',
        },
      ],
      checkIn: 'Datum dolaska',
      checkOut: 'Datum odlaska',
      guests: 'Broj gostiju',
      guestSingular: 'gost',
      guestPlural: 'gostiju',
      childrenUnder10Label: 'Od toga dece do 10 godina',
      childrenUnder10Summary: 'od toga dece do 10 god.:',
      childrenUnder10AriaDecrease: 'Smanji broj dece do 10 godina',
      childrenUnder10AriaIncrease: 'Povećaj broj dece do 10 godina',
      childrenUnder10AriaInput: 'Broj dece do 10 godina',
      fullName: 'Ime i prezime',
      fullNamePlaceholder: 'Vaše ime i prezime',
      contact: 'Telefon ili e-mail',
      contactPlaceholder: '+381 60 ... ili ime@domen.com',
      note: 'Napomena (opciono)',
      notePlaceholder: 'Dolazite sa ljubimcem, okvirno vreme dolaska ili pitanje...',
      submitWhatsapp: 'Pošalji upit na WhatsApp',
      submitEmail: 'Pošalji mejlom',
      directTitle: 'Direktan kontakt i recenzije',
      directBody:
        'Pišite nam direktno na Instagramu, pogledajte tačnu lokaciju u Gajevima ili proverite ocene gostiju na Booking.com.',
      instagramBtn: 'Piši nam na Instagramu',
      mapsBtn: 'Otvori lokaciju',
      bookingComBtn: 'Pogledaj nas na Booking.com · 9.9/10 (175 recenzija)',
      stayDetailsTitle: 'Informacije o boravku',
      checkInOutTime: 'Prijava od 15:00 · Odjava do 11:00',
      privateLocation: 'Gajevi bb, Zlatibor · 6 min od centra',
      petPolicy: 'Kućni ljubimci dobrodošli bez doplate · Besplatan parking',
      responseTime: 'Odgovor domaćina u roku do 2 sata (ocena osoblja 10.0)',
      errors: {
        datesRequired: 'Molimo izaberite datume dolaska i odlaska.',
        invalidDateOrder: 'Datum odlaska mora biti nakon datuma dolaska.',
        nameRequired: 'Molimo unesite vaše ime i prezime.',
        contactInvalid: 'Unesite ispravan broj telefona ili e-mail adresu.',
      },
      sentState: {
        eyebrow: 'Upit je prosleđen domaćinu',
        title: 'Hvala — upit je spreman za odgovor domaćina',
        message:
          'Vaš upit je prosleđen direktno domaćinu. Rezervacija postaje važeća tek nakon povratnog odgovora domaćina sa informacijom o raspoloživosti (obično u roku do 2 sata).',
        datesLabel: 'Termin',
        nightsLabel: 'Noćenja',
        guestsLabel: 'Gosti',
        openWhatsappAgain: 'Otvori poruku na WhatsApp-u',
        sendEmailFallback: 'Pošalji mejlom',
        newInquiry: 'Izmeni ili pošalji novi upit',
      },
      rulesTitle: 'Cene i pravila boravka',
      rulesSubtitle: 'Osnovni uslovi za direktnu rezervaciju Huut kućica u Gajevima.',
      rulesItems: [
        {
          id: 'pricing',
          title: 'Cene po sezoni',
          summary: 'od {offSeason} / noć',
          details:
            'Van sezone (proleće i jesen): od {offSeason} po noćenju · Predsezona i postsezona: od {midSeason} · Letnja i zimska sezona: od {peakSeason} · Nova godina i državni praznici: od {holidays}. Direktna rezervacija je 10–15% povoljnija nego preko posredničkih sajtova.',
        },
        {
          id: 'minStay',
          title: 'Minimalan broj noćenja',
          summary: '2 noćenja (praznici 3+)',
          details:
            'Standardan minimalan boravak je 2 noćenja. Tokom zimskog raspusta, leta i praznika minimalan boravak je 3 ili 4 noćenja. Za kraće termine van špica slobodno pošaljite upit.',
        },
        {
          id: 'checkInOut',
          title: 'Check-in 15:00 / Check-out 11:00',
          summary: 'Fleksibilno po dogovoru',
          details:
            'Prijava je od 15:00, a odjava do 11:00. Kada god pre ili posle vašeg termina nema narednih gostiju, rado izlazimo u susret za raniji dolazak ili kasniji odlazak bez doplate.',
        },
        {
          id: 'cancellation',
          title: 'Politika otkazivanja',
          summary: 'Besplatno do 7 dana unapred',
          details:
            'Besplatno otkazivanje ili promena termina mogući su do 7 dana pre datuma dolaska. Za praznične termine i kasnija otkazivanja uslove dogovaramo jasno pre finalne saglasnosti.',
        },
      ],
    },
    stickyBar: {
      pricePrefix: 'od',
      priceUnit: '/ noć',
      whatsappBtn: 'WhatsApp',
      callBtn: 'Pozovi',
      whatsappPrefill: 'Zdravo, interesuje me raspoloživost za Huut Zlatibor.',
    },
    footer: {
      tagline: 'Moderne planinske kuće na 6 minuta od centra Zlatibora — u miru otvorenih proplanaka i borova.',
      locationCardLabel: 'Lokacija · Ocena 10.0',
      locationCardTitle: 'Gajevi, Zlatibor',
      locationCardAddress: 'Gajevi bb, 31315 Zlatibor, Srbija',
      locationCardDesc:
        'Izdvojene od gradske gužve, na svega 6 minuta vožnje od centra Zlatibora, skijališta i planinskih staza.',
      openMapsBtn: 'Otvori u Google Maps',
      instagramBtn: 'Instagram Reels · @huut_zlatibor',
      bookingComLink: 'Booking.com · 9.9/10 (175 recenzija)',
      navTitle: 'Navigacija',
      copyright: '© 2026 Huut Vacation Homes Zlatibor. Sva prava zadržana.',
    },
  },
  en: {
    seo: {
      title: 'Huut Vacation Homes Zlatibor – Mountain Cabins in Gajevi',
      description:
        'Modern mountain vacation homes in Gajevi, 6 minutes from Zlatibor center. Rated 9.9/10, 2 bedrooms, up to 6 guests, free pets & parking. Book directly.',
      ogTitle: 'Huut Vacation Homes Zlatibor – Mountain Cabins in Gajevi',
      ogDescription:
        'Modern mountain vacation homes in Gajevi, 6 minutes from Zlatibor center. Rated 9.9/10, up to 6 guests, pet-friendly free of charge. Book directly with the hosts.',
    },
    nav: {
      gallery: 'Gallery',
      homes: 'The Homes',
      experience: 'Seasons',
      testimonials: 'Reviews',
      location: 'Location',
      book: 'Reserve',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      locationTag: 'Gajevi, Zlatibor',
      ratingTag: 'Booking.com 9.9 · 175 reviews',
      headlineLine1: 'Stillness of pine forest.',
      headlineLine2: 'Architecture to remember.',
      subheadline:
        'Six minutes from Zlatibor center, yet a completely different rhythm — modern mountain homes with panoramic views and unhurried quiet.',
      primaryCta: 'Check Availability',
      secondaryCta: 'Daily Videos',
      scrollLabel: 'Explore',
      prevVideo: 'Previous background video',
      nextVideo: 'Next background video',
    },
    reels: {
      eyebrow: '@huut_zlatibor · Video Stories',
      title: 'Moments in motion',
      subtitle:
        'Authentic vertical 9:16 stories of Zlatibor meadows, snow mornings, and slow evenings — the atmosphere felt best in motion.',
      followCta: 'Follow @huut_zlatibor on Instagram',
      watchLabel: 'Play story',
      openOnInstagram: 'Watch on Instagram',
      prevReel: 'Previous reel',
      nextReel: 'Next reel',
      play: 'Play',
      pause: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      close: 'Close player',
      swipeHint: 'Swipe for more reels',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Light, timber, and quiet',
      subtitle:
        'Explore Huut homes through authentic architectural photography or short video moments from our daily rhythm on Zlatibor.',
      tabs: {
        photos: 'Photos',
        videos: 'Videos',
      },
      filters: {
        all: 'All',
        exterior: 'Exterior & Nature',
        interior: 'Interior',
        details: 'Details',
        night: 'Evening Mood',
      },
      openPhoto: 'Open photograph',
      prevPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
      closeLightbox: 'Close gallery',
      showAllPhotos: 'Show all photos',
      showFewerPhotos: 'Show fewer',
    },
    homes: {
      eyebrow: 'Our Vacation Homes',
      title: 'Spaces crafted for stillness',
      lead: 'Each Huut home pairs two upstairs bedrooms with an airy open-plan living lounge, fully equipped kitchen, and private balcony facing open Zlatibor hillsides.',
      awardNote: 'Booking.com Traveller Review Awards · Rated 9.9 / 10 (Location 10.0 · Staff 10.0)',
      specs: {
        capacityLabel: 'Capacity',
        capacityValue: 'Up to 6 guests',
        bedroomsLabel: 'Layout',
        bedroomsValue: '2 Bedrooms',
        ratingLabel: 'Guest Rating',
        ratingValue: '9.9 / 10 (175)',
      },
      amenitiesTitle: 'Thoughtful mountain comfort',
      amenities: {
        panoramicGlass: {
          title: 'Panoramic Windows & Balcony',
          desc: 'Signature octagonal and floor-to-ceiling windows overlooking Zlatibor slopes.',
        },
        twoBedrooms: {
          title: 'Two Bedrooms & Loft Lounge',
          desc: 'Two large double beds, fold-out lounge sofa, and indoor hammock reading chair.',
        },
        privateTerrace: {
          title: 'Terrace, Pergola & Brick BBQ',
          desc: 'Wooden sun loungers, covered outdoor dining pergola, and children’s play area.',
        },
        petFriendly: {
          title: 'Pet-Friendly at No Extra Cost',
          desc: 'Pets are warmly welcomed free of charge with open alpine meadows right outside.',
        },
        equippedKitchen: {
          title: 'Fully Equipped Kitchen',
          desc: 'Oven, cooktop, refrigerator, electric kettle, toaster, and dining table.',
        },
        highSpeedWifi: {
          title: 'Exceptional Free Wi-Fi',
          desc: 'Fast, reliable Wi-Fi (rated 9.7 by guests) plus satellite flat-screen TV.',
        },
        privateParking: {
          title: 'Free Private Parking',
          desc: 'Dedicated on-site private parking with easy year-round access.',
        },
      },
      cta: 'Inquire for Dates',
      prevSlide: 'Previous photo',
      nextSlide: 'Next photo',
      showAmenityDetails: 'Show amenity details',
      hideAmenityDetails: 'Hide details',
    },
    seasons: {
      eyebrow: 'Zlatibor Year-Round',
      title: 'Four expressions of one retreat',
      subtitle: 'Select a season to preview the real atmosphere awaiting you at Huut Vacation Homes.',
    },
    locationSection: {
      eyebrow: 'Location & Surroundings',
      title: 'Gajevi bb — 6 minutes from Zlatibor center',
      subtitle:
        'Set on a quiet open hillside in Gajevi, Huut homes offer uninterrupted mountain stillness away from town crowds while keeping Zlatibor center, Gold Gondola, and shops minutes away.',
      addressLabel: 'Gajevi bb, 31315 Zlatibor · 43.729° N, 19.701° E',
      loadMapBtn: 'Load Interactive Map',
      openMapsBtn: 'Open in Google Maps',
      mapPreviewNote: 'Click to load the interactive Google Map for our exact coordinates',
      distancesTitle: 'Driving distances',
      swipeHint: 'Swipe cards for all distances',
      distances: [
        {
          id: 'center',
          place: 'Zlatibor Center',
          time: '6 min by car',
          detail: 'approx. 3.8 km · lake & promenade',
          icon: 'center',
        },
        {
          id: 'gondola',
          place: 'Gold Gondola',
          time: '7 min by car',
          detail: 'approx. 4.2 km · base station to Tornik',
          icon: 'gondola',
        },
        {
          id: 'shop',
          place: 'Nearest Grocery Store',
          time: '4 min by car',
          detail: 'approx. 2.2 km · market & bakery',
          icon: 'shop',
        },
        {
          id: 'dining',
          place: 'Restaurants & Cafés',
          time: '5–7 min by car',
          detail: 'traditional dining & cafés in center',
          icon: 'dining',
        },
        {
          id: 'uzice',
          place: 'Užice',
          time: '25 min by car',
          detail: 'approx. 24 km · main regional road',
          icon: 'city',
        },
        {
          id: 'belgrade',
          place: 'Belgrade',
          time: '~2h 45 min',
          detail: 'approx. 225 km · Miloš Veliki highway',
          icon: 'highway',
        },
        {
          id: 'airport',
          place: 'Nikola Tesla Airport',
          time: '~2h 50 min',
          detail: 'approx. 230 km · Belgrade (BEG)',
          icon: 'airport',
        },
      ],
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Everything to know before arrival',
      subtitle:
        'Clear answers about bringing pets, winter road access, private parking, heating, and direct booking terms.',
      items: [
        {
          id: 'pets',
          question: 'Are pets allowed and is there an extra fee?',
          answer:
            'Yes, pets are warmly welcomed at Huut Vacation Homes free of charge. Open mountain meadows start right outside the door — just let us know when sending your inquiry.',
        },
        {
          id: 'parking',
          question: 'Is private parking available on site?',
          answer:
            'Each home comes with free private on-site parking directly next to the property, with no reservation needed.',
        },
        {
          id: 'wifi',
          question: 'How reliable is the Wi-Fi for remote work?',
          answer:
            'Guests rate our free Wi-Fi 9.7/10. The connection is fast and stable for video calls, remote work, and streaming throughout the house.',
        },
        {
          id: 'heating',
          question: 'How does heating work during winter?',
          answer:
            'The homes are thoroughly insulated and equipped with reliable, adjustable heating so every room stays warm and comfortable even during sub-zero Zlatibor winters.',
        },
        {
          id: 'winter-road',
          question: 'Is the access road to Gajevi passable in snow?',
          answer:
            'The access road to Gajevi is cleared regularly throughout winter and is passable for standard passenger cars equipped with winter tires. During heavy snowfall, the hosts are on hand to assist with arrival tips.',
        },
        {
          id: 'min-stay',
          question: 'What is the minimum stay requirement?',
          answer:
            'The standard minimum stay is 2 nights. During public holidays, winter break, and peak summer season, the minimum stay is 3 to 4 nights.',
        },
        {
          id: 'cancellation',
          question: 'What is the cancellation policy for direct bookings?',
          answer:
            'Free cancellation or date rescheduling is available up to 7 days prior to arrival. Terms for holiday periods are agreed clearly with the host before finalizing.',
        },
        {
          id: 'children',
          question: 'Are the homes suitable for families with children?',
          answer:
            'Yes, each home accommodates up to 6 guests with two separate bedrooms, a full kitchen, a quiet private yard with a children’s swing, and open meadows away from traffic.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Guest Impressions',
      title: 'Words from those who found stillness',
      ratingSummary: '9.9',
      ratingMeta: '175 verified Booking.com reviews · Location 10.0 · Hospitality 10.0',
      prevLabel: 'Previous review',
      nextLabel: 'Next review',
      starsAriaLabel: 'Rated 5 out of 5 stars',
      items: [
        {
          id: 't-milica',
          quote:
            'Waking up to snow-dusted Zlatibor slopes and complete silence was unforgettable. The home is immaculate, warm, and so thoughtfully designed that we barely wanted to leave for town.',
          author: 'Milica & Marko',
          origin: 'Belgrade',
          stayContext: 'Winter Stay · Couple',
          rating: 5,
        },
        {
          id: 't-jelena',
          quote:
            'Just six minutes from the center, yet it feels like an entirely different mountain. Our dog roamed happily across the meadows right outside while we lingered over morning coffee on the terrace.',
          author: 'Jelena V.',
          origin: 'Novi Sad',
          stayContext: 'Spring Weekend · Pet-Friendly Stay',
          rating: 5,
        },
        {
          id: 't-nikola',
          quote:
            'Architecture that belongs to its landscape — warm natural timber, panoramic windows, and a reading hammock I spent the whole afternoon in. The hosts were gracious and effortless to communicate with.',
          author: 'Nikola D.',
          origin: 'Belgrade',
          stayContext: 'Family Retreat · Summer',
          rating: 5,
        },
        {
          id: 't-ana',
          quote:
            'Easily the finest place we have stayed on Zlatibor. Every kitchen detail is considered, the beds are wonderfully comfortable, and evenings under clear skies by the brick barbecue were magical.',
          author: 'Ana & Stefan',
          origin: 'Niš',
          stayContext: 'Autumn Escape · 4 Nights',
          rating: 5,
        },
        {
          id: 't-tamar',
          quote:
            'Rarely does a home feel even better in person than in photographs. Spotless interiors, fast Wi-Fi for remote work from the mountains, and a rare stillness that resets you in a single weekend.',
          author: 'Tamara K.',
          origin: 'Podgorica',
          stayContext: 'Long Weekend · 6 Guests',
          rating: 5,
        },
      ],
    },
    booking: {
      eyebrow: 'Direct Reservation Inquiry',
      title: 'Book directly with the hosts',
      subtitle:
        'Choose your dates and send your inquiry directly via WhatsApp or email — no intermediaries and no platform commissions.',
      whyDirectTitle: 'Why book directly',
      whyDirectItems: [
        {
          id: 'price',
          title: '10–15% lower rates',
          desc: 'Skip third-party booking commissions when reserving directly with us.',
        },
        {
          id: 'flex',
          title: 'Flexible check-in & check-out',
          desc: 'Earlier arrival or later departure arranged directly whenever schedule allows.',
        },
        {
          id: 'host',
          title: 'Direct contact with your host',
          desc: 'Quick answers about the homes, driving directions to Gajevi, and bringing pets.',
        },
      ],
      checkIn: 'Check-in Date',
      checkOut: 'Check-out Date',
      guests: 'Guests',
      guestSingular: 'guest',
      guestPlural: 'guests',
      childrenUnder10Label: 'Of which children under 10',
      childrenUnder10Summary: 'of which children under 10:',
      childrenUnder10AriaDecrease: 'Decrease children under 10',
      childrenUnder10AriaIncrease: 'Increase children under 10',
      childrenUnder10AriaInput: 'Number of children under 10',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      contact: 'Phone or Email',
      contactPlaceholder: '+381 60 ... or name@domain.com',
      note: 'Note (optional)',
      notePlaceholder: 'Bringing a pet, estimated arrival time, or any questions...',
      submitWhatsapp: 'Send Inquiry on WhatsApp',
      submitEmail: 'Send via Email',
      directTitle: 'Direct Contact & Reviews',
      directBody:
        'Message us on Instagram, open our exact location in Gajevi, or browse verified guest reviews on Booking.com.',
      instagramBtn: 'Message us on Instagram',
      mapsBtn: 'Open Location',
      bookingComBtn: 'View us on Booking.com · 9.9/10 (175 reviews)',
      stayDetailsTitle: 'Stay Essentials',
      checkInOutTime: 'Check-in from 15:00 · Check-out until 11:00',
      privateLocation: 'Gajevi bb, Zlatibor · 6 min from center',
      petPolicy: 'Pets welcome free of charge · Free private parking',
      responseTime: 'Direct host reply within 2 hours (hospitality rated 10.0)',
      errors: {
        datesRequired: 'Please select both check-in and check-out dates.',
        invalidDateOrder: 'Check-out date must be after the check-in date.',
        nameRequired: 'Please enter your full name.',
        contactInvalid: 'Please enter a valid phone number or email address.',
      },
      sentState: {
        eyebrow: 'Inquiry Sent to Host',
        title: 'Thank you — awaiting host reply',
        message:
          'Your inquiry has been directed straight to the host. Your booking is only finalized once the host replies to verify availability (typically within 2 hours).',
        datesLabel: 'Dates',
        nightsLabel: 'Nights',
        guestsLabel: 'Guests',
        openWhatsappAgain: 'Open Message in WhatsApp',
        sendEmailFallback: 'Send via Email',
        newInquiry: 'Edit or Send Another Inquiry',
      },
      rulesTitle: 'Rates & House Rules',
      rulesSubtitle: 'Clear terms for booking Huut homes in Gajevi directly.',
      rulesItems: [
        {
          id: 'pricing',
          title: 'Seasonal Rates',
          summary: 'from {offSeason} / night',
          details:
            'Off-season (spring & autumn): from {offSeason} per night · Shoulder season: from {midSeason} · Summer & winter peak: from {peakSeason} · New Year & public holidays: from {holidays}. Direct bookings are 10–15% lower than intermediary platforms.',
        },
        {
          id: 'minStay',
          title: 'Minimum Stay',
          summary: '2 nights (holidays 3+)',
          details:
            'Standard minimum stay is 2 nights. During winter break, peak summer, and public holidays the minimum stay is 3 to 4 nights. Shorter off-season stays may be arranged upon inquiry.',
        },
        {
          id: 'checkInOut',
          title: 'Check-in 15:00 / Check-out 11:00',
          summary: 'Flexible by arrangement',
          details:
            'Standard check-in starts at 15:00 and check-out is until 11:00. Whenever no guests are arriving or departing the same day, we gladly offer flexible hours at no extra cost.',
        },
        {
          id: 'cancellation',
          title: 'Cancellation Policy',
          summary: 'Free up to 7 days prior',
          details:
            'Free cancellation or date changes up to 7 days before arrival. Terms for holiday periods or late changes are agreed clearly with the host before finalizing.',
        },
      ],
    },
    stickyBar: {
      pricePrefix: 'from',
      priceUnit: '/ night',
      whatsappBtn: 'WhatsApp',
      callBtn: 'Call',
      whatsappPrefill: 'Hi, I would like to inquire about availability at Huut Zlatibor.',
    },
    footer: {
      tagline: 'Design-forward mountain vacation homes 6 minutes from Zlatibor center — surrounded by open meadows and pines.',
      locationCardLabel: 'Location · Rated 10.0',
      locationCardTitle: 'Gajevi, Zlatibor',
      locationCardAddress: 'Gajevi bb, 31315 Zlatibor, Serbia',
      locationCardDesc:
        'Peacefully removed from town crowds, yet just 6 minutes from Zlatibor center, ski slopes, and trails.',
      openMapsBtn: 'Open in Google Maps',
      instagramBtn: 'Instagram Reels · @huut_zlatibor',
      bookingComLink: 'Booking.com · 9.9/10 (175 reviews)',
      navTitle: 'Navigation',
      copyright: '© 2026 Huut Vacation Homes Zlatibor. All rights reserved.',
    },
  },
};
