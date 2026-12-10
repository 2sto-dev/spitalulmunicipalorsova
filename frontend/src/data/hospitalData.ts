export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  departmentId: string;
  schedule: string;
  room?: string;
  phoneExtension?: string;
  isHead?: boolean;
}

export interface Department {
  id: string;
  name: string;
  slug: string;
  category: 'ambulatoriu' | 'spitalizare' | 'suport' | 'urgenta';
  description: string;
  location: string;
  phoneExtension: string;
  services: string[];
  headDoctor?: string;
  iconName: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: 'avere' | 'garzi' | 'meniuri' | 'medicamente' | 'tarife' | 'concursuri' | 'interes_public';
  year: number;
  month?: string;
  fileUrl: string;
  datePublished: string;
  fileSize?: string;
}

export interface CareerPost {
  id: string;
  title: string;
  status: 'activ' | 'in_desfasurare' | 'finalizat';
  publicationDate: string;
  deadlineDate: string;
  department: string;
  description: string;
  files: { name: string; url: string }[];
}

export const HOSPITAL_INFO = {
  name: "Spitalul Municipal Orșova",
  category: "Spital de categoria a IV-a (acreditat ANMCS)",
  address: "Bulevardul Porțile de Fier, nr. 34, Orșova, județul Mehedinți, cod 225200",
  phonePrimary: "0252 361 908",
  phoneSecondary: "0252 361 909",
  fax: "0252 360 623",
  emergencyPhone: "112 / 0252 361 908 (CPU)",
  email: "spitalulorsova@gmail.com",
  capacity: "Aproximativ 120 de paturi",
  catchmentArea: "Deservește peste 40.000 de locuitori din Mehedinți și Caraș-Severin (Orșova, Cazanele Dunării, Băile Herculane și comunele limitrofe)",
  schedule: "Spitalizare & CPU: Non-stop (24/7) | Ambulatoriu: Luni - Vineri: 07:00 - 15:00",
};

export const DEPARTMENTS: Department[] = [
  {
    id: "cpu",
    name: "Compartiment Primiri Urgențe (CPU)",
    slug: "compartiment-primiri-urgente",
    category: "urgenta",
    description: "Asigură asistență medicală de urgență prespitalicească și triaj 24 de ore din 24, 7 zile din 7, pentru urgențe medicale, traumatologice și chirurgicale.",
    location: "Parter, intrare dedicată ambulanțe și urgențe",
    phoneExtension: "0252 361 908 int. CPU",
    services: [
      "Triaj epidemiologic și medical computerizat",
      "Resuscitare cardio-respiratorie avansată",
      "Stabilizarea pacienților critici",
      "Tratamentul urgențelor hipertensive, coronariene și traumatice",
      "Efectuare EKG de urgență, analize rapide POCT, radiologie de urgență"
    ],
    headDoctor: "Medic Șef Linie Gardă Urgențe",
    iconName: "Siren"
  },
  {
    id: "medicina-interna",
    name: "Secția Medicină Internă",
    slug: "medicina-interna",
    category: "spitalizare",
    description: "Diagnosticarea și tratarea afecțiunilor complexe ale organelor interne: cardiovasculare, pulmonare, digestive, renale și metabolice.",
    location: "Etaj 1",
    phoneExtension: "Interior 104",
    services: [
      "Spitalizare continuă și spitalizare de zi",
      "Ecografie abdominală generală",
      "Monitorizare tensiune arterială și glicemie",
      "Investigarea și conduita sindromului anemic și febrei prelungite",
      "Tratamentul decompensărilor cardiace și pulmonare cronice"
    ],
    headDoctor: "Dr. Cozaru Nicolae – medic șef secție",
    iconName: "Activity"
  },
  {
    id: "chirurgie-generala",
    name: "Secția Chirurgie Generală",
    slug: "chirurgie-generala",
    category: "spitalizare",
    description: "Efectuarea intervențiilor chirurgicale clasice și laparoscopice, îngrijiri pre și post-operatorii și chirurgie de ambulatoriu.",
    location: "Etaj 2",
    phoneExtension: "Interior 205",
    services: [
      "Intervenții chirurgicale digestive (apendicite, colecistite, hernii)",
      "Chirurgie laparoscopică minim invazivă",
      "Chirurgie mică și traumatologică de urgență",
      "Îngrijire și toaletare plăgi, escare, arsuri",
      "Puncții biopsice și excizii tumori de părți moi"
    ],
    headDoctor: "Dr. Morariu Paul – medic primar chirurgie generală",
    iconName: "Stethoscope"
  },
  {
    id: "pediatrie",
    name: "Secția Pediatrie",
    slug: "pediatrie",
    category: "spitalizare",
    description: "Îngrijire medicală cu atenție și căldură pentru nou-născuți, copii și adolescenți până la 18 ani, într-un mediu adaptat celor mici.",
    location: "Etaj 3",
    phoneExtension: "Interior 302",
    services: [
      "Tratamentul infecțiilor respiratorii acute și digestive",
      "Supravegherea dezvoltării psiho-somatice a copilului",
      "Spitalizare mamă-copil în condiții optime",
      "Aerosoloterapie și terapie de reechilibrare hidroelectrolitică",
      "Consultații de specialitate și monitorizare febră"
    ],
    headDoctor: "Dr. Gherghinoiu-Puiulescu Diana Adina – medic specialist pediatru",
    iconName: "Baby"
  },
  {
    id: "obstetrica-ginecologie",
    name: "Secția Obstetrică - Ginecologie",
    slug: "obstetrica-ginecologie",
    category: "spitalizare",
    description: "Asistență prenatală, nașteri sigure, diagnostic precoce și tratament pentru afecțiunile aparatului reproducător feminin.",
    location: "Etaj 2",
    phoneExtension: "Interior 208",
    services: [
      "Urmărirea sarcinii și ecografii morfologice fetale",
      "Asistență la naștere și monitorizare cardiotocografică",
      "Intervenții chirurgicale ginecologice",
      "Screening Babeș-Papanicolau și biopsii col",
      "Consiliere contracepție și sănătatea reproducerii"
    ],
    headDoctor: "Dr. Căpățână Carolina – medic specialist",
    iconName: "Heart"
  },
  {
    id: "ati",
    name: "Anestezie și Terapie Intensivă (ATI)",
    slug: "anestezie-terapie-intensiva",
    category: "spitalizare",
    description: "Suport vital avansat pentru pacienții în stare critică și asigurarea narcozei / analgeziei în intervențiile chirurgicale.",
    location: "Etaj 2 (adiacent Blocului Operator)",
    phoneExtension: "Interior 215",
    services: [
      "Anestezie generală, spinală și regională",
      "Ventilație mecanică invazivă și non-invazivă",
      "Monitorizare hemodinamică avansată continuă",
      "Managementul durerii postoperatorii",
      "Terapie transfuzională și nutriție parenterală"
    ],
    headDoctor: "Medic Șef ATI",
    iconName: "HeartPulse"
  },
  {
    id: "cardiologie",
    name: "Cabinet Cardiologie (Ambulatoriu)",
    slug: "cardiologie",
    category: "ambulatoriu",
    description: "Prevenție, diagnostic și management terapeutic pentru boli cardiace ischemice, hipertensiune, aritmii și insuficiență cardiacă.",
    location: "Ambulatoriu Integrat, Etaj 1",
    phoneExtension: "Interior 112",
    services: [
      "Consultație cardiologică clinică",
      "Electrocardiogramă (EKG) cu 12 derivații și interpretare",
      "Ecocardiografie Doppler transtoracică",
      "Monitorizare Holter TA și Holter EKG",
      "Ajustarea tratamentului anticoagulant și antihipertensiv"
    ],
    headDoctor: "Dr. Cozaru Nicolae & Dr. Stoian Sabina",
    iconName: "Activity"
  },
  {
    id: "oftalmologie",
    name: "Cabinet Oftalmologie (Ambulatoriu)",
    slug: "oftalmologie",
    category: "ambulatoriu",
    description: "Determinarea acuității vizuale, măsurarea tensiunii oculare și tratamentul afecțiunilor polului anterior și posterior.",
    location: "Ambulatoriu Integrat, Parter",
    phoneExtension: "Interior 118",
    services: [
      "Autorefractometrie computerizată și prescripție ochelari",
      "Biomicroscopie pol anterior și fund de ochi",
      "Tonometrie non-contact (presiune intraoculară)",
      "Extracție corpi străini corneeni / conjunctivali",
      "Tratamentul glaucomului și cataractei"
    ],
    headDoctor: "Dr. Iacob Cristian Mihai – medic primar",
    iconName: "Eye"
  },
  {
    id: "orl",
    name: "Cabinet O.R.L. (Ambulatoriu)",
    slug: "orl",
    category: "ambulatoriu",
    description: "Diagnostic și tratament pentru afecțiunile urechii, nasului, gâtului și căilor respiratorii superioare.",
    location: "Ambulatoriu Integrat, Parter",
    phoneExtension: "Interior 120",
    services: [
      "Otoscopie, rinoscopie și laringoscopie",
      "Audiometrie tonală",
      "Aspirare secreții și spălături auriculare",
      "Tamponament nazal hemostatic",
      "Tratamentul sinuzitelor, otitelor și laringitelor"
    ],
    headDoctor: "Dr. Grecu Anca Ștefania – medic specialist",
    iconName: "Ear"
  },
  {
    id: "ortopedie",
    name: "Cabinet Ortopedie - Traumatologie (Ambulatoriu)",
    slug: "ortopedie-traumatologie",
    category: "ambulatoriu",
    description: "Tratarea traumatismelor osoase și articulare, imobilizări, luxații, entorse și artroze.",
    location: "Ambulatoriu Integrat, Parter",
    phoneExtension: "Interior 122",
    services: [
      "Imobilizări cu aparat gipsat și materiale sintetice moderne",
      "Infiltrații intra-articulare cu acid hialuronic / antiinflamatoare",
      "Reduceri luxații și fracturi închise",
      "Evaluare post-operatorie și extragere material osteosinteză",
      "Control evoluție post-traumatică"
    ],
    headDoctor: "Dr. Sârbu Emanuel-Anton – medic primar",
    iconName: "Bone"
  },
  {
    id: "balneologie",
    name: "Recuperare Medicală, Medicină Fizică și Balneologie",
    slug: "recuperare-balneologie",
    category: "ambulatoriu",
    description: "Bază modernă de recuperare funcțională pentru pacienți cu afecțiuni reumatologice, post-traumatice și neurologice.",
    location: "Demisol / Aripa Bază Tratament",
    phoneExtension: "Interior 130",
    services: [
      "Electroterapie (curenți diadinamici, interferențiali, TENS)",
      "Magnetoterapie și ultrasunete",
      "Laserterapie de înaltă intensitate",
      "Kinetoterapie individuală și pe grupe",
      "Masaj terapeutic regional"
    ],
    headDoctor: "Dr. Oproiu Carmen Valeria – medic specialist",
    iconName: "Sparkles"
  },
  {
    id: "laborator",
    name: "Laborator de Analize Medicale",
    slug: "laborator-analize",
    category: "suport",
    description: "Laborator acreditat RENAR ce execută o gamă extinsă de analize de biochimie, hematologie, imunologie și microbiologie.",
    location: "Demisol",
    phoneExtension: "Interior 140",
    services: [
      "Hemoleucogramă completă cu formulă leucocitară",
      "Biochimie serică (glicemie, profil lipidic, funcție hepatică și renală)",
      "Coagulare (INR, Quick, Fibrinogen)",
      "Imunologie și serologie virală",
      "Uroculturi, exudate și antibiograme"
    ],
    headDoctor: "Medic Șef Laborator",
    iconName: "FlaskConical"
  },
  {
    id: "radiologie",
    name: "Radiologie și Imagistică Medicală",
    slug: "radiologie-imagistica",
    category: "suport",
    description: "Investigații radiologice digitale cu doză redusă de radiație și ecografie de înaltă rezoluție.",
    location: "Parter",
    phoneExtension: "Interior 145",
    services: [
      "Radiografii pulmonare, osoase și articulare digitale",
      "Ecografie generală și părți moi",
      "Transmitere și arhivare imagini PACS digital",
      "Interpretare promptă de către medici radiologi"
    ],
    headDoctor: "Medic Coordonator Radiologie",
    iconName: "Scan"
  },
  {
    id: "farmacie",
    name: "Farmacie cu Circuit Închis",
    slug: "farmacie-circuit-inchis",
    category: "suport",
    description: "Aprovizionarea, prepararea și eliberarea medicației specifice pentru toate secțiile spitalului.",
    location: "Demisol",
    phoneExtension: "0252 361 909",
    services: [
      "Eliberare medicamente pe condici de aparat",
      "Monitorizare stocuri de urgență și antidoturi",
      "Preparare soluții magistrale și oficinale sterile",
      "Farmacovigilență activă"
    ],
    headDoctor: "Farm. Brîncoveanu Ecaterina – Farmacist Diriginte",
    iconName: "Pill"
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "cozaru-nicolae",
    name: "Dr. Cozaru Nicolae",
    title: "Medic Șef Secție / Medic Primar",
    specialty: "Medicină Internă & Cardiologie",
    departmentId: "medicina-interna",
    schedule: "Luni - Vineri: 08:00 - 13:00 (Secție), 13:00 - 15:00 (Ambulatoriu)",
    room: "Cabinet 104, Etaj 1",
    isHead: true
  },
  {
    id: "stoian-sabina",
    name: "Dr. Stoian Sabina Ramona",
    title: "Medic Specialist Cardiologie / Medic Primar Medicina Muncii",
    specialty: "Cardiologie & Medicina Muncii",
    departmentId: "cardiologie",
    schedule: "Luni - Vineri: 08:30 - 14:30",
    room: "Cabinet Cardiologie, Etaj 1"
  },
  {
    id: "morariu-paul",
    name: "Dr. Morariu Paul",
    title: "Medic Primar",
    specialty: "Chirurgie Generală",
    departmentId: "chirurgie-generala",
    schedule: "Luni, Miercuri, Vineri: 08:00 - 14:00 (Bloc Operator / Consultații)",
    room: "Cabinet Chirurgie, Etaj 2",
    isHead: true
  },
  {
    id: "vilceanu-mihai",
    name: "Dr. Vîlceanu Mihai Cristian",
    title: "Medic Specialist",
    specialty: "Chirurgie Generală & Laparoscopică",
    departmentId: "chirurgie-generala",
    schedule: "Marți, Joi: 08:00 - 14:00",
    room: "Cabinet Chirurgie, Etaj 2"
  },
  {
    id: "capatana-carolina",
    name: "Dr. Căpățână Carolina",
    title: "Medic Specialist",
    specialty: "Obstetrică - Ginecologie",
    departmentId: "obstetrica-ginecologie",
    schedule: "Luni - Vineri: 08:00 - 13:00",
    room: "Cabinet Ginecologie, Etaj 2",
    isHead: true
  },
  {
    id: "shabatat-anwar",
    name: "Dr. Shabatat Anwar",
    title: "Medic Specialist",
    specialty: "Obstetrică - Ginecologie",
    departmentId: "obstetrica-ginecologie",
    schedule: "Luni - Vineri: 09:00 - 14:00",
    room: "Cabinet Ginecologie, Etaj 2"
  },
  {
    id: "popescu-elena",
    name: "Dr. Popescu Elena-Andreea",
    title: "Medic Specialist",
    specialty: "Obstetrică - Ginecologie",
    departmentId: "obstetrica-ginecologie",
    schedule: "Luni - Vineri: 08:30 - 13:30",
    room: "Cabinet Ginecologie, Etaj 2"
  },
  {
    id: "gherghinoiu-diana",
    name: "Dr. Gherghinoiu-Puiulescu Diana Adina",
    title: "Medic Specialist",
    specialty: "Pediatrie",
    departmentId: "pediatrie",
    schedule: "Luni - Vineri: 08:00 - 14:00",
    room: "Cabinet Pediatrie, Etaj 3",
    isHead: true
  },
  {
    id: "iacob-cristian",
    name: "Dr. Iacob Cristian Mihai",
    title: "Medic Primar",
    specialty: "Oftalmologie",
    departmentId: "oftalmologie",
    schedule: "Luni - Vineri: 08:00 - 14:00",
    room: "Cabinet Oftalmologie, Parter",
    isHead: true
  },
  {
    id: "grecu-anca",
    name: "Dr. Grecu Anca Ștefania",
    title: "Medic Specialist",
    specialty: "Otorinolaringologie (O.R.L.)",
    departmentId: "orl",
    schedule: "Luni - Vineri: 08:00 - 14:00",
    room: "Cabinet ORL, Parter",
    isHead: true
  },
  {
    id: "sarbu-emanuel",
    name: "Dr. Sârbu Emanuel-Anton",
    title: "Medic Primar",
    specialty: "Ortopedie - Traumatologie",
    departmentId: "ortopedie",
    schedule: "Luni - Vineri: 08:30 - 14:00",
    room: "Cabinet Ortopedie, Parter",
    isHead: true
  },
  {
    id: "oproiu-carmen",
    name: "Dr. Oproiu Carmen Valeria",
    title: "Medic Specialist",
    specialty: "Recuperare, Medicină Fizică și Balneologie",
    departmentId: "balneologie",
    schedule: "Luni - Vineri: 08:00 - 15:00",
    room: "Baza de Tratament, Demisol",
    isHead: true
  },
  {
    id: "stancu-mihaela",
    name: "Dr. Stancu Mihaela Adriana",
    title: "Medic Specialist",
    specialty: "Medicină de Familie / Planificare Familială",
    departmentId: "ambulatoriu",
    schedule: "Luni - Vineri: 08:00 - 14:00",
    room: "Cabinet Planificare Familială, Parter"
  },
  {
    id: "brincoveanu-ecaterina",
    name: "Farm. Brîncoveanu Ecaterina",
    title: "Farmacist Diriginte",
    specialty: "Farmacie Clinică",
    departmentId: "farmacie",
    schedule: "Luni - Vineri: 07:30 - 15:30",
    room: "Farmacie Spital, Demisol",
    isHead: true
  }
];

export const RECENT_DOCUMENTS: DocumentItem[] = [
  {
    id: "garzi-2026-curent",
    title: "Grafic lunar gărzi medici - Spitalul Municipal Orșova (2026)",
    category: "garzi",
    year: 2026,
    month: "Noiembrie",
    fileUrl: "/documents/GARZI-CPU-IUNIE-2022.pdf",
    datePublished: "01.11.2026",
    fileSize: "245 KB"
  },
  {
    id: "meniuri-2026-curent",
    title: "Meniu zilnic pacienți spitalizați (2026)",
    category: "meniuri",
    year: 2026,
    month: "Noiembrie",
    fileUrl: "/documents/Meniu-JOI-06.11.2025.pdf",
    datePublished: "15.11.2026",
    fileSize: "180 KB"
  },
  {
    id: "consum-medicamente-2026",
    title: "Raport lunar consum medicamente și materiale sanitare",
    category: "medicamente",
    year: 2026,
    fileUrl: "/documents/consum-medicamente-01.2016.pdf",
    datePublished: "30.10.2026",
    fileSize: "320 KB"
  },
  {
    id: "tarife-spitalizare-2024",
    title: "Tarife asistență medicală spitalicească și pachete servicii",
    category: "tarife",
    year: 2024,
    fileUrl: "/documents/Tarife-asistenta-medicala-spitaliceasca-2024.pdf",
    datePublished: "15.09.2024",
    fileSize: "136 KB"
  },
  {
    id: "tarife-paraclinic-2024",
    title: "Tarife asistență medicală paraclinică (Analize laborator și radiologie)",
    category: "tarife",
    year: 2024,
    fileUrl: "/documents/Tarife-asistenta-medicala-paraclinica-2024-.pdf",
    datePublished: "15.09.2024",
    fileSize: "850 KB"
  },
  {
    id: "tarife-ambulatoriu-2024",
    title: "Tarife asistență medicală ambulatorie clinică de specialitate",
    category: "tarife",
    year: 2024,
    fileUrl: "/documents/Tarife-asistenta-medicala-ambulatorie-clinica-2024.pdf",
    datePublished: "15.09.2024",
    fileSize: "720 KB"
  },
  {
    id: "pachet-spitalizare-continua",
    title: "Pachet servicii medicale spitalizare continuă decontată CAS",
    category: "tarife",
    year: 2024,
    fileUrl: "/documents/Pachet-spitalizare-continua-2024.pdf",
    datePublished: "01.09.2024",
    fileSize: "510 KB"
  },
  {
    id: "dai-2024-ispir",
    title: "Declarație de avere și interese - Dr. Ispir Mircea Valeriu (2024)",
    category: "avere",
    year: 2024,
    fileUrl: "/documents/Declaratie-de-avere-Ispir-Mircea-Valeriu.pdf",
    datePublished: "14.06.2024",
    fileSize: "195 KB"
  },
  {
    id: "dai-2024-bajan",
    title: "Declarație de avere și interese - Bajan Daniela (2024)",
    category: "avere",
    year: 2024,
    fileUrl: "/documents/Declaratie-de-avere-Bajan-Daniela-Maria.pdf",
    datePublished: "14.06.2024",
    fileSize: "185 KB"
  },
  {
    id: "dai-2024-brincoveanu",
    title: "Declarație de avere și interese - Farm. Brîncoveanu Ecaterina (2024)",
    category: "avere",
    year: 2024,
    fileUrl: "/documents/Declaratie-de-avere-Brincoveanu-Ecaterina.pdf",
    datePublished: "14.06.2024",
    fileSize: "190 KB"
  }
];

export const ACTIVE_CAREERS: CareerPost[] = [
  {
    id: "concurs-medici-urgenta",
    title: "Concurs pentru ocuparea posturilor de medic specialist Medicina de Urgență (CPU)",
    status: "activ",
    publicationDate: "10.11.2026",
    deadlineDate: "05.12.2026",
    department: "Compartiment Primiri Urgențe (CPU)",
    description: "Spitalul Municipal Orșova organizează concurs conform legislației în vigoare pentru ocuparea a 2 posturi vacante de medic specialist medicină de urgență.",
    files: [
      { name: "Borderou rezultat final CPU", url: "/documents/Borderou-Rezultat-final-concurs-posturi-medici-specialisti-medicina-de-urgenta.pdf" },
      { name: "Tematică concurs OG", url: "/documents/Tematica-concurs-OG.pdf" },
      { name: "Formular de înscriere (Anexa 2)", url: "/documents/Formular-de-inscriere-Anexa-Nr.2.pdf" }
    ]
  },
  {
    id: "concurs-medicina-interna",
    title: "Concurs ocupare post vacant Medic Specialist - Medicină Internă",
    status: "in_desfasurare",
    publicationDate: "28.10.2026",
    deadlineDate: "20.11.2026",
    department: "Secția Medicină Internă",
    description: "Post cu normă întreagă în cadrul secției Medicină Internă, asigurare continuitate asistență medicală și linie de gardă.",
    files: [
      { name: "Anunț examene completare", url: "/documents/anunt-examene-completare.pdf" },
      { name: "Formular de înscriere (Anexa 2)", url: "/documents/Formular-de-inscriere-Anexa-Nr.2.pdf" }
    ]
  },
  {
    id: "concurs-farmacist",
    title: "Concurs pentru funcția de Farmacist în cadrul Farmaciei cu Circuit Închis",
    status: "in_desfasurare",
    publicationDate: "15.10.2026",
    deadlineDate: "12.11.2026",
    department: "Farmacie Circuit Închis",
    description: "Ocuparea postului vacant de farmacist cu normă întreagă. Candidații trebuie să fie membri ai Colegiului Farmaciștilor din România.",
    files: [
      { name: "Anunț contestații", url: "/documents/anunt_contestatii-2017.05.25.pdf" },
      { name: "Formular înscriere", url: "/documents/Formular-de-inscriere-Anexa-Nr.2.pdf" }
    ]
  }
];
