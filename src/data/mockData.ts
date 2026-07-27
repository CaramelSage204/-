import { PsychologistOffer, PatientOffer, UserProfile, Notification, Chat } from '../types';

export const initialPsychologists: PsychologistOffer[] = [
  {
    id: 'psy-piotr',
    name: 'Piotr Zieliński',
    title: 'Certyfikowany Psychoterapeuta PTTPB',
    rating: 4.5,
    ratingCount: 9,
    price: 220,
    age: 42,
    tags: ['Uzależnienia', 'Rodzina', 'Kryzysy'],
    bio: 'Certyfikowany terapeuta poznawczo-behawioralny. Pomagam przejść przez najtrudniejsze kryzysy życiowe i uzależnienia.',
    specializations: [
      'Psycholog kliniczny',
      'Psychoterapeuta',
      'Seksuolog',
      'Psycholog par i małżeński',
      'Psycholog rodzinny',
      'Psycholog dziecięcy i młodzieżowy',
      'Psycholog szkolny',
      'Psycholog pracy i organizacji (biznesu)',
      'Psycholog sportu',
      'Psycholog transportu',
      'Interwent kryzysowy',
      'Psycholog sądowy'
    ],
    diplomas: [
      {
        name: 'Dyplom_Uczelni_Skan.pdf',
        verificationStatus: 'Certyfikat_Zweryfikowany_Przez_Wektor'
      }
    ],
    timeSlots: ['10.07.2026 o 13:00', '11.07.2026 o 09:00'],
    avatarLetter: 'P',
    reviews: [
      {
        id: 'rev-1',
        rating: 5,
        text: 'Bardzo profesjonalne podejście. Sesje pomogły mi uporać się z długotrwałym stresem i lękiem. Gorąco polecam Pana Piotra.',
        patientName: 'Jan K.',
        date: '02.07.2026'
      },
      {
        id: 'rev-2',
        rating: 4,
        text: 'Świetny kontakt, głębokie zrozumienie problemu. Na pewno będę kontynuować terapię.',
        patientName: 'Marta W.',
        date: '28.06.2026'
      },
      {
        id: 'rev-3',
        rating: 5,
        text: 'Dzięki Panu Piotrowi odzyskałam wiarę w siebie i poprawiłam relacje z rodziną. Niezwykle empatyczny specjalista.',
        patientName: 'Katarzyna S.',
        date: '15.06.2026'
      }
    ]
  },
  {
    id: 'psy-anna',
    name: 'Anna Kowalska',
    title: 'Studentka Psychologii',
    rating: 4.8,
    ratingCount: 3,
    price: 60,
    age: 23,
    tags: ['Depresja', 'Stres', 'Motywacja'],
    bio: 'Jestem studentką piątego roku psychologii. Oferuję konsultacje wspierające, pomoc w kryzysach emocjonalnych i codziennych trudnościach.',
    specializations: [
      'Psycholog szkolny',
      'Psycholog dziecięcy i młodzieżowy',
      'Interwent kryzysowy'
    ],
    diplomas: [],
    timeSlots: ['12.07.2026 o 15:00', '13.07.2026 o 11:30'],
    avatarLetter: 'A',
    reviews: [
      {
        id: 'rev-a1',
        rating: 5,
        text: 'Przesympatyczna osoba, bardzo uważnie słucha. Super atmosfera podczas rozmowy.',
        patientName: 'Kamil G.',
        date: '04.07.2026'
      }
    ]
  }
];

export const initialPatients: PatientOffer[] = [
  {
    id: 'pat-kristina',
    name: 'Kristina',
    age: 17,
    gender: 'Kobieta',
    title: 'Klient / Pacjent',
    description: 'я ищу моего любимого мишульку он потерялся в соем сердце',
    date: '13.07.2026',
    avatarLetter: 'K',
    views: 48,
    responses: 1
  },
  {
    id: 'pat-marcin',
    name: 'Marcin',
    age: 25,
    gender: 'Mężczyzna',
    title: 'Klient / Pacjent',
    description: 'Zmagam się z dużym stresem w pracy i bezsennością. Szukam psychologa, który pomoże mi wypracować techniki relaksacyjne.',
    date: '15.07.2026',
    avatarLetter: 'M',
    views: 92,
    responses: 2
  }
];

export const defaultUserProfile: UserProfile = {
  name: 'Krzysztof',
  surname: 'Nowak',
  age: 30,
  email: 'user@wektor.pl',
  role: 'Pacjent',
  gender: 'Mężczyzna',
  phone: '+48 501 234 567',
  bio: 'Zarejestrowany użytkownik platformy Wektor.',
  balance: 100, // starting balance 100 WKT as in the picture
  specializations: [],
  defaultPrice: 0,
  transactions: []
};

export const initialNotifications: Notification[] = [
  {
    id: 'notif-1',
    text: 'Magdalena Nowak zaakceptowała Twój czat pomocowy.',
    date: '2 minuty temu',
    read: false
  },
  {
    id: 'notif-2',
    text: 'Wektor: Twoje kwalifikacje zostały pomyślnie zweryfikowane!',
    date: '1 godzina temu',
    read: false
  },
  {
    id: 'notif-3',
    text: 'Witamy na platformie Wektor! Życzymy udanego dnia.',
    date: '1 dzień temu',
    read: true
  }
];

export const initialChats: Chat[] = [
  {
    id: 'chat-piotr',
    contactId: 'psy-piotr',
    contactName: 'Piotr Zieliński',
    contactRole: 'Psycholog',
    avatarLetter: 'P',
    lastMessage: 'Dzień dobry, w czym mogę pomóc na naszej najbliższej sesji?',
    timestamp: '10 min temu',
    messages: [
      {
        id: 'msg-1',
        senderId: 'other',
        text: 'Dzień dobry! Zauważyłem Twoje zgłoszenie.',
        timestamp: '11:00'
      },
      {
        id: 'msg-2',
        senderId: 'user',
        text: 'Dzień dobry, dziękuję za kontakt. Chciałbym omówić kilka tematów związanych ze stresem.',
        timestamp: '11:02'
      },
      {
        id: 'msg-3',
        senderId: 'other',
        text: 'Dzień dobry, w czym mogę pomóc na naszej najbliższej sesji?',
        timestamp: '11:05'
      }
    ],
    notes: [
      {
        id: 'note-1',
        title: 'Sesja wstępna',
        text: 'Omówienie celów terapii, identyfikacja głównych wyzwalaczy stresu zawodowego. Zadanie domowe: spisywanie sytuacji stresogennych.',
        date: '15.07.2026'
      }
    ]
  }
];

export const FAQ_DATA = [
  {
    q: 'Co to są monety WKT?',
    a: 'Monety WKT (Wektor) to nasza wewnętrzna wirtualna waluta. 1 PLN (Złoty) odpowiada dokładnie 1 Monecie WKT. Za pomocą monet opłacasz bezpiecznie sesje terapeutyczne, a specjaliści rozliczają swoje usługi.'
  },
  {
    q: 'Jak rezerwować sesje online?',
    a: 'Wejdź w profil wybranego psychologa, przejrzyj sekcję „Rezerwacja sesji online”, kliknij na dogodny termin i potwierdź rezerwację. Wymagane jest posiadanie odpowiedniej ilości monet WKT na saldzie.'
  },
  {
    q: 'Jak zweryfikować dyplom jako psycholog?',
    a: 'W profilu psychologa prześlij skan swojego dyplomu ukończenia studiów lub certyfikatów. Nasz zespół dokona weryfikacji w ciągu 24 godzin, po czym otrzymasz status „Zweryfikowany dyplomem” i zielony znacznik.'
  },
  {
    q: 'Czy moje dane są w pełni bezpieczne?',
    a: 'Tak, Wektor gwarantuje 100% anonimowości. Wykorzystujemy bezpieczną autoryzację dwuetapową (2FA) e-mailem oraz zaawansowane szyfrowanie wiadomości na czacie.'
  },
  {
    q: 'Jak wypłacić zarobione monety WKT?',
    a: 'Psycholodzy mogą w każdej chwili złożyć zlecenie wypłaty w zakładce „Mój Portfel”. Monety są przeliczane w stosunku 1 WKT = 1 PLN i przelewane na wskazany numer konta bankowego.'
  }
];
