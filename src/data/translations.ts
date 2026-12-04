import { Language, GalleryCategory } from './media';

export interface Translations {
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
    checkIn: string;
    checkOut: string;
    guests: string;
    guestSingular: string;
    guestPlural: string;
    fullName: string;
    fullNamePlaceholder: string;
    contact: string;
    contactPlaceholder: string;
    note: string;
    notePlaceholder: string;
    submit: string;
    directTitle: string;
    directBody: string;
    instagramBtn: string;
    mapsBtn: string;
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
    confirmation: {
      eyebrow: string;
      title: string;
      message: string;
      referenceLabel: string;
      datesLabel: string;
      nightsLabel: string;
      guestsLabel: string;
      newInquiry: string;
    };
  };
  footer: {
    tagline: string;
    locationCardLabel: string;
    locationCardTitle: string;
    locationCardAddress: string;
    locationCardDesc: string;
    openMapsBtn: string;
    instagramBtn: string;
    navTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  sr: {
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
      eyebrow: 'Lični upit za rezervaciju',
      title: 'Rezervišite svoj mir na Zlatiboru',
      subtitle:
        'Pošaljite željene datume bez komplikovanih koraka — odgovaramo direktno i brzo sa potvrdom dostupnosti.',
      checkIn: 'Datum dolaska',
      checkOut: 'Datum odlaska',
      guests: 'Broj gostiju',
      guestSingular: 'gost',
      guestPlural: 'gosta',
      fullName: 'Ime i prezime',
      fullNamePlaceholder: 'Vaše ime i prezime',
      contact: 'Telefon ili e-mail',
      contactPlaceholder: '+381 60 ... ili ime@domen.com',
      note: 'Napomena (opciono)',
      notePlaceholder: 'Dolazite sa ljubimcem, vreme dolaska ili dodatno pitanje...',
      submit: 'Pošalji upit za dostupnost',
      directTitle: 'Direktan kontakt',
      directBody:
        'Više volite brzu poruku? Pišite nam direktno na Instagram profilu ili odmah otvorite tačnu lokaciju u Gajevima na mapi.',
      instagramBtn: 'Piši nam na Instagramu',
      mapsBtn: 'Otvori lokaciju',
      stayDetailsTitle: 'Informacije o boravku',
      checkInOutTime: 'Prijava od 14:00 · Odjava do 11:00',
      privateLocation: 'Gajevi bb, Zlatibor · 6 min od centra',
      petPolicy: 'Kućni ljubimci dobrodošli bez doplate · Besplatan parking',
      responseTime: 'Direktan odgovor domaćina (ocena osoblja 10.0)',
      errors: {
        datesRequired: 'Molimo izaberite datume dolaska i odlaska.',
        invalidDateOrder: 'Datum odlaska mora biti nakon datuma dolaska.',
        nameRequired: 'Molimo unesite vaše ime i prezime.',
        contactInvalid: 'Unesite ispravan broj telefona ili e-mail adresu.',
      },
      confirmation: {
        eyebrow: 'Upit uspešno poslat',
        title: 'Hvala — uskoro vam se javljamo',
        message:
          'Vaš upit za boravak u Huut Vacation Homes Zlatibor je zabeležen. Kontaktiraćemo vas direktno sa potvrdom raspoloživosti i detaljima dolaska.',
        referenceLabel: 'Referenca',
        datesLabel: 'Termin',
        nightsLabel: 'Noćenja',
        guestsLabel: 'Gosti',
        newInquiry: 'Pošalji novi upit',
      },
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
      navTitle: 'Navigacija',
      copyright: '© 2026 Huut Vacation Homes Zlatibor. Sva prava zadržana.',
    },
  },
  en: {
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
      title: 'Reserve your Zlatibor sanctuary',
      subtitle:
        'Share your preferred dates without friction — we respond personally with real-time availability and arrival details.',
      checkIn: 'Check-in Date',
      checkOut: 'Check-out Date',
      guests: 'Guests',
      guestSingular: 'guest',
      guestPlural: 'guests',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      contact: 'Phone or Email',
      contactPlaceholder: '+381 60 ... or name@domain.com',
      note: 'Note (optional)',
      notePlaceholder: 'Bringing a pet, estimated arrival time, or any questions...',
      submit: 'Request Availability',
      directTitle: 'Direct Concierge',
      directBody:
        'Prefer a quick message? Reach us directly on Instagram or open our exact location in Gajevi on Google Maps.',
      instagramBtn: 'Message us on Instagram',
      mapsBtn: 'Open Location',
      stayDetailsTitle: 'Stay Essentials',
      checkInOutTime: 'Check-in from 14:00 · Check-out until 11:00',
      privateLocation: 'Gajevi bb, Zlatibor · 6 min from center',
      petPolicy: 'Pets welcome free of charge · Free private parking',
      responseTime: 'Personal host response (rated 10.0 for hospitality)',
      errors: {
        datesRequired: 'Please select both check-in and check-out dates.',
        invalidDateOrder: 'Check-out date must be after the check-in date.',
        nameRequired: 'Please enter your full name.',
        contactInvalid: 'Please enter a valid phone number or email address.',
      },
      confirmation: {
        eyebrow: 'Inquiry Received',
        title: 'Thank you — we will be in touch shortly',
        message:
          'Your stay request for Huut Vacation Homes Zlatibor has been received. We will contact you directly to confirm availability and share arrival details.',
        referenceLabel: 'Reference',
        datesLabel: 'Dates',
        nightsLabel: 'Nights',
        guestsLabel: 'Guests',
        newInquiry: 'Send Another Inquiry',
      },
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
      navTitle: 'Navigation',
      copyright: '© 2026 Huut Vacation Homes Zlatibor. All rights reserved.',
    },
  },
};
