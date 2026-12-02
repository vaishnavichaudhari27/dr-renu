/**
 * All 15 Conditions, 11 Procedures, and 4 Anorectal Surgeries
 * with authentic medical content and URL slugs from https://drrenusurgeon.com/
 */

export const CONDITIONS_LIST = [
  {
    slug: 'acute-pain-abdomen',
    path: '/services/acute-pain-abdomen',
    title: 'Acute Pain in Abdomen',
    homeTitle: 'Acute Pain\nin Abdomen',
    image: '/renu-assets/cond-acute-pain.png',
    featuredHome: true,
    summary:
      'Sudden and severe abdominal pain originating from abdominal organs that requires prompt clinical evaluation and accurate diagnosis.',
    causes: [
      'Gastrointestinal issues such as gastritis, gastroenteritis, peptic ulcers, gallstones, pancreatitis, and appendicitis.',
      'Gynecological conditions including ovarian cysts, ectopic pregnancy, or pelvic inflammatory disease (PID).',
      'Urinary tract problems such as kidney stones and urinary tract infections (UTIs).',
      'Digestive disorders including inflammatory bowel disease (IBD), intestinal obstruction, or perforation.',
    ],
    symptoms: [
      'Sudden, sharp, or cramping abdominal pain',
      'Nausea, vomiting, or loss of appetite',
      'Abdominal tenderness, bloating, or guarding',
      'Fever or changes in bowel habits',
    ],
    approach:
      'Prompt diagnostic workup including physical examination, ultrasound/imaging, and laboratory tests to identify the root cause and initiate targeted medical or minimally invasive surgical care.',
    relatedProcedures: ['laparoscopic-appendicectomy', 'laparoscopic-cholecystectomy', 'endoscopy'],
  },
  {
    slug: 'gastritis-acid-reflux-acidity',
    path: '/services/gastritis-acid-reflux-acidity',
    title: 'Gastritis / Acidity / Acid Reflux',
    homeTitle: 'Gastritis /\nAcidity',
    image: '/renu-assets/cond-gastritis.png',
    featuredHome: true,
    summary:
      'Comprehensive evaluation and long-term management of stomach lining inflammation (gastritis), acid reflux (GERD), and chronic acidity.',
    causes: [
      'Helicobacter pylori bacterial infection or prolonged NSAID painkiller usage.',
      'Stomach acid flowing back into the esophagus due to hiatal hernia or weakened esophageal sphincter.',
      'Irregular meal timings, spicy or acidic foods, stress, smoking, and alcohol.',
    ],
    symptoms: [
      'Burning sensation in the chest (heartburn) or upper abdomen',
      'Sour regurgitation and bloating after meals',
      'Nausea, indigestion, or early satiety',
      'Throat irritation or chest discomfort',
    ],
    approach:
      'Targeted dietary guidance, medical acid-suppression therapy, diagnostic upper GI endoscopy when indicated, and laparoscopic fundoplication for refractory GERD.',
    relatedProcedures: ['endoscopy', 'laparoscopic-fundoplication'],
  },
  {
    slug: 'gallstones',
    path: '/services/gallstones',
    title: 'Gallstones',
    homeTitle: 'Gallstones',
    image: '/renu-assets/cond-gallstones.png',
    featuredHome: true,
    summary:
      'Hardened deposits of digestive bile inside the gallbladder that can cause biliary colic, inflammation, or bile duct obstruction.',
    causes: [
      'Cholesterol or bilirubin imbalance in bile stored inside the gallbladder.',
      'Genetic predisposition, obesity, rapid weight loss, or high-cholesterol/low-fiber diets.',
      'Higher prevalence in women, pregnancy, hormonal therapy, diabetes, and increasing age.',
    ],
    symptoms: [
      'Sudden, sharp pain in the upper right or center of the abdomen',
      'Pain radiating to the back or right shoulder blade',
      'Nausea, vomiting, or indigestion after fatty meals',
      'Fever or jaundice if bile ducts become blocked',
    ],
    approach:
      'Laparoscopic cholecystectomy (keyhole gallbladder removal) is the gold-standard definitive treatment for symptomatic gallstones, offering minimal incisions and rapid recovery.',
    relatedProcedures: ['laparoscopic-cholecystectomy', 'laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'appendicitis',
    path: '/services/appendicitis',
    title: 'Appendicitis',
    homeTitle: 'Appendicitis',
    image: '/renu-assets/cond-appendicitis.png',
    featuredHome: true,
    summary:
      'Acute inflammation of the appendix requiring timely surgical diagnosis and removal to prevent rupture and peritonitis.',
    causes: [
      'Obstruction of the appendiceal opening by hardened stool (fecalith), swollen lymphoid tissue, or infection.',
      'Bacterial proliferation leading to swelling, reduced blood flow, and inflammation.',
    ],
    symptoms: [
      'Pain starting near the navel and shifting to the lower right abdomen',
      'Pain worsening with coughing, walking, or sudden movement',
      'Low-grade fever, nausea, vomiting, and loss of appetite',
    ],
    approach:
      'Early surgical intervention via laparoscopic appendicectomy removes the inflamed appendix through tiny keyhole incisions with minimal postoperative pain and short hospital stay.',
    relatedProcedures: ['laparoscopic-appendicectomy', 'laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'hernia',
    path: '/services/hernia',
    title: 'Hernia',
    homeTitle: 'Hernia',
    image: '/renu-assets/cond-hernia.png',
    featuredHome: true,
    summary:
      'Protrusion of an internal organ or tissue through a weak spot in the abdominal wall or groin muscle requiring surgical repair.',
    causes: [
      'Natural muscle weakness combined with increased intra-abdominal pressure.',
      'Heavy lifting, chronic coughing, persistent constipation/straining, or prior surgical incisions.',
      'Includes inguinal, umbilical, incisional, femoral, and hiatal hernias.',
    ],
    symptoms: [
      'Noticeable bulge in the abdomen or groin that increases on coughing or standing',
      'Pain, aching, or dragging sensation in the groin or abdominal wall',
      'Urgent severe pain or irreducible lump if strangulation occurs',
    ],
    approach:
      'Minimally invasive laparoscopic hernia repair reinforces the weakened abdominal wall with surgical mesh through tiny incisions for faster recovery and lower recurrence.',
    relatedProcedures: ['laparoscopic-hernia-treatment', 'laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'breast-lumps',
    path: '/services/breast-lumps',
    title: 'Breast Lumps',
    homeTitle: 'Breast\nLumps',
    image: '/renu-assets/cond-breast-lumps.png',
    featuredHome: true,
    summary:
      'Expert, sensitive evaluation of benign and suspicious breast lumps with accurate clinical, imaging, and tissue diagnosis.',
    causes: [
      'Benign conditions such as fibroadenomas, breast cysts, fibrocystic changes, or mastitis.',
      'Hormonal fluctuations or trauma (fat necrosis).',
      'Malignant breast lesions requiring early oncologic surgical evaluation.',
    ],
    symptoms: [
      'Distinct, palpable lump or thickening in the breast or underarm',
      'Localized breast pain, tenderness, or size changes',
      'Skin dimpling, redness, or nipple discharge',
    ],
    approach:
      'Triple assessment combining clinical examination by a female surgeon, ultrasound/mammography, and FNAC/core biopsy for clear diagnosis and tailored surgical management.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'cancer',
    path: '/services/cancer',
    title: 'Cancer',
    image: '/renu-assets/video-laparoscopy.png',
    featuredHome: false,
    summary:
      'Diagnostic evaluation and surgical oncology support for gastrointestinal, colorectal, breast, and thyroid malignancies.',
    causes: [
      'Genetic susceptibility, chronic inflammation, lifestyle factors, and environmental exposures.',
      'Long-standing untreated polyps or chronic tissue irritation.',
    ],
    symptoms: [
      'Unexplained weight loss, persistent fatigue, or loss of appetite',
      'Non-healing lumps, rectal bleeding, or persistent bowel habit changes',
      'Chronic abdominal discomfort or difficulty swallowing',
    ],
    approach:
      'Timely diagnostic endoscopy, colonoscopy, biopsy, and minimally invasive surgical resection (such as laparoscopic hemicolectomy) coordinated with multidisciplinary care.',
    relatedProcedures: ['laparoscopic-hemicolectomy', 'colonoscopy', 'endoscopy'],
  },
  {
    slug: 'diabetic-foot',
    path: '/services/diabetic-foot',
    title: 'Diabetic Foot',
    image: '/renu-assets/cond-diabetic-foot.jpg',
    featuredHome: false,
    summary:
      'Specialized surgical wound care and infection control for diabetic foot ulcers, neuropathy, and vascular complications.',
    causes: [
      'Peripheral neuropathy causing loss of protective sensation in the feet.',
      'Poor blood circulation (vascular disease) impairing wound healing and infection defense.',
      'Foot deformities or high-pressure friction points leading to ulcers.',
    ],
    symptoms: [
      'Numbness, tingling, or reduced pain sensation in the feet',
      'Slow-healing foot ulcers, blisters, or skin discoloration',
      'Swelling, warmth, or foul-smelling discharge indicating infection',
    ],
    approach:
      'Prompt debridement, targeted infection management, off-loading guidance, and regular surgical follow-up to preserve limb health and prevent severe complications.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'hydrocele',
    path: '/services/hydrocele',
    title: 'Hydrocele',
    image: '/renu-assets/cond-hernia.png',
    featuredHome: false,
    summary:
      'Fluid accumulation in the sac surrounding the testicle causing painless or uncomfortable scrotal swelling.',
    causes: [
      'Persistent patent processus vaginalis in infants.',
      'Scrotal inflammation, infection, or minor trauma in adults.',
    ],
    symptoms: [
      'Smooth, painless swelling on one or both sides of the scrotum',
      'Feeling of heaviness or fullness in the groin/scrotal region',
    ],
    approach:
      'Clinical and ultrasound confirmation followed by definitive daycare surgical repair (hydrocelectomy) when symptomatic or persistent.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'ulcers',
    path: '/services/ulcers',
    title: 'Ulcers',
    image: '/renu-assets/cond-gastritis.png',
    featuredHome: false,
    summary:
      'Evaluation and treatment of peptic (stomach/duodenal) ulcers as well as chronic non-healing skin or mucosal ulcers.',
    causes: [
      'H. pylori bacterial infection and frequent NSAID usage (for peptic ulcers).',
      'Excess stomach acid, smoking, and alcohol irritation.',
      'Venous insufficiency, diabetes, or pressure injury (for skin ulcers).',
    ],
    symptoms: [
      'Burning stomach pain between meals or at night',
      'Bloating, nausea, or dark stools in bleeding peptic ulcers',
      'Open, slow-healing skin sores',
    ],
    approach:
      'Endoscopic evaluation for GI ulcers, targeted medical eradication therapy, and structured surgical dressing/debridement for external ulcers.',
    relatedProcedures: ['endoscopy'],
  },
  {
    slug: 'nail-infections',
    path: '/services/nail-infections',
    title: 'Nail Infections',
    image: '/renu-assets/cond-diabetic-foot.jpg',
    featuredHome: false,
    summary:
      'Treatment for painful ingrown toenails, paronychia, and persistent fungal or bacterial nail bed infections.',
    causes: [
      'Fungal overgrowth in warm, moist footwear environments.',
      'Ingrown nail edges piercing surrounding skin, tight shoes, or repetitive nail trauma.',
    ],
    symptoms: [
      'Redness, throbbing pain, and swelling around the nail fold',
      'Thickened, brittle, or discolored nail plate',
      'Pus discharge in acute bacterial paronychia',
    ],
    approach:
      'Targeted antifungal/antibiotic care and minor outpatient nail surgical procedures (partial nail avulsion/matrixectomy) for recurrent ingrown nails.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'lipoma',
    path: '/services/lipoma',
    title: 'Lipoma',
    image: '/renu-assets/cond-lipoma.jpg',
    featuredHome: false,
    summary:
      'Safe minor surgical excision of benign fatty tissue lumps beneath the skin with minimal scarring.',
    causes: [
      'Slow-growing benign proliferation of mature fat cells under the skin.',
      'Often familial or idiopathic; can occur on the neck, shoulders, back, or arms.',
    ],
    symptoms: [
      'Soft, rubbery, movable lump just beneath the skin',
      'Usually painless unless pressing on nearby nerves or growing large',
    ],
    approach:
      'Clinical assessment and simple outpatient surgical excision under local anesthesia for complete removal and cosmetic comfort.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'sebaceous-cyst',
    path: '/services/sebaceous-cyst',
    title: 'Sebaceous Cyst',
    image: '/renu-assets/cond-lipoma.jpg',
    featuredHome: false,
    summary:
      'Complete surgical removal of slow-growing subdermal cysts to prevent recurrent infection and inflammation.',
    causes: [
      'Blocked sebaceous gland or hair follicle trapping keratin and sebum beneath the skin.',
    ],
    symptoms: [
      'Smooth, dome-shaped lump under the skin, often with a tiny central punctum',
      'Redness, warmth, tenderness, or foul discharge if secondarily infected',
    ],
    approach:
      'Complete excision of the cyst along with its capsule wall to prevent recurrence, performed cleanly under local anesthesia.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'kidney-stones',
    path: '/services/kidney-stones',
    title: 'Kidney Stones',
    image: '/renu-assets/cond-kidney-stones.jpg',
    featuredHome: false,
    summary:
      'Clinical evaluation and guidance for acute renal colic and mineral crystal deposits in the urinary tract.',
    causes: [
      'Insufficient hydration leading to concentrated urine.',
      'High-oxalate or high-sodium diets, metabolic factors, and genetic predisposition.',
    ],
    symptoms: [
      'Severe, wave-like pain in the back, flank, lower abdomen, or groin',
      'Blood in urine, burning urination, or frequent urge to urinate',
      'Nausea, vomiting, or fever if infection is present',
    ],
    approach:
      'Accurate imaging to distinguish renal colic from other causes of acute abdominal pain, pain control, hydration guidance, and urological care coordination.',
    relatedProcedures: ['laparoscopic-surgeon-in-pune'],
  },
  {
    slug: 'acute-colitis',
    path: '/services/acute-colitis',
    title: 'Acute Colitis',
    image: '/renu-assets/proc-hemicolectomy.png',
    featuredHome: false,
    summary:
      'Diagnosis and management of sudden colon inflammation causing cramping, diarrhea, and rectal bleeding.',
    causes: [
      'Bacterial, viral, or parasitic gastrointestinal infections.',
      'Inflammatory bowel disease (Crohn’s disease or ulcerative colitis) flare-ups.',
      'Ischemic colitis or medication-induced mucosal irritation.',
    ],
    symptoms: [
      'Lower abdominal cramping and tenderness',
      'Frequent watery or bloody diarrhea with mucus',
      'Urgency to pass stool and fatigue',
    ],
    approach:
      'Targeted stool and blood investigations, colonoscopy evaluation when needed, and medical or surgical care for severe complications.',
    relatedProcedures: ['colonoscopy', 'laparoscopic-hemicolectomy'],
  },
];

export const PROCEDURES_LIST = [
  {
    slug: 'laparoscopic-surgeon-in-pune',
    path: '/services/laparoscopic-surgeon-in-pune',
    title: 'Laparoscopic Surgeon in Pune',
    image: '/renu-assets/hero-ot-bg.png',
    featuredHome: false,
    summary:
      'Comprehensive minimally invasive general, GI, hernia, and colorectal surgery led by Dr. Renu Pimpale (MBBS, MS, FMAS, FIAGES) in Pune.',
    process: [
      'Detailed clinical consultation, review of imaging/labs, and transparent surgical counseling.',
      'Minimally invasive keyhole surgery using high-definition laparoscopic camera and precision instruments.',
      'Structured postoperative follow-up for fast return to normal routine.',
    ],
    benefits: [
      'Smaller keyhole incisions with minimal scarring',
      'Reduced postoperative pain and blood loss',
      'Shorter hospital stay and faster recovery',
    ],
    relatedConditions: ['gallstones', 'appendicitis', 'hernia'],
  },
  {
    slug: 'laparoscopic-cholecystectomy',
    path: '/services/laparoscopic-cholecystectomy',
    title: 'Laparoscopic Cholecystectomy',
    homeTitle: 'Laparoscopic\nCholecystectomy',
    image: '/renu-assets/proc-cholecystectomy.png',
    featuredHome: true,
    summary:
      'Advanced minimally invasive surgical removal of the gallbladder for symptomatic gallstones and cholecystitis.',
    process: [
      'Preoperative ultrasound and fitness evaluation.',
      '3–4 tiny keyhole ports allow safe clipping and removal of the gallbladder under HD visualization.',
      'Most patients walk the same evening and discharge within 24–48 hours.',
    ],
    benefits: [
      'Eliminates recurrent gallstone pain and biliary complications',
      'Minimal abdominal wall trauma and tiny cosmetic scars',
      'Rapid return to normal diet and daily activities',
    ],
    relatedConditions: ['gallstones', 'acute-pain-abdomen'],
  },
  {
    slug: 'laparoscopic-appendicectomy',
    path: '/services/laparoscopic-appendicectomy',
    title: 'Laparoscopic Appendicectomy',
    homeTitle: 'Laparoscopic\nAppendicectomy',
    image: '/renu-assets/proc-appendicectomy.png',
    featuredHome: true,
    summary:
      'Minimally invasive keyhole removal of an inflamed appendix to treat acute appendicitis safely and swiftly.',
    process: [
      'Prompt clinical and ultrasound/CT confirmation of appendicitis.',
      'Laparoscopic exploration and safe removal of the inflamed appendix through small ports.',
      'Early mobilization and quick recovery with low wound infection risk.',
    ],
    benefits: [
      'Lower risk of wound infection compared to open surgery',
      'Reduced postoperative discomfort',
      'Shorter hospital stay and quicker return to school or work',
    ],
    relatedConditions: ['appendicitis', 'acute-pain-abdomen'],
  },
  {
    slug: 'laparoscopic-hernia-treatment',
    path: '/services/laparoscopic-hernia-treatment',
    title: 'Laparoscopic Hernia Treatment',
    homeTitle: 'Laparoscopic\nHernia\nTreatment',
    image: '/renu-assets/proc-hernia.png',
    featuredHome: true,
    summary:
      'Modern keyhole hernia repair (TAPP/TEP/IPOM) reinforcing abdominal wall defects with biocompatible surgical mesh.',
    process: [
      'Evaluation of hernia type (inguinal, umbilical, incisional, or ventral).',
      'Laparoscopic reduction of herniated tissue and tension-free mesh placement from inside the abdominal wall.',
      'Guided recovery for lasting strength and minimal recurrence.',
    ],
    benefits: [
      'Tension-free repair with lower recurrence rates',
      'Bilateral hernias can be repaired through the same tiny incisions',
      'Faster return to daily movement',
    ],
    relatedConditions: ['hernia'],
  },
  {
    slug: 'laparoscopic-fundoplication',
    path: '/services/laparoscopic-fundoplication',
    title: 'Laparoscopic Fundoplication',
    homeTitle: 'Laparoscopic\nFundoplication',
    image: '/renu-assets/proc-fundoplication.png',
    featuredHome: true,
    summary:
      'Minimally invasive anti-reflux surgery creating a natural valve at the lower esophagus for chronic GERD and hiatal hernia.',
    process: [
      'Preoperative upper GI endoscopy and reflux assessment.',
      'Laparoscopic wrapping of the upper stomach (fundus) around the lower esophagus to prevent acid backflow.',
      'Gradual transition from soft diet to normal meals with lasting reflux relief.',
    ],
    benefits: [
      'Long-term relief from chronic heartburn and acid regurgitation',
      'Reduces dependence on lifelong antacid medications',
      'Minimally invasive keyhole approach',
    ],
    relatedConditions: ['gastritis-acid-reflux-acidity', 'hernia'],
  },
  {
    slug: 'laparoscopic-splenectomy',
    path: '/services/laparoscopic-splenectomy',
    title: 'Laparoscopic Splenectomy',
    homeTitle: 'Laparoscopic\nSplenectomy',
    image: '/renu-assets/proc-splenectomy.png',
    featuredHome: true,
    summary:
      'Minimally invasive spleen removal performed for hematological disorders, splenomegaly, or splenic cysts.',
    process: [
      'Preoperative hematology coordination and required vaccinations.',
      'Precision laparoscopic vascular control and spleen removal.',
      'Careful postoperative monitoring and long-term preventive guidance.',
    ],
    benefits: [
      'Avoids large upper abdominal open incision',
      'Reduced blood loss and shorter recovery',
    ],
    relatedConditions: ['acute-pain-abdomen'],
  },
  {
    slug: 'laparoscopic-hemicolectomy',
    path: '/services/laparoscopic-hemicolectomy',
    title: 'Laparoscopic Hemicolectomy',
    homeTitle: 'Laparoscopic\nHemicolectomy',
    image: '/renu-assets/proc-hemicolectomy.png',
    featuredHome: true,
    summary:
      'Minimally invasive colon resection to remove diseased colon segments in colorectal cancer, polyps, or severe diverticulitis.',
    process: [
      'Colonoscopy, biopsy, and staging evaluation.',
      'Laparoscopic resection of the affected colon segment and reconnection (anastomosis) of healthy bowel.',
      'Structured ERAS postoperative recovery protocol.',
    ],
    benefits: [
      'Smaller incisions and faster return of bowel function',
      'Shorter hospital stay and reduced postoperative pain',
    ],
    relatedConditions: ['cancer', 'acute-colitis'],
  },
  {
    slug: 'endoscopic-thyroidectomy-open-thyroidectomy',
    path: '/services/endoscopic-thyroidectomy-open-thyroidectomy',
    title: 'Endoscopic Thyroidectomy / Open Thyroidectomy',
    image: '/renu-assets/proc-thyroidectomy.jpg',
    featuredHome: false,
    summary:
      'Precision surgical removal of partial or total thyroid gland for thyroid nodules, goiter, hyperthyroidism, or thyroid cancer.',
    process: [
      'Thyroid function tests, neck ultrasound, and FNAC evaluation.',
      'Selection of endoscopic minimal-scar approach or traditional open thyroidectomy based on clinical findings.',
      'Careful nerve and parathyroid preservation during surgery.',
    ],
    benefits: [
      'Endoscopic option offers minimal visible neck scarring',
      'Safe, thorough removal of symptomatic or suspicious thyroid nodules',
    ],
    relatedConditions: ['cancer'],
  },
  {
    slug: 'laser-piles-treatment',
    path: '/services/laser-piles-treatment',
    title: 'Laser Piles Treatment',
    image: '/renu-assets/anorectal-piles.jpg',
    featuredHome: false,
    summary:
      'Advanced, virtually painless laser hemorrhoidoplasty delivering precision healing, reduced bleeding, and rapid recovery.',
    process: [
      'Gentle proctological evaluation to grade hemorrhoids.',
      'Targeted laser energy shrinks swollen hemorrhoidal cushions without cutting or stitches.',
      'Daycare procedure allowing quick return to normal routine.',
    ],
    benefits: [
      'Precision healing with minimal tissue trauma',
      'Reduced risk of bleeding and infection',
      'Speedy recovery and minimal postoperative discomfort',
    ],
    relatedConditions: ['hemorrhoids-piles', 'anal-fissure'],
  },
  {
    slug: 'endoscopy',
    path: '/services/endoscopy',
    title: 'Endoscopy Service',
    image: '/renu-assets/proc-endoscopy.jpg',
    featuredHome: false,
    summary:
      'Outpatient upper GI diagnostic endoscopy using a thin flexible camera to inspect the esophagus, stomach, and duodenum.',
    process: [
      'Simple fasting preparation prior to the procedure.',
      'Gentle passage of a flexible HD endoscope to visualize mucosal lining and obtain biopsies if needed.',
      'Quick outpatient recovery with immediate diagnostic clarity.',
    ],
    benefits: [
      'Accurate diagnosis of ulcers, gastritis, reflux, and blockages',
      'Quick, minimally invasive outpatient procedure',
    ],
    relatedConditions: ['gastritis-acid-reflux-acidity', 'ulcers'],
  },
  {
    slug: 'colonoscopy',
    path: '/services/colonoscopy',
    title: 'Colonoscopy Service',
    image: '/renu-assets/proc-hemicolectomy.png',
    featuredHome: false,
    summary:
      'Specialized lower GI endoscopic examination of the colon and rectum for polyps, bleeding, colitis, and colorectal screening.',
    process: [
      'Bowel preparation instructions provided before the test.',
      'Performed comfortably under sedation (30–60 minutes) with ability to remove polyps or take biopsies.',
      'Resume normal activities by the following day.',
    ],
    benefits: [
      'Gold-standard screening for colorectal cancer and polyps',
      'Simultaneous biopsy and polyp removal capability',
    ],
    relatedConditions: ['acute-colitis', 'cancer'],
  },
];

export const ANORECTAL_LIST = [
  {
    slug: 'hemorrhoids-piles',
    path: '/services/hemorrhoids-piles',
    title: 'Hemorrhoids / Piles',
    image: '/renu-assets/anorectal-piles.jpg',
    summary:
      'Swollen veins in the rectum and anal canal causing painless bleeding, itching, or prolapse — treated effectively with Laser Piles Therapy.',
    causes: [
      'Straining during bowel movements, chronic constipation, or chronic diarrhea.',
      'Prolonged sitting, sedentary lifestyle, low-fiber diet, obesity, and pregnancy.',
    ],
    symptoms: [
      'Bright red rectal bleeding during bowel movements',
      'Itching, irritation, swelling, or lumps around the anus',
      'Pain or mucus discharge in thrombosed or prolapsed piles',
    ],
    treatment:
      'Early grades respond well to high-fiber diet, hydration, and medication. Advanced piles are treated cleanly with minimally invasive Laser Piles Treatment for rapid, comfortable healing.',
    relatedProcedure: 'laser-piles-treatment',
  },
  {
    slug: 'anal-fissure',
    path: '/services/anal-fissure',
    title: 'Anal Fissure',
    image: '/renu-assets/proc-hemicolectomy.png',
    summary:
      'Small painful tear in the lining of the anal canal causing sharp pain during and after bowel movements, often accompanied by bright blood.',
    causes: [
      'Passing hard or large stools due to constipation.',
      'Chronic diarrhea, increased anal sphincter spasm, or childbirth strain.',
    ],
    symptoms: [
      'Sharp, tearing pain during and after passing stool',
      'Bright red streaks of blood on stool or toilet paper',
      'Small skin tag (sentinel pile) near the tear in chronic fissures',
    ],
    treatment:
      'Acute fissures heal with stool softeners, sitz baths, and topical relaxants. Chronic fissures benefit from painless laser sphincterotomy or medical therapy.',
    relatedProcedure: 'laser-piles-treatment',
  },
  {
    slug: 'anal-fistula',
    path: '/services/anal-fistula',
    title: 'Anal Fistula',
    image: '/renu-assets/anorectal-piles.jpg',
    summary:
      'Abnormal tunnel-like tract connecting the anal canal to the outer perianal skin, usually following an unhealed anal abscess.',
    causes: [
      'Prior infection of anal glands leading to an abscess.',
      'Crohn’s disease, prior anal trauma, or chronic perianal infections.',
    ],
    symptoms: [
      'Persistent pain and swelling around the anus',
      'Recurrent discharge of pus or blood from an external skin opening',
      'Skin irritation and recurrent abscesses',
    ],
    treatment:
      'Accurate tract mapping followed by sphincter-saving surgical or laser fistula closure (FiLaC / VAAFT / fistulectomy) to prevent recurrence and protect continence.',
    relatedProcedure: 'laser-piles-treatment',
  },
  {
    slug: 'pilonidal-sinus',
    path: '/services/pilonidal-sinus',
    title: 'Pilonidal Sinus',
    image: '/renu-assets/cond-lipoma.jpg',
    summary:
      'Chronic cyst or sinus tract near the tailbone (cleft at the top of the buttocks) causing recurrent pain, swelling, and discharge.',
    causes: [
      'Ingrown hairs, prolonged sitting, friction, and deep natal cleft anatomy.',
      'Secondary bacterial infection causing painful abscess formation.',
    ],
    symptoms: [
      'Painful swelling or lump at the top of the buttock cleft',
      'Discharge of pus or blood-stained fluid with foul odor',
      'Redness and tenderness while sitting',
    ],
    treatment:
      'Laser pilonidal sinus ablation (SiLaC) or precision excision ensures thorough tract healing with minimal downtime and low recurrence.',
    relatedProcedure: 'laser-piles-treatment',
  },
];

export function findServiceByPath(path) {
  return (
    CONDITIONS_LIST.find((c) => c.path === path) ||
    PROCEDURES_LIST.find((p) => p.path === path) ||
    ANORECTAL_LIST.find((a) => a.path === path) ||
    null
  );
}
