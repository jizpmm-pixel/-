import {
  EvalBlock,
  LessonCounters,
  ObservationState,
  SeatMarker,
} from '../types/observation';

export const BLOCKS: EvalBlock[] = [
  {
    id: 'A',
    name: 'Dars qanday boshlandi',
    weight: 10,
    items: [
      {
        id: 'A1',
        title: 'Dars qachon boshlandi',
        opts: ['1 daqiqa ichida', '1-3 daqiqa', '3-5 daqiqa', '5+ daqiqa'],
        q: "Qo'ng'iroqdan keyin necha daqiqada tushuntirish boshlandi?",
      },
      {
        id: 'A2',
        title: 'Sinf va materiallar tayyormi',
        opts: ['Oldindan tayyor', '1 daqiqa', '1-3 daqiqa', "3+ yoki yo'q"],
        q: 'Doska, materiallar, texnika tayyormi?',
      },
      {
        id: 'A3',
        title: 'Dars rejasi bormi',
        opts: ["To'liq reja", 'Reja bor', 'Qisqa/eskirgan', "Reja yo'q"],
        q: 'Yozma dars rejasi bormi va mosmi?',
      },
    ],
  },
  {
    id: 'B',
    name: 'Dars maqsadi va tartibi',
    weight: 10,
    items: [
      {
        id: 'B1',
        title: 'Dars maqsadi',
        opts: ['Aniq + qaytildi', 'Aytildi', 'Faqat mavzu', 'Aytilmadi'],
        q: 'Maqsad aniq aytildimi?',
      },
      {
        id: 'B2',
        title: 'Ketma-ketlik',
        opts: ['3+ qism', 'Ketma-ket', 'Ortiqcha', "Tartib yo'q"],
        q: "Dars qismlari ketma-ket o'tdimi?",
      },
      {
        id: 'B3',
        title: 'Vaqt yetdimi',
        opts: ['3 daq.gacha', '4-5 daq.', '6-10 daq.', '10+ yoki tugamadi'],
        q: 'Rejadagi ish vaqtida bajarildimi?',
      },
    ],
  },
  {
    id: 'V',
    name: "O'rgatish va ish",
    weight: 20,
    items: [
      {
        id: 'V1',
        title: 'Tushuntirish',
        opts: ['2+ misol, tekshirildi', '1 misol', 'Qisman tushunmadi', "Ko'pchilik tushunmadi"],
        q: 'Tushuntirish aniqmi?',
      },
      {
        id: 'V2',
        title: 'Bolalar ishi',
        opts: ['50%+', '33-49%', '20-32%', '20% dan kam'],
        q: "Bolalar o'zlari qancha ishladi?",
      },
      {
        id: 'V3',
        title: 'Qatnashish',
        opts: ['75%+', '50-74%', '25-49%', '25% dan kam'],
        q: 'Necha bola faol qatnashdi?',
      },
      {
        id: 'V4',
        title: 'Topshiriqlar',
        opts: ['3 daraja', '2 daraja', 'Bir xil + yordam', 'Bir xil'],
        q: 'Turli darajadagi topshiriqlar bormi?',
      },
      {
        id: 'V5',
        title: 'Savollar',
        opts: ['50%+ ochiq, 3s+', '25-49% ochiq', 'Kam ochiq', 'Faqat yopiq'],
        q: 'Ochiq savollar va pauza bormi?',
      },
    ],
  },
  {
    id: 'G',
    name: 'Til va nutq',
    weight: 15,
    items: [
      {
        id: 'G1',
        title: 'Ravshanlik',
        opts: ["Jonli, ko'rgazma", 'Tushunarli', 'Tez/past', 'Tushunarsiz'],
        q: 'Nutq ravshan va jonlimi?',
      },
      {
        id: 'G2',
        title: 'Madaniyat',
        opts: ["To'g'ri, savodli", '1-2 xato', 'Tez-tez xato', "Ko'p xato"],
        q: "Nutq to'g'ri va madaniyatlimi?",
      },
      {
        id: 'G3',
        title: 'Tushunish',
        opts: ['90%+', '75-89%', '50-74%', '50% dan kam'],
        q: '1 daqiqada necha bola ishga kirishdi?',
      },
      {
        id: 'G4',
        title: 'Yordam',
        opts: ['Har safar', "So'raganda", "Ba'zan", 'Sezmadi'],
        q: 'Tushunmagan bolaga yordam berildimi?',
      },
      {
        id: 'G5',
        title: 'Xatolar',
        opts: ['Xotirjam tuzatdi', 'Tuzatdi', "Qo'pol", 'Masxara/jazo'],
        q: 'Til xatolariga munosabat qanday?',
      },
    ],
  },
  {
    id: 'D',
    name: 'Tartib',
    weight: 20,
    items: [
      {
        id: 'D1',
        title: 'Qoidalar',
        opts: ['90%+ amal', '70-89%', '50-69%', "Yo'q / kam"],
        q: 'Sinf qoidalari bormi va amal qilinadimi?',
      },
      {
        id: 'D2',
        title: 'Birinchi munosabat',
        opts: ['10s ichida', '30s ichida', 'Kech', "Yo'q"],
        q: 'Birinchi qoidabuzarlikka qancha tez javob berildi?',
      },
      {
        id: 'D3',
        title: 'Adolat',
        opts: ['Bir xil', '1 farq', '2-3 farq', 'Doim har xil'],
        q: 'Hammaga bir xil munosabat bormi?',
      },
      {
        id: 'D4',
        title: 'Ovoz',
        opts: ['Xotirjam', '1 marta', '2-3 marta', 'Doim baqirdi'],
        q: "O'qituvchi ovozini ko'tardimi?",
      },
      {
        id: 'D5',
        title: 'Telefon',
        opts: ["Yo'q", "1-2, to'xtatdi", '3-4', '5+ / sezmadi'],
        q: "Telefon va boshqa ishlar bo'ldimi?",
      },
    ],
  },
  {
    id: 'E',
    name: 'Muhit',
    weight: 10,
    items: [
      {
        id: 'E1',
        title: 'Hurmat',
        opts: ['Hurmatli', '1 marta', '2-3 marta', "Doim qo'pol"],
        q: "O'zaro hurmat bormi?",
      },
      {
        id: 'E2',
        title: 'Xato qilish',
        opts: ["Qo'llab-quvvatlash", '1 marta kulish', 'Kulgi bo‘ldi', "Qo'rqishadi"],
        q: "Xato qilishdan qo'rqmaydimi?",
      },
      {
        id: 'E3',
        title: 'Tenglik',
        opts: ['Teng', 'Kichik farq', 'Sezilarli', 'Doim teng emas'],
        q: "Hammaga teng e'tibor bormi?",
      },
    ],
  },
  {
    id: 'J',
    name: 'Baholash',
    weight: 10,
    items: [
      {
        id: 'J1',
        title: 'Mezonlar',
        opts: ['Oldindan + tushunadi', 'Aytildi', 'Qisman', 'Aytilmadi'],
        q: 'Baholash mezonlari aniqmi?',
      },
      {
        id: 'J2',
        title: 'Izoh',
        opts: ['Aniq, 3+ bola', 'Aniq, 1-2', "Umumiy so'z", "Yo'q"],
        q: 'Aniq izoh berildimi?',
      },
      {
        id: 'J3',
        title: 'Tekshirish',
        opts: ['3+ marta', '2 marta', '1 marta', "Yo'q"],
        q: 'Tushunish tekshirildimi?',
      },
    ],
  },
  {
    id: 'Z',
    name: 'Yakun',
    weight: 5,
    items: [
      {
        id: 'Z1',
        title: 'Xulosa',
        opts: ['Bolalar bilan', "O'qituvchi aytdi", 'Rasmiy', "Yo'q"],
        q: 'Xulosa chiqarildimi?',
      },
      {
        id: 'Z2',
        title: 'Uy vazifasi',
        opts: ['Yozildi + tushuntirildi', 'Tushuntirildi', 'Shoshildi', "Yo'q"],
        q: 'Uy vazifasi aniq berildimi?',
      },
      {
        id: 'Z3',
        title: 'Yopish',
        opts: ["O'qituvchi, tartibli", "O'qituvchi, shovqin", "Qo'ng'iroq, tartib", 'Tartibsiz'],
        q: 'Dars tartibli yopildimi?',
      },
    ],
  },
];

export const STAMP_DEFINITIONS: {key: string; label: string}[] = [
  {key: 'teacher', label: "O'qituvchi kirdi"},
  {key: 'explain', label: 'Tushuntirish boshlandi'},
  {key: 'ready', label: 'Materiallar tayyor'},
  {key: 'goal', label: "Maqsad e'lon"},
  {key: 'firstV', label: 'Birinchi qoidabuzarlik'},
  {key: 'react', label: 'Munosabat bildirdi'},
  {key: 'end', label: 'Dars yakunlandi'},
  {key: 'hw', label: 'Uy vazifasi'},
  {key: 'close', label: 'Dars yopildi'},
];

export const COUNTER_DEFINITIONS: {key: keyof LessonCounters; label: string}[] = [
  {key: 'openQ', label: 'Ochiq savollar'},
  {key: 'closedQ', label: 'Yopiq savollar'},
  {key: 'disc', label: 'Intizom buzilishi'},
  {key: 'voice', label: "Ovoz ko'tardi"},
  {key: 'phone', label: 'Telefon / boshqa'},
  {key: 'rude', label: "Qo'pollik"},
  {key: 'check', label: 'Tushunish tekshiruvi'},
  {key: 'indiv', label: 'Yakka izoh'},
  {key: 'notStart', label: '1 daq. ishga kirmagan'},
];

export const SEAT_MARKERS: {
  marker: SeatMarker;
  label: string;
  tone: string;
}[] = [
  {marker: '×', label: 'javob', tone: 'bg-teal-600 text-white border-teal-400'},
  {marker: '○', label: 'chetda', tone: 'bg-amber-600 text-white border-amber-400'},
  {marker: '△', label: 'tushunmadi', tone: 'bg-sky-600 text-white border-sky-400'},
  {marker: '!', label: 'qoidabuzar', tone: 'bg-rose-600 text-white border-rose-400'},
];

export function createDefaultState(): ObservationState {
  return {
    meta: {
      teacher: '',
      subject: '',
      klass: '',
      topic: '',
      total: 24,
      present: 20,
      date: new Date().toISOString().slice(0, 10),
      school: '',
      observer: '',
      num: '1',
      type: 'rejali',
      form7: 'ha',
      lang: "o'zbek",
      lessonType: 'yangi mavzu',
    },
    lesson: {
      start: null,
      stamps: {},
      counters: {
        openQ: 0,
        closedQ: 0,
        disc: 0,
        voice: 0,
        phone: 0,
        rude: 0,
        check: 0,
        indiv: 0,
        notStart: 0,
      },
      seats: Array(24).fill(null),
      marker: '×',
    },
    scores: {},
    notes: {},
    conclusion: {str: '', areas: ''},
    archive: [],
  };
}

export function calculateResults(scores: Record<string, number>) {
  let total = 0;
  let max = 0;
  BLOCKS.forEach((block) => {
    let sum = 0;
    let cnt = 0;
    block.items.forEach((it) => {
      if (scores[it.id] > 0) {
        sum += scores[it.id];
        cnt++;
      }
    });
    if (cnt) {
      const pct = (sum / (cnt * 4)) * 100;
      total += (pct * block.weight) / 100;
      max += block.weight;
    }
  });
  const final = max ? Math.round((total / max) * 100) : 0;
  const grade =
    final >= 85
      ? "a'lo"
      : final >= 70
        ? 'yaxshi'
        : final >= 50
          ? 'qoniqarli'
          : 'qoniqarsiz';
  return {final, grade};
}
