export interface Condition {
  en: string;
  ml: string;
  image?: string; // Added optional image property
}

export interface OurCoreCategory {
  id: number;
  title: string;
  mlTitle: string;
  slug: string;
  description: string;
  image: string;
  conditions: Condition[];
}

export const ourCoreData: OurCoreCategory[] = [
  {
    id: 1,
    title: "Orthopaedic Diseases",
    mlTitle: "സന്ധിരോഗങ്ങൾ",
    slug: "orthopaedic-diseases",
    description:
      "Ayurvedic management and therapies for joint, bone, and muscular disorders, focusing on pain relief and restoring mobility.",
    image: "/images/core/orthopediac-deseases.webp",
    conditions: [
      {
        en: "Joint Pain",
        ml: "സന്ധി വേദന",
        image: "/images/core/Orthopaedic/joint-pain.webp",
      },
      {
        en: "Knee Joint Pain",
        ml: "കാൽ മുട്ടു വേദന",
        image: "/images/core/Orthopaedic/knee-pain.webp",
      },
      {
        en: "Degenerative Disease",
        ml: "തേയ്‌മാനം",
        image: "/images/core/Orthopaedic/degenerative.webp",
      },
      {
        en: "Disc Prolapse / IVDP",
        ml: "ഡിസ്ക് പ്രൊലാപ്‌സ്",
        image: "/images/core/Orthopaedic/disc.webp",
      },
      {
        en: "Back Pain",
        ml: "നടു വേദന",
        image: "/images/core/Orthopaedic/back-pain.webp",
      },
      {
        en: "Neck Pain / Cervical Spondylosis",
        ml: "കഴുത്തു വേദന",
        image: "/images/core/Orthopaedic/neck-pain.webp",
      },
      {
        en: "Calcaneal Spur",
        ml: "ഉപ്പൂറ്റി, മടമ്പ് വേദന",
        image: "/images/core/Orthopaedic/calcaneal-spur.webp",
      },
      {
        en: "Arthritis",
        ml: "വാതരോഗം / സന്ധിവാതം / രക്തവാദം / ആമവാതം",
        image: "/images/core/Orthopaedic/arthritis.webp",
      },
    ],
  },
  {
    id: 2,
    title: "Gastrointestinal Diseases",
    mlTitle: "ഉദരോഗങ്ങൾ, ഗുദരോഗങ്ങൾ",
    slug: "gastrointestinal-diseases",
    description:
      "Holistic treatments to correct digestive imbalances, improve gut health, and treat chronic gastrointestinal issues naturally.",
    image: "/images/core/gastrointestinal-diseases.webp",
    conditions: [
      {
        en: "Acidity",
        ml: "അസിഡിറ്റി",
        image: "/images/core/gas/acidity.webp",
      },
      {
        en: "Stomach Bloating",
        ml: "വയറുവീർപ്പ്",
        image: "/images/core/gas/stomach-bloating.webp",
      },
      {
        en: "Constipation",
        ml: "മലബന്ധം",
        image: "/images/core/gas/constipation.webp",
      },
      { en: "Piles", ml: "പൈൽസ്", image: "/images/core/gas/piles1.webp" },
      {
        en: "Fistula",
        ml: "ഫിസ്റ്റുല",
        image: "/images/core/gas/fistula.webp",
      },
      {
        en: "Loss of Appetite",
        ml: "വിശപ്പില്ലായ്‌മ",
        image: "/images/core/gas/loss-of-appetite.webp",
      },
      {
        en: "Indigestion",
        ml: "ദഹനക്കുറവ്",
        image: "/images/core/gas/indigestion.webp",
      },
      { en: "Fisher", ml: "ഫിഷർ", image: "/images/core/gas/anal-fissure.webp" },
    ],
  },
  {
    id: 3,
    title: "Life Style Diseases",
    mlTitle: "ജീവിതശൈലി രോഗങ്ങൾ",
    slug: "lifestyle-diseases",
    description:
      "Comprehensive lifestyle and dietary interventions alongside authentic Ayurvedic therapies to manage metabolic and stress-related conditions.",
    image: "/images/core/life.webp",
    conditions: [
      {
        en: "Diabetes",
        ml: "പ്രമേഹം",
        image: "/images/core/life-style/diabitis.webp",
      },
      {
        en: "Blood Pressure",
        ml: "രക്തസമ്മർദ്ദം",
        image: "/images/core/life-style/blood-pressure.webp",
      },
      {
        en: "Cholesterol",
        ml: "കൊളസ്‌ട്രോൾ",
        image: "/images/core/life-style/cholesterol.webp",
      },
      {
        en: "Obesity",
        ml: "അമിതവണ്ണം",
        image: "/images/core/life-style/obesity.webp",
      },
      {
        en: "Mental Stress",
        ml: "മാനസിക സമ്മർദ്ദം",
        image: "/images/core/life-style/mental-stress.webp",
      },
      {
        en: "Insomnia",
        ml: "ഉറക്കമില്ലായ്‌മ",
        image: "/images/core/life-style/insomania.webp",
      },
    ],
  },
  {
    id: 4,
    title: "Urological Diseases",
    mlTitle: "മൂത്രാശയരോഗങ്ങൾ",
    slug: "urological-diseases",
    description:
      "Natural remedies and specific therapies to support kidney function and treat urinary tract disorders.",
    image: "/images/core/rological.webp",
    conditions: [
      {
        en: "Urinary Incontinence",
        ml: "മൂത്രം പിടിച്ചു വെയ്ക്കാൻ കഴിയായിക",
        image: "/images/core/urological/urinary-incontinence.webp",
      },
      {
        en: "Urinary Stone",
        ml: "മൂത്രക്കല്ല്",
        image: "/images/core/urological/urinary-stone.webp",
      },
      {
        en: "Kidney Stone",
        ml: "കിഡ്‌നി സ്റ്റോൺ",
        image: "/images/core/urological/kidney-stone.webp",
      },
    ],
  },
  {
    id: 5,
    title: "Neurological Diseases",
    mlTitle: "നാഡീരോഗങ്ങൾ",
    slug: "neurological-diseases",
    description:
      "Specialized Panchakarma treatments aimed at strengthening the nervous system and supporting rehabilitation for neurological conditions.",
    image: "/images/core/neurological.webp",
    conditions: [
      {
        en: "Paralysis",
        ml: "പക്ഷാഘാതം",
        image: "/images/core/neurology/paralysis.webp",
      },
      {
        en: "Facial Palsy",
        ml: "ഫേഷ്യൽ പാൽസി",
        image: "/images/core/neurology/facial-palsy.webp",
      },
      {
        en: "Parkinsonism",
        ml: "പാർക്കിൻസൺസ് രോഗം",
        image: "/images/core/neurology/parkinsonism.webp",
      },
      {
        en: "Sciatica",
        ml: "സയാറ്റിക്ക",
        image: "/images/core/neurology/sciatica.webp",
      },
    ],
  },
  {
    id: 6,
    title: "Skin Diseases",
    mlTitle: "ചർമ്മ രോഗങ്ങൾ",
    slug: "skin-diseases",
    description:
      "Blood purification therapies and herbal applications to treat chronic skin conditions and restore a healthy complexion.",
    image: "/images/core/skin.webp",
    conditions: [
      {
        en: "Psoriasis",
        ml: "സോറിയാസിസ്",
        image: "/images/core/skin/psoriasis.webp",
      },
      {
        en: "Dandruff",
        ml: "താരൻ",
        image: "/images/core/skin/dandruff.webp",
      },
      {
        en: "Fungal Infection",
        ml: "ഫംഗസ് ബാധ",
        image: "/images/core/skin/fungal-infection.webp",
      },
      {
        en: "Karappan",
        ml: "കരപ്പൻ",
        image: "/images/core/skin/karappan.webp",
      },
      {
        en: "Eczema",
        ml: "എക്സീമ",
        image: "/images/core/skin/eczema.webp",
      },
      {
        en: "Pimples",
        ml: "മുഖക്കുരു",
        image: "/images/core/skin/pimples.webp",
      },
      {
        en: "Vitiligo",
        ml: "വെള്ളപ്പാണ്ട്",
        image: "/images/core/skin/vitiligo.webp",
      },
    ],
  },
  {
    id: 7,
    title: "Gynecological Diseases",
    mlTitle: "സ്ത്രീരോഗങ്ങൾ",
    slug: "gynecological-diseases",
    description:
      "Safe and effective Ayurvedic approaches for women's reproductive health, hormonal balance, and menstrual disorders.",
    image: "/images/core/gynecological.webp",
    conditions: [
      {
        en: "Uterine Ovarian Tumors",
        ml: "ഗർഭാശയ അണ്ഡാശയ മുഴകൾ",
        image: "/images/core/gyno/overian.webp",
      },
      {
        en: "Menstrual Disorders",
        ml: "ആർത്തവക്രമക്കേടുകൾ",
        image: "/images/core/gyno/mentstual-disorder.webp",
      },
      {
        en: "White Discharge",
        ml: "അസ്ഥി ഉരുക്കം",
        image: "/images/core/gyno/white-discharge.webp",
      },
    ],
  },
  {
    id: 8,
    title: "Respiratory Diseases",
    mlTitle: "ശ്വാസകോശ രോഗങ്ങൾ",
    slug: "respiratory-diseases",
    description:
      "Therapies to clear respiratory channels, boost immunity, and provide long-term relief from chronic breathing issues.",
    image: "/images/core/respiratory1.webp",
    conditions: [
      {
        en: "Chronic Cough",
        ml: "വിട്ടുമാറാത്ത ചുമ",
        image: "/images/core/respiratory/chronic-cough.webp",
      },
      { en: "Cold", ml: "ജലദോഷം", image: "/images/core/respiratory/cold.webp" },
      {
        en: "Asthma",
        ml: "ആസ്ത്മ",
        image: "/images/core/respiratory/astham.webp",
      },
    ],
  },
  {
    id: 9,
    title: "Eye Diseases",
    mlTitle: "നേത്രരോഗം",
    slug: "eye-diseases",
    description:
      "Traditional Ayurvedic eye care treatments to improve vision clarity and treat strain and infections.",
    image: "/images/core/eye.webp",
    conditions: [],
  },
  {
    id: 10,
    title: "ENT Diseases",
    mlTitle: "ഇ എൻ ടി രോഗങ്ങൾ",
    slug: "ent-diseases",
    description:
      "Specialized care focusing on ailments related to the ear, nose, and throat using natural herbal formulations.",
    image: "/images/core/ent.webp",
    conditions: [],
  },
];
