export interface ArchiveSlide {
  id: string;
  src: string;
  alt: string;
  year: string;
  titleAr: string;
  titleFr: string;
  captionAr: string;
  category: "belaili" | "era" | "squad" | "crowd" | "tribute";
  accent?: string;
  /** Set true for placeholder slots waiting for a personal family photo */
  isTributeSlot?: boolean;
}

export interface SupporterItem {
  id: string;
  image: string;
  text: string;
  subtext: string;
  tag: string;
  common?: string;
  binomial?: string;
}

export const HISTORICAL_ARCHIVE_SLIDES: ArchiveSlide[] = [
  {
    id: "era-1970s",
    src: "/assets/era_1970s.jpg",
    alt: "مولودية وهران حقبة السبعينات",
    year: "1970s",
    titleAr: "جيل التأسيس والمجد",
    titleFr: "LES ANNÉES 70",
    captionAr: "حين بدأت الكرة الجميلة ترسم ملامح المدرسة الوهرانية في ملاعب الجزائر.",
    category: "era",
  },
  {
    id: "era-1980s",
    src: "/assets/era_1980s.jpg",
    alt: "مولودية وهران حقبة الثمانينات",
    year: "1980s",
    titleAr: "العصر الذهبي",
    titleFr: "L'ÂGE D'OR · 1980s",
    captionAr: "انتصارات قارية وبطولات محفورة في ذاكرة كل وهراني يعشق الأحمر والأبيض.",
    category: "era",
  },
  {
    id: "family-tribute",
    src: "/assets/grandfather_placeholder.jpg",
    alt: "تحية خاصة للجد والعائلة — مكان مخصص للصورة العائلية",
    year: "HERITAGE",
    titleAr: "الوفاء عبر الأجيال",
    titleFr: "HÉRITAGE FAMILIAL · PLACEHOLDER",
    captionAr:
      "مساحة مُخصصة لصورة الجد والعائلة — لأن عشق مولودية وهران يُورَّث كما يُورَّث الاسم والكرامة.",
    category: "tribute",
    isTributeSlot: true,
  },
  {
    id: "era-1990s",
    src: "/assets/era_1990s.jpg",
    alt: "مولودية وهران حقبة التسعينات",
    year: "1990s",
    titleAr: "سنوات الكبرياء والتحدي",
    titleFr: "LES ANNÉES 90",
    captionAr: "صمود، هيبة، ومدرجات زبانة تهتز باسم المولودية في أصعب الظروف.",
    category: "era",
  },
  {
    id: "era-2010s",
    src: "/assets/era_2010s.jpg",
    alt: "مولودية وهران حقبة الألفية",
    year: "2010s",
    titleAr: "جيل الوفاء المستمر",
    titleFr: "LES ANNÉES 2010",
    captionAr: "جيل جديد حمل الراية، وحافظ على شعلة الحمراوة متقدة بين الأجيال.",
    category: "era",
  },
];

export const MODERN_SQUAD_SLIDES: ArchiveSlide[] = [
  {
    id: "team-2024",
    src: "/assets/team_2024.jpg",
    alt: "تشكيلة مولودية وهران 2024",
    year: "2024",
    titleAr: "بداية العهد الجديد",
    titleFr: "SAISON 2024",
    captionAr: "خطوات واثقة نحو إعادة الحمراوة إلى مكانتها الطبيعية في قمة الكرة الجزائرية.",
    category: "squad",
  },
  {
    id: "team-2025-red",
    src: "/assets/team_2025_red.jpg",
    alt: "تشكيلة مولودية وهران بالقميص الأحمر 2025",
    year: "2025",
    titleAr: "الأحمر.. لون النار والعشق",
    titleFr: "2025 · ROUGE PASSION",
    captionAr: "هيبة الأحمر في الميدان، مدعومة بهتافات عشرات الآلاف من الأنصار.",
    category: "squad",
  },
  {
    id: "team-2025-white",
    src: "/assets/team_2025_white.jpg",
    alt: "تشكيلة مولودية وهران بالقميص الأبيض 2025",
    year: "2025–26",
    titleAr: "الأبيض.. نقاء الانتماء",
    titleFr: "2025–26 · BLANC ÉTERNEL",
    captionAr: "تشكيلة الحاضر والمستقبل، تحضيراً لموعد التاريخ في 31 ديسمبر 2026.",
    category: "squad",
  },
  {
    id: "team-motrani",
    src: "/assets/team_motrani.jpg",
    alt: "تشكيلة مولودية وهران",
    year: "SQUAD",
    titleAr: "روح المجموعة",
    titleFr: "ESPRIT D'ÉQUIPE",
    captionAr: "قميص ثقيل بتاريخه، يرتديه كل لاعب وهو يعلم أن وهران بأكملها خلفه.",
    category: "squad",
  },
  {
    id: "crowd-red-castle",
    src: "/assets/crowd_red_castle.jpg",
    alt: "القلعة الحمراء — جماهير مولودية وهران",
    year: "ULTRAS",
    titleAr: "القلعة الحمراء",
    titleFr: "LA FORTERESSE ROUGE",
    captionAr: "حين يتحول المدرج إلى جدار من نار وأصوات لا تسكت أبداً.",
    category: "crowd",
  },
];

export const BELAILI_SPOTLIGHT = {
  primary: {
    src: "/assets/belaili_1.jpg",
    alt: "يوسف بلايلي — إبن الباهية بقميص الحمراوة",
    eyebrow: "YOUCEF BELAILI · L'ENFANT D'ORAN",
    title: "يوسف بلايلي: فخر الحمراوة",
    caption:
      "من أحياء الباهية إلى قمة الكرة الإفريقية.. تبقى بصمته في مولودية وهران شاهداً على أن الموهبة الأصيلة لا تنسى جذورها أبداً.",
  },
  secondary: {
    src: "/assets/belaili_2.jpg",
    alt: "يوسف بلايلي — لحظة من الذاكرة",
    eyebrow: "EL HAMRAOUA · ★ 11",
    title: "بصمة وهرانية لا تُمحى",
    caption:
      "مراوغات خالصة وجرأة في الميدان تُذكّر كل جيل أن روح الحمراوة تصنع النجوم.",
  },
};

export const SUPPORTERS: SupporterItem[] = [
  {
    id: "mohamed-khassani",
    image: "/assets/mohamed_khassani.jpg",
    text: "Mohamed Khassani",
    subtext: "Acteur · Oran",
    tag: "Visage d'Oran",
    common: "Mohamed Khassani",
    binomial: "Acteur · Oran",
  },
  {
    id: "kader-tirigo",
    image: "/assets/kader_tirigo.jpg",
    text: "Kader Tirigo",
    subtext: "Chanteur de Raï · Oran",
    tag: "Visage d'Oran",
    common: "Kader Tirigo",
    binomial: "Chanteur de Raï · Oran",
  },
  {
    id: "prof-mokhtar",
    image: "/assets/prof_mokhtar.jpg",
    text: "Prof. Mokhtar",
    subtext: "Professeur de Comptabilité",
    tag: "Fidèle du MCO",
    common: "Prof. Mokhtar",
    binomial: "Professeur de Comptabilité",
  },
  {
    id: "prof-babi",
    image: "/assets/prof_babi.jpg",
    text: "Prof. Babi",
    subtext: "Professeur de Langue Arabe",
    tag: "Fidèle du MCO",
    common: "Prof. Babi",
    binomial: "Professeur de Langue Arabe",
  },
];

export interface TrophyStep {
  id: string;
  count?: string;
  countAccent?: "crimson" | "white";
  badgeAr: string;
  titleAr: string;
  titleFr: string;
  years?: string;
  noteAr?: string;
  noteFr?: string;
  isClosing?: boolean;
}

export const TROPHIES_SEQUENCE: TrophyStep[] = [
  {
    id: "championnat",
    count: "4",
    countAccent: "crimson",
    badgeAr: "4 ألقاب",
    titleAr: "البطولة الوطنية الجزائرية",
    titleFr: "Championnat d'Algérie",
    years: "1971 • 1988 • 1992 • 1993",
  },
  {
    id: "coupe-algerie",
    count: "4",
    countAccent: "white",
    badgeAr: "4 كؤوس",
    titleAr: "كأس الجزائر",
    titleFr: "Coupe d'Algérie",
    years: "1975 • 1984 • 1985 • 1996",
  },
  {
    id: "arabe-champions",
    count: "1",
    countAccent: "crimson",
    badgeAr: "كأس واحدة",
    titleAr: "البطولة العربية للأندية",
    titleFr: "Ligue des Champions Arabe",
    years: "1997",
    noteAr: "+ 1998 كأس السوبر العربي",
    noteFr: "Supercoupe Arabe 1998",
  },
  {
    id: "arabe-vainqueurs",
    count: "2",
    countAccent: "white",
    badgeAr: "كأسان",
    titleAr: "كأس الكؤوس العربية",
    titleFr: "Coupe Arabe des Vainqueurs de Coupe",
    years: "1997 • 1998",
  },
  {
    id: "closing",
    badgeAr: "MC ORAN · 1946",
    titleAr: "أكثر من مجرد نادي... تاريخ وهران في كرة القدم",
    titleFr: "Plus qu'un club... La légende d'Oran",
    isClosing: true,
  },
];

export const CRACKAGE_LINES: Array<{
  id: string;
  tag?: string;
  ar: string;
  sub?: string;
  subDir?: "ltr" | "rtl" | "auto";
  start: number;
  end: number;
}> = [
  {
    id: "line-1",
    tag: "31 DÉCEMBRE · ORAN",
    ar: "كل عام كي تقرب الليلة... وهران تتبدل",
    start: 0.04,
    end: 0.28,
  },
  {
    id: "line-2",
    ar: "المدينة كاملة تشعل بالحمر",
    sub: "Les Hamraoua allument la ville — ماشي غير احتفال، هذا عهد قديم",
    subDir: "auto",
    start: 0.3,
    end: 0.56,
  },
  {
    id: "line-3",
    ar: "من جيل لجيل، نفس العشق ونفس الروح",
    sub: "Une passion qui se transmet, jamais éteinte",
    subDir: "ltr",
    start: 0.58,
    end: 0.8,
  },
  {
    id: "line-4",
    ar: "الحمري يمشي في الدم... وهران كلها مولودية",
    sub: "MCO — L'âme d'Oran",
    subDir: "ltr",
    start: 0.82,
    end: 1.0,
  },
];
