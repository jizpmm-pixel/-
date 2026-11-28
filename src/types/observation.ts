export type TabId = 'start' | 'lesson' | 'eval' | 'result' | 'archive';

export type SeatMarker = '×' | '○' | '△' | '!';

export interface ObservationMeta {
  teacher: string;
  subject: string;
  klass: string;
  topic: string;
  total: number;
  present: number;
  date: string;
  school: string;
  observer: string;
  num: string;
  type: 'rejali' | 'rejadan tashqari' | 'takroriy';
  form7: 'ha' | "yo'q";
  lang: "o'zbek" | 'rus' | 'boshqa';
  lessonType: 'yangi mavzu' | 'mustahkamlash' | 'takrorlash' | 'nazorat' | 'aralash';
}

export interface LessonCounters {
  openQ: number;
  closedQ: number;
  disc: number;
  voice: number;
  phone: number;
  rude: number;
  check: number;
  indiv: number;
  notStart: number;
}

export interface LessonState {
  start: number | null;
  stamps: Record<string, number>;
  counters: LessonCounters;
  seats: (SeatMarker | null)[];
  marker: SeatMarker;
}

export interface ObservationConclusion {
  str: string;
  areas: string;
}

export interface ArchivedObservation {
  id: number;
  meta: ObservationMeta;
  percent: number;
  grade: string;
  date: string;
  scores?: Record<string, number>;
  notes?: Record<string, string>;
  conclusion?: ObservationConclusion;
  lesson?: LessonState;
}

export interface ObservationState {
  meta: ObservationMeta;
  lesson: LessonState;
  scores: Record<string, number>;
  notes: Record<string, string>;
  conclusion: ObservationConclusion;
  archive: ArchivedObservation[];
}

export interface CriterionItem {
  id: string;
  title: string;
  opts: [string, string, string, string];
  q: string;
}

export interface EvalBlock {
  id: string;
  name: string;
  weight: number;
  items: CriterionItem[];
}
