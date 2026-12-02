/**
 * Official clinic details, biography, academic credentials, hospital attachments,
 * consulting locations, and patient testimonials sourced from https://drrenusurgeon.com/
 */

export const CLINIC_INFO = {
  doctorName: 'Dr. Renu Pimpale',
  qualificationsShort: 'MBBS, MS (General Surgery), FMAS, FIAGES',
  designation: 'Consultant General & Laparoscopic Surgeon',
  subDesignation: 'Proctologist & Colorectal Surgeon',
  email: 'renuapd@gmail.com',
  phone1: '+91 98500 85079',
  phone1Href: 'tel:+919850085079',
  phone2: '+91 90213 06140',
  phone2Href: 'tel:+919021306140',
  timings: 'Mon – Sat: 10:00 AM - 9:00 PM | Sun: Closed',
  logo: '/renu-assets/dr-renu-logo.png',
  heroPhoto: '/renu-assets/dr-renu-hero.jpg',
  aboutPhoto: '/renu-assets/dr-renu-about.jpg',
  tagline:
    'Dr. Renu Pimpale, the female general and laparoscopic surgeon in Pune, offers expert surgical care with precision and compassion.',
};

export const HERO_STATS = [
  { id: 'years', value: '15+', label: 'Years in Service', iconType: 'award' },
  { id: 'patients', value: '3500+', label: 'Happy Patients', iconType: 'users' },
  { id: 'surgeries', value: '2200+', label: 'Successful Surgeries', iconType: 'surgery' },
];

export const HERO_BENEFITS = [
  { id: 'minimally', label: 'Minimally Invasive\nSurgery (Keyhole)' },
  { id: 'recovery', label: 'Faster\nRecovery' },
  { id: 'incisions', label: 'Smaller\nIncisions' },
  { id: 'discomfort', label: 'Less\nDiscomfort' },
  { id: 'care', label: 'Personalized\nPatient Care' },
];

export const ABOUT_DATA = {
  credentials: [
    'MBBS, Ms - General Surgery',
    'FMAS (MUHS) (Fellowship in Minimal Access Surgery)',
    'FALS (Fellowship In Advanced Laparoscopic Surgery) In Upper GI & Hernia',
    'FIAGES (Fellowship of Indian Association Gastrointestinal Endo Surgeons)',
    'Consultant General & Laparoscopic Surgeon',
    'Proctologist & Colorectal Surgeon',
  ],
  bioParagraphs: [
    'Dr. Renu Pimpale is a highly skilled and accomplished surgeon specializing in general surgery and minimal access procedures. With a solid educational background, including an MS in General Surgery from NKP Salve Medical College and Lata Mangeshkar Hospital, Nagpur, and additional fellowships in Minimal Access Surgery and Gastrointestinal Endo Surgeons, Dr. Pimpale brings a wealth of knowledge and expertise to her practice.',
    'Over the years, she has honed her skills through extensive hands-on experience, having worked in various capacities in esteemed institutions such as Galaxy CARE Hospital in Pune and Symbiosis Medical College for Women in Pune.',
    'Throughout her career, Dr. Pimpale has demonstrated a commitment to excellence in patient care and surgical innovation. She has independently performed a wide range of laparoscopic and open surgical procedures, including cholecystectomy, appendicectomy, hernia repair, and thyroidectomy, among others. Her dedication to advancing surgical techniques is evident through her participation in workshops, presentations at national conferences, and ongoing pursuit of further skills development in areas such as abdominal wall reconstruction and endoscopic procedures.',
    'As an independent consultant at Ruby Hall Clinic Hinjawadi, Dr. Pimpale continues to provide comprehensive care to her patients while striving for excellence in surgical practice and patient outcomes.',
  ],
  qualifications: [
    {
      degree: 'FMAS',
      institution: 'Galaxy Care Laparoscopy Institute, Erandwane, Pune.',
    },
    {
      degree: 'MS General Surgery',
      institution:
        'NKP Salve Medical College and Lata Mangeshkar Hospital, Hingna, Nagpur, Maharashtra.',
    },
    {
      degree: 'MBBS',
      institution:
        'MIMER Medical College & Dr. Bhausaheb Sardesai General Hospital Pune, Maharashtra.',
    },
  ],
  thesis: 'Cholelithiasis: Causative Factors, Clinical Manifestations and Its Management',
  publications: [
    {
      authors: 'Renu Pimpale, Pradeep Katakwar, Murtaza Akhtar',
      title: '“Cholelithiasis Causative Factors, Clinical Manifestations and Management”',
      journal: 'International Surgery Journal. Pimpale R et al. Int Surg J. 2019 Jun; 6(6):2133-2138',
    },
    {
      authors: 'Dattatraya Gopalghare, Renu Pimpale, Pranali Ghuge, Patit Paban Panigrahi',
      title:
        '“Role of Body Mass Index and Antenatal Care in Mode of Delivery, Birth Weight and Haemoglobin at Term”',
      journal:
        'Journal of Evolution of Medical and Dental Sciences 2014; Vol. 3, Issue 46, September 22; Page: 11170-11176, DOI: 10.14260/jemds/2014/3457',
    },
  ],
  presentations: [
    {
      type: 'Poster Presentation',
      title: 'An isolated hydatidosis of Kidney: A case report.',
      event: 'MASICON 2018, Mumbai, 25th - 28th January 2018.',
    },
    {
      type: 'Paper Presentation',
      title: 'Cholelithiasis: Causative factors, clinical manifestations and management.',
      event: 'ASICON 2018, Chennai, 26th - 30th December 2018.',
      award: '3rd Prize',
    },
    {
      type: 'Case Presentation',
      title: 'Scope course – February 2019 in RML Hospital, New Delhi.',
      event: '7th - 10th February, 2019.',
      award: '3rd Prize',
    },
    {
      type: 'Research Honour',
      title: 'MUHS Research Studentship (2011-12)',
      event: 'Maharashtra University of Health Sciences',
    },
  ],
  workshops: [
    'AWR DEEP IMPACT 2023 in Hotel Vivanta, Delhi',
    'Workshop and CME of International College of Surgeons – West Zone Conference, December 16-17, 2017 at CARE Hospital and Hotel Centre Point, Nagpur.',
    'Workshop at MASICON on 26th January 2018',
    'Suture Practicum at Johnson and Johnson Institute, Mumbai, 19th - 20th April, 2018.',
    'Hands on Workshop on Basic Surgical Skills on 17th August 2018 at B.J. Medical College, Ahmedabad.',
    'ASI Regional Refresher Course, 17th - 19th August 2018 at B.J. Medical College, Ahmedabad.',
    'Surgery Updates 2018 at Maulana Azad Medical College, New Delhi, 24th - 29th September 2018.',
  ],
};

export const HOSPITAL_ATTACHMENTS = [
  {
    name: 'Ruby Hall Clinic, Hinjawadi',
    address:
      'Rajeev Gandhi Infotech Park, MIDC Phase No 1, Plot No P-33, Hinjawadi, Pune – 411057 Maharashtra.',
    area: 'Hinjawadi, Pune',
  },
  {
    name: 'Jupiter Hospital, Baner',
    address:
      'Near Bharatratna Dr Babasaheb Ambedkar Bridge, Prathamesh Park, Baner, Pune, Maharashtra 411045.',
    area: 'Baner, Pune',
  },
  {
    name: 'Manipal Hospital, Baner',
    address:
      'Survey No 111/11/1, Veerbhadra Nagar Rd, Baner - Mahalunge Rd, Baner, Pune, Maharashtra 411045.',
    area: 'Baner, Pune',
  },
  {
    name: 'Vencer Hospital, Wakad',
    address:
      'Savitribai Phule Udyan Chowk, Wakad - Bhosari BRTS Rd, opposite Gyanjyoti, near Jagtap Dairy, Madhuban Colony, Pimple Nilakh, Pune, Maharashtra 411027.',
    area: 'Wakad / Pimple Nilakh, Pune',
  },
  {
    name: 'Sanjivani Vitalife Hospital',
    address:
      'B241, 2/1, New DP Rd, Shambhu Vihar Society, Ward No. 8, Aundh, Pune, Maharashtra 411007.',
    area: 'Aundh, Pune',
  },
];

export const CONSULTING_PLACES = [
  {
    name: 'Kaiyro Clinic, Baner',
    address:
      '302, Westlink, Tamhane Chowk, Aundh - Baner Link Rd, near Kapil Malhar, next to Cafe Buddy’s Espresso, Baner, Pune, Maharashtra 411045.',
    area: 'Baner, Pune',
  },
  {
    name: "Dr. Aniruddha's Advance Ortho & Polyclinic",
    address:
      'Office No 103, Viva Icon, Wing A, Opposite to Xion Mall, Hinjawadi Main Road, Hinjawadi, Pimpri Chinchwad, Pune 411057.',
    area: 'Hinjawadi, Pune',
  },
  {
    name: 'Vitalife Clinic, Wakad',
    address:
      'Nisarg Tulip, Renuka Akruti, 1 & 2, Datta Mandir Rd, near Dange Chowk Road, Shankar Kalat Nagar, Wakad, Pimpri-Chinchwad, Maharashtra 411057.',
    area: 'Wakad, Pimpri-Chinchwad',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'TADEPALLI SASIDHAR',
    rating: 5,
    quote: 'Doctor understand and listen to us patiently. Solved my problem till end.',
  },
  {
    id: 2,
    name: 'Raj Kumar Vishwakarma',
    rating: 5,
    quote:
      "Dr. Renu Pimpale's expertise and care during my laparoscopic surgery were exceptional. Her skillful hands and compassionate approach made me feel at ease throughout the entire process. I am grateful for her dedication to providing the highest quality of care, and I highly recommend her to anyone in need of surgical treatment.",
  },
  {
    id: 3,
    name: 'Chhaya Pattan',
    rating: 5,
    quote:
      "She attended to my mom in law's treatment very promptly. She suggested good course of action and is very good at convincing patients. She was very particular of her follow ups. My mom in law liked her very much and followed her advice sincerely. She is one of the best surgeons we have ever met.",
  },
  {
    id: 4,
    name: 'Hira Agrawal',
    rating: 5,
    quote:
      'She is a unique, responsible, fantastic balanced young doctor. She is very caring and considers the emotions of her patient’s family as well, taking extra time off to listen, understand and explain the condition and situation of the patient. She has treated my father so well undertaking all the risk with full responsibility and saved his life.',
  },
  {
    id: 5,
    name: 'Madhuri Karjol',
    rating: 5,
    quote:
      'Dr Renu Pimpale mam has very calm, good & polite nature, gives enough time to check & treat patient. Does correct diagnosis of the patient & gives minimum medicines & maximum mental support to patient. She always gives best and perfect diagnosis. I am very satisfied with her treatment.',
  },
  {
    id: 6,
    name: 'Sanket Kalambe',
    rating: 5,
    quote:
      'First time experience with Dr. Renu Mam was very good. She is a good hernia surgeon in Hinjewadi.',
  },
  {
    id: 7,
    name: 'shivshankar shejwal',
    rating: 5,
    quote:
      'We went for a boil condition developed. Mam helped us getting proper treatment and follow up. Thank you Mam.',
  },
  {
    id: 8,
    name: 'Pratik Joshi',
    rating: 5,
    quote: 'Best Laser piles Surgeon and Laparoscopy Surgeon in and around Hinjewadi!',
  },
];
