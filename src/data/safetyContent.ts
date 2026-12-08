import type {
  ActiveView,
  AppCategoryProfile,
  AppPermissionInfo,
  Language,
  QuizQuestion,
  WifiLocationScenario,
  WifiRiskTopic,
} from '../types/cybersafe';

export interface AwarenessPillar {
  code: string;
  subtitle: string;
  title: string;
  image: string;
  alt: string;
  points: string[];
  target: ActiveView;
}

export interface EmergencyHelplineEntry {
  region: string;
  service: string;
  contact: string;
  portal: string;
  note: string;
  phoneNumbers?: Array<{ label: string; displayNumber: string; telHref: string }>;
  portalUrl?: string;
}

export function getAwarenessPillars(language: Language): AwarenessPillar[] {
  if (language === 'hi') {
    return [
      {
        code: '01',
        subtitle: 'नकली वेबसाइट जाल',
        title: 'लॉगिन से पहले नकली ब्रांड लिंक पहचानें',
        image: '/src/assets/images/guide_phishing_url_1795614748074.jpg',
        alt: 'फ़िशिंग URL और असली वेबसाइट डोमेन के बीच अंतर दर्शाता चित्र',
        points: [
          'लिंक में पहले "/" से ठीक बाईं ओर स्थित मुख्य डोमेन हमेशा जांचें।',
          'अक्षरों की नकल ("sb1" बनाम "sbi") और .xyz/.tk जैसे सस्ते डोमेन से सावधान रहें।',
        ],
        target: 'url-checker',
      },
      {
        code: '02',
        subtitle: 'तत्काल दबाव रणनीति',
        title: 'SMS व WhatsApp स्कैम स्क्रिप्ट समझें',
        image: '/src/assets/images/guide_scam_messages_1795614748190.jpg',
        alt: 'संदिग्ध KYC और लॉटरी धोखाधड़ी संदेश का दृश्य',
        points: [
          'पैसे प्राप्त करने के लिए कभी भी UPI PIN डालने या QR स्कैन करने की जरूरत नहीं होती।',
          '"आज खाता बंद होगा" या "डिजिटल अरेस्ट" जैसी धमकियां हमेशा ठगी के संकेत हैं।',
        ],
        target: 'message-analyzer',
      },
      {
        code: '03',
        subtitle: 'मोबाइल डिवाइस रक्षा',
        title: 'ऐप अनुमतियों की जांच और जोखिमपूर्ण ऐप्स से बचाव',
        image: '/src/assets/images/guide_app_permissions_1795614750196.jpg',
        alt: 'मोबाइल ऐप सुरक्षा परतें और अनुमति सत्यापन दृश्य',
        points: [
          'कैलकुलेटर या वॉलपेपर ऐप्स को SMS, संपर्क या एक्सेसिबिलिटी अनुमति नहीं चाहिए।',
          'अंजान कॉल करने वालों के कहने पर स्क्रीन-शेयरिंग या बाहरी APK इंस्टॉल न करें।',
        ],
        target: 'app-safety',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        code: '01',
        subtitle: 'ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ಬಲೆಗಳು',
        title: 'ಲಾಗಿನ್ ಆಗುವ ಮುನ್ನ ನಕಲಿ ಬ್ರ್ಯಾಂಡ್ ಲಿಂಕ್‌ಗಳನ್ನು ಗುರುತಿಸಿ',
        image: '/src/assets/images/guide_phishing_url_1795614748074.jpg',
        alt: 'ಫಿಶಿಂಗ್ URL ಮತ್ತು ನಿಜವಾದ ಡೊಮೇನ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸ ತೋರಿಸುವ ಚಿತ್ರ',
        points: [
          'ಯಾವಾಗಲೂ ಮೊದಲ "/" ಚಿಹ್ನೆಯ ಎಡಭಾಗದಲ್ಲಿರುವ ಮುಖ್ಯ ಡೊಮೇನ್ ಹೆಸರನ್ನು ಪರೀಕ್ಷಿಸಿ.',
          '"sb1" ಮತ್ತು "sbi" ನಂತಹ ಅಕ್ಷರ ಬದಲಾವಣೆ ಹಾಗೂ .xyz/.tk ಡೊಮೇನ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ.',
        ],
        target: 'url-checker',
      },
      {
        code: '02',
        subtitle: 'ತುರ್ತು ಒತ್ತಡ ತಂತ್ರಗಳು',
        title: 'SMS ಮತ್ತು WhatsApp ವಂಚನೆ ಸಂದೇಶಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ',
        image: '/src/assets/images/guide_scam_messages_1795614748190.jpg',
        alt: 'ನಕಲಿ KYC ಮತ್ತು ಲಾಟರಿ ವಂಚನೆ ಸಂದೇಶಗಳ ಎಚ್ಚರಿಕೆ ಚಿತ್ರ',
        points: [
          'ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ UPI PIN ನಮೂದಿಸುವುದಾಗಲಿ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದಾಗಲಿ ಬೇಕಾಗಿಲ್ಲ.',
          '"ಇಂದು ಖಾತೆ ಸ್ಥಗಿತ" ಅಥವಾ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆಗಳು ಯಾವಾಗಲೂ ವಂಚನೆಯ ಸಂಕೇತಗಳಾಗಿವೆ.',
        ],
        target: 'message-analyzer',
      },
      {
        code: '03',
        subtitle: 'ಮೊಬೈಲ್ ಸಾಧನ ರಕ್ಷಣೆ',
        title: 'ಆ್ಯಪ್ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನಕಲಿ ಆ್ಯಪ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ',
        image: '/src/assets/images/guide_app_permissions_1795614750196.jpg',
        alt: 'ಮೊಬೈಲ್ ಆ್ಯಪ್ ಭದ್ರತಾ ಪದರಗಳು ಮತ್ತು ಅನುಮತಿ ಪರಿಶೀಲನೆ ಚಿತ್ರ',
        points: [
          'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಅಥವಾ ವಾಲ್‌ಪೇಪರ್ ಆ್ಯಪ್‌ಗಳಿಗೆ SMS, ಸಂಪರ್ಕಗಳು ಅಥವಾ ಆಕ್ಸೆಸಿಬಿಲಿಟಿ ಅನುಮತಿ ಬೇಕಿಲ್ಲ.',
          'ಅಪರಿಚಿತ ಕರೆಗಾರರ ಮಾತು ಕೇಳಿ ಸ್ಕ್ರೀನ್-ಶೇರ್ ಅಥವಾ APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        ],
        target: 'app-safety',
      },
    ];
  }
  return [
    {
      code: '01',
      subtitle: 'Fake Website Traps',
      title: 'Spot Lookalike Brand Links Before Signing In',
      image: '/src/assets/images/guide_phishing_url_1795614748074.jpg',
      alt: 'Illustration comparing a real domain against a lookalike phishing URL',
      points: [
        'Always inspect the main domain immediately to the left of the first "/" in a link.',
        'Watch for character swaps ("sb1" vs "sbi"), extra hyphens, and disposable extensions like .xyz or .tk.',
      ],
      target: 'url-checker',
    },
    {
      code: '02',
      subtitle: 'Urgency & Fear Tactics',
      title: 'Decode SMS, WhatsApp & UPI Fraud Scripts',
      image: '/src/assets/images/guide_scam_messages_1795614748190.jpg',
      alt: 'Illustration highlighting scam keywords in suspicious mobile messages',
      points: [
        'You never need to scan a QR code or enter your UPI PIN to receive money or refunds.',
        'Threats about "KYC suspended tonight" or "digital arrest" are classic social engineering traps.',
      ],
      target: 'message-analyzer',
    },
    {
      code: '03',
      subtitle: 'Mobile Device Defense',
      title: 'Audit Risky App Permissions & Screen-Sharing Traps',
      image: '/src/assets/images/guide_app_permissions_1795614750196.jpg',
      alt: 'Illustration showing smartphone app permission layers and privacy controls',
      points: [
        'Utility apps like torches or calculators never need SMS, Contacts, or Accessibility access.',
        'Never install APK files from WhatsApp or allow remote screen-sharing during support calls.',
      ],
      target: 'app-safety',
    },
  ];
}

export function getAppPermissions(language: Language): AppPermissionInfo[] {
  if (language === 'hi') {
    return [
      {
        id: 'sms',
        name: 'SMS पढ़ना',
        riskLevel: 'high',
        summary: 'ऐप को आपके इनबॉक्स के संदेश पढ़ने की अनुमति देता है, जिसमें बैंक OTP भी शामिल हो सकते हैं।',
        legitimateUse: 'आधिकारिक UPI ऐप्स जो सिम सत्यापन के लिए एक बार SMS भेजते हैं।',
        redFlag: 'लोन, गेम या फोटो एडिटिंग ऐप्स द्वारा लगातार पूरा SMS इनबॉक्स पढ़ना।',
      },
      {
        id: 'accessibility',
        name: 'Accessibility सेवा',
        riskLevel: 'high',
        summary: 'ऐप को स्क्रीन पर दिखने वाली हर चीज़ देखने और आपकी ओर से टैप करने का नियंत्रण देता है।',
        legitimateUse: 'स्क्रीन रीडर या दृष्टिबाधित उपयोगकर्ताओं के लिए सहायक टूल।',
        redFlag: 'कस्टमर केयर, बैंक या लोन ऐप का इसे चालू करने के लिए कहना।',
      },
      {
        id: 'contacts',
        name: 'संपर्क (Contacts)',
        riskLevel: 'medium',
        summary: 'आपके फ़ोनबुक में सहेजे गए नाम और फ़ोन नंबर पढ़ता है।',
        legitimateUse: 'मैसेजिंग या पेमेंट ऐप्स जो संपर्कों के नाम दिखाते हैं।',
        redFlag: 'तुरंत लोन देने वाले ऐप्स द्वारा संपर्क सूची चुराकर ब्लैकमेल करने का जोखिम।',
      },
      {
        id: 'location',
        name: 'सटीक लोकेशन',
        riskLevel: 'medium',
        summary: 'GPS और आस-पास के वाई-फ़ाई से आपकी वास्तविक स्थिति ट्रैक करता है।',
        legitimateUse: 'मैप, कैब बुकिंग, मौसम या फ़ूड डिलीवरी ऐप्स।',
        redFlag: 'फ़्लैशलाइट, नोट्स या ऑफ़लाइन गेम द्वारा बैकग्राउंड लोकेशन मांगना।',
      },
      {
        id: 'camera-mic',
        name: 'कैमरा और माइक',
        riskLevel: 'medium',
        summary: 'फ़ोटो खींचने, QR स्कैन करने या ऑडियो रिकॉर्ड करने की क्षमता।',
        legitimateUse: 'QR पेमेंट स्कैनर, वीडियो कॉल और कैमरा ऐप्स।',
        redFlag: 'बिन मांगे बैकग्राउंड में रिकॉर्डिंग या संदिग्ध सेल्फ़ी KYC मांग।',
      },
      {
        id: 'storage',
        name: 'फ़ोटो व फ़ाइलें',
        riskLevel: 'low',
        summary: 'डिवाइस पर सहेजे गए दस्तावेज़ और छवियाँ पढ़ने की अनुमति।',
        legitimateUse: 'गैलरी, PDF रीडर और फ़ाइल शेयरिंग ऐप्स।',
        redFlag: 'सामान्य यूटिलिटी ऐप का सभी फ़ाइलों तक पूरा एक्सेस मांगना।',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        id: 'sms',
        name: 'SMS ಓದುವಿಕೆ',
        riskLevel: 'high',
        summary: 'ಬ್ಯಾಂಕ್ OTP ಸೇರಿದಂತೆ ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ಸಂದೇಶಗಳನ್ನು ಆ್ಯಪ್ ಓದಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ.',
        legitimateUse: 'ಸಿಮ್ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಒಮ್ಮೆ ಬಳಸುವ ಅಧಿಕೃತ UPI ಆ್ಯಪ್‌ಗಳು.',
        redFlag: 'ಗೇಮ್, ಫೋಟೋ ಎಡಿಟರ್ ಅಥವಾ ಲೋನ್ ಆ್ಯಪ್‌ಗಳು ಪೂರ್ಣ SMS ಪ್ರವೇಶ ಕೇಳುವುದು.',
      },
      {
        id: 'accessibility',
        name: 'Accessibility ಸೇವೆ',
        riskLevel: 'high',
        summary: 'ಪರದೆಯ ಮೇಲಿರುವ ಪ್ರತಿಯೊಂದನ್ನೂ ಓದುವ ಮತ್ತು ನಿಮ್ಮ ಪರವಾಗಿ ಬಟನ್ ಒತ್ತುವ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.',
        legitimateUse: 'ದೃಷ್ಟಿ ದೋಷವುಳ್ಳವರಿಗಾಗಿ ಸ್ಕ್ರೀನ್ ರೀಡರ್ ಸೌಲಭ್ಯಗಳು.',
        redFlag: 'ಯಾವುದೇ ಕಸ್ಟಮರ್ ಕೇರ್, ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲದ ಆ್ಯಪ್ ಇದನ್ನು ಆನ್ ಮಾಡಲು ಹೇಳುವುದು.',
      },
      {
        id: 'contacts',
        name: 'ಸಂಪರ್ಕಗಳು (Contacts)',
        riskLevel: 'medium',
        summary: 'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ಎಲ್ಲಾ ಹೆಸರು ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಓದುತ್ತದೆ.',
        legitimateUse: 'ಮೆಸೇಜಿಂಗ್ ಮತ್ತು ಅಧಿಕೃತ UPI ಪಾವತಿ ಆ್ಯಪ್‌ಗಳು.',
        redFlag: 'ನಕಲಿ ಲೋನ್ ಆ್ಯಪ್‌ಗಳು ಸಂಪರ್ಕ ಪಟ್ಟಿಯನ್ನು ಕದ್ದು ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮಾಡುವ ಅಪಾಯ.',
      },
      {
        id: 'location',
        name: 'ನಿಖರ ಸ್ಥಳ (Location)',
        riskLevel: 'medium',
        summary: 'GPS ಮೂಲಕ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಗುರುತಿಸುತ್ತದೆ.',
        legitimateUse: 'ನಕ್ಷೆಗಳು, ಕ್ಯಾಬ್ ಬುಕಿಂಗ್ ಅಥವಾ ಆಹಾರ ವಿತರಣಾ ಆ್ಯಪ್‌ಗಳು.',
        redFlag: 'ಟಾರ್ಚ್, ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಅಥವಾ ಆಫ್‌ಲೈನ್ ಆಟಗಳು ಹಿನ್ನೆಲೆ ಸ್ಥಳವನ್ನು ಕೇಳುವುದು.',
      },
      {
        id: 'camera-mic',
        name: 'ಕ್ಯಾಮೆರಾ ಮತ್ತು ಮೈಕ್',
        riskLevel: 'medium',
        summary: 'ಫೋಟೋ ತೆಗೆಯಲು, QR ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಅಥವಾ ಆಡಿಯೋ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಅನುಮತಿ.',
        legitimateUse: 'QR ಪಾವತಿ ಸ್ಕ್ಯಾನರ್ ಮತ್ತು ವಿಡಿಯೋ ಕರೆ ಆ್ಯಪ್‌ಗಳು.',
        redFlag: 'ಸಂಬಂಧವಿಲ್ಲದ ಆ್ಯಪ್ ಕ್ಯಾಮೆರಾ ಅಥವಾ ಮೈಕ್ರೋಫೋನ್ ಪ್ರವೇಶ ಕೇಳುವುದು.',
      },
      {
        id: 'storage',
        name: 'ಫೋಟೋ ಮತ್ತು ಫೈಲ್‌ಗಳು',
        riskLevel: 'low',
        summary: 'ಸಾಧನದಲ್ಲಿರುವ ಡಾಕ್ಯುಮೆಂಟ್ ಮತ್ತು ಚಿತ್ರಗಳನ್ನು ಓದುವ ಅನುಮತಿ.',
        legitimateUse: 'ಗ್ಯಾಲರಿ, PDF ರೀಡರ್ ಮತ್ತು ಡಾಕ್ಯುಮೆಂಟ್ ಅಪ್‌ಲೋಡ್.',
        redFlag: 'ಸಣ್ಣ ಯುಟಿಲಿಟಿ ಆ್ಯಪ್ ಎಲ್ಲಾ ಫೈಲ್‌ಗಳ ಪೂರ್ಣ ಪ್ರವೇಶ ಕೇಳುವುದು.',
      },
    ];
  }
  return [
    {
      id: 'sms',
      name: 'Read SMS',
      riskLevel: 'high',
      summary: 'Lets an app read your text inbox, including banking alerts and one-time passwords (OTPs).',
      legitimateUse: 'Official UPI or bank apps during initial SIM-binding verification.',
      redFlag: 'Loan apps, games, wallpaper apps, or utilities asking to read all SMS messages.',
    },
    {
      id: 'accessibility',
      name: 'Accessibility Service',
      riskLevel: 'high',
      summary: 'Allows an app to view everything on your screen and perform taps or PIN entries on your behalf.',
      legitimateUse: 'Screen readers and assistive tools for users with visual or motor disabilities.',
      redFlag: 'Any customer-support caller, banking guide, or downloaded APK asking you to turn this on.',
    },
    {
      id: 'contacts',
      name: 'Contacts',
      riskLevel: 'medium',
      summary: 'Grants access to names, phone numbers, and emails stored in your phonebook.',
      legitimateUse: 'Messaging apps and official payment apps for finding friends by name.',
      redFlag: 'Instant loan apps harvesting contacts to harass relatives and colleagues.',
    },
    {
      id: 'location',
      name: 'Precise Location',
      riskLevel: 'medium',
      summary: 'Tracks your exact GPS coordinates, even in the background if granted "Always Allow".',
      legitimateUse: 'Navigation maps, ride-hailing, weather, and food delivery apps.',
      redFlag: 'Flashlight, calculator, PDF viewer, or offline puzzle apps requesting GPS access.',
    },
    {
      id: 'camera-mic',
      name: 'Camera & Mic',
      riskLevel: 'medium',
      summary: 'Enables capturing photos, scanning QR codes, and recording audio.',
      legitimateUse: 'UPI QR scanners, video calling, and camera/document-scan tools.',
      redFlag: 'Apps requesting background microphone access with no audio or video feature.',
    },
    {
      id: 'storage',
      name: 'Files & Media',
      riskLevel: 'low',
      summary: 'Allows reading or saving selected photos, downloads, and documents.',
      legitimateUse: 'Gallery viewers, document scanners, and messaging media sharing.',
      redFlag: 'Simple single-purpose apps demanding "All Files Access" across the whole phone.',
    },
  ];
}

export function getAppCategoryProfiles(language: Language): AppCategoryProfile[] {
  if (language === 'hi') {
    return [
      {
        id: 'utility',
        name: 'टॉर्च / कैलकुलेटर',
        example: 'Flashlight, PDF Tools',
        expectedPermissions: [],
        dangerousPermissions: ['sms', 'contacts', 'accessibility', 'location'],
        guidance: 'साधारण यूटिलिटी ऐप्स को कभी SMS, संपर्क, लोकेशन या Accessibility नहीं चाहिए।',
      },
      {
        id: 'upi',
        name: 'UPI व बैंकिंग ऐप',
        example: 'BHIM, Official Bank Apps',
        expectedPermissions: ['camera-mic', 'sms'],
        dangerousPermissions: ['accessibility'],
        guidance: 'केवल आधिकारिक बैंक/NPCI ऐप चुनें। बैंक ऐप कभी Accessibility या स्क्रीन शेयरिंग नहीं मांगता।',
      },
      {
        id: 'delivery',
        name: 'डिलीवरी व कैब ऐप',
        example: 'Maps, Cab, Food Delivery',
        expectedPermissions: ['location', 'camera-mic'],
        dangerousPermissions: ['sms', 'accessibility', 'contacts'],
        guidance: 'लोकेशन "केवल ऐप उपयोग के दौरान" चुनें और SMS एक्सेस कभी न दें।',
      },
      {
        id: 'loan',
        name: 'लोन / क्रेडिट ऐप',
        example: 'RBI-Registered NBFC Apps',
        expectedPermissions: ['camera-mic', 'storage'],
        dangerousPermissions: ['contacts', 'sms', 'accessibility'],
        guidance: 'अनजान तत्काल लोन ऐप से बचें जो संपर्क या SMS मांगते हैं—ये ब्लैकमेल कर सकते हैं।',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        id: 'utility',
        name: 'ಟಾರ್ಚ್ / ಕ್ಯಾಲ್ಕುಲೇಟರ್',
        example: 'Flashlight, PDF Tools',
        expectedPermissions: [],
        dangerousPermissions: ['sms', 'contacts', 'accessibility', 'location'],
        guidance: 'ಸರಳ ಯುಟಿಲಿಟಿ ಆ್ಯಪ್‌ಗಳಿಗೆ SMS, ಸಂಪರ್ಕ, ಸ್ಥಳ ಅಥವಾ Accessibility ಎಂದಿಗೂ ಬೇಕಾಗಿಲ್ಲ.',
      },
      {
        id: 'upi',
        name: 'UPI ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
        example: 'BHIM, Official Bank Apps',
        expectedPermissions: ['camera-mic', 'sms'],
        dangerousPermissions: ['accessibility'],
        guidance: 'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್/NPCI ಆ್ಯಪ್ ಮಾತ್ರ ಬಳಸಿ. ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ Accessibility ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರ್ ಕೇಳುವುದಿಲ್ಲ.',
      },
      {
        id: 'delivery',
        name: 'ಡೆಲಿವರಿ ಮತ್ತು ಕ್ಯಾಬ್',
        example: 'Maps, Cab, Food Delivery',
        expectedPermissions: ['location', 'camera-mic'],
        dangerousPermissions: ['sms', 'accessibility', 'contacts'],
        guidance: 'ಸ್ಥಳ ಅನುಮತಿಯನ್ನು "ಆ್ಯಪ್ ಬಳಸುವಾಗ ಮಾತ್ರ" ಎಂದು ಹೊಂದಿಸಿ.',
      },
      {
        id: 'loan',
        name: 'ಲೋನ್ / ಕ್ರೆಡಿಟ್ ಆ್ಯಪ್',
        example: 'RBI-Registered NBFC Apps',
        expectedPermissions: ['camera-mic', 'storage'],
        dangerousPermissions: ['contacts', 'sms', 'accessibility'],
        guidance: 'ಸಂಪರ್ಕಗಳು ಮತ್ತು SMS ಕೇಳುವ ಅಪರಿಚಿತ ತಕ್ಷಣದ ಸಾಲದ ಆ್ಯಪ್‌ಗಳಿಂದ ದೂರವಿರಿ.',
      },
    ];
  }
  return [
    {
      id: 'utility',
      name: 'Torch / Calculator',
      example: 'Flashlight, PDF Utility',
      expectedPermissions: [],
      dangerousPermissions: ['sms', 'contacts', 'accessibility', 'location'],
      guidance: 'Simple offline utilities should never request SMS, Contacts, Location, or Accessibility.',
    },
    {
      id: 'upi',
      name: 'UPI & Banking',
      example: 'BHIM, Official Bank Apps',
      expectedPermissions: ['camera-mic', 'sms'],
      dangerousPermissions: ['accessibility'],
      guidance: 'Install only verified official bank/NPCI apps. Banks never ask for Accessibility or remote screen-sharing.',
    },
    {
      id: 'delivery',
      name: 'Ride & Delivery',
      example: 'Maps, Cab, Food Apps',
      expectedPermissions: ['location', 'camera-mic'],
      dangerousPermissions: ['sms', 'accessibility', 'contacts'],
      guidance: 'Set location to "While using the app" and deny unnecessary Contacts or SMS access.',
    },
    {
      id: 'loan',
      name: 'Loan & Credit',
      example: 'RBI-Registered NBFCs',
      expectedPermissions: ['camera-mic', 'storage'],
      dangerousPermissions: ['contacts', 'sms', 'accessibility'],
      guidance: 'Avoid predatory instant-loan apps demanding Contacts or full SMS inbox access.',
    },
  ];
}

export function getDeveloperChecklist(language: Language): Array<{ title: string; detail: string }> {
  if (language === 'hi') {
    return [
      { title: 'आधिकारिक प्रकाशक नाम मिलान', detail: 'केवल बैंक का लोगो न देखें—ब्रांड के नीचे लिखे कंपनी के नाम और ईमेल डोमेन की जांच करें।' },
      { title: 'आधिकारिक वेबसाइट से लिंक खोलें', detail: 'बैंक या सरकारी ऐप हमेशा उनकी आधिकारिक .gov.in या बैंक वेबसाइट के लिंक से डाउनलोड करें।' },
      { title: 'WhatsApp/SMS से मिली APK से बचें', detail: 'लिंक से सीधे डाउनलोड होने वाली .apk फ़ाइलें Play Protect जांच से बाहर रह सकती हैं।' },
      { title: 'डेटा सुरक्षा व गोपनीयता नीति', detail: 'जांचें कि ऐप कौन सा डेटा एकत्र करता है और क्या वह तृतीय पक्ष के साथ साझा होता है।' },
    ];
  }
  if (language === 'kn') {
    return [
      { title: 'ಅಧಿಕೃತ ಪ್ರಕಾಶಕರ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ', detail: 'ಲೋಗೋ ನೋಡಿ ನಂಬಬೇಡಿ—ಆ್ಯಪ್ ಹೆಸರಿನ ಕೆಳಗಿರುವ ಕಂಪನಿ ಹೆಸರು ಮತ್ತು ಅಧಿಕೃತ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.' },
      { title: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ತೆರೆಯಿರಿ', detail: 'ಬ್ಯಾಂಕ್ ಮತ್ತು ಸರ್ಕಾರಿ ಆ್ಯಪ್‌ಗಳನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನ ಸ್ಟೋರ್ ಲಿಂಕ್ ಮೂಲಕ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.' },
      { title: 'WhatsApp/SMS APK ಫೈಲ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ', detail: 'ಬ್ರೌಸರ್ ಅಥವಾ ಚಾಟ್‌ನಿಂದ ನೇರವಾಗಿ ಬರುವ .apk ಫೈಲ್‌ಗಳು ಮಾಲ್‌ವೇರ್ ಆಗಿರಬಹುದು.' },
      { title: 'ಡೇಟಾ ಸುರಕ್ಷತೆ ಮತ್ತು ಗೌಪ್ಯತೆ ವಿಭಾಗ', detail: 'ಆ್ಯಪ್ ಯಾವ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ ಎಂಬುದನ್ನು ಓದಿ.' },
    ];
  }
  return [
    { title: 'Match Exact Publisher Name', detail: 'Do not judge by icon alone—check the developer name and official company email listed under the title.' },
    { title: 'Verify From Official Websites', detail: 'Follow the Play Store / App Store link directly from the bank or government portal (.gov.in).' },
    { title: 'Refuse Side-Loaded APK Files', detail: 'Never install .apk files sent via WhatsApp, Telegram, or SMS links.' },
    { title: 'Inspect Data Safety Section', detail: 'Check what personal data the app collects and whether it shares data with third parties.' },
  ];
}

export function getReviewChecklist(language: Language): Array<{ title: string; detail: string }> {
  if (language === 'hi') {
    return [
      { title: '1-स्टार और हाल की समीक्षाएं पढ़ें', detail: 'अक्सर वास्तविक उपयोगकर्ता धोखाधड़ी, छिपे शुल्क या उत्पीड़न की शिकायत 1-स्टार समीक्षाओं में लिखते हैं।' },
      { title: 'नकली 5-स्टार बाढ़ पहचानें', detail: 'एक ही दिन में सैकड़ों छोटे "Nice app / Very good" कमेंट अक्सर बॉट्स द्वारा डाले जाते हैं।' },
      { title: 'डाउनलोड संख्या व उम्र देखें', detail: 'असली बैंकिंग ऐप्स के करोड़ों डाउनलोड और वर्षों का इतिहास होता है।' },
      { title: 'डेवलपर के अन्य ऐप्स जांचें', detail: 'यदि एक ही प्रकाशक के कई असंबद्ध क्लोन ऐप्स हैं, तो सावधान हो जाएं।' },
    ];
  }
  if (language === 'kn') {
    return [
      { title: '1-ಸ್ಟಾರ್ ಮತ್ತು ಇತ್ತೀಚಿನ ವಿಮರ್ಶೆ ಓದಿ', detail: 'ಮೋಸ, ಅನಗತ್ಯ ಹಣ ಕಡಿತ ಅಥವಾ ಕಿರುಕುಳದ ಬಗ್ಗೆ ನಿಜವಾದ ಬಳಕೆದಾರರು 1-ಸ್ಟಾರ್ ವಿಮರ್ಶೆಯಲ್ಲಿ ಬರೆಯುತ್ತಾರೆ.' },
      { title: 'ನಕಲಿ 5-ಸ್ಟಾರ್ ಪ್ರವಾಹ ಗುರುತಿಸಿ', detail: 'ಒಂದೇ ದಿನದಲ್ಲಿ ನೂರಾರು "Nice app / Good" ವಿಮರ್ಶೆಗಳು ನಕಲಿ ಬಾಟ್‌ಗಳಾಗಿರಬಹುದು.' },
      { title: 'ಡೌನ್‌ಲೋಡ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಯಸ್ಸು ನೋಡಿ', detail: 'ಅಸಲಿ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ಗಳು ಲಕ್ಷಾಂತರ ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಹಳೆಯ ಇತಿಹಾಸ ಹೊಂದಿರುತ್ತವೆ.' },
      { title: 'ಪ್ರಕಾಶಕರ ಇತರ ಆ್ಯಪ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ', detail: 'ಒಂದೇ ಪ್ರಕಾಶಕರು ಅನೇಕ ನಕಲಿ ಕ್ಲೋನ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಹೊಂದಿದ್ದರೆ ದೂರವಿರಿ.' },
    ];
  }
  return [
    { title: 'Filter to 1-Star & Recent Reviews', detail: 'Real victims often warn others about hidden fees, OTP theft, or loan harassment in 1-star reviews.' },
    { title: 'Spot Generic 5-Star Floods', detail: 'Repeated one-word praises posted on the same date often indicate paid review farms.' },
    { title: 'Check Download Volume & Age', detail: 'Genuine banking and government apps have high download counts and multi-year release histories.' },
    { title: 'Check Other Apps by Publisher', detail: 'A suspicious publisher hosting unrelated clone apps is a strong red flag.' },
  ];
}

export function getSafeRemovalSteps(language: Language): Array<{ step: string; detail: string }> {
  if (language === 'hi') {
    return [
      { step: '1. इंटरनेट बंद करें', detail: 'डेटा ट्रांसफ़र और रिमोट एक्सेस तुरंत रोकने के लिए Airplane Mode या Wi-Fi/मोबाइल डेटा बंद करें।' },
      { step: '2. विशेष अधिकार हटाएं', detail: 'Settings में जाकर संदिग्ध ऐप से Device Admin और Accessibility अनुमति बंद करें।' },
      { step: '3. ऐप अनइंस्टॉल करें', detail: 'ऐप को पूरी तरह हटाएं और Google Play Protect से डिवाइस स्कैन चलाएं।' },
      { step: '4. पासवर्ड बदलें व 1930 जांचें', detail: 'दूसरे सुरक्षित डिवाइस से बैंकिंग/ईमेल पासवर्ड बदलें और पैसों का नुकसान होने पर 1930 पर कॉल करें।' },
    ];
  }
  if (language === 'kn') {
    return [
      { step: '1. ಇಂಟರ್ನೆಟ್ ಆಫ್ ಮಾಡಿ', detail: 'ರಿಮೋಟ್ ನಿಯಂತ್ರಣ ಮತ್ತು ಡೇಟಾ ಕಳ್ಳತನ ತಡೆಯಲು Airplane Mode ಆನ್ ಮಾಡಿ ಅಥವಾ Wi-Fi/ಮೊಬೈಲ್ ಡೇಟಾ ಬಂದ್ ಮಾಡಿ.' },
      { step: '2. ವಿಶೇಷ ಅನುಮತಿ ತೆಗೆಯಿರಿ', detail: 'Settings ನಲ್ಲಿ ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್‌ನ Device Admin ಮತ್ತು Accessibility ಅನುಮತಿ ರದ್ದುಗೊಳಿಸಿ.' },
      { step: '3. ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ', detail: 'ಆ್ಯಪ್ ಅನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು Google Play Protect ಸ್ಕ್ಯಾನ್ ನಡೆಸಿ.' },
      { step: '4. ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ ಮತ್ತು 1930 ಕರೆ ಮಾಡಿ', detail: 'ಬೇರೆ ಸುರಕ್ಷಿತ ಫೋನ್‌ನಿಂದ ಬ್ಯಾಂಕ್/ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ; ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.' },
    ];
  }
  return [
    { step: '1. Cut Connectivity', detail: 'Switch on Airplane Mode or turn off Wi-Fi and Mobile Data to stop active remote control.' },
    { step: '2. Revoke Special Access', detail: 'In Phone Settings, remove Accessibility and Device Admin privileges from the suspicious app.' },
    { step: '3. Uninstall & Scan', detail: 'Uninstall the app completely, delete its APK from Downloads, and run Google Play Protect.' },
    { step: '4. Secure Accounts', detail: 'Change banking, UPI, and email passwords from another clean device and call 1930 if money was moved.' },
  ];
}

export function getQuizQuestions(language: Language): QuizQuestion[] {
  if (language === 'hi') {
    return [
      {
        id: 'q1',
        category: 'UPI QR जाल',
        scenario: 'ऑनलाइन सामान बेचते समय खरीदार कहता है कि वह आपको ₹5,000 भेज रहा है और आपको QR कोड स्कैन करके UPI PIN डालने को कहता है।',
        question: 'आपका सबसे सुरक्षित कदम क्या होना चाहिए?',
        options: [
          'पैसे पाने के लिए QR स्कैन करें और PIN डालें',
          'मना कर दें—पैसे लेने के लिए कभी QR स्कैन या UPI PIN की जरूरत नहीं होती',
          'पहले ₹1 भेजकर टेस्ट करें',
          'खरीदार को अपना OTP बता दें',
        ],
        correctIndex: 1,
        explanation: 'UPI PIN और QR स्कैन हमेशा पैसे भेजने के लिए होते हैं, पैसे प्राप्त करने के लिए कभी नहीं।',
      },
      {
        id: 'q2',
        category: 'नकली KYC SMS',
        scenario: 'आपको SMS आता है: "आपका बैंक खाता आज रात बंद हो जाएगा, 2 घंटे में http://sbi-kyc-update.xyz पर अपडेट करें।"',
        question: 'इसमें मुख्य खतरा क्या है?',
        options: [
          'बैंक हमेशा रात में खाते बंद करते हैं',
          'आधिकारिक बैंक का पता .xyz से समाप्त नहीं होता और यह जल्दबाज़ी का दबाव डाल रहा है',
          'लिंक में http के बजाय सिर्फ टेक्स्ट है',
          'SMS छोटे आकार का है',
        ],
        correctIndex: 1,
        explanation: 'नकली डोमेन (.xyz) और तुरंत खाता बंद होने की धमकी फ़िशिंग का क्लासिक संकेत है।',
      },
      {
        id: 'q3',
        category: 'स्क्रीन शेयरिंग कॉल',
        scenario: 'ग्राहक सेवा प्रतिनिधि बनकर कॉल करने वाला कहता है कि रिफंड के लिए Play Store से AnyDesk या TeamViewer डाउनलोड करके कोड बताएं।',
        question: 'क्या आपको स्क्रीन-शेयरिंग ऐप इंस्टॉल करना चाहिए?',
        options: [
          'हाँ, ताकि वह फॉर्म भर सके',
          'सिर्फ Wi-Fi पर इंस्टॉल करें',
          'कभी नहीं—इससे ठग आपकी स्क्रीन पर दिखने वाले OTP व बैंकिंग विवरण देख सकते हैं',
          'हाँ, यदि उनके पास ट्रांजैक्शन आईडी है',
        ],
        correctIndex: 2,
        explanation: 'वैध बैंक या कंपनियां रिफंड के लिए कभी स्क्रीन-शेयरिंग ऐप इंस्टॉल करने को नहीं कहतीं।',
      },
      {
        id: 'q4',
        category: 'पब्लिक Wi-Fi',
        scenario: 'आप एयरपोर्ट या रेलवे स्टेशन पर खुले (बिना पासवर्ड) मुफ़्त Wi-Fi से जुड़े हैं और तुरंत ₹10,000 का UPI भुगतान करना है।',
        question: 'सबसे सुरक्षित तरीका कौन सा है?',
        options: [
          'खुले Wi-Fi पर ही तुरंत भुगतान करें',
          'कुछ सेकंड के लिए अपने 4G/5G मोबाइल डेटा पर स्विच करके भुगतान करें',
          'अपना ब्राउज़र रीफ्रेश करें',
          'गुप्त (Incognito) टैब में भुगतान करें',
        ],
        correctIndex: 1,
        explanation: 'खुले पब्लिक Wi-Fi पर इंटरसेप्शन का खतरा रहता है; बैंकिंग व UPI के लिए मोबाइल डेटा सुरक्षित है।',
      },
      {
        id: 'q5',
        category: 'ऐप अनुमतियां',
        scenario: 'एक नया मुफ़्त वॉलपेपर ऐप इंस्टॉल करते समय आपका पूरा SMS इनबॉक्स और Accessibility एक्सेस मांगता है।',
        question: 'आपको क्या करना चाहिए?',
        options: [
          'ऐप चलाने के लिए Allow दबाएं',
          'अनुमति न दें और ऐप तुरंत अनइंस्टॉल करें',
          'केवल रात में अनुमति दें',
          'अपना फ़ोन रीस्टार्ट करें',
        ],
        correctIndex: 1,
        explanation: 'वॉलपेपर ऐप को SMS (OTP) या Accessibility नियंत्रण की कोई आवश्यकता नहीं होती।',
      },
      {
        id: 'q6',
        category: 'डिजिटल अरेस्ट स्कैम',
        scenario: 'एक वीडियो कॉल पर नकली पुलिस वर्दी में व्यक्ति कहता है कि आपके नाम पर अवैध पार्सल पकड़ा गया है और जांच पूरी होने तक वीडियो कॉल पर बने रहें व पैसे ट्रांसफ़र करें।',
        question: 'यह किस प्रकार की घटना है?',
        options: [
          'आधिकारिक ऑनलाइन कोर्ट सुनवाई',
          '"डिजिटल अरेस्ट" साइबर ठगी—पुलिस वीडियो कॉल पर पैसे नहीं मांगती',
          'सामान्य डाक सत्यापन',
          'पासपोर्ट नवीनीकरण प्रक्रिया',
        ],
        correctIndex: 1,
        explanation: 'भारतीय कानून में वीडियो कॉल पर कोई "डिजिटल अरेस्ट" या ऑनलाइन जमानत शुल्क नहीं होता।',
      },
      {
        id: 'q7',
        category: 'पासवर्ड सुरक्षा',
        scenario: 'आपको अपने मुख्य ईमेल और बैंकिंग खाते के लिए एक नया पासवर्ड चुनना है।',
        question: 'इनमें से कौन सा पासवर्ड ईमेल और बैंकिंग के लिए सबसे सुरक्षित है?',
        options: [
          'Rahul@1995',
          '1234567890',
          'River-Lantern-Mango-74!',
          'qwerty@123',
        ],
        correctIndex: 2,
        explanation: '4 असंबंधित शब्दों, संख्या और चिह्न वाला लंबा पासफ़्रेज़ याद रखना आसान और तोड़ना बेहद कठिन होता है।',
      },
      {
        id: 'q8',
        category: 'व्हाट्सएप .APK फ़ाइल',
        scenario: 'एक अनजान नंबर से WhatsApp पर "PM_Yojana_Gift.apk" या "Wedding_Card.apk" फ़ाइल आती है।',
        question: 'इस फ़ाइल के साथ क्या करना चाहिए?',
        options: [
          'डाउनलोड करके इंस्टॉल करें',
          'इसे कभी इंस्टॉल न करें—यह मैलवेयर हो सकता है जो OTP व संपर्क चुरा सकता है',
          'दोस्तों को फ़ॉरवर्ड करें',
          'फ़ोन सेटिंग से Unknown Sources चालू करें',
        ],
        correctIndex: 1,
        explanation: 'शादी के कार्ड या सरकारी योजना के नाम पर भेजी गई .apk फ़ाइलें ट्रोजन मैलवेयर होती हैं।',
      },
      {
        id: 'q9',
        category: 'गोल्डन ऑवर कार्रवाई',
        scenario: 'अनजाने में किसी फ़िशिंग लिंक पर विवरण डालने के 5 मिनट बाद आपके खाते से ₹15,000 कट जाते हैं।',
        question: 'आपका पहला सबसे महत्वपूर्ण कदम क्या होगा?',
        options: [
          'दो दिन इंतज़ार करें कि पैसे वापस आते हैं या नहीं',
          'तुरंत 1930 पर कॉल करें, बैंक को सूचित करें और cybercrime.gov.in पर रिपोर्ट दर्ज करें',
          'सिर्फ SMS डिलीट कर दें',
          'ठग को वापस कॉल करके पैसे मांगें',
        ],
        correctIndex: 1,
        explanation: '1930 पर तुरंत रिपोर्ट करने से बैंक और पुलिस संदिग्ध लेनदेन को समय रहते फ्रीज़ कर सकते हैं।',
      },
      {
        id: 'q10',
        category: 'नकली कस्टमर केयर नंबर',
        scenario: 'आपको बैंक या डिलीवरी कंपनी का कस्टमर केयर नंबर ढूंढना है।',
        question: 'सबसे सुरक्षित तरीका क्या है?',
        options: [
          'सर्च रिजल्ट में सबसे ऊपर दिखने वाले किसी भी नंबर या सोशल मीडिया कमेंट पर कॉल करें',
          'आधिकारिक ऐप, बैंक पासबुक/कार्ड के पीछे या आधिकारिक वेबसाइट (.gov.in / बैंक डोमेन) से नंबर लें',
          'WhatsApp पर किसी अनजान ग्रुप से पूछें',
          'लिंक में दिए मोबाइल नंबर पर कॉल करें',
        ],
        correctIndex: 1,
        explanation: 'ठग Google Maps या सर्च विज्ञापनों में नकली हेल्पलाइन नंबर डाल देते हैं; हमेशा आधिकारिक ऐप या कार्ड का नंबर उपयोग करें।',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        id: 'q1',
        category: 'UPI QR ಬಲೆ',
        scenario: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಸ್ತು ಮಾರುವಾಗ ಖರೀದಿದಾರರು ನಿಮಗೆ ₹5,000 ಕಳುಹಿಸುತ್ತಿರುವುದಾಗಿ ಹೇಳಿ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಲು ಹೇಳುತ್ತಾರೆ.',
        question: 'ನಿಮ್ಮ ಸುರಕ್ಷಿತ ನಿರ್ಧಾರ ಯಾವುದು?',
        options: [
          'ಹಣ ಪಡೆಯಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ PIN ನಮೂದಿಸುವುದು',
          'ನಿರಾಕರಿಸಿ—ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ QR ಸ್ಕ್ಯಾನ್ ಅಥವಾ UPI PIN ಬೇಕಿಲ್ಲ',
          'ಮೊದಲು ₹1 ಕಳುಹಿಸಿ ಪರೀಕ್ಷಿಸುವುದು',
          'ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳುವುದು',
        ],
        correctIndex: 1,
        explanation: 'UPI PIN ಮತ್ತು QR ಸ್ಕ್ಯಾನ್ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ, ಹಣ ಸ್ವೀಕರಿಸಲು ಅಲ್ಲ.',
      },
      {
        id: 'q2',
        category: 'ನಕಲಿ KYC SMS',
        scenario: 'ನಿಮಗೆ SMS ಬರುತ್ತದೆ: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಂದು ರಾತ್ರಿ ಸ್ಥಗಿತಗೊಳ್ಳಲಿದೆ, 2 ಗಂಟೆಯೊಳಗೆ http://sbi-kyc-update.xyz ನಲ್ಲಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ."',
        question: 'ಇದರಲ್ಲಿ ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ ಯಾವುದು?',
        options: [
          'ಬ್ಯಾಂಕ್‌ಗಳು ರಾತ್ರಿಯೇ ಖಾತೆ ಮುಚ್ಚುತ್ತವೆ',
          'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ವೆಬ್‌ಸೈಟ್ .xyz ನಲ್ಲಿರುವುದಿಲ್ಲ ಮತ್ತು ಇದು ಆತುರದ ಒತ್ತಡ ಹೇರುತ್ತಿದೆ',
          'ಸಂದೇಶವು ತುಂಬಾ ಚಿಕ್ಕದಾಗಿದೆ',
          'ಇದು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿದೆ',
        ],
        correctIndex: 1,
        explanation: 'ನಕಲಿ ಡೊಮೇನ್ (.xyz) ಮತ್ತು ತುರ್ತು ಬೆದರಿಕೆ ಫಿಶಿಂಗ್ ದಾಳಿಯ ಸ್ಪಷ್ಟ ಲಕ್ಷಣ.',
      },
      {
        id: 'q3',
        category: 'ಸ್ಕ್ರೀನ್-ಶೇರ್ ಕರೆ',
        scenario: 'ಕಸ್ಟಮರ್ ಕೇರ್ ಎಂದು ಹೇಳಿಕೊಂಡ ವ್ಯಕ್ತಿ ರೀಫಂಡ್ ಪಡೆಯಲು AnyDesk ಅಥವಾ TeamViewer ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಕೋಡ್ ನೀಡಲು ಹೇಳುತ್ತಾನೆ.',
        question: 'ನೀವು ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಕೇ?',
        options: [
          'ಹೌದು, ರೀಫಂಡ್ ಬೇಗ ಬರುತ್ತದೆ',
          'Wi-Fi ನಲ್ಲಿ ಮಾತ್ರ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
          'ಎಂದಿಗೂ ಬೇಡ—ಇದರಿಂದ ವಂಚಕರು ನಿಮ್ಮ ಪರದೆಯ OTP ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನೋಡಬಲ್ಲರು',
          'ಅವರು ಬ್ಯಾಂಕ್ ಹೆಸರು ಹೇಳಿದರೆ ಸರಿ',
        ],
        correctIndex: 2,
        explanation: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಕಂಪನಿಗಳು ರೀಫಂಡ್‌ಗಾಗಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಕೇಳುವುದಿಲ್ಲ.',
      },
      {
        id: 'q4',
        category: 'ಸಾರ್ವಜನಿಕ Wi-Fi',
        scenario: 'ನೀವು ವಿಮಾನ ನಿಲ್ದಾಣದ ಪಾಸ್‌ವರ್ಡ್ ರಹಿತ ಉಚಿತ Wi-Fi ನಲ್ಲಿದ್ದೀರಿ ಮತ್ತು ₹10,000 UPI ಪಾವತಿ ಮಾಡಬೇಕಿದೆ.',
        question: 'ಸುರಕ್ಷಿತ ಕ್ರಮ ಯಾವುದು?',
        options: [
          'ಉಚಿತ Wi-Fi ನಲ್ಲೇ ತಕ್ಷಣ ಪಾವತಿ ಮಾಡುವುದು',
          'ಕೆಲವು ಕ್ಷಣಗಳ ಕಾಲ ನಿಮ್ಮ ಸ್ವಂತ 4G/5G ಮೊಬೈಲ್ ಡೇಟಾಗೆ ಬದಲಾಯಿಸಿ ಪಾವತಿಸುವುದು',
          'ಬ್ರೌಸರ್ ರಿಫ್ರೆಶ್ ಮಾಡುವುದು',
          'Incognito ಮೋಡ್‌ನಲ್ಲಿ ಪಾವತಿಸುವುದು',
        ],
        correctIndex: 1,
        explanation: 'ತೆರೆದ ಸಾರ್ವಜನಿಕ Wi-Fi ನಲ್ಲಿ ಡೇಟಾ ಕದಿಯುವ ಅಪಾಯವಿದೆ; ಪಾವತಿಗೆ ಮೊಬೈಲ್ ಡೇಟಾ ಸುರಕ್ಷಿತ.',
      },
      {
        id: 'q5',
        category: 'ಆ್ಯಪ್ ಅನುಮತಿಗಳು',
        scenario: 'ಒಂದು ಉಚಿತ ವಾಲ್‌ಪೇಪರ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವಾಗ ನಿಮ್ಮ ಸಂಪೂರ್ಣ SMS ಮತ್ತು Accessibility ಅನುಮತಿ ಕೇಳುತ್ತದೆ.',
        question: 'ನೀವು ಏನು ಮಾಡಬೇಕು?',
        options: [
          'ಮುಂದುವರಿಯಲು Allow ಒತ್ತುವುದು',
          'ಅನುಮತಿ ನಿರಾಕರಿಸಿ ತಕ್ಷಣ ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು',
          'ರಾತ್ರಿ ಮಾತ್ರ ಅನುಮತಿ ನೀಡುವುದು',
          'ಫೋನ್ ರೀಸ್ಟಾರ್ಟ್ ಮಾಡುವುದು',
        ],
        correctIndex: 1,
        explanation: 'ವಾಲ್‌ಪೇಪರ್ ಆ್ಯಪ್‌ಗೆ SMS ಅಥವಾ Accessibility ನಿಯಂತ್ರಣದ ಅಗತ್ಯವೇ ಇಲ್ಲ.',
      },
      {
        id: 'q6',
        category: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆ',
        scenario: 'ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಪೊಲೀಸ್ ವೇಷಧಾರಿ ವ್ಯಕ್ತಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್ ಸಿಕ್ಕಿದೆ, ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸಿ ಎಂದು ಬೆದರಿಸುತ್ತಾನೆ.',
        question: 'ಇದು ಯಾವ ರೀತಿಯ ಸನ್ನಿವೇಶ?',
        options: [
          'ಅಧಿಕೃತ ಆನ್‌ಲೈನ್ ನ್ಯಾಯಾಲಯ ವಿಚಾರಣೆ',
          '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಸೈಬರ್ ವಂಚನೆ—ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ',
          'ಸಾಮಾನ್ಯ ಕೊರಿಯರ್ ಪರಿಶೀಲನೆ',
          'ಪಾಸ್‌ಪೋರ್ಟ್ ಪ್ರಕ್ರಿಯೆ',
        ],
        correctIndex: 1,
        explanation: 'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ವಿಡಿಯೋ ಕರೆ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದಿಲ್ಲ; ಇದು ನಕಲಿ ಬೆದರಿಕೆ.',
      },
      {
        id: 'q7',
        category: 'ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ',
        scenario: 'ನಿಮ್ಮ ಮುಖ್ಯ ಇಮೇಲ್ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಖಾತೆಗೆ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಬೇಕಿದೆ.',
        question: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಇಮೇಲ್‌ಗೆ ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಪಾಸ್‌ವರ್ಡ್ ಯಾವುದು?',
        options: [
          'Kiran@1995',
          '1234567890',
          'River-Lantern-Mango-74!',
          'qwerty@123',
        ],
        correctIndex: 2,
        explanation: 'ಸಂಬಂಧವಿಲ್ಲದ 4 ಪದಗಳು, ಸಂಖ್ಯೆ ಮತ್ತು ಚಿಹ್ನೆಯ ಪಾಸ್‌ಫ್ರೇಸ್ ಊಹಿಸಲು ಅತ್ಯಂತ ಕಷ್ಟಕರ.',
      },
      {
        id: 'q8',
        category: 'WhatsApp .APK ಫೈಲ್',
        scenario: 'ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ WhatsApp ನಲ್ಲಿ "Wedding_Card.apk" ಅಥವಾ "Govt_Scheme.apk" ಫೈಲ್ ಬರುತ್ತದೆ.',
        question: 'ನೀವು ಏನು ಮಾಡಬೇಕು?',
        options: [
          'ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು',
          'ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ—ಅದು OTP ಕದಿಯುವ ಮಾಲ್‌ವೇರ್ ಆಗಿರಬಹುದು',
          'ಗುಂಪುಗಳಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳುವುದು',
          'Unknown Sources ಆನ್ ಮಾಡುವುದು',
        ],
        correctIndex: 1,
        explanation: 'ಮದುವೆ ಕಾರ್ಡ್ ಅಥವಾ ಯೋಜನೆ ಹೆಸರಿನಲ್ಲಿ ಬರುವ .apk ಫೈಲ್‌ಗಳು ಮಾಲ್‌ವೇರ್ ವೈರಸ್ ಆಗಿರುತ್ತವೆ.',
      },
      {
        id: 'q9',
        category: 'ಗೋಲ್ಡನ್ ಅವರ್ ಕ್ರಮ',
        scenario: 'ತಪ್ಪು ಲಿಂಕ್ ನಮೂದಿಸಿದ 5 ನಿಮಿಷದಲ್ಲಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ₹15,000 ಕಡಿತವಾಗುತ್ತದೆ.',
        question: 'ನಿಮ್ಮ ಮೊದಲ ಮತ್ತು ಅತಿ ಮುಖ್ಯ ಹೆಜ್ಜೆ ಯಾವುದು?',
        options: [
          'ಎರಡು ದಿನ ಕಾಯುವುದು',
          'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ, ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸುವುದು',
          'ಕೇವಲ SMS ಅಳಿಸುವುದು',
          'ವಂಚಕರಿಗೆ ಕರೆ ಮಾಡಿ ವಿನಂತಿಸುವುದು',
        ],
        correctIndex: 1,
        explanation: '1930 ಗೆ ತಕ್ಷಣ ವರದಿ ಮಾಡುವುದರಿಂದ ವಂಚನೆಯ ಹಣವನ್ನು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಫ್ರೀಜ್ ಮಾಡಬಹುದು.',
      },
      {
        id: 'q10',
        category: 'ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ',
        scenario: 'ನೀವು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಡೆಲಿವರಿ ಸಂಸ್ಥೆಯ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಯನ್ನು ಹುಡುಕಬೇಕಿದೆ.',
        question: 'ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಮಾರ್ಗ ಯಾವುದು?',
        options: [
          'ಸರ್ಚ್ ರಿಸಲ್ಟ್‌ನ ಮೊದಲ ಜಾಹೀರಾತು ಅಥವಾ ಕಾಮೆಂಟ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು',
          'ಅಧಿಕೃತ ಆ್ಯಪ್, ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ಸಂಖ್ಯೆ ಪಡೆಯುವುದು',
          'ಅಪರಿಚಿತ WhatsApp ಗುಂಪಿನಲ್ಲಿ ಕೇಳುವುದು',
          'SMS ಲಿಂಕ್ ಒಳಗಿನ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು',
        ],
        correctIndex: 1,
        explanation: 'ವಂಚಕರು ಸರ್ಚ್ ಜಾಹೀರಾತು ಮತ್ತು ಮ್ಯಾಪ್‌ಗಳಲ್ಲಿ ನಕಲಿ ಸಂಖ್ಯೆ ಹಾಕುತ್ತಾರೆ; ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ಕಾರ್ಡ್ ಬಳಸಿ.',
      },
    ];
  }
  return [
    {
      id: 'q1',
      category: 'UPI QR Trap',
      scenario: 'While selling an item online, a buyer claims they are sending you ₹5,000 and asks you to scan a QR code and enter your UPI PIN.',
      question: 'What is the safest action to take?',
      options: [
        'Scan the QR code and enter your UPI PIN to receive the ₹5,000',
        'Refuse immediately—entering a UPI PIN or scanning a QR code only sends money OUT',
        'Send ₹1 first to verify the buyer',
        'Share your bank OTP so they can transfer faster',
      ],
      correctIndex: 1,
      explanation: 'You never need to scan a QR code or enter your UPI PIN to receive money or refunds.',
    },
    {
      id: 'q2',
      category: 'Fake KYC SMS',
      scenario: 'You receive an SMS: "URGENT: Your SBI account will be suspended tonight. Update KYC in 2 hours at http://sbi-kyc-update.xyz".',
      question: 'What is the biggest warning sign here?',
      options: [
        'Banks always suspend accounts at midnight',
        'Official banks do not use .xyz domains and do not threaten instant shutdown over unverified links',
        'The message uses standard punctuation',
        'It arrived as an SMS',
      ],
      correctIndex: 1,
      explanation: 'Unofficial .xyz domains combined with urgent threats are classic phishing indicators.',
    },
    {
      id: 'q3',
      category: 'Screen-Sharing Call',
      scenario: 'A caller claiming to be customer support asks you to install AnyDesk or TeamViewer and read out the 9-digit access code to process a refund.',
      question: 'Should you install the remote access app?',
      options: [
        'Yes, so they can type the refund details for you',
        'Only if you turn off mobile data',
        'Never—remote screen-sharing lets scammers see your OTPs and control banking apps',
        'Yes, if they already know your name',
      ],
      correctIndex: 2,
      explanation: 'Legitimate support teams never ask you to install remote screen-sharing apps for refunds or KYC.',
    },
    {
      id: 'q4',
      category: 'Public Wi-Fi',
      scenario: 'You are connected to an open, password-free airport Wi-Fi and need to make a ₹10,000 UPI transfer.',
      question: 'What should you do before paying?',
      options: [
        'Pay directly over the free airport Wi-Fi',
        'Switch briefly to your own 4G/5G mobile data before opening your UPI or bank app',
        'Refresh the browser twice first',
        'Use Incognito mode on the open Wi-Fi',
      ],
      correctIndex: 1,
      explanation: 'Incognito mode does not encrypt Wi-Fi traffic. Switch to your own mobile data for payments.',
    },
    {
      id: 'q5',
      category: 'App Permissions',
      scenario: 'A free flashlight or wallpaper app requests full Read SMS and Accessibility Service permissions right after installation.',
      question: 'What is the safest response?',
      options: [
        'Allow both so the flashlight works properly',
        'Deny the permissions and uninstall the app immediately',
        'Allow SMS only during daytime',
        'Restart the phone and keep the app',
      ],
      correctIndex: 1,
      explanation: 'Simple utility apps never need access to read OTP messages or control your screen.',
    },
    {
      id: 'q6',
      category: 'Digital Arrest Scam',
      scenario: 'A video caller wearing a uniform claims a parcel with illegal items is linked to your Aadhaar, puts you under "digital arrest", and demands a security deposit.',
      question: 'How should you treat this call?',
      options: [
        'Stay on the video call and transfer money to clear your name',
        'Disconnect immediately and report on 1930—Indian police never conduct "digital arrest" or collect money on video calls',
        'Send your Aadhaar photo on WhatsApp',
        'Give them your bank card details',
      ],
      correctIndex: 1,
      explanation: '"Digital arrest" does not exist under Indian law. Hang up and verify or report via 1930.',
    },
    {
      id: 'q7',
      category: 'Password Hygiene',
      scenario: 'You are creating a new password for your primary email and banking logins.',
      question: 'Which password offers the strongest protection for your primary email and banking accounts?',
      options: [
        'Priya@1998',
        '1234567890',
        'River-Lantern-Mango-74!',
        'qwerty@123',
      ],
      correctIndex: 2,
      explanation: 'A long 4-word passphrase with digits and symbols resists dictionary and brute-force attacks far better than word+year patterns.',
    },
    {
      id: 'q8',
      category: 'WhatsApp APK Trap',
      scenario: 'An unknown number sends a file named "Wedding_Invitation.apk" or "RTO_Challan.apk" on WhatsApp.',
      question: 'What should you do with this file?',
      options: [
        'Tap to install it and view the invitation or challan',
        'Do not open or install it—side-loaded .apk files often steal banking OTPs and contacts',
        'Forward it to family members to check',
        'Enable "Install unknown apps" in Settings',
      ],
      correctIndex: 1,
      explanation: 'Malicious .apk files disguised as wedding invites, RTO challans, or KYC updates are a major Android scam vector.',
    },
    {
      id: 'q9',
      category: 'Golden Hour Action',
      scenario: 'Five minutes after entering details on a suspicious link, ₹15,000 is debited from your bank account.',
      question: 'What is the most effective immediate action?',
      options: [
        'Wait 48 hours to see if the transaction reverses automatically',
        'Call 1930 immediately, alert your bank fraud desk, and file a complaint at cybercrime.gov.in',
        'Just delete the SMS message',
        'Call the scammer back and ask for a refund',
      ],
      correctIndex: 1,
      explanation: 'Reporting during the Golden Hour on 1930 helps cyber police freeze fraudulent transfers before cash-out.',
    },
    {
      id: 'q10',
      category: 'Fake Helpline Numbers',
      scenario: 'You need customer support for your bank or a courier parcel.',
      question: 'Where should you get the customer care phone number?',
      options: [
        'From the first sponsored search ad or a social media comment reply',
        'From inside the official app, the back of your bank card, or the official website',
        'From an unknown forward on WhatsApp',
        'From a random link inside an unsolicited SMS',
      ],
      correctIndex: 1,
      explanation: 'Scammers plant fake helpline numbers in search ads and map listings; always verify from official apps or cards.',
    },
  ];
}

export function getEmergencyHelplines(language: Language): EmergencyHelplineEntry[] {
  if (language === 'hi') {
    return [
      {
        region: 'राष्ट्रीय साइबर हेल्पलाइन',
        service: 'वित्तीय साइबर धोखाधड़ी रिपोर्टिंग',
        contact: '1930 (24x7 टोल-फ्री)',
        portal: 'cybercrime.gov.in',
        note: 'लेनदेन फ्रीज़ करने के लिए गोल्डन ऑवर में तुरंत कॉल करें और पोर्टल पर शिकायत दर्ज करें।',
        phoneNumbers: [{ label: 'साइबर फ्रॉड', displayNumber: '1930', telHref: 'tel:1930' }],
        portalUrl: 'https://cybercrime.gov.in',
      },
      {
        region: 'दूरसंचार सुरक्षा · DoT',
        service: 'संचार साथी (चक्षु व खोया फ़ोन ब्लॉक)',
        contact: 'sancharsaathi.gov.in',
        portal: 'चक्षु फ्रॉड रिपोर्ट / CEIR',
        note: 'संदिग्ध कॉल/SMS रिपोर्ट करें, खोया/चोरी फ़ोन ब्लॉक करें और अपने नाम पर जारी सिम जांचें।',
        portalUrl: 'https://sancharsaathi.gov.in',
      },
      {
        region: 'राष्ट्रीय आपातकाल व सहायता',
        service: 'पुलिस / महिला / बाल सहायता',
        contact: '112 · 181 · 1098',
        portal: 'आपातकालीन प्रतिक्रिया सहायता',
        note: 'ब्लैकमेल, धमकी, साइबर उत्पीड़न या तत्काल पुलिस सहायता के लिए कॉल करें।',
        phoneNumbers: [
          { label: 'आपातकाल 112', displayNumber: '112', telHref: 'tel:112' },
          { label: 'महिला हेल्पलाइन', displayNumber: '181', telHref: 'tel:181' },
          { label: 'चाइल्डलाइन', displayNumber: '1098', telHref: 'tel:1098' },
        ],
      },
      {
        region: 'बैंकिंग व UPI विवाद',
        service: 'RBI एकीकृत लोकपाल योजना',
        contact: '14448 · cms.rbi.org.in',
        portal: 'बैंक समाधान के बाद',
        note: 'यदि आपका बैंक 30 दिनों के भीतर अनधिकृत लेनदेन विवाद का समाधान नहीं करता है तो शिकायत दर्ज करें।',
        phoneNumbers: [{ label: 'RBI लोकपाल', displayNumber: '14448', telHref: 'tel:14448' }],
        portalUrl: 'https://cms.rbi.org.in',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        region: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ',
        service: 'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆ ವರದಿ',
        contact: '1930 (24x7 ಟೋಲ್-ಫ್ರೀ)',
        portal: 'cybercrime.gov.in',
        note: 'ಹಣವನ್ನು ಫ್ರೀಜ್ ಮಾಡಲು ಗೋಲ್ಡನ್ ಅವರ್ ಒಳಗೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಮತ್ತು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
        phoneNumbers: [{ label: 'ಸೈಬರ್ ವಂಚನೆ', displayNumber: '1930', telHref: 'tel:1930' }],
        portalUrl: 'https://cybercrime.gov.in',
      },
      {
        region: 'ಟೆಲಿಕಾಂ ಸುರಕ್ಷತೆ · DoT',
        service: 'ಸಂಚಾರ್ ಸಾಥಿ (ಚಕ್ಷು ಮತ್ತು ಫೋನ್ ಬ್ಲಾಕ್)',
        contact: 'sancharsaathi.gov.in',
        portal: 'ಚಕ್ಷು / CEIR ಪೋರ್ಟಲ್',
        note: 'ವಂಚನೆ ಕರೆ/SMS ವರದಿ ಮಾಡಿ, ಕಳೆದ ಫೋನ್ ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಹೆಸರಿನ ಸಿಮ್ ಕಾರ್ಡ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
        portalUrl: 'https://sancharsaathi.gov.in',
      },
      {
        region: 'ತುರ್ತು ಮತ್ತು ನಾಗರಿಕ ರಕ್ಷಣೆ',
        service: 'ಪೊಲೀಸ್ / ಮಹಿಳಾ / ಮಕ್ಕಳ ಸಹಾಯವಾಣಿ',
        contact: '112 · 181 · 1098',
        portal: 'ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಸೇವೆ',
        note: 'ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್, ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ ಅಥವಾ ತಕ್ಷಣದ ಪೊಲೀಸ್ ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಮಾಡಿ.',
        phoneNumbers: [
          { label: 'ತುರ್ತು 112', displayNumber: '112', telHref: 'tel:112' },
          { label: 'ಮಹಿಳಾ ಸಹಾಯ', displayNumber: '181', telHref: 'tel:181' },
          { label: 'ಚೈಲ್ಡ್‌ಲೈನ್', displayNumber: '1098', telHref: 'tel:1098' },
        ],
      },
      {
        region: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು UPI ದೂರು',
        service: 'RBI ಸಂಯೋಜಿತ ಒಂಬುಡ್ಸ್‌ಮನ್',
        contact: '14448 · cms.rbi.org.in',
        portal: 'ಬ್ಯಾಂಕ್ ದೂರು ನಂತರ',
        note: 'ಅನಧಿಕೃತ ವಹಿವಾಟು ದೂರನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ 30 ದಿನಗಳಲ್ಲಿ ಬಗೆಹರಿಸದಿದ್ದರೆ ಇಲ್ಲಿ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.',
        phoneNumbers: [{ label: 'RBI ಸಹಾಯವಾಣಿ', displayNumber: '14448', telHref: 'tel:14448' }],
        portalUrl: 'https://cms.rbi.org.in',
      },
    ];
  }
  return [
    {
      region: 'National Cyber Helpline',
      service: 'Financial Cyber Fraud Reporting',
      contact: '1930 (24x7 Toll-Free)',
      portal: 'cybercrime.gov.in',
      note: 'Call immediately during the Golden Hour to freeze fraudulent transfers and log an official complaint.',
      phoneNumbers: [{ label: 'Cyber Fraud', displayNumber: '1930', telHref: 'tel:1930' }],
      portalUrl: 'https://cybercrime.gov.in',
    },
    {
      region: 'Telecom Safety · DoT',
      service: 'Sanchar Saathi (Chakshu & CEIR)',
      contact: 'sancharsaathi.gov.in',
      portal: 'Report Scam / Block Lost Phone',
      note: 'Report suspected scam calls/SMS via Chakshu, block lost phones, and check SIMs registered in your name.',
      portalUrl: 'https://sancharsaathi.gov.in',
    },
    {
      region: 'National Emergency & Safety',
      service: 'Police / Women / Child Helplines',
      contact: '112 · 181 · 1098',
      portal: 'Emergency Response Support',
      note: 'Reach local police or specialist crisis teams immediately for extortion, threats, or cyber harassment.',
      phoneNumbers: [
        { label: 'Emergency 112', displayNumber: '112', telHref: 'tel:112' },
        { label: 'Women Helpline', displayNumber: '181', telHref: 'tel:181' },
        { label: 'Childline', displayNumber: '1098', telHref: 'tel:1098' },
      ],
    },
    {
      region: 'Banking & UPI Escalation',
      service: 'RBI Integrated Ombudsman Scheme',
      contact: '14448 · cms.rbi.org.in',
      portal: 'Escalation After Bank',
      note: 'Escalate unresolved unauthorized UPI or bank disputes if your bank does not resolve within 30 days.',
      phoneNumbers: [{ label: 'RBI Ombudsman', displayNumber: '14448', telHref: 'tel:14448' }],
      portalUrl: 'https://cms.rbi.org.in',
    },
  ];
}

export function getWifiLocationScenarios(language: Language): WifiLocationScenario[] {
  if (language === 'hi') {
    return [
      {
        id: 'airport',
        place: 'एयरपोर्ट लॉन्ज',
        fakeSsidExample: 'Free_Airport_5G_Guest (बिना पासवर्ड)',
        trapDescription:
          'हमलावर आधिकारिक एयरपोर्ट Wi-Fi जैसा नाम रखकर पोर्टल पर क्रेडिट कार्ड या पासपोर्ट विवरण मांगते हैं।',
        safeMove: 'एयरपोर्ट सहायता डेस्क पर आधिकारिक नाम और OTP लॉगिन सत्यापित करें, और भुगतान के लिए मोबाइल डेटा उपयोग करें।',
      },
      {
        id: 'railway',
        place: 'रेलवे स्टेशन',
        fakeSsidExample: 'RailWire_Free_Fast_NoOTP',
        trapDescription:
          'असली RailWire/स्टेशन Wi-Fi आमतौर पर मोबाइल नंबर OTP लेता है; बिना OTP वाले क्लोन नेटवर्क ट्रैफ़िक जासूसी कर सकते हैं।',
        safeMove: 'केवल आधिकारिक पोर्टल से जुड़ें और स्टेशन पर IRCTC/UPI लॉगिन के लिए 4G/5G डेटा चुनें।',
      },
      {
        id: 'cafe',
        place: 'कैफ़े व रेस्तरां',
        fakeSsidExample: 'Cafe_Free_Open_WiFi',
        trapDescription:
          'कोई बाहरी व्यक्ति कैफ़े के बाहर कार में बैठकर मिलते-जुलते नाम का ओपन हॉटस्पॉट चला सकता है।',
        safeMove: 'हमेशा काउंटर पर मौजूद स्टाफ़ से सटीक Wi-Fi नाम और WPA2 पासवर्ड पूछें।',
      },
      {
        id: 'hotel',
        place: 'होटल व गेस्टहाउस',
        fakeSsidExample: 'Hotel_Guest_5G_Bonus',
        trapDescription:
          'सैकड़ों मेहमान एक ही नेटवर्क पर होते हैं या नकली लॉगिन पेज आपसे कमरा नंबर, ईमेल व कार्ड मांग सकता है।',
        safeMove: 'रिसेप्शन कार्ड पर लिखा नाम जांचें और कम से कम बैंकिंग कार्य मोबाइल डेटा पर ही करें।',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        id: 'airport',
        place: 'ವಿಮಾನ ನಿಲ್ದಾಣ',
        fakeSsidExample: 'Free_Airport_5G_Guest (ತೆರೆದ ನೆಟ್‌ವರ್ಕ್)',
        trapDescription:
          'ವಂಚಕರು ಅಧಿಕೃತ ನಿಲ್ದಾಣದ ಹೆಸರನ್ನು ಹೋಲುವ ಹಾಟ್‌ಸ್ಪಾಟ್ ಸೃಷ್ಟಿಸಿ ಲಾಗಿನ್ ಪುಟದಲ್ಲಿ ಕಾರ್ಡ್ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್ ವಿವರ ಕೇಳಬಹುದು.',
        safeMove: 'ಹೆಲ್ಪ್ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಅಧಿಕೃತ Wi-Fi ಹೆಸರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಹಣಕಾಸು ಕೆಲಸಗಳಿಗೆ ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸಿ.',
      },
      {
        id: 'railway',
        place: 'ರೈಲು ನಿಲ್ದಾಣ',
        fakeSsidExample: 'RailWire_Free_Fast_NoOTP',
        trapDescription:
          'ನಿಜವಾದ RailWire Wi-Fi ಸಾಮಾನ್ಯವಾಗಿ ಮೊಬೈಲ್ OTP ಕೇಳುತ್ತದೆ; OTP ಇಲ್ಲದ ನಕಲಿ ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಡೇಟಾವನ್ನು ಕದಿಯಬಹುದು.',
        safeMove: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮಾತ್ರ ಬಳಸಿ ಮತ್ತು IRCTC ಅಥವಾ UPI ಪಾವತಿಗೆ 4G/5G ಡೇಟಾ ಬಳಸಿ.',
      },
      {
        id: 'cafe',
        place: 'ಕೆಫೆ ಮತ್ತು ರೆಸ್ಟೋರೆಂಟ್',
        fakeSsidExample: 'Cafe_Free_Open_WiFi',
        trapDescription:
          'ಕೆಫೆಯ ಹೊರಗೆ ಕುಳಿತ ದಾಳಿಕೋರರು ಕೆಫೆಯ ಹೆಸರಿನಲ್ಲೇ ಪಾಸ್‌ವರ್ಡ್ ರಹಿತ ನಕಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್ ನಡೆಸಬಹುದು.',
        safeMove: 'ಯಾವಾಗಲೂ ಸಿಬ್ಬಂದಿಯಿಂದ ನಿಖರ Wi-Fi ಹೆಸರು ಮತ್ತು WPA2 ಪಾಸ್‌ವರ್ಡ್ ಕೇಳಿ ಪಡೆಯಿರಿ.',
      },
      {
        id: 'hotel',
        place: 'ಹೋಟೆಲ್ ಮತ್ತು ಲಾಡ್ಜ್',
        fakeSsidExample: 'Hotel_Guest_5G_Bonus',
        trapDescription:
          'ಹಂಚಿಕೊಂಡ ಹೋಟೆಲ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳಲ್ಲಿ ನಕಲಿ ಲಾಗಿನ್ ಪುಟಗಳು ಇಮೇಲ್ ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ಕೇಳಬಹುದು.',
        safeMove: 'ರಿಸೆಪ್ಷನ್ ನೀಡಿದ ಅಧಿಕೃತ ವಿವರ ದೃಢೀಕರಿಸಿ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ ಸ್ವಂತ ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸಿ.',
      },
    ];
  }
  return [
    {
      id: 'airport',
      place: 'Airport Lounges',
      fakeSsidExample: 'Free_Airport_5G_Guest (Open)',
      trapDescription:
        'Attackers create an open hotspot mimicking the airport name and serve a fake login page requesting credit card or passport details.',
      safeMove: 'Confirm the official airport Wi-Fi name and OTP portal at the help desk, and use mobile data for payments.',
    },
    {
      id: 'railway',
      place: 'Railway Stations',
      fakeSsidExample: 'RailWire_Free_Fast_NoOTP',
      trapDescription:
        'Genuine station Wi-Fi uses a verified mobile OTP portal; lookalike open networks without authentication can intercept traffic.',
      safeMove: 'Verify the official station portal and switch to your 4G/5G data before opening IRCTC or UPI apps.',
    },
    {
      id: 'cafe',
      place: 'Cafés & Coworking',
      fakeSsidExample: 'Cafe_Free_Open_WiFi',
      trapDescription:
        'Someone nearby can broadcast a password-free hotspot matching the café name so phones auto-connect silently.',
      safeMove: 'Ask café staff for the exact SSID and WPA2 password written on their board or receipt.',
    },
    {
      id: 'hotel',
      place: 'Hotels & Hostels',
      fakeSsidExample: 'Hotel_Guest_5G_Bonus',
      trapDescription:
        'Shared guest networks let attackers spoof login pages asking for room numbers, personal emails, or card verification.',
      safeMove: 'Verify the exact guest network details at reception and avoid netbanking on shared hotel Wi-Fi.',
    },
  ];
}

export function getWifiRiskTopics(language: Language): WifiRiskTopic[] {
  if (language === 'hi') {
    return [
      {
        id: 'evil-twin',
        code: 'THREAT 01',
        title: 'ईविल ट्विन (नकली) हॉटस्पॉट',
        riskLevel: 'high',
        summary: 'एक जैसा दिखने वाला नकली Wi-Fi नेटवर्क जो असली राउटर की नकल करके आपका पूरा इंटरनेट ट्रैफ़िक देख सकता है।',
        warningSigns: [
          'एयरपोर्ट या कैफ़े के नाम से मिलते-जुलते दो नेटवर्क दिखना',
          'बिना किसी पासवर्ड या OTP के तुरंत कनेक्ट हो जाना',
        ],
        protection: 'जुड़ने से पहले हमेशा स्टाफ़ से सटीक SSID नाम पूछें और संदिग्ध ओपन नेटवर्क भूल जाएं (Forget Network)।',
      },
      {
        id: 'unencrypted-traffic',
        code: 'THREAT 02',
        title: 'बिना एन्क्रिप्शन HTTP ट्रैफ़िक जासूसी',
        riskLevel: 'high',
        summary: 'असुरक्षित वेबसाइटों (HTTP) या खुले Wi-Fi पर भेजा गया डेटा आस-पास के हमलावरों द्वारा पढ़ा जा सकता है।',
        warningSigns: [
          'एड्रेस बार में "Not Secure" या खुला ताला दिखना',
          'ब्राउज़र में अचानक सर्टिफिकेट चेतावनी पॉप-अप आना',
        ],
        protection: 'केवल HTTPS पैडलॉक वाली साइटें खोलें और लॉगिन या भुगतान के लिए मोबाइल डेटा का उपयोग करें।',
      },
      {
        id: 'fake-captive-portal',
        code: 'THREAT 03',
        title: 'नकली लॉगिन / कैप्टिव पोर्टल पेज',
        riskLevel: 'high',
        summary: 'मुफ़्त इंटरनेट देने के बहाने खुलने वाला वेब पेज जो आपसे सोशल मीडिया लॉगिन, आधार या कार्ड नंबर मांगता है।',
        warningSigns: [
          'मुफ़्त Wi-Fi के लिए बैंक कार्ड, CVV या पासवर्ड मांगना',
          'ब्राउज़र अपडेट या प्लग-इन डाउनलोड (.apk/.exe) करने को कहना',
        ],
        protection: 'लॉगिन पेज पर कभी भी पासवर्ड, बैंकिंग जानकारी या डाउनलोड फाइल स्वीकार न करें।',
      },
      {
        id: 'auto-connect',
        code: 'THREAT 04',
        title: 'ऑटो-कनेक्ट और पुरानी डिवाइस शेयरिंग',
        riskLevel: 'medium',
        summary: 'फ़ोन अपने आप पुराने नाम वाले खुले Wi-Fi से जुड़ जाता है, जिसका फायदा हमलावर उठा सकते हैं।',
        warningSigns: [
          'बिना अनुमति के फ़ोन का अनजान पब्लिक Wi-Fi से जुड़ जाना',
          'लैपटॉप पर फ़ाइल/प्रिंटर शेयरिंग "Public" के बजाय "Private" मोड में होना',
        ],
        protection: 'अनावश्यक होने पर Wi-Fi और Auto-Join बंद रखें तथा पब्लिक नेटवर्क पर फ़ाइल शेयरिंग ऑफ़ रखें।',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        id: 'evil-twin',
        code: 'ಅಪಾಯ 01',
        title: 'ಈವಿಲ್ ಟ್ವಿನ್ (ನಕಲಿ) ಹಾಟ್‌ಸ್ಪಾಟ್',
        riskLevel: 'high',
        summary: 'ನಿಜವಾದ ವಿಮಾನ ನಿಲ್ದಾಣ ಅಥವಾ ಕೆಫೆ ಹೆಸರನ್ನೇ ನಕಲಿಸಿ ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಟ್ರಾಫಿಕ್ ಅನ್ನು ಕದಿಯುವ ನಕಲಿ Wi-Fi.',
        warningSigns: [
          'ಒಂದೇ ಹೆಸರಿನಂತಿರುವ ಎರಡು Wi-Fi ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಕಾಣಿಸುವುದು',
          'ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದೆಯೇ ನೇರವಾಗಿ ಸಂಪರ್ಕಗೊಳ್ಳುವುದು',
        ],
        protection: 'ಯಾವಾಗಲೂ ಸಿಬ್ಬಂದಿಯಿಂದ ನಿಖರ SSID ಹೆಸರು ದೃಢೀಕರಿಸಿ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ನೆಟ್‌ವರ್ಕ್‌ಗಳನ್ನು Forget ಮಾಡಿ.',
      },
      {
        id: 'unencrypted-traffic',
        code: 'ಅಪಾಯ 02',
        title: 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗದ HTTP ಡೇಟಾ ಕಳ್ಳತನ',
        riskLevel: 'high',
        summary: 'HTTP ಪುಟಗಳು ಅಥವಾ ತೆರೆದ Wi-Fi ನಲ್ಲಿರುವ ಮಾಹಿತಿಯನ್ನು ಅದೇ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿರುವವರು ಗಮನಿಸಬಹುದು.',
        warningSigns: [
          'ಬ್ರೌಸರ್‌ನಲ್ಲಿ "Not Secure" ಎಚ್ಚರಿಕೆ ಕಾಣಿಸುವುದು',
          'ಪ್ರಮಾಣಪತ್ರ (Certificate) ದೋಷದ ಸಂದೇಶ ಬರುವುದು',
        ],
        protection: 'HTTPS ಪ್ಯಾಡ್‌ಲಾಕ್ ಇರುವ ತಾಣಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ ಮತ್ತು ಪಾವತಿಗಳಿಗೆ 4G/5G ಡೇಟಾ ಬಳಸಿ.',
      },
      {
        id: 'fake-captive-portal',
        code: 'ಅಪಾಯ 03',
        title: 'ನಕಲಿ ಲಾಗಿನ್ / ಕ್ಯಾಪ್ಟಿವ್ ಪೋರ್ಟಲ್ ಪುಟಗಳು',
        riskLevel: 'high',
        summary: 'ಉಚಿತ ಇಂಟರ್ನೆಟ್ ಹೆಸರಿನಲ್ಲಿ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್, ಆಧಾರ್ ಅಥವಾ ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವ ವಂಚನೆ ಪುಟ.',
        warningSigns: [
          'Wi-Fi ಸಂಪರ್ಕಕ್ಕೆ ಕಾರ್ಡ್ ವಿವರ, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದು',
          'ಇಂಟರ್ನೆಟ್ ಪಡೆಯಲು ಆ್ಯಪ್ (.apk/.exe) ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುವುದು',
        ],
        protection: 'ಲಾಗಿನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ಬ್ಯಾಂಕ್ ವಿವರ ನಮೂದಿಸಬೇಡಿ ಅಥವಾ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.',
      },
      {
        id: 'auto-connect',
        code: 'ಅಪಾಯ 04',
        title: 'ಸ್ವಯಂಚಾಲಿತ ಸಂಪರ್ಕ (Auto-Join) ಅಪಾಯ',
        riskLevel: 'medium',
        summary: 'ನಿಮ್ಮ ಫೋನ್ ಹಿಂದೆ ಬಳಸಿದ ತೆರೆದ Wi-Fi ಹೆಸರನ್ನು ಕಂಡಾಗ ತಾನಾಗೇ ನಕಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗೆ ಸಂಪರ್ಕಗೊಳ್ಳಬಹುದು.',
        warningSigns: [
          'ನೀವು ಆಯ್ಕೆ ಮಾಡದೆಯೇ ಫೋನ್ ಪಬ್ಲಿಕ್ Wi-Fi ಗೆ ಸೇರಿಕೊಳ್ಳುವುದು',
          'ಲ್ಯಾಪ್‌ಟಾಪ್‌ನಲ್ಲಿ ಫೈಲ್ ಶೇರಿಂಗ್ ಆನ್ ಆಗಿರುವುದು',
        ],
        protection: 'ಬಳಕೆಯಲ್ಲಿಲ್ಲದಾಗ ಸಾರ್ವಜನಿಕ Wi-Fi ಗೆ Auto-Join ಆಫ್ ಮಾಡಿ ಮತ್ತು ಫೈಲ್ ಶೇರಿಂಗ್ ನಿಲ್ಲಿಸಿ.',
      },
    ];
  }
  return [
    {
      id: 'evil-twin',
      code: 'THREAT 01',
      title: 'Evil Twin (Lookalike) Hotspots',
      riskLevel: 'high',
      summary: 'A rogue hotspot using a nearly identical name to a trusted airport, station, or café Wi-Fi to intercept your traffic.',
      warningSigns: [
        'Two networks with almost the same public venue name',
        'An "open" version with no padlock next to a password-protected official one',
      ],
      protection: 'Confirm the exact SSID with staff and tap "Forget Network" on unused public hotspots.',
    },
    {
      id: 'unencrypted-traffic',
      code: 'THREAT 02',
      title: 'Unencrypted Traffic & SSL Strip Risks',
      riskLevel: 'high',
      summary: 'On unencrypted connections or older WEP networks, attackers nearby can inspect plain HTTP pages or tamper with downloads.',
      warningSigns: [
        'Address bar shows "Not Secure" or missing HTTPS padlock',
        'Unexpected browser certificate warnings on familiar sites',
      ],
      protection: 'Never bypass HTTPS warnings and switch to 4G/5G mobile data before signing in to banking or email.',
    },
    {
      id: 'fake-captive-portal',
      code: 'THREAT 03',
      title: 'Malicious Captive Portal Login Traps',
      riskLevel: 'high',
      summary: 'Fake Wi-Fi welcome pages ask for Aadhaar, credit card numbers, social logins, or trick users into downloading fake update APKs.',
      warningSigns: [
        'Wi-Fi login page asks for banking cards, CVV, or personal passwords',
        'Portal prompts you to install an app or certificate to access the internet',
      ],
      protection: 'Disconnect immediately if a captive portal asks for sensitive personal data or file downloads.',
    },
    {
      id: 'auto-connect',
      code: 'THREAT 04',
      title: 'Silent Auto-Connect & Shared Network Exposure',
      riskLevel: 'medium',
      summary: 'Phones left on "Auto-Join" can silently reconnect to an attacker’s hotspot broadcasting a familiar public SSID.',
      warningSigns: [
        'Device connects automatically in a crowded area without tapping',
        'File sharing or AirDrop/Nearby Share left open to everyone',
      ],
      protection: 'Disable Auto-Join for public networks and turn off Wi-Fi when traveling between places.',
    },
  ];
}
