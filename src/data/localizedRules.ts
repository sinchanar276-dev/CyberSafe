import type {
  Language,
  MessageChannel,
  MessageIndicatorHit,
  PasswordCrackTier,
  PasswordFindingId,
  PasswordSuggestionId,
  RiskLevel,
  UrlAnalysisResult,
  UrlRuleFinding,
} from '../types/cybersafe';

export interface MessageSamplePreset {
  label: string;
  channel: MessageChannel;
  text: string;
}

export function getUrlSamplePresets(language: Language): Array<{ label: string; url: string }> {
  if (language === 'hi') {
    return [
      { label: 'फर्जी SBI KYC लिंक', url: 'http://onlinesbi-kyc-verify-update.xyz/login' },
      { label: 'नकली Paytm शॉर्ट लिंक', url: 'https://bit.ly/paytm-cash-kyc-claim' },
      { label: 'संदिग्ध APK डाउनलोड', url: 'http://198.51.100.24/rewards/claim-bonus.apk' },
      { label: 'आधिकारिक UIDAI पोर्टल', url: 'https://uidai.gov.in' },
    ];
  }
  if (language === 'kn') {
    return [
      { label: 'ನಕಲಿ SBI KYC ಲಿಂಕ್', url: 'http://onlinesbi-kyc-verify-update.xyz/login' },
      { label: 'ನಕಲಿ Paytm ಶಾರ್ಟ್ ಲಿಂಕ್', url: 'https://bit.ly/paytm-cash-kyc-claim' },
      { label: 'ಅಪಾಯಕಾರಿ APK ಡೌನ್‌ಲೋಡ್', url: 'http://198.51.100.24/rewards/claim-bonus.apk' },
      { label: 'ಅಧಿಕೃತ UIDAI ಜಾಲತಾಣ', url: 'https://uidai.gov.in' },
    ];
  }
  return [
    { label: 'Fake SBI KYC Link', url: 'http://onlinesbi-kyc-verify-update.xyz/login' },
    { label: 'Shortened Reward Trap', url: 'https://bit.ly/paytm-cash-kyc-claim' },
    { label: 'Direct IP + APK Payload', url: 'http://198.51.100.24/rewards/claim-bonus.apk' },
    { label: 'Official UIDAI Portal', url: 'https://uidai.gov.in' },
  ];
}

export function getLocalizedUrlParseError(
  parseError: string | undefined,
  language: Language
): string | undefined {
  if (!parseError) return undefined;
  if (language === 'hi') {
    if (parseError.includes('enter a website')) {
      return 'जांच करने के लिए कृपया एक वेबसाइट URL दर्ज करें।';
    }
    return 'यह टेक्स्ट मान्य वेब URL के रूप में नहीं पढ़ा जा सका। स्पेस या गलत चिह्नों की जांच करें।';
  }
  if (language === 'kn') {
    if (parseError.includes('enter a website')) {
      return 'ಪರಿಶೀಲಿಸಲು ದಯವಿಟ್ಟು ವೆಬ್‌ಸೈಟ್ URL ನಮೂದಿಸಿ.';
    }
    return 'ಈ ಪಠ್ಯವನ್ನು ಮಾನ್ಯ ವೆಬ್ URL ಆಗಿ ಓದಲಾಗಲಿಲ್ಲ. ಖಾಲಿ ಜಾಗ ಅಥವಾ ತಪ್ಪು ಅಕ್ಷರಗಳಿವೆಯೇ ಪರಿಶೀಲಿಸಿ.';
  }
  return parseError;
}

const URL_PASSED_CHECKS_LOCALE: Record<Language, Record<string, string>> = {
  en: {},
  hi: {
    'Uses a standard named domain rather than a raw IP address':
      'कच्चे IP पते के बजाय मानक नाम वाले डोमेन का उपयोग करता है',
    'No "@" credential-masking trick detected':
      'कोई "@" क्रेडेंशियल-मास्किंग ट्रिक नहीं मिली',
    'No Punycode (xn--) homograph encoding detected':
      'कोई Punycode (xn--) नकली अक्षर एन्कोडिंग नहीं मिली',
    'Uses HTTPS encrypted protocol': 'HTTPS एन्क्रिप्टेड प्रोटोकॉल का उपयोग करता है',
    'Not disguised behind a known URL shortener':
      'किसी ज्ञात URL शॉर्टनर के पीछे छिपा नहीं है',
    'Normal subdomain depth': 'सामान्य सबडोमेन स्तर',
    'URL length is within normal bounds': 'URL की लंबाई सामान्य सीमा के भीतर है',
  },
  kn: {
    'Uses a standard named domain rather than a raw IP address':
      'ನೇರ IP ವಿಳಾಸದ ಬದಲಾಗಿ ಸಾಮಾನ್ಯ ಡೊಮೇನ್ ಹೆಸರನ್ನು ಬಳಸುತ್ತದೆ',
    'No "@" credential-masking trick detected':
      '"@" ಚಿಹ್ನೆಯ ವಂಚನೆ ತಂತ್ರ ಕಂಡುಬಂದಿಲ್ಲ',
    'No Punycode (xn--) homograph encoding detected':
      'Punycode (xn--) ನಕಲಿ ಅಕ್ಷರ ಎನ್‌ಕೋಡಿಂಗ್ ಕಂಡುಬಂದಿಲ್ಲ',
    'Uses HTTPS encrypted protocol': 'HTTPS ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ ಪ್ರೋಟೋಕಾಲ್ ಬಳಸುತ್ತದೆ',
    'Not disguised behind a known URL shortener':
      'ತಿಳಿದಿರುವ URL ಶಾರ್ಟ್‌ನರ್ ಹಿಂದೆ ಮರೆಮಾಚಲಾಗಿಲ್ಲ',
    'Normal subdomain depth': 'ಸಾಮಾನ್ಯ ಸಬ್‌ಡೊಮೇನ್ ಮಟ್ಟ',
    'URL length is within normal bounds': 'URL ಉದ್ದ ಸಾಮಾನ್ಯ ಮಿತಿಯಲ್ಲಿದೆ',
  },
};

export function getLocalizedUrlPassedChecks(
  result: UrlAnalysisResult,
  language: Language
): string[] {
  if (language === 'en') return result.passedChecks;
  const map = URL_PASSED_CHECKS_LOCALE[language];
  return result.passedChecks.map((item) => map[item] ?? item);
}

export function getLocalizedUrlPrecautions(
  result: UrlAnalysisResult,
  language: Language
): string[] {
  if (language === 'en') return result.precautions;
  if (language === 'hi') {
    if (result.riskLevel === 'high') {
      return [
        'इस लिंक को न खोलें और कोई भी पासवर्ड, OTP या बैंकिंग जानकारी दर्ज न करें।',
        'आधिकारिक ऐप खोलें या नए टैब में सही वेबसाइट का पता खुद टाइप करें।',
        'यदि यह SMS, WhatsApp या ईमेल से आया है, तो भेजने वाले को ब्लॉक व रिपोर्ट करें।',
      ];
    }
    if (result.riskLevel === 'medium') {
      return [
        'क्लिक करने से पहले पहले "/" के ठीक बाईं ओर मुख्य डोमेन नाम ध्यान से जांचें।',
        'आधिकारिक चैनल से पुष्टि होने तक लॉगिन या भुगतान करने से बचें।',
        'शॉर्ट लिंक होने पर भेजने वाले से पूरा गंतव्य पता पूछें।',
      ];
    }
    return [
      'नियम-आधारित जांच में कोई बड़ा फ़िशिंग ढांचा नहीं मिला।',
      'कम जोखिम वाले URL भी नए स्कैम हो सकते हैं—संवेदनशील जानकारी साझा करने से पहले प्रेषक की पुष्टि करें।',
      'ब्राउज़र में पैडलॉक आइकन और डोमेन की सटीक वर्तनी जरूर देखें।',
    ];
  }
  if (result.riskLevel === 'high') {
    return [
      'ಈ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ ಮತ್ತು ಯಾವುದೇ ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ನಮೂದಿಸಬೇಡಿ.',
      'ನಿಮ್ಮ ಅಧಿಕೃತ ಆ್ಯಪ್ ತೆರೆಯಿರಿ ಅಥವಾ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸರಿಯಾದ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ನೀವೇ ಟೈಪ್ ಮಾಡಿ.',
      'ಇದು SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಬಂದಿದ್ದರೆ ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮತ್ತು ರಿಪೋರ್ಟ್ ಮಾಡಿ.',
    ];
  }
  if (result.riskLevel === 'medium') {
    return [
      'ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಮೊದಲ "/" ಚಿಹ್ನೆಯ ಮುಂಚಿನ ಮುಖ್ಯ ಡೊಮೇನ್ ಹೆಸರನ್ನು ಗಮನಿಸಿ.',
      'ಅಧಿಕೃತ ಮೂಲದಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವವರೆಗೆ ಲಾಗಿನ್ ಅಥವಾ ಪಾವತಿ ಮಾಡಬೇಡಿ.',
      'ಶಾರ್ಟ್ ಲಿಂಕ್ ಆಗಿದ್ದರೆ ಪೂರ್ಣ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ಕೇಳಿ ದೃಢೀಕರಿಸಿ.',
    ];
  }
  return [
    'ನಮ್ಮ ನಿಯಮ-ಆಧಾರಿತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪ್ರಮುಖ ಫಿಶಿಂಗ್ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    'ಕಡಿಮೆ ಅಪಾಯದ ಲಿಂಕ್‌ಗಳೂ ಹೊಸ ವಂಚನೆ ತಾಣಗಳಾಗಿರಬಹುದು—ಯಾವಾಗಲೂ ಕಳುಹಿಸಿದವರನ್ನು ಪರಿಶೀಲಿಸಿ.',
    'ಬ್ರೌಸರ್ ಪ್ಯಾಡ್‌ಲಾಕ್ ಚಿಹ್ನೆ ಮತ್ತು ಡೊಮೇನ್ ಸ್ಪೆಲ್ಲಿಂಗ್ ಅನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
  ];
}

const URL_FINDING_LOCALE: Record<
  Language,
  Record<string, { title: string; category: string; explanation: string }>
> = {
  en: {},
  hi: {
    'malformed-syntax': {
      title: 'अमान्य या टूटा हुआ URL ढांचा',
      category: 'URL संरचना',
      explanation: 'हमलावर मानक डोमेन प्रारूप छिपाने के लिए टूटे या अस्पष्ट लिंक का उपयोग करते हैं।',
    },
    'ip-host': {
      title: 'डोमेन नाम के बजाय IP एड्रेस का उपयोग',
      category: 'होस्ट पहचान',
      explanation: 'वैध कंपनियां पंजीकृत डोमेन नाम का उपयोग करती हैं। कच्चे IP पते अक्सर अस्थायी फ़िशिंग पेजों के लिए उपयोग होते हैं।',
    },
    'at-symbol': {
      title: '"@" द्वारा असली डोमेन छिपाने का चिह्न',
      category: 'भ्रम पैदा करना',
      explanation: 'URL में "@" से पहले का टेक्स्ट उपयोगकर्ता नाम माना जाता है और ब्राउज़र "@" के बाद वाले डोमेन से जुड़ता है।',
    },
    punycode: {
      title: 'Punycode या नॉन-ASCII अक्षर मिले',
      category: 'होमोग्राफ़ नकल',
      explanation: 'Punycode ("xn--") मिलते-जुलते अक्षरों की मदद से असली ब्रांड जैसा नकली डोमेन बना सकता है।',
    },
    'insecure-http': {
      title: 'असुरक्षित बिना-एन्क्रिप्शन HTTP कनेक्शन',
      category: 'परिवहन सुरक्षा',
      explanation: 'यह लिंक HTTPS के बजाय HTTP उपयोग करता है, जिससे भेजा गया डेटा रास्ते में पकड़ा जा सकता है।',
    },
    'url-shortener': {
      title: 'URL शॉर्टनिंग सेवा मिली',
      category: 'गंतव्य छिपाना',
      explanation: 'शॉर्ट लिंक क्लिक करने से पहले असली वेबसाइट का पता छिपा देते हैं।',
    },
    'excessive-subdomains': {
      title: 'अत्यधिक सबडोमेन स्तर',
      category: 'डोमेन संरचना',
      explanation: 'हमलावर भरोसेमंद शब्दों को सबडोमेन में भरकर असली मुख्य डोमेन को मोबाइल स्क्रीन से बाहर धकेल देते हैं।',
    },
    'elevated-subdomains': {
      title: 'कई सबडोमेन स्तर मौजूद',
      category: 'डोमेन संरचना',
      explanation: 'साइट पर भरोसा करने से पहले हमेशा सबसे दाईं ओर स्थित मुख्य डोमेन जांचें।',
    },
    'very-long-url': {
      title: 'असामान्य रूप से बहुत लंबा URL',
      category: 'URL संरचना',
      explanation: 'बहुत लंबे URL (>120 अक्षर) अक्सर रीडायरेक्ट पैरामीटर या नकली सबडोमेन छिपाने के लिए उपयोग होते हैं।',
    },
    'long-url': {
      title: 'मध्यम से लंबा URL',
      category: 'URL संरचना',
      explanation: '75 से अधिक अक्षरों वाले URL में छिपे रीडायरेक्ट पैरामीटर की जांच अवश्य करें।',
    },
    'many-suspicious-keywords': {
      title: 'कई जल्दबाज़ी या पासवर्ड से जुड़े शब्द',
      category: 'सोशल इंजीनियरिंग',
      explanation: 'फ़िशिंग लिंक में "verify", "secure", "login", "kyc" या "update" जैसे शब्दों की भरमार रहती है।',
    },
    'suspicious-keywords': {
      title: 'लिंक में संवेदनशील क्रिया शब्द',
      category: 'सोशल इंजीनियरिंग',
      explanation: 'लॉगिन या KYC जैसे शब्द पाए गए हैं—साइन इन करने से पहले आधिकारिक डोमेन की पुष्टि करें।',
    },
    typosquatting: {
      title: 'ब्रांड की मिलती-जुलती नकली स्पेलिंग',
      category: 'ब्रांड नकल',
      explanation: 'डोमेन में किसी प्रसिद्ध ब्रांड की नकल करने के लिए अक्षरों में सूक्ष्म बदलाव ("1" या "0") किया गया है।',
    },
    'brand-in-unofficial-domain': {
      title: 'अनौपचारिक डोमेन के अंदर प्रसिद्ध ब्रांड नाम',
      category: 'ब्रांड नकल',
      explanation: 'डोमेन में एक प्रसिद्ध ब्रांड का नाम शामिल है, जबकि मुख्य डोमेन आधिकारिक नहीं है।',
    },
    'high-risk-tld': {
      title: 'अक्सर दुरुपयोग होने वाला डोमेन एक्सटेंशन',
      category: 'डोमेन प्रतिष्ठा',
      explanation: 'सस्ते या मुफ़्त डोमेन एक्सटेंशन का उपयोग डिस्पोजेबल फ़िशिंग साइटों के लिए अधिक होता है।',
    },
    'excessive-hyphens': {
      title: 'डोमेन नाम में कई हाइफ़न (-)',
      category: 'URL संरचना',
      explanation: 'वैध संगठन आमतौर पर 3 या अधिक हाइफ़न वाले डोमेन उपयोग नहीं करते।',
    },
    'non-standard-port': {
      title: 'गैर-मानक नेटवर्क पोर्ट',
      category: 'URL संरचना',
      explanation: 'आधिकारिक वेबसाइटें डिफ़ॉल्ट पोर्ट (443/80) उपयोग करती हैं; कस्टम पोर्ट संदिग्ध हो सकते हैं।',
    },
    'double-slash-path': {
      title: 'पाथ में डबल स्लैश ("//") रीडायरेक्ट पैटर्न',
      category: 'URL संरचना',
      explanation: 'पाथ में अतिरिक्त "//" ओपन-रीडायरेक्ट जाल का संकेत हो सकता है।',
    },
    'url-encoding-obfuscation': {
      title: 'URL में अत्यधिक प्रतिशत-एन्कोडिंग',
      category: 'भ्रम पैदा करना',
      explanation: 'बार-बार %40 या %2F जैसे कोड असली गंतव्य को छिपाने के लिए उपयोग किए जा सकते हैं।',
    },
    'direct-executable': {
      title: 'सीधा ऐप या इंस्टॉलर (.apk/.exe) डाउनलोड लिंक',
      category: 'खतरनाक फ़ाइल',
      explanation: 'यह लिंक सीधे किसी इंस्टॉलर फ़ाइल की ओर जाता है। अनजान लिंक से कभी ऐप इंस्टॉल न करें।',
    },
  },
  kn: {
    'malformed-syntax': {
      title: 'ತಪ್ಪಾದ ಅಥವಾ ಮುರಿದ URL ವಿನ್ಯಾಸ',
      category: 'URL ರಚನೆ',
      explanation: 'ವಂಚಕರು ಪ್ರಮಾಣಿತ ಡೊಮೇನ್ ರೂಪವನ್ನು ಮರೆಮಾಚಲು ಅಸಮರ್ಪಕ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.',
    },
    'ip-host': {
      title: 'ಡೊಮೇನ್ ಹೆಸರಿನ ಬದಲಾಗಿ IP ವಿಳಾಸ ಬಳಕೆ',
      category: 'ಹೋಸ್ಟ್ ಗುರುತು',
      explanation: 'ಅಧಿಕೃತ ಸೇವೆಗಳು ನೋಂದಾಯಿತ ಡೊಮೇನ್ ಹೆಸರನ್ನು ಬಳಸುತ್ತವೆ; ನೇರ IP ವಿಳಾಸಗಳನ್ನು ತಾತ್ಕಾಲಿಕ ಫಿಶಿಂಗ್ ಪುಟಗಳಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ.',
    },
    'at-symbol': {
      title: '"@" ಚಿಹ್ನೆಯಿಂದ ಅಸಲಿ ಡೊಮೇನ್ ಮರೆಮಾಚುವಿಕೆ',
      category: 'ಗೊಂದಲ ತಂತ್ರ',
      explanation: '"@" ಮುಂಚಿನ ಪಠ್ಯವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಬ್ರೌಸರ್ "@" ನಂತರದ ಡೊಮೇನ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
    },
    punycode: {
      title: 'Punycode ಅಥವಾ ನಾನ್-ASCII ಅಕ್ಷರಗಳು ಪತ್ತೆಯಾಗಿವೆ',
      category: 'ಹೋಮೋಗ್ರಾಫ್ ನಕಲು',
      explanation: 'Punycode ("xn--") ಒಂದೇ ರೀತಿ ಕಾಣುವ ಅಕ್ಷರಗಳಿಂದ ನಕಲಿ ಬ್ರ್ಯಾಂಡ್ ಡೊಮೇನ್ ಸೃಷ್ಟಿಸಬಲ್ಲದು.',
    },
    'insecure-http': {
      title: 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗದ ಅಸುರಕ್ಷಿತ HTTP ಸಂಪರ್ಕ',
      category: 'ಸಂಪರ್ಕ ಭದ್ರತೆ',
      explanation: 'ಈ ಲಿಂಕ್ HTTPS ಬದಲಾಗಿ HTTP ಬಳಸುತ್ತಿದೆ; ಮಾಹಿತಿ ಕದಿಯಲ್ಪಡುವ ಅಪಾಯವಿದೆ.',
    },
    'url-shortener': {
      title: 'URL ಶಾರ್ಟ್‌ನಿಂಗ್ ಸೇವೆ ಪತ್ತೆಯಾಗಿದೆ',
      category: 'ಗಮ್ಯಸ್ಥಾನ ಮರೆಮಾಚುವಿಕೆ',
      explanation: 'ಶಾರ್ಟ್ ಲಿಂಕ್‌ಗಳು ಕ್ಲಿಕ್ ಮಾಡುವ ಮುನ್ನ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ಮರೆಮಾಚುತ್ತವೆ.',
    },
    'excessive-subdomains': {
      title: 'ಅತಿಯಾದ ಸಬ್‌ಡೊಮೇನ್ ಮಟ್ಟಗಳು',
      category: 'ಡೊಮೇನ್ ರಚನೆ',
      explanation: 'ನಕಲಿ ಪದಗಳನ್ನು ಮುಂದೆ ಸೇರಿಸಿ ನಿಜವಾದ ಮೂಲ ಡೊಮೇನ್ ಅನ್ನು ಪರದೆಯಿಂದ ಹೊರಗೆ ತಳ್ಳಲಾಗುತ್ತದೆ.',
    },
    'elevated-subdomains': {
      title: 'ಬಹು ಸಬ್‌ಡೊಮೇನ್ ಹಂತಗಳು',
      category: 'ಡೊಮೇನ್ ರಚನೆ',
      explanation: 'ನಂಬುವ ಮೊದಲು ಯಾವಾಗಲೂ ಬಲಭಾಗದ ಮೂಲ ಡೊಮೇನ್ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ.',
    },
    'very-long-url': {
      title: 'ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾದ URL',
      category: 'URL ರಚನೆ',
      explanation: 'ಬಹಳ ಉದ್ದದ ಲಿಂಕ್‌ಗಳು (>120 ಅಕ್ಷರ) ಮರುನಿರ್ದೇಶನ ತಂತ್ರಗಳನ್ನು ಮರೆಮಾಡಲು ಬಳಸಲ್ಪಡುತ್ತವೆ.',
    },
    'long-url': {
      title: 'ಮಧ್ಯಮಕ್ಕಿಂತ ಉದ್ದವಾದ URL',
      category: 'URL ರಚನೆ',
      explanation: 'ಹೆಚ್ಚುವರಿ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮರುನಿರ್ದೇಶನ ಮಾಡುತ್ತಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
    },
    'many-suspicious-keywords': {
      title: 'ಅನೇಕ ತುರ್ತು ಅಥವಾ ಲಾಗಿನ್ ಪದಗಳು',
      category: 'ಸೋಶಿಯಲ್ ಎಂಜಿನಿಯರಿಂಗ್',
      explanation: 'ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು ನಂಬಿಕೆ ಹುಟ್ಟಿಸಲು "verify", "secure", "kyc", "login" ಪದಗಳನ್ನು ತುಂಬುತ್ತವೆ.',
    },
    'suspicious-keywords': {
      title: 'ಲಿಂಕ್‌ನಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಕ್ರಿಯಾ ಪದ',
      category: 'ಸೋಶಿಯಲ್ ಎಂಜಿನಿಯರಿಂಗ್',
      explanation: 'ಲಾಗಿನ್ ಅಥವಾ KYC ಸಂಬಂಧಿತ ಪದಗಳಿವೆ—ಅಧಿಕೃತ ಡೊಮೇನ್ ದೃಢೀಕರಿಸಿ.',
    },
    typosquatting: {
      title: 'ಬ್ರ್ಯಾಂಡ್ ಹೋಲುವ ನಕಲಿ ಸ್ಪೆಲ್ಲಿಂಗ್',
      category: 'ಬ್ರ್ಯಾಂಡ್ ಅನುಕರಣೆ',
      explanation: 'ಪ್ರಸಿದ್ಧ ಬ್ರ್ಯಾಂಡ್ ಅನುಕರಿಸಲು ಅಕ್ಷರಗಳಲ್ಲಿ ಸಣ್ಣ ಬದಲಾವಣೆ ("1" ಅಥವಾ "0") ಮಾಡಲಾಗಿದೆ.',
    },
    'brand-in-unofficial-domain': {
      title: 'ಅನಧಿಕೃತ ಡೊಮೇನ್ ಒಳಗೆ ಪ್ರಸಿದ್ಧ ಬ್ರ್ಯಾಂಡ್ ಹೆಸರು',
      category: 'ಬ್ರ್ಯಾಂಡ್ ಅನುಕರಣೆ',
      explanation: 'ಮೂಲ ಡೊಮೇನ್ ಅಧಿಕೃತವಾಗಿಲ್ಲದಿದ್ದರೂ ಪ್ರಸಿದ್ಧ ಬ್ರ್ಯಾಂಡ್ ಹೆಸರನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
    },
    'high-risk-tld': {
      title: 'ಹೆಚ್ಚು ದುರುಪಯೋಗವಾಗುವ ಡೊಮೇನ್ ವಿಸ್ತರಣೆ',
      category: 'ಡೊಮೇನ್ ಖ್ಯಾತಿ',
      explanation: 'ಅಗ್ಗದ ಅಥವಾ ಉಚಿತ ಡೊಮೇನ್ ವಿಸ್ತರಣೆಗಳನ್ನು ತಾತ್ಕಾಲಿಕ ಫಿಶಿಂಗ್ ತಾಣಗಳಿಗೆ ಹೆಚ್ಚು ಬಳಸಲಾಗುತ್ತದೆ.',
    },
    'excessive-hyphens': {
      title: 'ಡೊಮೇನ್‌ನಲ್ಲಿ ಅನೇಕ ಹೈಫನ್ (-) ಚಿಹ್ನೆಗಳು',
      category: 'URL ರಚನೆ',
      explanation: 'ಅಧಿಕೃತ ಸಂಸ್ಥೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ 3 ಅಥವಾ ಹೆಚ್ಚು ಹೈಫನ್‌ಗಳಿರುವ ಡೊಮೇನ್ ಬಳಸುವುದಿಲ್ಲ.',
    },
    'non-standard-port': {
      title: 'ಸಾಮಾನ್ಯವಲ್ಲದ ನೆಟ್‌ವರ್ಕ್ ಪೋರ್ಟ್',
      category: 'URL ರಚನೆ',
      explanation: 'ಸಾಮಾನ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು 443/80 ಪೋರ್ಟ್ ಬಳಸುತ್ತವೆ; ಕಸ್ಟಮ್ ಪೋರ್ಟ್‌ಗಳು ಅನುಮಾನಾಸ್ಪದವಾಗಬಹುದು.',
    },
    'double-slash-path': {
      title: 'ಪಾಥ್‌ನಲ್ಲಿ ಡಬಲ್ ಸ್ಲ್ಯಾಶ್ ("//") ಮರುನಿರ್ದೇಶನ',
      category: 'URL ರಚನೆ',
      explanation: 'ಹೆಚ್ಚುವರಿ "//" ಚಿಹ್ನೆಗಳು ಓಪನ್-ರೀಡೈರೆಕ್ಟ್ ಬಲೆಯ ಸಂಕೇತವಾಗಬಹುದು.',
    },
    'url-encoding-obfuscation': {
      title: 'URL ನಲ್ಲಿ ಹೆಚ್ಚಿನ ಶೇಕಡಾ-ಎನ್‌ಕೋಡಿಂಗ್',
      category: 'ಗೊಂದಲ ತಂತ್ರ',
      explanation: 'ಬಹು %40 ಅಥವಾ %2F ಕೋಡ್‌ಗಳು ನಿಜವಾದ ಗುರಿಯನ್ನು ಮರೆಮಾಚಲು ಬಳಸಲ್ಪಡಬಹುದು.',
    },
    'direct-executable': {
      title: 'ನೇರ ಆ್ಯಪ್ ಅಥವಾ ಇನ್‌ಸ್ಟಾಲರ್ (.apk/.exe) ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್',
      category: 'ಅಪಾಯಕಾರಿ ಫೈಲ್',
      explanation: 'ಈ ಲಿಂಕ್ ನೇರವಾಗಿ .apk ಅಥವಾ .exe ಫೈಲ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ. ಅಪರಿಚಿತ ಲಿಂಕ್‌ನಿಂದ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
    },
  },
};

export function getLocalizedUrlFinding(
  finding: UrlRuleFinding,
  language: Language
): { title: string; category: string; explanation: string } {
  if (language === 'en') {
    return {
      title: finding.title,
      category: finding.category,
      explanation: finding.explanation,
    };
  }
  const hit = URL_FINDING_LOCALE[language][finding.id];
  return (
    hit ?? {
      title: finding.title,
      category: finding.category,
      explanation: finding.explanation,
    }
  );
}

export function getMessageSamplePresets(language: Language): MessageSamplePreset[] {
  if (language === 'hi') {
    return [
      {
        label: 'नकली बैंक KYC धमकी',
        channel: 'sms',
        text: 'URGENT: Dear SBI customer your account will be suspended tonight. Complete your PAN card and KYC update within 2 hours at http://sbi-kyc-update.xyz and share your 6 digit code.',
      },
      {
        label: 'WhatsApp इनाम व QR जाल',
        channel: 'whatsapp',
        text: 'Congratulations! You won Rs 25,000 cash prize in lucky draw. Scan the QR code and enter your UPI PIN to receive money immediately. Pay processing fee Rs 199 via bit.ly/claim-prize-now.',
      },
      {
        label: 'टेलीग्राम पार्ट-टाइम जॉब स्कैम',
        channel: 'whatsapp',
        text: 'Work from home part-time job! Earn Rs 5,000 daily by completing simple Telegram task (like and earn). No experience needed, guaranteed profit and instant payout!',
      },
      {
        label: 'सामान्य बैंक अलर्ट',
        channel: 'email',
        text: 'Monthly e-statement for your savings account is ready. Please check it inside your official banking mobile application.',
      },
    ];
  }
  if (language === 'kn') {
    return [
      {
        label: 'ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಬೆದರಿಕೆ',
        channel: 'sms',
        text: 'URGENT: Dear SBI customer your account will be suspended tonight. Complete your PAN card and KYC update within 2 hours at http://sbi-kyc-update.xyz and share your 6 digit code.',
      },
      {
        label: 'WhatsApp ಬಹುಮಾನ ಮತ್ತು QR ಬಲೆ',
        channel: 'whatsapp',
        text: 'Congratulations! You won Rs 25,000 cash prize in lucky draw. Scan the QR code and enter your UPI PIN to receive money immediately. Pay processing fee Rs 199 via bit.ly/claim-prize-now.',
      },
      {
        label: 'ಟೆಲಿಗ್ರಾಂ ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ ವಂಚನೆ',
        channel: 'whatsapp',
        text: 'Work from home part-time job! Earn Rs 5,000 daily by completing simple Telegram task (like and earn). No experience needed, guaranteed profit and instant payout!',
      },
      {
        label: 'ಸಾಮಾನ್ಯ ಬ್ಯಾಂಕ್ ಸೂಚನೆ',
        channel: 'email',
        text: 'Monthly e-statement for your savings account is ready. Please check it inside your official banking mobile application.',
      },
    ];
  }
  return [
    {
      label: 'Fake Bank KYC Threat',
      channel: 'sms',
      text: 'URGENT: Dear SBI customer your account will be suspended tonight. Complete your PAN card and KYC update within 2 hours at http://sbi-kyc-update.xyz and share your 6 digit code.',
    },
    {
      label: 'WhatsApp Lottery + QR Trap',
      channel: 'whatsapp',
      text: 'Congratulations! You won Rs 25,000 cash prize in lucky draw. Scan the QR code and enter your UPI PIN to receive money immediately. Pay processing fee Rs 199 via bit.ly/claim-prize-now.',
    },
    {
      label: 'Part-Time Task Job Scam',
      channel: 'whatsapp',
      text: 'Work from home part-time job! Earn Rs 5,000 daily by completing simple Telegram task (like and earn). No experience needed, guaranteed profit and instant payout!',
    },
    {
      label: 'Ordinary Bank Notice',
      channel: 'email',
      text: 'Monthly e-statement for your savings account is ready. Please check it inside your official banking mobile application.',
    },
  ];
}

export function getMessageChannelLabel(channel: MessageChannel, language: Language): string {
  if (channel === 'sms') return 'SMS';
  if (channel === 'whatsapp') return 'WhatsApp';
  return language === 'hi' ? 'ईमेल' : language === 'kn' ? 'ಇಮೇಲ್' : 'Email';
}

export function getLocalizedMessageActions(riskLevel: RiskLevel, language: Language): string[] {
  if (language === 'hi') {
    if (riskLevel === 'high') {
      return [
        'जवाब न दें, किसी लिंक पर क्लिक न करें, QR कोड स्कैन न करें और OTP/PIN साझा न करें।',
        'संदेश हटाएं और SMS, WhatsApp या ईमेल ऐप में भेजने वाले को ब्लॉक व रिपोर्ट करें।',
        'यदि संदेश बैंक या कूरियर का दावा करता है, तो सीधे उनका आधिकारिक ऐप खोलें—संदेश में दिए नंबर या लिंक पर भरोसा न करें।',
      ];
    }
    if (riskLevel === 'medium') {
      return [
        'रुकें और आधिकारिक वेबसाइट या ग्राहक सेवा नंबर से दावे की स्वतंत्र पुष्टि करें।',
        'लिंक खोलने से पहले उन्हें CyberSafe URL चेकर में जांचें।',
        'अज्ञात लोगों को कभी अग्रिम शुल्क न दें और न ही पहचान पत्र साझा करें।',
      ];
    }
    return [
      'नियम-आधारित जांच में कोई सामान्य स्कैम वाक्यांश नहीं मिला।',
      'यदि पैसे, व्यक्तिगत डेटा या लॉगिन मांगा जाए, तो प्रेषक के पते या फ़ोन नंबर की पुष्टि जरूर करें।',
      'ध्यान रखें कि नए स्कैम बिना चेतावनी शब्दों के भी विनम्र भाषा में आ सकते हैं।',
    ];
  }
  if (language === 'kn') {
    if (riskLevel === 'high') {
      return [
        'ಉತ್ತರಿಸಬೇಡಿ, ಲಿಂಕ್ ಒತ್ತಬೇಡಿ, QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಮತ್ತು OTP/PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ಸಂದೇಶವನ್ನು ಅಳಿಸಿ ಮತ್ತು SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮತ್ತು ರಿಪೋರ್ಟ್ ಮಾಡಿ.',
        'ಬ್ಯಾಂಕ್ ಅಥವಾ ಕೊರಿಯರ್ ಹೆಸರಿದ್ದರೆ ನೇರವಾಗಿ ಅವರ ಅಧಿಕೃತ ಆ್ಯಪ್ ತೆರೆಯಿರಿ—ಸಂದೇಶದೊಳಗಿನ ಸಂಖ್ಯೆ ಅಥವಾ ಲಿಂಕ್ ಬಳಸಬೇಡಿ.',
      ];
    }
    if (riskLevel === 'medium') {
      return [
        'ಸ್ವಲ್ಪ ನಿಂತು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.',
        'ಯಾವುದೇ ಲಿಂಕ್ ತೆರೆಯುವ ಮುನ್ನ CyberSafe URL ಪರಿಶೀಲಕದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.',
        'ದೃಢೀಕರಿಸದ ವ್ಯಕ್ತಿಗಳಿಗೆ ಮುಂಗಡ ಶುಲ್ಕ ಅಥವಾ ಗುರುತಿನ ಸಂಖ್ಯೆಗಳನ್ನು ನೀಡಬೇಡಿ.',
      ];
    }
    return [
      'ಸಾಮಾನ್ಯ ವಂಚನೆ ಪದಗಳು ನಮ್ಮ ನಿಯಮ-ಆಧಾರಿತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ.',
      'ಹಣ, ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಥವಾ ಲಾಗಿನ್ ಕೇಳಿದ್ದರೆ ಕಳುಹಿಸಿದವರ ವಿಳಾಸ/ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ಹೊಸ ವಂಚನೆಗಳು ಸೌಮ್ಯ ಭಾಷೆಯಲ್ಲೂ ಬರಬಹುದು ಎಂಬುದನ್ನು ನೆನಪಿಡಿ.',
    ];
  }
  if (riskLevel === 'high') {
    return [
      'Do not reply, tap any links, scan QR codes, or share OTPs/PINs.',
      'Delete the message and block/report the sender on your SMS, WhatsApp, or email app.',
      'If the message claims to be from your bank or courier, open their official app directly—never use phone numbers or links inside the message.',
    ];
  }
  if (riskLevel === 'medium') {
    return [
      'Pause and verify the claim through an independent official website or customer care number.',
      'Copy any links into the CyberSafe URL Checker before opening them.',
      'Never pay advance fees or share personal identity numbers with unverified contacts.',
    ];
  }
  return [
    'No common scam phrases were detected by our rule-based checks.',
    'Still verify the sender’s address or phone number if money, personal data, or a login is requested.',
    'Remember that newly crafted scams may use polite, ordinary wording without classic trigger phrases.',
  ];
}

const MESSAGE_INDICATOR_LOCALE: Record<
  Language,
  Record<string, { title: string; category: string; explanation: string }>
> = {
  en: {},
  hi: {
    'otp-pin-request': {
      title: 'OTP, PIN, CVV या पासवर्ड की मांग',
      category: 'क्रेडेंशियल व OTP चोरी',
      explanation: 'कोई भी वैध बैंक, सरकारी कार्यालय या डिलीवरी एजेंट कभी OTP, PIN, CVV या पासवर्ड नहीं मांगता।',
    },
    'bank-kyc-details': {
      title: 'बैंक, कार्ड या KYC विवरण की मांग',
      category: 'वित्तीय डेटा चोरी',
      explanation: 'ठग नकली "KYC समाप्त" या "खाता सत्यापन" के बहाने बैंक और पहचान पत्र चुराते हैं।',
    },
    'urgent-pressure': {
      title: 'कृत्रिम जल्दबाज़ी या कानूनी धमकी',
      category: 'भय व दबाव रणनीति',
      explanation: 'ठग मिनटों या घंटों में खाता बंद, सिम ब्लॉक या डिजिटल अरेस्ट का डर दिखाकर जांच करने से रोकते हैं।',
    },
    'fake-prize': {
      title: 'अनचाही लॉटरी, इनाम या पुरस्कार का दावा',
      category: 'नकली इनाम / लॉटरी',
      explanation: 'आप ऐसी कोई लॉटरी या इनाम नहीं जीत सकते जिसमें आपने भाग ही न लिया हो।',
    },
    'payment-qr-request': {
      title: 'पैसे पाने के लिए फीस, गिफ्ट कार्ड या QR स्कैन',
      category: 'धोखाधड़ी भुगतान',
      explanation: 'UPI PIN डालने या QR कोड स्कैन करने से पैसे हमेशा बाहर जाते हैं—पैसे पाने के लिए इनकी जरूरत नहीं होती।',
    },
    'fake-job-offer': {
      title: 'आसान वर्क-फ्रॉम-होम या दैनिक टास्क कमाई का झांसा',
      category: 'रोज़गार स्कैम',
      explanation: 'वीडियो लाइक करने या टेलीग्राम टास्क से रोज़ाना हजारों कमाने के संदेश क्लासिक टास्क-स्कैम जाल हैं।',
    },
    'authority-impersonation': {
      title: 'भारतीय बैंक, कूरियर, TRAI या सरकारी एजेंसी होने का दावा',
      category: 'ब्रांड / अधिकारी नकल',
      explanation: 'ठग भरोसा जीतने के लिए RBI, SBI, TRAI, इंडिया पोस्ट या साइबर पुलिस जैसे नामों का दुरुपयोग करते हैं।',
    },
    'unusual-financial-offer': {
      title: 'गारंटीड मुनाफ़ा या तुरंत प्री-अप्रूव्ड लोन का वादा',
      category: 'अविश्वसनीय ऑफर',
      explanation: 'पैसे दोगुना करने या बिना दस्तावेज़ तुरंत लोन के वादे वित्तीय धोखाधड़ी और नकली लोन ऐप्स के संकेत हैं।',
    },
    'suspicious-links': {
      title: 'संदेश में क्लिक करने योग्य बाहरी/संदिग्ध लिंक',
      category: 'एम्बेडेड लिंक',
      explanation: 'अनपेक्षित संदेशों में बाहरी या शॉर्ट लिंक फ़िशिंग का सबसे आम तरीका हैं। पहले URL चेकर में जांचें।',
    },
  },
  kn: {
    'otp-pin-request': {
      title: 'OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವಿಕೆ',
      category: 'OTP ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಕಳ್ಳತನ',
      explanation: 'ಯಾವುದೇ ನಿಜವಾದ ಬ್ಯಾಂಕ್, ಸರ್ಕಾರಿ ಕಚೇರಿ ಅಥವಾ ಕೊರಿಯರ್ ಏಜೆಂಟ್ OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದಿಲ್ಲ.',
    },
    'bank-kyc-details': {
      title: 'ಬ್ಯಾಂಕ್, ಕಾರ್ಡ್ ಅಥವಾ KYC ವಿವರಗಳ ಬೇಡಿಕೆ',
      category: 'ಹಣಕಾಸು ಮಾಹಿತಿ ಕಳ್ಳತನ',
      explanation: '"KYC ಅವಧಿ ಮುಗಿದಿದೆ" ಎಂಬ ತುರ್ತು ನೆಪದಿಂದ ಬ್ಯಾಂಕ್ ವಿವರ ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳನ್ನು ಕದಿಯಲಾಗುತ್ತದೆ.',
    },
    'urgent-pressure': {
      title: 'ಕೃತಕ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಅಥವಾ ಬೆದರಿಕೆ',
      category: 'ಭಯ ಮತ್ತು ಒತ್ತಡ ತಂತ್ರ',
      explanation: 'ಖಾತೆ ಸ್ಥಗಿತ, ಸಿಮ್ ಬ್ಲಾಕ್ ಅಥವಾ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆ ಹಾಕಿ ಆತುರದಲ್ಲಿ ತಪ್ಪು ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವಂತೆ ಮಾಡುತ್ತಾರೆ.',
    },
    'fake-prize': {
      title: 'ಅನಿರೀಕ್ಷಿತ ಲಾಟರಿ, ಬಹುಮಾನ ಅಥವಾ ಉಡುಗೊರೆ ಘೋಷಣೆ',
      category: 'ನಕಲಿ ಬಹುಮಾನ / ಲಾಟರಿ',
      explanation: 'ನೀವು ಭಾಗವಹಿಸದ ಲಾಟರಿ ಅಥವಾ ಡ್ರಾವನ್ನು ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ. ಇವು ಶುಲ್ಕ ವಸೂಲಿ ಮಾಡುವ ಬಲೆಗಳು.',
    },
    'payment-qr-request': {
      title: 'ಹಣ ಪಡೆಯಲು ಶುಲ್ಕ ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಬೇಡಿಕೆ',
      category: 'ಮೋಸದ ಪಾವತಿ',
      explanation: 'UPI PIN ನಮೂದಿಸಿದರೆ ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ಹಣ ಹೊರಗೆ ಹೋಗುತ್ತದೆ—ಹಣ ಪಡೆಯಲು PIN ಬೇಕಿಲ್ಲ.',
    },
    'fake-job-offer': {
      title: 'ಸುಲಭ ವರ್ಕ್-ಫ್ರಮ್-ಹೋಮ್ ಅಥವಾ ದಿನಗೂಲಿ ಟಾಸ್ಕ್ ಆಫರ್',
      category: 'ಉದ್ಯೋಗ ವಂಚನೆ',
      explanation: 'ವಿಡಿಯೋ ಲೈಕ್ ಅಥವಾ ಟೆಲಿಗ್ರಾಂ ಟಾಸ್ಕ್ ಮೂಲಕ ದಿನಕ್ಕೆ ಸಾವಿರಾರು ಸಂಪಾದಿಸುವ ಭರವಸೆಗಳು ಟಾಸ್ಕ್-ಸ್ಕ್ಯಾಮ್ ಬಲೆಗಳಾಗಿವೆ.',
    },
    'authority-impersonation': {
      title: 'ಬ್ಯಾಂಕ್, ಕೊರಿಯರ್, TRAI ಅಥವಾ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯಂತೆ ನಟನೆ',
      category: 'ಸಂಸ್ಥೆ / ಅಧಿಕಾರಿ ಅನುಕರಣೆ',
      explanation: 'ನಂಬಿಕೆ ಗಳಿಸಲು RBI, SBI, TRAI, ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ಅಥವಾ ಸೈಬರ್ ಪೊಲೀಸ್ ಹೆಸರುಗಳನ್ನು ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳುತ್ತಾರೆ.',
    },
    'unusual-financial-offer': {
      title: 'ಖಚಿತ ಲಾಭ ಅಥವಾ ತಕ್ಷಣದ ಸಾಲದ ಭರವಸೆ',
      category: 'ನಂಬಲಸಾಧ್ಯ ಆಫರ್',
      explanation: 'ಹಣ ದ್ವಿಗುಣಗೊಳಿಸುವ ಯೋಜನೆ ಅಥವಾ ದಾಖಲೆ ರಹಿತ ತಕ್ಷಣದ ಸಾಲಗಳು ನಕಲಿ ಲೋನ್ ಆ್ಯಪ್ ಮತ್ತು ವಂಚನೆಯ ಲಕ್ಷಣಗಳಾಗಿವೆ.',
    },
    'suspicious-links': {
      title: 'ಸಂದೇಶದಲ್ಲಿ ಅನುಮಾನಾಸ್ಪದ ಬಾಹ್ಯ ವೆಬ್ ಲಿಂಕ್ ಇದೆ',
      category: 'ಅಡಗಿರುವ ಲಿಂಕ್‌ಗಳು',
      explanation: 'ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶಗಳಲ್ಲಿರುವ ಶಾರ್ಟ್ ಅಥವಾ ಬಾಹ್ಯ ಲಿಂಕ್‌ಗಳು ಫಿಶಿಂಗ್ ದಾಳಿಯ ಪ್ರಮುಖ ಮಾರ್ಗವಾಗಿವೆ.',
    },
  },
};

export function getLocalizedMessageIndicator(
  indicator: MessageIndicatorHit,
  language: Language
): { title: string; category: string; explanation: string } {
  if (language === 'en') {
    return {
      title: indicator.title,
      category: indicator.category,
      explanation: indicator.explanation,
    };
  }
  return (
    MESSAGE_INDICATOR_LOCALE[language][indicator.id] ?? {
      title: indicator.title,
      category: indicator.category,
      explanation: indicator.explanation,
    }
  );
}

export function getPasswordSamplePresets(language: Language): Array<{ label: string; value: string }> {
  if (language === 'hi') {
    return [
      { label: 'सामान्य कमजोर (123456)', value: '123456' },
      { label: 'नाम + वर्ष (India@2024)', value: 'India@2024' },
      { label: 'कीबोर्ड क्रम (qwerty123)', value: 'qwerty123' },
      { label: 'मजबूत पासफ़्रेज़', value: 'Monsoon-Cedar-Beacon-84!' },
    ];
  }
  if (language === 'kn') {
    return [
      { label: 'ಸಾಮಾನ್ಯ ದುರ್ಬಲ (123456)', value: '123456' },
      { label: 'ಹೆಸರು + ವರ್ಷ (India@2024)', value: 'India@2024' },
      { label: 'ಕೀಬೋರ್ಡ್ ಕ್ರಮ (qwerty123)', value: 'qwerty123' },
      { label: 'ಬಲಿಷ್ಠ ಪಾಸ್‌ಫ್ರೇಸ್', value: 'Monsoon-Cedar-Beacon-84!' },
    ];
  }
  return [
    { label: 'Common Weak (123456)', value: '123456' },
    { label: 'Word + Year (India@2024)', value: 'India@2024' },
    { label: 'Keyboard Walk (qwerty123)', value: 'qwerty123' },
    { label: 'Strong Passphrase', value: 'Monsoon-Cedar-Beacon-84!' },
  ];
}

export function getLocalizedCrackTimeLabel(
  tier: PasswordCrackTier,
  language: Language
): string {
  const labels: Record<Language, Record<PasswordCrackTier, string>> = {
    en: {
      instant: 'Instant (under 1 second)',
      minutes: 'Minutes to Hours',
      days: 'Days to Weeks',
      years: 'Years to Decades',
      centuries: 'Centuries (High Resistance)',
    },
    hi: {
      instant: 'तुरंत (1 सेकंड से कम)',
      minutes: 'कुछ मिनट से घंटे',
      days: 'कुछ दिन से सप्ताह',
      years: 'सालों से दशकों तक',
      centuries: 'सदियां (उच्च सुरक्षा)',
    },
    kn: {
      instant: 'ತಕ್ಷಣವೇ (1 ಸೆಕೆಂಡ್ ಒಳಗೆ)',
      minutes: 'ನಿಮಿಷಗಳಿಂದ ಗಂಟೆಗಳು',
      days: 'ದಿನಗಳಿಂದ ವಾರಗಳು',
      years: 'ವರ್ಷಗಳಿಂದ ದಶಕಗಳು',
      centuries: 'ಶತಮಾನಗಳು (ಅತ್ಯಧಿಕ ರಕ್ಷಣೆ)',
    },
  };
  return labels[language][tier];
}

export function getLocalizedPasswordFinding(
  id: PasswordFindingId,
  language: Language
): { title: string; explanation: string } {
  const data: Record<Language, Record<PasswordFindingId, { title: string; explanation: string }>> = {
    en: {
      'too-short': {
        title: 'Too short (under 8 characters)',
        explanation: 'Short passwords have very few combinations and can be guessed rapidly by automated tools.',
      },
      'below-recommended-length': {
        title: 'Below 12-character safety benchmark',
        explanation: 'Aim for at least 12–16 characters so offline brute-force guessing becomes impractical.',
      },
      'common-password': {
        title: 'Matches leaked or common password dictionary',
        explanation: 'Attackers test top breached passwords like "123456", "password", or "india123" first.',
      },
      'keyboard-sequence': {
        title: 'Predictable keyboard walk or sequence',
        explanation: 'Runs like "qwerty", "1234", or "abcd" drastically reduce real unpredictability.',
      },
      'repeated-chars': {
        title: 'Repeated characters or short repeating chunks',
        explanation: 'Repeating characters like "aaa" or "121212" shrink effective character variety.',
      },
      'date-or-year-pattern': {
        title: 'Contains year or date-like digits',
        explanation: 'Birth years, recent calendar years, and 6–8 digit dates are easy for targeted attackers to guess.',
      },
      'limited-variety': {
        title: 'Limited character variety',
        explanation: 'Mixing uppercase, lowercase, digits, and symbols (or using a 4-word passphrase) widens the search space.',
      },
    },
    hi: {
      'too-short': {
        title: 'बहुत छोटा (8 अक्षरों से कम)',
        explanation: 'छोटे पासवर्ड के संयोजन बहुत कम होते हैं और स्वचालित टूल इन्हें तुरंत तोड़ देते हैं।',
      },
      'below-recommended-length': {
        title: '12 अक्षरों के सुरक्षित मानक से कम',
        explanation: 'मजबूत सुरक्षा के लिए कम से कम 12–16 अक्षरों का उपयोग करें।',
      },
      'common-password': {
        title: 'आम या लीक हुए पासवर्ड सूची से मेल खाता है',
        explanation: 'हमलावर सबसे पहले "123456", "password" या "india123" जैसे आम पासवर्ड आज़माते हैं।',
      },
      'keyboard-sequence': {
        title: 'कीबोर्ड क्रम या क्रमिक अक्षर/अंक',
        explanation: '"qwerty", "1234" या "abcd" जैसे क्रम पासवर्ड को बेहद अनुमानित बना देते हैं।',
      },
      'repeated-chars': {
        title: 'दोहराए गए अक्षर या पैटर्न',
        explanation: '"aaa" या "1212" जैसे दोहराव वास्तविक मजबूती को कम कर देते हैं।',
      },
      'date-or-year-pattern': {
        title: 'वर्ष या तारीख जैसा पैटर्न शामिल है',
        explanation: 'जन्म वर्ष या तारीख वाले अंकों का अनुमान लगाना हमलावरों के लिए आसान होता है।',
      },
      'limited-variety': {
        title: 'अक्षरों की सीमित विविधता',
        explanation: 'बड़े-छोटे अक्षर, अंक और चिह्न मिलाएं या 4 शब्दों का लंबा पासफ़्रेज़ चुनें।',
      },
    },
    kn: {
      'too-short': {
        title: 'ತುಂಬಾ ಚಿಕ್ಕದಾಗಿದೆ (8 ಅಕ್ಷರಗಳಿಗಿಂತ ಕಡಿಮೆ)',
        explanation: 'ಚಿಕ್ಕ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತ ಸಾಧನಗಳು ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಊಹಿಸಬಲ್ಲವು.',
      },
      'below-recommended-length': {
        title: '12-ಅಕ್ಷರಗಳ ಸುರಕ್ಷತಾ ಮಿತಿಗಿಂತ ಕಡಿಮೆ',
        explanation: 'ಬಲಿಷ್ಠ ರಕ್ಷಣೆಗಾಗಿ ಕನಿಷ್ಠ 12–16 ಅಕ್ಷರಗಳನ್ನಾದರೂ ಬಳಸಿ.',
      },
      'common-password': {
        title: 'ಸಾಮಾನ್ಯ ಅಥವಾ ಸೋರಿಕೆಯಾದ ಪಾಸ್‌ವರ್ಡ್ ಪಟ್ಟಿಗೆ ಹೊಂದುತ್ತದೆ',
        explanation: 'ದಾಳಿಕೋರರು ಮೊದಲು "123456", "password", "india123" ನಂತಹ ಪದಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.',
      },
      'keyboard-sequence': {
        title: 'ಸುಲಭವಾಗಿ ಊಹಿಸಬಹುದಾದ ಕೀಬೋರ್ಡ್ ಅಥವಾ ಸಂಖ್ಯಾ ಕ್ರಮ',
        explanation: '"qwerty", "1234" ಅಥವಾ "abcd" ನಂತಹ ಕ್ರಮಗಳು ಸುರಕ್ಷತೆಯನ್ನು ಕುಗ್ಗಿಸುತ್ತವೆ.',
      },
      'repeated-chars': {
        title: 'ಪುನರಾವರ್ತಿತ ಅಕ್ಷರಗಳು ಅಥವಾ ಭಾಗಗಳು',
        explanation: '"aaa" ಅಥವಾ "1212" ನಂತಹ ಪುನರಾವರ್ತನೆ ವೈವಿಧ್ಯತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
      'date-or-year-pattern': {
        title: 'ವರ್ಷ ಅಥವಾ ದಿನಾಂಕದ ಸಂಖ್ಯೆಗಳಿವೆ',
        explanation: 'ಜನ್ಮ ವರ್ಷ ಅಥವಾ 6–8 ಅಂಕಿಯ ದಿನಾಂಕಗಳನ್ನು ದಾಳಿಕೋರರು ಸುಲಭವಾಗಿ ಊಹಿಸಬಲ್ಲರು.',
      },
      'limited-variety': {
        title: 'ಸೀಮಿತ ಅಕ್ಷರ ವೈವಿಧ್ಯತೆ',
        explanation: 'ದೊಡ್ಡಕ್ಷರ, ಸಣ್ಣಕ್ಷರ, ಅಂಕಿ ಮತ್ತು ಚಿಹ್ನೆಗಳನ್ನು ಬೆರೆಸಿ ಅಥವಾ 4-ಪದದ ಪಾಸ್‌ಫ್ರೇಸ್ ಬಳಸಿ.',
      },
    },
  };
  return data[language][id];
}

export function getLocalizedPasswordSuggestion(
  id: PasswordSuggestionId,
  language: Language
): string {
  const data: Record<Language, Record<PasswordSuggestionId, string>> = {
    en: {
      'increase-length': 'Increase length to at least 12–16 characters.',
      'mix-case': 'Include both uppercase and lowercase letters.',
      'add-numbers': 'Add unpredictable numbers (not your birth year or phone digits).',
      'add-symbols': 'Include special symbols such as !, @, #, $, %, or -.',
      'avoid-predictable': 'Remove dictionary words, "1234", "qwerty", and common substitutions.',
      'avoid-personal-dates': 'Avoid birth dates, anniversaries, or calendar years.',
      'use-passphrase': 'Combine 4 unrelated words with a number and symbol (e.g., River-Mango-Lantern-42!).',
      'keep-unique-2fa': 'Keep this password unique to one account and enable Two-Factor Authentication (2FA).',
    },
    hi: {
      'increase-length': 'लंबाई बढ़ाकर कम से कम 12–16 अक्षर करें।',
      'mix-case': 'बड़े (A–Z) और छोटे (a–z) दोनों अक्षर शामिल करें।',
      'add-numbers': 'अप्रत्याशित अंक जोड़ें (जन्म वर्ष या फ़ोन नंबर नहीं)।',
      'add-symbols': '!, @, #, $, % या - जैसे विशेष चिह्न जोड़ें।',
      'avoid-predictable': 'डिक्शनरी शब्द, "1234", "qwerty" और आसान पैटर्न हटाएं।',
      'avoid-personal-dates': 'जन्मतिथि, वर्षगांठ या कैलेंडर वर्ष से बचें।',
      'use-passphrase': '4 असंबंधित शब्दों को एक संख्या और चिह्न के साथ जोड़ें।',
      'keep-unique-2fa': 'इसे केवल एक ही खाते के लिए रखें और 2FA (टू-फैक्टर ऑथेंटिकेशन) चालू करें।',
    },
    kn: {
      'increase-length': 'ಉದ್ದವನ್ನು ಕನಿಷ್ಠ 12–16 ಅಕ್ಷರಗಳಿಗೆ ಹೆಚ್ಚಿಸಿ.',
      'mix-case': 'ದೊಡ್ಡಕ್ಷರ ಮತ್ತು ಸಣ್ಣಕ್ಷರ ಎರಡನ್ನೂ ಸೇರಿಸಿ.',
      'add-numbers': 'ಯಾದೃಚ್ಛಿಕ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಿ (ಹುಟ್ಟಿದ ವರ್ಷ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ ಬೇಡ).',
      'add-symbols': '!, @, #, $, % ಅಥವಾ - ನಂತಹ ವಿಶೇಷ ಚಿಹ್ನೆಗಳನ್ನು ಸೇರಿಸಿ.',
      'avoid-predictable': 'ಸಾಮಾನ್ಯ ಪದಗಳು, "1234" ಮತ್ತು "qwerty" ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
      'avoid-personal-dates': 'ಹುಟ್ಟಿದ ದಿನಾಂಕ, ವಾರ್ಷಿಕೋತ್ಸವ ಅಥವಾ ವರ್ಷಗಳನ್ನು ಬಳಸಬೇಡಿ.',
      'use-passphrase': 'ಸಂಬಂಧವಿಲ್ಲದ 4 ಪದಗಳನ್ನು ಸಂಖ್ಯೆ ಮತ್ತು ಚಿಹ್ನೆಯೊಂದಿಗೆ ಸೇರಿಸಿ.',
      'keep-unique-2fa': 'ಪ್ರತಿ ಖಾತೆಗೂ ಪ್ರತ್ಯೇಕ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಮತ್ತು 2FA ಸಕ್ರಿಯಗೊಳಿಸಿ.',
    },
  };
  return data[language][id];
}

export function getLocalizedPasswordPassedCheck(
  checkId: string,
  language: Language
): string {
  const data: Record<Language, Record<string, string>> = {
    en: {
      'length-12': 'Meets 12+ character length target',
      'mixed-classes': 'Uses 3+ character types',
      'not-common': 'Not in common leaked password list',
      'no-sequence': 'No obvious keyboard walk or sequence',
    },
    hi: {
      'length-12': '12+ अक्षरों का लक्ष्य पूरा',
      'mixed-classes': '3+ प्रकार के अक्षरों का उपयोग',
      'not-common': 'आम लीक पासवर्ड सूची में नहीं',
      'no-sequence': 'कोई आसान कीबोर्ड क्रम नहीं',
    },
    kn: {
      'length-12': '12+ ಅಕ್ಷರಗಳ ಗುರಿ ತಲುಪಿದೆ',
      'mixed-classes': '3+ ವಿಧದ ಅಕ್ಷರಗಳ ಬಳಕೆ',
      'not-common': 'ಸಾಮಾನ್ಯ ಸೋರಿಕೆ ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ',
      'no-sequence': 'ಸರಳ ಕೀಬೋರ್ಡ್ ಕ್ರಮವಿಲ್ಲ',
    },
  };
  return data[language][checkId] ?? checkId;
}
