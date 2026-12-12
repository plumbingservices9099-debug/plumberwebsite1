export type ReviewLanguage = 'en' | 'hi';
export type ReviewStyle = 'standard' | 'short' | 'detailed';

export interface ReviewChipOption {
  id: string;
  category: 'service' | 'quality';
  labelEn: string;
  labelHi: string;
  phraseEn: string;
  phraseHi: string;
}

export const GOOGLE_REVIEW_URL = 'https://g.page/r/CVp7czNyD30rEBM/review';
export const JUSTDIAL_REVIEW_URL =
  'https://www.justdial.com/Patna/Fixit-Plumber-Beur/0612PX612-X612-261124175915-R6R5_BZDET/writereview?&utm_campaign=LBQR&utm_medium=referral&utm_source=QR_Code&via=scode';
export const CHATGPT_ASSISTANT_URL = 'https://chatgpt.com/b/fixit-plumber';
export const REVIEW_PAGE_WHATSAPP_LINK = 'https://wa.me/919507611252';

export const REVIEW_CHIPS: ReviewChipOption[] = [
  {
    id: 'pipe-leakage',
    category: 'service',
    labelEn: 'Pipe Leakage Repair',
    labelHi: 'पाइप लीकेज रिपेयर',
    phraseEn: 'pipe leakage repair',
    phraseHi: 'पाइप लीकेज रिपेयर',
  },
  {
    id: 'tap-mixer',
    category: 'service',
    labelEn: 'Tap & Mixer Fitting',
    labelHi: 'नल और मिक्सर फिटिंग',
    phraseEn: 'tap and mixer fitting',
    phraseHi: 'नल और मिक्सर फिटिंग',
  },
  {
    id: 'emergency-plumber',
    category: 'service',
    labelEn: 'Emergency Plumber',
    labelHi: 'इमरजेंसी प्लंबर सेवा',
    phraseEn: 'emergency plumbing support',
    phraseHi: 'इमरजेंसी प्लंबिंग सेवा',
  },
  {
    id: 'water-tank',
    category: 'service',
    labelEn: 'Water Tank Cleaning',
    labelHi: 'वॉटर टैंक सफाई',
    phraseEn: 'water tank cleaning and connection work',
    phraseHi: 'वॉटर टैंक की सफाई और कनेक्शन कार्य',
  },
  {
    id: 'bathroom-sanitary',
    category: 'service',
    labelEn: 'Bathroom & Sanitary Fitting',
    labelHi: 'बाथरूम और सैनिटरी फिटिंग',
    phraseEn: 'bathroom and sanitary fitting',
    phraseHi: 'बाथरूम और सैनिटरी फिटिंग',
  },
  {
    id: 'motor-pump',
    category: 'service',
    labelEn: 'Motor & Pump Repair',
    labelHi: 'मोटर और पंप रिपेयर',
    phraseEn: 'water motor and pump repair',
    phraseHi: 'मोटर और पंप रिपेयर',
  },
  {
    id: 'fast-ontime',
    category: 'quality',
    labelEn: 'Fast & On-Time Service',
    labelHi: 'तेज़ और समय पर सेवा',
    phraseEn: 'arrived on time and resolved the issue promptly',
    phraseHi: 'वे समय पर आए और काम तेज़ी से पूरा किया',
  },
  {
    id: 'affordable-pricing',
    category: 'quality',
    labelEn: 'Affordable & Fair Pricing',
    labelHi: 'उचित और किफायती दरें',
    phraseEn: 'kept the pricing transparent and very reasonable',
    phraseHi: 'चार्ज बिल्कुल उचित और पारदर्शी रहे',
  },
  {
    id: 'clean-neat',
    category: 'quality',
    labelEn: 'Clean & Neat Work',
    labelHi: 'साफ और व्यवस्थित काम',
    phraseEn: 'completed the work cleanly without leaving any mess',
    phraseHi: 'बिना किसी गंदगी के बहुत साफ-सुथरा काम किया',
  },
  {
    id: 'polite-trusted',
    category: 'quality',
    labelEn: 'Polite & Trusted Plumber',
    labelHi: 'विनम्र और भरोसेमंद प्लंबर',
    phraseEn: 'were polite, respectful, and very trustworthy throughout',
    phraseHi: 'उनका व्यवहार बहुत विनम्र, पेशेवर और भरोसेमंद था',
  },
];

function formatListEn(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function formatListHi(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} और ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} और ${items[items.length - 1]}`;
}

const EN_GENERAL_STANDARD = [
  'Had a great experience with FIXIT PLUMBER in Patna. Rishabh Kumar and his team handled our home plumbing work carefully and thoroughly. Truly dependable service.',
  'Very satisfied with the plumbing service from FIXIT PLUMBER. The work was done neatly, fittings were checked properly, and communication was clear from start to finish.',
  'Called FIXIT PLUMBER for household plumbing repairs in Patna and had a smooth experience. Skilled workmanship and reliable support.',
  'FIXIT PLUMBER did a very good job at our home. Everything was fixed properly with attention to detail. Happy to recommend them in Patna.',
  'Reliable and professional plumbing team in Patna. FIXIT PLUMBER understood our requirements clearly and finished the job cleanly.',
  'Booked FIXIT PLUMBER at our residence in Patna and was impressed by their punctuality and neat work. Every tap and joint was tested before wrap-up.',
  'Honest guidance and solid plumbing repair from FIXIT PLUMBER. They solved the issue cleanly without any unnecessary delay.',
  'Really appreciated how smoothly FIXIT PLUMBER handled our home plumbing work in Patna. Courteous team and lasting quality.',
  'Quick response and dependable workmanship from FIXIT PLUMBER. Everything has been working leak-free since their visit.',
  'Glad we called FIXIT PLUMBER for plumbing service at home. Fair dealing, clean execution, and trustworthy support in Patna.',
];

const EN_GENERAL_SHORT = [
  'Great plumbing service from FIXIT PLUMBER in Patna. Neat work, polite behaviour, and very reliable.',
  'Very happy with FIXIT PLUMBER. Clean plumbing work and dependable service in Patna.',
  'Prompt, honest, and skilled plumbing service by FIXIT PLUMBER. Highly recommended in Patna.',
  'Smooth experience with FIXIT PLUMBER. Everything was repaired properly and neatly.',
  'Trusted plumber in Patna. FIXIT PLUMBER handled our work professionally and on time.',
  'Fast response and clean plumbing finishing by FIXIT PLUMBER. Very satisfied!',
  'Dependable service by Rishabh Kumar at FIXIT PLUMBER. Neat, fair, and hassle-free.',
  'Excellent home plumbing support in Patna from FIXIT PLUMBER. Would gladly recommend.',
];

const EN_GENERAL_DETAILED = [
  'We recently hired FIXIT PLUMBER in Patna for plumbing work at our home and had a wonderful experience. Rishabh Kumar listened patiently to our problem, inspected the connections carefully, and completed the job with great precision. Everything works smoothly now—highly recommended.',
  'Finding a dependable plumber in Patna is not always easy, so I am glad we contacted FIXIT PLUMBER. From the first call to the final check, the team stayed clear in their communication, worked neatly around our home, and made sure there were zero leaks left behind.',
  'Excellent residential plumbing service from FIXIT PLUMBER. They checked our fittings thoroughly, explained what repair was actually required without unnecessary extras, and completed the work cleanly. Truly satisfied with their professionalism.',
  'I strongly recommend FIXIT PLUMBER for anyone looking for trustworthy plumbing help in Patna. The work was completed with quality tools and proper care, and every connection was tested before leaving.',
  'Had FIXIT PLUMBER visit our house in Patna for plumbing maintenance and repairs. They arrived right on schedule, worked cleanly around our fittings, and checked water pressure properly afterward. Very reliable service.',
  'Great overall experience with FIXIT PLUMBER. Polite behaviour, transparent charges, and careful finishing made the entire job stress-free for our family.',
];

const HI_GENERAL_STANDARD = [
  'पटना में FIXIT PLUMBER के साथ हमारा अनुभव बहुत अच्छा रहा। ऋषभ कुमार जी और उनकी टीम ने घर का प्लंबिंग काम पूरी सावधानी और सफाई से किया। बहुत भरोसेमंद सेवा।',
  'FIXIT PLUMBER की प्लंबिंग सेवा से हम पूरी तरह संतुष्ट हैं। काम बहुत साफ-सुथरा हुआ और सभी फिटिंग अच्छी तरह जांचकर ठीक की गईं।',
  'पटना में घर की प्लंबिंग रिपेयर के लिए FIXIT PLUMBER को बुलाया था। समय पर सेवा मिली और काम की गुणवत्ता बहुत बढ़िया रही।',
  'हमारे घर पर FIXIT PLUMBER ने बहुत अच्छा और टिकाऊ काम किया। हर बात साफ तरीके से समझाई और पूरा काम व्यवस्थित ढंग से पूरा किया।',
  'पटना में विश्वसनीय और अनुभवी प्लंबर सेवा। FIXIT PLUMBER ने हमारी समस्या को ध्यान से समझा और बिना किसी परेशानी के काम पूरा किया।',
  'घर के प्लंबिंग काम के लिए पटना में FIXIT PLUMBER को बुलाया था। समय की पाबंदी और साफ काम देखकर बहुत अच्छा लगा।',
  'FIXIT PLUMBER ने ईमानदारी और सही तरीके से हमारी प्लंबिंग समस्या हल की। काम खत्म होने के बाद हर पाइप व नल को जांचकर ही वे गए।',
  'पटना में घरेलू प्लंबिंग के लिए FIXIT PLUMBER एक बेहतरीन और भरोसेमंद नाम है। व्यवहार विनम्र था और काम बिल्कुल टिकाऊ हुआ।',
  'FIXIT PLUMBER से काम कराकर बहुत राहत मिली। न कोई गंदगी छोड़ी और न ही कोई अधूरा काम—पूरी संतुष्टि मिली।',
  'बहुत कुशल और जिम्मेदार प्लंबिंग टीम। पटना में FIXIT PLUMBER की सेवा जरूर लेने लायक है।',
];

const HI_GENERAL_SHORT = [
  'पटना में FIXIT PLUMBER की सेवा बहुत अच्छी है। साफ काम, विनम्र व्यवहार और समय पर मदद।',
  'FIXIT PLUMBER से काम कराकर बहुत अच्छा लगा। बढ़िया और भरोसेमंद प्लंबिंग सेवा।',
  'तेज़, ईमानदार और कुशल प्लंबिंग काम। पटना में FIXIT PLUMBER की सेवा जरूर लें।',
  'बहुत साफ-सुथरा और टिकाऊ प्लंबिंग काम। FIXIT PLUMBER की टीम से हम पूरी तरह खुश हैं।',
  'पटना में भरोसेमंद प्लंबर—FIXIT PLUMBER ने समय पर और सही तरीके से काम पूरा किया।',
  'सही रेट और बढ़िया कारीगरी। पटना में FIXIT PLUMBER का काम वाकई शानदार रहा।',
  'ऋषभ कुमार जी और FIXIT PLUMBER की सेवा समय पर और पूरी तरह भरोसेमंद रही।',
  'बिना किसी झंझट के साफ प्लंबिंग रिपेयर। FIXIT PLUMBER से हम बहुत संतुष्ट हैं।',
];

const HI_GENERAL_DETAILED = [
  'हमने हाल ही में अपने घर के प्लंबिंग काम के लिए पटना में FIXIT PLUMBER की सेवा ली और अनुभव बहुत ही शानदार रहा। ऋषभ कुमार जी ने पूरी समस्या ध्यान से देखी, हर कनेक्शन को अच्छी तरह जांचा और काम को पूरी सफाई से पूरा किया। अब सब कुछ बिल्कुल सही चल रहा है।',
  'पटना में सही और भरोसेमंद प्लंबर मिलना आसान नहीं होता, लेकिन FIXIT PLUMBER का काम देखकर बहुत संतोष हुआ। पहले कॉल से लेकर काम पूरा होने तक पूरी पारदर्शिता रही और काम खत्म होने के बाद हर पाइप व नल को जांचकर ही वे गए।',
  'FIXIT PLUMBER की आवासीय प्लंबिंग सेवा वाकई प्रशंसनीय है। उन्होंने बिना किसी अनावश्यक खर्च के सही समाधान बताया और बहुत साफ-सुथरे ढंग से सारा काम पूरा किया। मैं सभी को इनकी सेवा की सलाह दूंगा।',
  'अगर आप पटना में अनुभवी और ईमानदार प्लंबर ढूंढ रहे हैं, तो FIXIT PLUMBER एक बेहतरीन विकल्प है। उन्होंने बढ़िया कारीगरी के साथ काम किया और समय की पूरी पाबंदी रखी।',
  'हमारे घर पर प्लंबिंग रिपेयर के लिए FIXIT PLUMBER की टीम तय समय पर पहुंची। उन्होंने हर फिटिंग की ठीक से जांच की, काम को मजबूत बनाया और पूरा हिस्सा साफ रखा।',
  'FIXIT PLUMBER के साथ काम करने का अनुभव बहुत सहज रहा। उचित चार्ज, विनम्र बातचीत और टिकाऊ काम की वजह से हम फिर भी इन्हीं को बुलाएंगे।',
];

function buildEnDraft(
  services: ReviewChipOption[],
  qualities: ReviewChipOption[],
  style: ReviewStyle,
  variationIndex: number
): string {
  const safeIndex = Math.abs(Math.trunc(Number.isFinite(variationIndex) ? variationIndex : 0));
  const sList = formatListEn(services.map((s) => s.phraseEn));
  const qPhrases = qualities.map((q) => q.phraseEn);
  const qList = formatListEn(qPhrases);

  if (!sList && !qList) {
    const pool =
      style === 'short'
        ? EN_GENERAL_SHORT
        : style === 'detailed'
        ? EN_GENERAL_DETAILED
        : EN_GENERAL_STANDARD;
    return pool[safeIndex % pool.length];
  }

  if (style === 'short') {
    const templates = [
      () =>
        sList && qList
          ? `Called FIXIT PLUMBER for ${sList} in Patna—they ${qList}. Highly recommended!`
          : sList
          ? `Great experience with FIXIT PLUMBER for ${sList} in Patna. Neat and dependable work!`
          : `Very happy with FIXIT PLUMBER in Patna; they ${qList}. Truly reliable service!`,
      () =>
        sList && qList
          ? `FIXIT PLUMBER handled our ${sList} and ${qList}. Very satisfied with the result.`
          : sList
          ? `Quick and clean ${sList} by FIXIT PLUMBER in Patna. Will definitely call them again.`
          : `Trusted plumbing service in Patna—FIXIT PLUMBER ${qList}.`,
      () =>
        sList && qList
          ? `Excellent ${sList} by FIXIT PLUMBER! The team ${qList}.`
          : sList
          ? `Smooth ${sList} from FIXIT PLUMBER. Polite service and proper fitting.`
          : `Really appreciate FIXIT PLUMBER in Patna—they ${qList}.`,
      () =>
        sList && qList
          ? `Needed ${sList} at home and FIXIT PLUMBER ${qList}. Great job!`
          : sList
          ? `Dependable ${sList} by Rishabh Kumar at FIXIT PLUMBER. Clean and hassle-free.`
          : `Great service from FIXIT PLUMBER; they ${qList}. Recommended!`,
    ];
    return templates[safeIndex % templates.length]();
  }

  if (style === 'detailed') {
    const templates = [
      () =>
        sList && qList
          ? `We recently hired FIXIT PLUMBER in Patna for ${sList}, and the experience was genuinely reassuring. Rishabh Kumar inspected everything carefully before starting and ensured every joint was secure. They ${qList}. I would happily recommend their plumbing service to neighbours and friends.`
          : sList
          ? `We contacted FIXIT PLUMBER in Patna for ${sList} at our home, and they handled the job with real skill. Every connection was tested thoroughly after fitting, the area was left clean, and communication stayed clear throughout. Very dependable service.`
          : `Finding trustworthy plumbing help in Patna is much easier with FIXIT PLUMBER. During our recent service visit, they ${qList}. Everything was checked properly before wrap-up—definitely our go-to plumber going forward.`,
      () =>
        sList && qList
          ? `Very pleased with FIXIT PLUMBER's work on our ${sList}. From the initial call to the final water-flow check, the team stayed professional and ${qList}. It is rare to find such careful workmanship and clear communication in Patna.`
          : sList
          ? `Had a smooth experience booking FIXIT PLUMBER for ${sList} in Patna. They explained what needed repair in simple terms, used proper tools, and completed the installation neatly without rushing.`
          : `I strongly recommend FIXIT PLUMBER to homeowners across Patna. On our recent plumbing job, they ${qList}. The finishing was clean and every tap and pipe was tested carefully before leaving.`,
      () =>
        sList && qList
          ? `Had an urgent requirement for ${sList} and reached out to FIXIT PLUMBER in Patna. They ${qList}, and made sure the problem was fully resolved rather than just patched temporarily. Thank you for the honest and skilled service.`
          : sList
          ? `FIXIT PLUMBER did a thorough job with our ${sList}. Rishabh Kumar checked surrounding pipes as well so no small leaks were missed, leaving everything neat and working smoothly.`
          : `Extremely satisfied with FIXIT PLUMBER in Patna. The team ${qList}. Having a reliable plumber who listens carefully and checks every detail gives real peace of mind.`,
      () =>
        sList && qList
          ? `Choosing FIXIT PLUMBER for ${sList} was the right decision. Not only was the plumbing work solid and leak-free, they also ${qList}. Truly reliable residential plumbing support in Patna.`
          : sList
          ? `Thank you FIXIT PLUMBER for sorting out our ${sList} so cleanly. No follow-up issues, neat pipe alignment, and very courteous service from start to finish.`
          : `Called FIXIT PLUMBER for home plumbing repairs in Patna and had an effortless experience. They ${qList}, and tested all fittings properly before finishing up.`,
    ];
    return templates[safeIndex % templates.length]();
  }

  // Standard style (rich multi-template pool)
  const standardTemplates = [
    () =>
      sList && qList
        ? `Had a very good experience with FIXIT PLUMBER in Patna for ${sList}. They ${qList}. Everything is working smoothly now—happy to recommend them.`
        : sList
        ? `Contacted FIXIT PLUMBER in Patna for ${sList} and got reliable, neat work. Rishabh Kumar checked every connection properly before leaving.`
        : `Very satisfied with FIXIT PLUMBER in Patna. Their team ${qList}. Truly dependable residential plumbing service.`,
    () =>
      sList && qList
        ? `FIXIT PLUMBER handled our ${sList} cleanly and professionally. They ${qList}, making the entire service completely stress-free.`
        : sList
        ? `Really pleased with the ${sList} done by FIXIT PLUMBER. Good workmanship, clear communication, and zero mess left behind.`
        : `Great plumbing service from FIXIT PLUMBER! During our home visit in Patna, they ${qList}. Would definitely call them again.`,
    () =>
      sList && qList
        ? `We hired FIXIT PLUMBER for ${sList} at our home in Patna. Not only was the repair done well, they ${qList}. Highly recommended!`
        : sList
        ? `Needed help with ${sList} in Patna and called FIXIT PLUMBER. Prompt assistance, proper fitting, and trustworthy service.`
        : `Thank you to Rishabh Kumar and FIXIT PLUMBER for the excellent service—they ${qList}. Very happy with the work.`,
    () =>
      sList && qList
        ? `Great job by FIXIT PLUMBER on our ${sList}. The plumber ${qList}. One of the most reliable plumbing services in Patna.`
        : sList
        ? `Very happy with FIXIT PLUMBER for ${sList}. They took the time to inspect the issue carefully and fixed it properly.`
        : `Dependable and honest plumbing support in Patna. FIXIT PLUMBER ${qList}, and checked everything thoroughly.`,
    () =>
      sList && qList
        ? `Thank you FIXIT PLUMBER for taking care of our ${sList} so well. They ${qList}. Will gladly recommend to others in Patna.`
        : sList
        ? `Smooth and professional ${sList} service from FIXIT PLUMBER. Fair dealing and solid plumbing work.`
        : `Had a pleasant experience with FIXIT PLUMBER—they ${qList}. Everything was tested properly before they left.`,
  ];

  return standardTemplates[safeIndex % standardTemplates.length]();
}

function buildHiDraft(
  services: ReviewChipOption[],
  qualities: ReviewChipOption[],
  style: ReviewStyle,
  variationIndex: number
): string {
  const safeIndex = Math.abs(Math.trunc(Number.isFinite(variationIndex) ? variationIndex : 0));
  const sList = formatListHi(services.map((s) => s.phraseHi));
  const qList = qualities.map((q) => q.phraseHi).join(' और ');

  if (!sList && !qList) {
    const pool =
      style === 'short'
        ? HI_GENERAL_SHORT
        : style === 'detailed'
        ? HI_GENERAL_DETAILED
        : HI_GENERAL_STANDARD;
    return pool[safeIndex % pool.length];
  }

  if (style === 'short') {
    const templates = [
      () =>
        sList && qList
          ? `पटना में ${sList} के लिए FIXIT PLUMBER को बुलाया था—${qList}। बहुत बढ़िया सेवा!`
          : sList
          ? `पटना में FIXIT PLUMBER से ${sList} का काम कराया। साफ-सुथरा और भरोसेमंद काम!`
          : `FIXIT PLUMBER की सेवा बहुत अच्छी लगी—${qList}। सभी को इनकी सलाह दूंगा।`,
      () =>
        sList && qList
          ? `FIXIT PLUMBER ने हमारे घर में ${sList} का काम किया और ${qList}। पूरी तरह संतुष्ट!`
          : sList
          ? `${sList} के लिए FIXIT PLUMBER बहुत ही अच्छा विकल्प हैं। समय पर और सही काम।`
          : `पटना में भरोसेमंद प्लंबर सेवा—FIXIT PLUMBER ने काम पूरा किया और ${qList}।`,
      () =>
        sList && qList
          ? `शानदार ${sList} सेवा! FIXIT PLUMBER की टीम बहुत अच्छी है और ${qList}।`
          : sList
          ? `FIXIT PLUMBER द्वारा ${sList} का काम बिना किसी परेशानी के पूरा हुआ। धन्यवाद!`
          : `FIXIT PLUMBER से काम कराकर बहुत अच्छा लगा—${qList}।`,
    ];
    return templates[safeIndex % templates.length]();
  }

  if (style === 'detailed') {
    const templates = [
      () =>
        sList && qList
          ? `हमने हाल ही में पटना में अपने घर पर ${sList} के लिए FIXIT PLUMBER की सेवा ली। ऋषभ कुमार जी ने काम शुरू करने से पहले पूरी जांच की और हर जॉइंट को ठीक से सेट किया। खास बात यह रही कि ${qList}। मैं अपने परिचितों को भी इनकी सेवा की सलाह जरूर दूंगा।`
          : sList
          ? `पटना में अपने घर पर ${sList} के लिए हमने FIXIT PLUMBER से संपर्क किया था। उन्होंने पूरी समस्या को ध्यान से समझा, सही उपकरणों से काम पूरा किया और जाने से पहले पानी के फ्लो व लीकेज की पूरी जांच की। बहुत ही विश्वसनीय सेवा।`
          : `पटना में एक भरोसेमंद प्लंबर मिलना बड़ी राहत की बात है। FIXIT PLUMBER के साथ हमारा अनुभव बहुत अच्छा रहा क्योंकि ${qList}। पूरा काम व्यवस्थित और टिकाऊ तरीके से किया गया।`,
      () =>
        sList && qList
          ? `हमारे घर के ${sList} का काम FIXIT PLUMBER ने बहुत बेहतरीन ढंग से पूरा किया। कॉल करने से लेकर काम खत्म होने तक उनका व्यवहार बहुत अच्छा रहा और ${qList}। पटना में इतनी जिम्मेदार प्लंबिंग सेवा मिलना वाकई सराहनीय है।`
          : sList
          ? `${sList} के काम के लिए FIXIT PLUMBER का अनुभव बहुत संतोषजनक रहा। उन्होंने हर बात साफ तरीके से बताई और बिना किसी जल्दबाजी के सारा काम साफ-सुथरे ढंग से पूरा किया।`
          : `पटना के घर मालिकों के लिए FIXIT PLUMBER एक बेहद भरोसेमंद नाम है। हमारी हाल की सर्विस के दौरान ${qList}। हर फिटिंग को जांचने के बाद ही उन्होंने काम पूरा माना।`,
      () =>
        sList && qList
          ? `${sList} की जरूरत पड़ने पर हमने पटना में FIXIT PLUMBER को बुलाया। उन्होंने काम को जड़ से ठीक किया ताकि दोबारा समस्या न आए, साथ ही ${qList}। ईमानदार और कुशल काम के लिए धन्यवाद।`
          : sList
          ? `FIXIT PLUMBER ने हमारे यहां ${sList} का काम बहुत बारीकी से किया। ऋषभ कुमार जी ने आसपास की पाइप लाइन भी चेक कर दी ताकि आगे कोई छोटी लीकेज न रहे।`
          : `पटना में FIXIT PLUMBER की प्लंबिंग सेवा से हम बेहद खुश हैं। ${qList}। जो प्लंबर ध्यान से सुने और हर छोटी बात की जांच करे, उससे घर का काम काफी आसान हो जाता है।`,
    ];
    return templates[safeIndex % templates.length]();
  }

  const standardTemplates = [
    () =>
      sList && qList
        ? `पटना में ${sList} के लिए FIXIT PLUMBER के साथ हमारा अनुभव बहुत अच्छा रहा। ${qList}। अब सब कुछ बिल्कुल सही काम कर रहा है—निश्चित रूप से इनकी सिफारिश करूंगा।`
        : sList
        ? `पटना में ${sList} के लिए FIXIT PLUMBER से संपर्क किया और बहुत बढ़िया, साफ-सुथरा काम मिला। ऋषभ कुमार जी ने जाने से पहले हर कनेक्शन अच्छी तरह चेक किया।`
        : `पटना में FIXIT PLUMBER की सेवा से हम बहुत संतुष्ट हैं। ${qList}। बहुत ही भरोसेमंद प्लंबिंग टीम है।`,
    () =>
      sList && qList
        ? `FIXIT PLUMBER ने हमारे घर में ${sList} का काम बड़ी कुशलता से किया। ${qList}, जिससे पूरा काम बिना किसी झंझट के हो गया।`
        : sList
        ? `FIXIT PLUMBER द्वारा किए गए ${sList} के काम से हम बहुत खुश हैं। बढ़िया कारीगरी, साफ बातचीत और समय की पूरी पाबंदी।`
        : `FIXIT PLUMBER की ओर से बेहतरीन प्लंबिंग सेवा! पटना में हमारी सर्विस के दौरान ${qList}। जरूरत पड़ने पर हम फिर इन्हीं को बुलाएंगे।`,
    () =>
      sList && qList
        ? `हमने घर पर ${sList} के लिए FIXIT PLUMBER की मदद ली। काम बहुत मजबूत हुआ और ${qList}। बहुत बढ़िया अनुभव!`
        : sList
        ? `पटना में ${sList} के लिए FIXIT PLUMBER को बुलाया था। समय पर सहायता, सही फिटिंग और विश्वसनीय काम।`
        : `ऋषभ कुमार जी और FIXIT PLUMBER की टीम को धन्यवाद—${qList}। काम की गुणवत्ता से हम पूरी तरह खुश हैं।`,
    () =>
      sList && qList
        ? `${sList} में FIXIT PLUMBER ने बहुत अच्छा काम किया। ${qList}। पटना की सबसे भरोसेमंद प्लंबिंग सेवाओं में से एक।`
        : sList
        ? `${sList} के लिए FIXIT PLUMBER से काम कराकर बहुत संतोष मिला। उन्होंने समस्या को ध्यान से देखकर सही तरीके से ठीक किया।`
        : `पटना में ईमानदार और टिकाऊ प्लंबिंग सहायता। FIXIT PLUMBER की सेवा में ${qList}।`,
  ];

  return standardTemplates[safeIndex % standardTemplates.length]();
}

export function stripTrailingStars(text?: string | null): string {
  if (typeof text !== 'string') return '';
  return text.replace(/[\s★☆⭐]+$/gu, '').trim();
}

export function getFreshSessionVariationSeed(): number {
  const POOL_MOD = 120;
  let randomValue = Math.floor(Math.random() * POOL_MOD);

  if (typeof window !== 'undefined') {
    if (window.crypto?.getRandomValues) {
      const buf = new Uint32Array(2);
      window.crypto.getRandomValues(buf);
      randomValue = ((buf[0] ^ buf[1] ^ Date.now()) >>> 0) % POOL_MOD;
    } else {
      randomValue = Math.abs(Math.floor(Math.random() * 997 + Date.now())) % POOL_MOD;
    }

    try {
      const lastRaw = window.sessionStorage.getItem('fixit_last_review_seed');
      const lastIdx = lastRaw !== null ? Number.parseInt(lastRaw, 10) : -1;
      if (!Number.isNaN(lastIdx) && lastIdx >= 0 && (randomValue % 10 === lastIdx % 10 || randomValue === 0)) {
        randomValue = (randomValue + 3) % POOL_MOD || 1;
      }
      window.sessionStorage.setItem('fixit_last_review_seed', String(randomValue));
    } catch {
      if (randomValue === 0) randomValue = 1;
    }
  }

  return Math.max(1, randomValue);
}

export function generateReviewDraft({
  selectedChipIds,
  language,
  style,
  variationIndex,
  avoidText,
}: {
  selectedChipIds: string[];
  language: ReviewLanguage;
  style: ReviewStyle;
  variationIndex: number;
  avoidText?: string;
}): { text: string; nextIndex: number } {
  const selectedSet = new Set(selectedChipIds);
  const services = REVIEW_CHIPS.filter((c) => c.category === 'service' && selectedSet.has(c.id));
  const qualities = REVIEW_CHIPS.filter((c) => c.category === 'quality' && selectedSet.has(c.id));

  let idx = Math.max(0, Math.trunc(Number.isFinite(variationIndex) ? variationIndex : 0));
  for (let attempt = 0; attempt < 12; attempt++) {
    const candidate =
      language === 'hi'
        ? buildHiDraft(services, qualities, style, idx)
        : buildEnDraft(services, qualities, style, idx);

    if (candidate && (!avoidText || candidate.trim() !== avoidText.trim())) {
      return { text: candidate, nextIndex: idx };
    }
    idx += 1;
  }

  const fallback =
    language === 'hi'
      ? buildHiDraft(services, qualities, style, idx)
      : buildEnDraft(services, qualities, style, idx);
  return { text: fallback || EN_GENERAL_STANDARD[0], nextIndex: idx };
}

export const REVIEW_UI_COPY = {
  en: {
    breadcrumbCurrent: 'Review',
    heading: 'Leave a Quick Review',
    subtitle:
      'Tap what you liked below, refresh or edit your message, and post directly on Google or Justdial.',
    step1Label: 'Select Highlights',
    clearSelection: 'Clear',
    step2Label: 'Your Review',
    styleLabel: 'Tone & Length',
    styles: {
      standard: 'New Variation',
      short: 'Short & Crisp',
      detailed: 'Detailed & Helpful',
    },
    refreshAria: 'Generate a new review variation',
    refreshTitle: 'Refresh draft wording',
    textareaLabel: 'Review Message',
    editBtn: 'Edit',
    doneEditBtn: 'Done',
    textareaPlaceholder: 'Tap highlights above or write your review here...',
    copyBtn: 'Copy Text',
    copiedBtn: 'Copied!',
    charSuffix: 'chars',
    step3Hint: 'Your review is copied automatically when you tap a platform:',
    googleBtn: 'Google Review',
    justdialBtn: 'Justdial Review',
    toastGoogle: 'Review copied! Opening Google Review...',
    toastJustdial: 'Review copied! Opening Justdial Review...',
    toastCopy: 'Review text copied to clipboard!',
    supportHeading: 'Need Plumbing Help?',
    callLabel: 'Call Now',
    whatsappLabel: 'WhatsApp',
    aiLabel: 'AI Chat',
  },
  hi: {
    breadcrumbCurrent: 'रिव्यू (Review)',
    heading: 'अपना रिव्यू साझा करें',
    subtitle:
      'नीचे दिए विकल्प चुनें, संदेश को अपनी पसंद से बदलें, और Google या Justdial पर पोस्ट करें।',
    step1Label: 'पसंदीदा बिंदु चुनें',
    clearSelection: 'हटाएं',
    step2Label: 'आपका रिव्यू',
    styleLabel: 'रिव्यू की शैली',
    styles: {
      standard: 'नया रूप',
      short: 'संक्षिप्त और सटीक',
      detailed: 'विस्तृत और उपयोगी',
    },
    refreshAria: 'नया रिव्यू ड्राफ्ट तैयार करें',
    refreshTitle: 'शब्द बदलकर नया रिव्यू बनाएं',
    textareaLabel: 'रिव्यू संदेश',
    editBtn: 'बदलें',
    doneEditBtn: 'हो गया',
    textareaPlaceholder: 'ऊपर से विकल्प चुनें या यहाँ अपना रिव्यू लिखें...',
    copyBtn: 'कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    charSuffix: 'अक्षर',
    step3Hint: 'बटन दबाते ही आपका रिव्यू अपने आप कॉपी हो जाएगा:',
    googleBtn: 'Google Review',
    justdialBtn: 'Justdial Review',
    toastGoogle: 'रिव्यू कॉपी हो गया! Google खुल रहा है...',
    toastJustdial: 'रिव्यू कॉपी हो गया! Justdial खुल रहा है...',
    toastCopy: 'रिव्यू टेक्स्ट कॉपी हो गया!',
    supportHeading: 'प्लंबिंग सहायता चाहिए?',
    callLabel: 'Call Now',
    whatsappLabel: 'WhatsApp',
    aiLabel: 'AI Chat',
  },
} as const;
