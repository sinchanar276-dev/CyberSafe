import type {
  BrowserSignalSnapshot,
  Language,
  RiskLevel,
  SignalQualityTier,
  WifiAnalysisResult,
  WifiAuditInput,
  WifiDetectorPreset,
  WifiQuickLockChoice,
  WifiQuickScanResult,
  WifiRuleFinding,
} from '../types/cybersafe';

interface NetworkInformationLike {
  type?: string;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformationLike;
  mozConnection?: NetworkInformationLike;
  webkitConnection?: NetworkInformationLike;
}

const SUSPICIOUS_SSID_REGEX =
  /(?:free[\s_-]*wi[\s_-]*fi|free[\s_-]*5g|public[\s_-]*wifi|guest[\s_-]*free|unlimited|vip[\s_-]*free|gift|kyc|offer|airport[\s_-]*free|railway[\s_-]*free)/i;

export function getWifiDetectorPresets(language: Language): WifiDetectorPreset[] {
  if (language === 'hi') {
    return [
      {
        id: 'fake-airport',
        label: 'नकली एयरपोर्ट Open Wi-Fi',
        input: {
          ssid: 'Free_Airport_5G_WiFi',
          securityType: 'open',
          environment: 'airport-railway',
          signals: {
            duplicateSsid: true,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
      {
        id: 'scam-cafe-portal',
        label: 'OTP / APK मांगता कैफे पोर्टल',
        input: {
          ssid: 'Cafe_Free_Guest',
          securityType: 'captive-portal',
          environment: 'cafe-hotel',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: true,
            httpsWarning: true,
            autoConnected: false,
          },
        },
      },
      {
        id: 'verified-hotel',
        label: 'स्टाफ द्वारा सत्यापित होटल WPA2',
        input: {
          ssid: 'Hotel_Sunrise_Guest5G',
          securityType: 'wpa2-wpa3',
          environment: 'verified-staff',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
      {
        id: 'personal-hotspot',
        label: 'अपना मोबाइल हॉटस्पॉट (WPA3)',
        input: {
          ssid: 'My_Phone_5G_Hotspot',
          securityType: 'wpa2-wpa3',
          environment: 'personal-hotspot',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
    ];
  }

  if (language === 'kn') {
    return [
      {
        id: 'fake-airport',
        label: 'ನಕಲಿ ಏರ್‌ಪೋರ್ಟ್ Open Wi-Fi',
        input: {
          ssid: 'Free_Airport_5G_WiFi',
          securityType: 'open',
          environment: 'airport-railway',
          signals: {
            duplicateSsid: true,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
      {
        id: 'scam-cafe-portal',
        label: 'OTP / APK ಕೇಳುವ ಕೆಫೆ ಪೋರ್ಟಲ್',
        input: {
          ssid: 'Cafe_Free_Guest',
          securityType: 'captive-portal',
          environment: 'cafe-hotel',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: true,
            httpsWarning: true,
            autoConnected: false,
          },
        },
      },
      {
        id: 'verified-hotel',
        label: 'ಸಿಬ್ಬಂದಿ ದೃಢೀಕರಿಸಿದ ಹೋಟೆಲ್ WPA2',
        input: {
          ssid: 'Hotel_Sunrise_Guest5G',
          securityType: 'wpa2-wpa3',
          environment: 'verified-staff',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
      {
        id: 'personal-hotspot',
        label: 'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಹಾಟ್‌ಸ್ಪಾಟ್',
        input: {
          ssid: 'My_Phone_5G_Hotspot',
          securityType: 'wpa2-wpa3',
          environment: 'personal-hotspot',
          signals: {
            duplicateSsid: false,
            asksSensitiveData: false,
            httpsWarning: false,
            autoConnected: false,
          },
        },
      },
    ];
  }

  return [
    {
      id: 'fake-airport',
      label: 'Fake Airport Open Wi-Fi',
      input: {
        ssid: 'Free_Airport_5G_WiFi',
        securityType: 'open',
        environment: 'airport-railway',
        signals: {
          duplicateSsid: true,
          asksSensitiveData: false,
          httpsWarning: false,
          autoConnected: false,
        },
      },
    },
    {
      id: 'scam-cafe-portal',
      label: 'Cafe Portal Asking OTP / APK',
      input: {
        ssid: 'Cafe_Free_Guest',
        securityType: 'captive-portal',
        environment: 'cafe-hotel',
        signals: {
          duplicateSsid: false,
          asksSensitiveData: true,
          httpsWarning: true,
          autoConnected: false,
        },
      },
    },
    {
      id: 'verified-hotel',
      label: 'Staff-Verified Hotel WPA2',
      input: {
        ssid: 'Hotel_Sunrise_Guest5G',
        securityType: 'wpa2-wpa3',
        environment: 'verified-staff',
        signals: {
          duplicateSsid: false,
          asksSensitiveData: false,
          httpsWarning: false,
          autoConnected: false,
        },
      },
    },
    {
      id: 'personal-hotspot',
      label: 'Personal Mobile Hotspot',
      input: {
        ssid: 'My_Phone_5G_Hotspot',
        securityType: 'wpa2-wpa3',
        environment: 'personal-hotspot',
        signals: {
          duplicateSsid: false,
          asksSensitiveData: false,
          httpsWarning: false,
          autoConnected: false,
        },
      },
    },
  ];
}

function localizedStrings(lang: Language) {
  if (lang === 'hi') {
    return {
      findings: {
        open: {
          title: 'बिना पासवर्ड का खुला (Open) नेटवर्क',
          explanation: 'इस Wi-Fi में कोई एन्क्रिप्शन नहीं है। एक ही नेटवर्क पर बैठा हमलावर आपकी अनएन्क्रिप्टेड गतिविधि और लॉगिन सेशन देख सकता है।',
        },
        wep: {
          title: 'कमज़ोर और पुराना WEP एन्क्रिप्शन',
          explanation: 'WEP सुरक्षा को कुछ ही मिनटों में तोड़ा जा सकता है, इसलिए यह लगभग खुले नेटवर्क जैसा ही असुरक्षित है।',
        },
        captive: {
          title: 'बिना सत्यापन का लॉगिन (Captive) पोर्टल',
          explanation: 'सार्वजनिक स्थानों पर नकली लॉगिन पेज दिखाकर सोशल मीडिया पासवर्ड, ईमेल या फोन नंबर चुराए जाते हैं।',
        },
        sensitive: {
          title: 'OTP, कार्ड/UPI या ऐप (.APK) की खतरनाक मांग',
          explanation: 'किसी भी असली सार्वजनिक Wi-Fi को बैंक OTP, Aadhaar/PAN, UPI PIN या कोई ऐप इंस्टॉल करने की ज़रूरत नहीं होती। यह स्पष्ट ठगी का जाल है।',
        },
        httpsWarn: {
          title: 'HTTPS / SSL प्रमाणपत्र चेतावनी (MitM खतरा)',
          explanation: 'वेबसाइट खुलते समय सुरक्षा प्रमाणपत्र चेतावनी दिखना इस बात का गंभीर संकेत है कि कोई बीच में बैठकर ट्रैफ़िक को रोक या बदल रहा है।',
        },
        duplicate: {
          title: 'एक जैसे नाम वाला नकली (Evil Twin) Wi-Fi',
          explanation: 'आस-पास दो मिलते-जुलते नाम दिखना बताता है कि ठग असली हॉटस्पॉट की नकल करके डेटा चुराने के लिए फर्जी नेटवर्क चला रहा है।',
        },
        autoJoin: {
          title: 'अपने-आप जुड़ने (Auto-Join) का जोखिम',
          explanation: 'हमलावर आम Wi-Fi नाम की नकल करते हैं ताकि आपका फोन बिना पूछे ही उनके नकली राउटर से जुड़ जाए।',
        },
        baitSsid: {
          title: 'लुभावना या नकली जैसा नेटवर्क नाम (SSID)',
          explanation: '"Free_WiFi" या "Unlimited_5G" जैसे नाम अक्सर अनजान यात्रियों को बिना पासवर्ड वाले जाल में फँसाने के लिए रखे जाते हैं।',
        },
        publicExposure: {
          title: 'भीड़भाड़ वाले सार्वजनिक स्थान पर खुला नेटवर्क',
          explanation: 'एयरपोर्ट, रेलवे स्टेशन या कैफे में खुले नेटवर्क पर कई अनजान डिवाइस जुड़े होते हैं, जिससे ट्रैफ़िक स्नूपिंग का खतरा बढ़ जाता है।',
        },
      },
      passed: {
        encrypted: 'WPA2 / WPA3 पासवर्ड सुरक्षा सक्रिय है',
        noDuplicate: 'कोई डुप्लिकेट Evil Twin नेटवर्क नहीं मिला',
        noHarvesting: 'OTP, कार्ड या .APK डाउनलोड की कोई मांग नहीं',
        noHttpsWarn: 'कोई HTTPS / प्रमाणपत्र चेतावनी नहीं दिखी',
      },
      recUnsafe: [
        'इस Wi-Fi से तुरंत डिस्कनेक्ट करें और फोन में "Forget This Network" दबाएँ।',
        'बैंकिंग, UPI, ईमेल या शॉपिंग के लिए हमेशा अपने मोबाइल डेटा (4G/5G) पर स्विच करें।',
        'किसी भी Wi-Fi पॉपअप में OTP, आधार, कार्ड विवरण न डालें और न कोई .APK डाउनलोड करें।',
      ],
      recSafePublic: [
        'यह नेटवर्क सामान्य ब्राउज़िंग के लिए सुरक्षित प्रतीत होता है और WPA2/WPA3 सुरक्षा का उपयोग करता है।',
        'फिर भी किसी साझा नेटवर्क पर बैंक ऐप, UPI पेमेंट या पासवर्ड बदलने के लिए मोबाइल डेटा (4G/5G) ही चुनें।',
        'फोन में सार्वजनिक नेटवर्क के लिए Auto-Join बंद रखें।',
      ],
      recSafePersonal: [
        'आपका अपना WPA2/WPA3 मोबाइल हॉटस्पॉट बैंकिंग और UPI सहित संवेदनशील कामों के लिए सबसे सुरक्षित विकल्प है।',
        'हॉटस्पॉट का पासवर्ड मज़बूत रखें और काम पूरा होने पर हॉटस्पॉट बंद कर दें।',
      ],
    };
  }

  if (lang === 'kn') {
    return {
      findings: {
        open: {
          title: 'ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದ ತೆರೆದ (Open) ನೆಟ್‌ವರ್ಕ್',
          explanation: 'ಈ Wi-Fi ನಲ್ಲಿ ಯಾವುದೇ ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಇಲ್ಲ. ಅದೇ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿರುವ ವಂಚಕರು ನಿಮ್ಮ ಡೇಟಾ ಮತ್ತು ಲಾಗಿನ್ ಸೆಷನ್‌ಗಳನ್ನು ಗಮನಿಸಬಹುದು.',
        },
        wep: {
          title: 'ಹಳೆಯ ಮತ್ತು ದುರ್ಬಲ WEP ಭದ್ರತೆ',
          explanation: 'WEP ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಅನ್ನು ನಿಮಿಷಗಳಲ್ಲಿ ಭೇದಿಸಬಹುದು—ಇದು ತೆರೆದ ನೆಟ್‌ವರ್ಕ್‌ನಷ್ಟೇ ಅಪಾಯಕಾರಿ.',
        },
        captive: {
          title: 'ಅನಧಿಕೃತ ಲಾಗಿನ್ (Captive) ಪುಟದ ಅಪಾಯ',
          explanation: 'ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳಲ್ಲಿ ನಕಲಿ ಲಾಗಿನ್ ಪರದೆ ತೋರಿಸಿ ಇಮೇಲ್ ಅಥವಾ ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ ಪಾಸ್‌ವರ್ಡ್ ಕದಿಯಲಾಗುತ್ತದೆ.',
        },
        sensitive: {
          title: 'OTP, ಕಾರ್ಡ್/UPI ಅಥವಾ .APK ಬೇಡಿಕೆಯ ವಂಚನೆ',
          explanation: 'ಯಾವುದೇ ಅಸಲಿ ಸಾರ್ವಜನಿಕ Wi-Fi ಬ್ಯಾಂಕ್ OTP, ಆಧಾರ್/ಪ್ಯಾನ್, UPI PIN ಅಥವಾ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಕೇಳುವುದಿಲ್ಲ. ಇದು ಸ್ಪಷ್ಟ ಮೋಸ.',
        },
        httpsWarn: {
          title: 'HTTPS / SSL ಪ್ರಮಾಣಪತ್ರ ಎಚ್ಚರಿಕೆ (MitM ಅಪಾಯ)',
          explanation: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಭದ್ರತಾ ಎಚ್ಚರಿಕೆ ಕಾಣಿಸುವುದು ನಿಮ್ಮ ಟ್ರಾಫಿಕ್ ಅನ್ನು ಮಧ್ಯದಲ್ಲೇ ಯಾರೋ ತಡೆಯುತ್ತಿದ್ದಾರೆ ಎಂಬ ಗಂಭೀರ ಸೂಚನೆ.',
        },
        duplicate: {
          title: 'ಹೋಲುವ ಹೆಸರಿನ ನಕಲಿ (Evil Twin) Wi-Fi',
          explanation: 'ಎರಡು ಒಂದೇ ರೀತಿಯ Wi-Fi ಹೆಸರುಗಳು ಕಾಣಿಸುವುದು ವಂಚಕರು ಅಸಲಿ ನೆಟ್‌ವರ್ಕ್ ಹೆಸರನ್ನು ನಕಲು ಮಾಡಿದ್ದಾರೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.',
        },
        autoJoin: {
          title: 'ಸ್ವಯಂಚಾಲಿತ ಸಂಪರ್ಕ (Auto-Join) ಅಪಾಯ',
          explanation: 'ವಂಚಕರು ಸಾಮಾನ್ಯ Wi-Fi ಹೆಸರುಗಳನ್ನು ನಕಲಿಸಿ ನಿಮ್ಮ ಫೋನ್ ತಾನಾಗಿಯೇ ನಕಲಿ ರೂಟರ್‌ಗೆ ಸಂಪರ್ಕವಾಗುವಂತೆ ಮಾಡುತ್ತಾರೆ.',
        },
        baitSsid: {
          title: 'ಆಮಿಷ ಒಡ್ಡುವ ನೆಟ್‌ವರ್ಕ್ ಹೆಸರು (SSID)',
          explanation: '"Free_WiFi" ಅಥವಾ "Unlimited_5G" ಹೆಸರುಗಳನ್ನು ಪ್ರಯಾಣಿಕರನ್ನು ಬಲೆಗೆ ಬೀಳಿಸಲು ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.',
        },
        publicExposure: {
          title: 'ಜನನಿಬಿಡ ಸಾರ್ವಜನಿಕ ಸ್ಥಳದಲ್ಲಿ ತೆರೆದ ನೆಟ್‌ವರ್ಕ್',
          explanation: 'ವಿಮಾನ ನಿಲ್ದಾಣ, ರೈಲ್ವೆ ನಿಲ್ದಾಣ ಅಥವಾ ಕೆಫೆಯ ತೆರೆದ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಅಪರಿಚಿತ ಸಾಧನಗಳು ನಿಮ್ಮ ಟ್ರಾಫಿಕ್ ಗಮನಿಸುವ ಅಪಾಯ ಹೆಚ್ಚು.',
        },
      },
      passed: {
        encrypted: 'WPA2 / WPA3 ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ',
        noDuplicate: 'ಯಾವುದೇ ನಕಲಿ Evil Twin ನೆಟ್‌ವರ್ಕ್ ಕಂಡುಬಂದಿಲ್ಲ',
        noHarvesting: 'OTP, ಕಾರ್ಡ್ ಅಥವಾ .APK ಡೌನ್‌ಲೋಡ್ ಬೇಡಿಕೆಯಿಲ್ಲ',
        noHttpsWarn: 'ಯಾವುದೇ HTTPS / ಪ್ರಮಾಣಪತ್ರ ಎಚ್ಚರಿಕೆ ಕಾಣಿಸಿಲ್ಲ',
      },
      recUnsafe: [
        'ಈ Wi-Fi ನಿಂದ ತಕ್ಷಣ ಡಿಸ್ಕನೆಕ್ಟ್ ಮಾಡಿ ಮತ್ತು ಫೋನ್‌ನಲ್ಲಿ "Forget This Network" ಆಯ್ಕೆಮಾಡಿ.',
        'ಬ್ಯಾಂಕಿಂಗ್, UPI, ಇಮೇಲ್ ಅಥವಾ ಶಾಪಿಂಗ್‌ಗಾಗಿ ಯಾವಾಗಲೂ ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಬಳಸಿ.',
        'ಯಾವುದೇ Wi-Fi ಪಾಪ್‌ಅಪ್‌ನಲ್ಲಿ OTP, ಕಾರ್ಡ್ ವಿವರ ನೀಡಬೇಡಿ ಮತ್ತು .APK ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.',
      ],
      recSafePublic: [
        'ಈ ನೆಟ್‌ವರ್ಕ್ ಸಾಮಾನ್ಯ ಬ್ರೌಸಿಂಗ್‌ಗೆ ಸುರಕ್ಷಿತವಾಗಿದೆ ಮತ್ತು WPA2/WPA3 ರಕ್ಷಣೆ ಹೊಂದಿದೆ.',
        'ಆದರೂ ಹಂಚಿಕೆಯ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್, UPI ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಲು ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಬಳಸಿ.',
        'ಸಾರ್ವಜನಿಕ ನೆಟ್‌ವರ್ಕ್‌ಗಳಿಗೆ Auto-Join ಆಫ್ ಇರಿಸಿ.',
      ],
      recSafePersonal: [
        'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ WPA2/WPA3 ಮೊಬೈಲ್ ಹಾಟ್‌ಸ್ಪಾಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು UPI ಸೇರಿದಂತೆ ಎಲ್ಲಾ ಕೆಲಸಗಳಿಗೆ ಅತ್ಯಂತ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
        'ಬಲಿಷ್ಠ ಹಾಟ್‌ಸ್ಪಾಟ್ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಮತ್ತು ಬಳಕೆ ಮುಗಿದ ಮೇಲೆ ಆಫ್ ಮಾಡಿ.',
      ],
    };
  }

  return {
    findings: {
      open: {
        title: 'Unencrypted Open Network (No Password)',
        explanation:
          'Traffic over open Wi-Fi is not encrypted at the link layer, making it easy for attackers nearby to intercept unencrypted requests or hijack sessions.',
      },
      wep: {
        title: 'Weak Legacy WEP Security',
        explanation:
          'WEP encryption can be cracked in minutes using publicly available tools and offers virtually no modern protection.',
      },
      captive: {
        title: 'Unverified Captive Login Portal',
        explanation:
          'Fake login screens on public hotspots frequently phish social logins, phone numbers, or email passwords.',
      },
      sensitive: {
        title: 'OTP, Card/UPI, or App (.APK) Harvesting Trap',
        explanation:
          'No genuine Wi-Fi portal ever asks for bank OTPs, Aadhaar/PAN, card/UPI details, or an app install. This is an active scam.',
      },
      httpsWarn: {
        title: 'HTTPS / Certificate Tampering Warning (MitM)',
        explanation:
          'Browser certificate or "Not Secure" warnings on normal HTTPS sites strongly indicate someone is intercepting your traffic.',
      },
      duplicate: {
        title: 'Evil Twin Duplicate Network Detected',
        explanation:
          'Seeing two nearly identical network names nearby is the classic sign of a rogue Evil Twin hotspot mimicking the venue.',
      },
      autoJoin: {
        title: 'Automatic Join Spoofing Risk',
        explanation:
          'Attackers broadcast common saved Wi-Fi names so phones connect silently without asking you first.',
      },
      baitSsid: {
        title: 'Bait / Spoof-Prone Network Name (SSID)',
        explanation:
          'Names with "Free_WiFi", "Guest_Free", or "Unlimited_5G" are commonly used as bait hotspots in crowded public zones.',
      },
      publicExposure: {
        title: 'High-Traffic Public Hotspot Exposure',
        explanation:
          'Open or portal networks in airports, railway stations, and cafes are prime targets for packet sniffing and rogue hotspots.',
      },
    },
    passed: {
      encrypted: 'WPA2 / WPA3 password encryption enabled',
      noDuplicate: 'No duplicate Evil Twin SSIDs observed',
      noHarvesting: 'No OTP, payment, or .APK install prompts',
      noHttpsWarn: 'No HTTPS / SSL certificate warnings reported',
    },
    recUnsafe: [
      'Disconnect immediately and tap "Forget This Network" on your device.',
      'Switch to mobile data (4G/5G) or your personal hotspot for any browsing, UPI, or banking.',
      'Never enter OTPs, Aadhaar/PAN, card details, or install any .APK from a Wi-Fi login screen.',
    ],
    recSafePublic: [
      'This connection uses WPA2/WPA3 encryption with no active scam signals—safe for general browsing.',
      'Still switch to mobile data (4G/5G) before opening banking apps, UPI, or resetting passwords.',
      'Keep Auto-Join disabled for shared networks.',
    ],
    recSafePersonal: [
      'Your own WPA2/WPA3 hotspot is the safest option for browsing, UPI, and online banking.',
      'Use a strong hotspot password and turn the hotspot off when you finish.',
    ],
  };
}

export function analyzeWifiNetwork(
  input: WifiAuditInput,
  language: Language
): WifiAnalysisResult {
  const copy = localizedStrings(language);
  const ssid = input.ssid.trim();
  const findings: WifiRuleFinding[] = [];
  let score = 0;

  // 1. Encryption / Security Type
  if (input.securityType === 'open') {
    score += 45;
    findings.push({
      id: 'open-network',
      title: copy.findings.open.title,
      severity: 'high',
      points: 45,
      explanation: copy.findings.open.explanation,
    });
  } else if (input.securityType === 'wep') {
    score += 45;
    findings.push({
      id: 'weak-wep',
      title: copy.findings.wep.title,
      severity: 'high',
      points: 45,
      explanation: copy.findings.wep.explanation,
    });
  } else if (input.securityType === 'captive-portal') {
    score += 25;
    findings.push({
      id: 'captive-portal',
      title: copy.findings.captive.title,
      severity: 'medium',
      points: 25,
      explanation: copy.findings.captive.explanation,
    });
  }

  // 2. Active Threat Signals
  if (input.signals.asksSensitiveData) {
    score += 45;
    findings.push({
      id: 'sensitive-harvesting',
      title: copy.findings.sensitive.title,
      severity: 'high',
      points: 45,
      explanation: copy.findings.sensitive.explanation,
    });
  }

  if (input.signals.httpsWarning) {
    score += 45;
    findings.push({
      id: 'https-tampering',
      title: copy.findings.httpsWarn.title,
      severity: 'high',
      points: 45,
      explanation: copy.findings.httpsWarn.explanation,
    });
  }

  if (input.signals.duplicateSsid) {
    score += 35;
    findings.push({
      id: 'evil-twin-duplicate',
      title: copy.findings.duplicate.title,
      severity: 'high',
      points: 35,
      explanation: copy.findings.duplicate.explanation,
    });
  }

  if (input.signals.autoConnected) {
    score += 20;
    findings.push({
      id: 'auto-join-risk',
      title: copy.findings.autoJoin.title,
      severity: 'medium',
      points: 20,
      explanation: copy.findings.autoJoin.explanation,
    });
  }

  // 3. Suspicious SSID Bait Pattern
  if (
    ssid.length > 0 &&
    SUSPICIOUS_SSID_REGEX.test(ssid) &&
    input.environment !== 'personal-hotspot' &&
    (input.securityType !== 'wpa2-wpa3' || input.environment !== 'verified-staff')
  ) {
    score += 20;
    findings.push({
      id: 'bait-ssid',
      title: copy.findings.baitSsid.title,
      severity: 'medium',
      points: 20,
      explanation: copy.findings.baitSsid.explanation,
    });
  }

  // 4. Venue Exposure Context
  if (
    (input.environment === 'airport-railway' || input.environment === 'cafe-hotel') &&
    input.securityType !== 'wpa2-wpa3'
  ) {
    score += 15;
    findings.push({
      id: 'public-exposure',
      title: copy.findings.publicExposure.title,
      severity: 'medium',
      points: 15,
      explanation: copy.findings.publicExposure.explanation,
    });
  } else if (
    (input.environment === 'airport-railway' || input.environment === 'cafe-hotel') &&
    input.securityType === 'wpa2-wpa3' &&
    findings.length === 0
  ) {
    score += 10;
  }

  const finalScore = Math.min(100, score);
  const hasHighSeverity = findings.some((f) => f.severity === 'high');
  const isSafe = finalScore < 25 && !hasHighSeverity;

  const riskLevel: RiskLevel =
    finalScore >= 50 || hasHighSeverity ? 'high' : finalScore >= 25 ? 'medium' : 'low';

  const passedChecks: string[] = [];
  if (input.securityType === 'wpa2-wpa3') passedChecks.push(copy.passed.encrypted);
  if (!input.signals.duplicateSsid) passedChecks.push(copy.passed.noDuplicate);
  if (!input.signals.asksSensitiveData) passedChecks.push(copy.passed.noHarvesting);
  if (!input.signals.httpsWarning) passedChecks.push(copy.passed.noHttpsWarn);

  const recommendations = !isSafe
    ? copy.recUnsafe
    : input.environment === 'personal-hotspot'
    ? copy.recSafePersonal
    : copy.recSafePublic;

  return {
    ssid: ssid || 'Unnamed Wi-Fi',
    score: finalScore,
    isSafe,
    riskLevel,
    findings,
    passedChecks,
    recommendations,
  };
}

function computeSignalQuality(
  online: boolean,
  effectiveType: string | null,
  downlinkMbps: number | null,
  probeLatencyMs: number | null
): SignalQualityTier {
  if (!online) return 'offline';
  if (
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    (probeLatencyMs !== null && probeLatencyMs > 900) ||
    (downlinkMbps !== null && downlinkMbps < 1)
  ) {
    return 'weak';
  }
  if (
    effectiveType === '3g' ||
    (probeLatencyMs !== null && probeLatencyMs > 300) ||
    (downlinkMbps !== null && downlinkMbps < 4)
  ) {
    return 'moderate';
  }
  return 'strong';
}

export async function scanBrowserConnectionSignals(): Promise<BrowserSignalSnapshot> {
  const nav = navigator as NavigatorWithConnection;
  const conn = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
  const online = typeof navigator.onLine === 'boolean' ? navigator.onLine : true;
  const secureContext =
    typeof window !== 'undefined'
      ? Boolean(window.isSecureContext || window.location.protocol === 'https:')
      : true;

  const connectionType = conn?.type ? String(conn.type) : 'unknown';
  const effectiveType = conn?.effectiveType ? String(conn.effectiveType) : null;
  const downlinkMbps =
    typeof conn?.downlink === 'number' && Number.isFinite(conn.downlink)
      ? conn.downlink
      : null;
  const browserRttMs =
    typeof conn?.rtt === 'number' && Number.isFinite(conn.rtt) ? conn.rtt : null;

  let probeOk = false;
  let probeRedirected = false;
  let probeLatencyMs: number | null = null;

  if (online) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const startedAt = performance.now();
    try {
      const probeUrls = ['/api/health', '/cybersafe-probe.json'];
      for (const probeUrl of probeUrls) {
        const res = await fetch(probeUrl, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
        });
        probeLatencyMs = Math.max(1, Math.round(performance.now() - startedAt));
        probeRedirected = Boolean(res.redirected);
        if (probeRedirected) {
          probeOk = false;
          break;
        }
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as { status?: string };
          if (data?.status === 'ok') {
            probeOk = true;
            break;
          }
        }
        if (res.status !== 404) {
          break;
        }
      }
    } catch {
      probeLatencyMs = Math.max(1, Math.round(performance.now() - startedAt));
      probeOk = false;
    } finally {
      window.clearTimeout(timer);
    }
  }

  const signalQuality = computeSignalQuality(
    online,
    effectiveType,
    downlinkMbps,
    probeLatencyMs
  );

  return {
    scannedAt: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    online,
    secureContext,
    connectionType,
    effectiveType,
    downlinkMbps,
    browserRttMs,
    probeOk,
    probeRedirected,
    probeLatencyMs,
    signalQuality,
  };
}

function quickCopy(lang: Language) {
  if (lang === 'hi') {
    return {
      offlineHeadline: 'इंटरनेट बंद है',
      offlineSummary: 'आपका फोन या कंप्यूटर अभी किसी नेटवर्क से नहीं जुड़ा है।',
      offlineReasons: ['कोई सक्रिय इंटरनेट सिग्नल नहीं मिला।'],
      offlineSteps: [
        'अपना मोबाइल डेटा (4G/5G) चालू करें या सुरक्षित घर/ऑफ़िस Wi-Fi से जुड़ें।',
        'जुड़ने के बाद फिर से "मेरा कनेक्शन स्कैन करें" दबाएँ।',
      ],
      unsafeSignalHeadline: 'असुरक्षित (UNSAFE) — अभी रुकें!',
      unsafePortalSummary:
        'इस नेटवर्क ने आपके कनेक्शन में बीच में रुकावट या नकली लॉगिन रीडायरेक्ट दिखाया है।',
      unsafeHttpsSummary:
        'यह कनेक्शन सुरक्षित (HTTPS) नहीं है। कोई पास के डेटा को देख सकता है।',
      unsafeReasonRedirect:
        'नेटवर्क ने पेज को किसी अनजान लॉगिन या पोर्टल स्क्रीन पर मोड़ा है।',
      unsafeReasonHttp:
        'ब्राउज़र का सुरक्षित एन्क्रिप्शन लॉक बंद पाया गया।',
      unsafeReasonProbe:
        'कनेक्शन जांच पूरी नहीं हो सकी — बीच में फ़ायरवॉल या फ़र्जी पोर्टल हो सकता है।',
      unsafeSteps: [
        'तुरंत Wi-Fi बंद करें और अपना मोबाइल डेटा (4G/5G) चालू करें।',
        'किसी भी पॉपअप में OTP, बैंक कार्ड, आधार या पासवर्ड न डालें और कोई ऐप (.APK) डाउनलोड न करें।',
      ],
      safeMobileHeadline: 'सुरक्षित (SAFE) — मोबाइल डेटा चालू है',
      safeMobileSummary:
        'आपका फोन अपने मोबाइल नेटवर्क (4G/5G) पर है। यह आम इस्तेमाल, UPI और बैंकिंग के लिए सुरक्षित है।',
      safeWiredHeadline: 'सुरक्षित (SAFE) — सुरक्षित नेटवर्क मिला',
      safeWiredSummary:
        'सिग्नल जांच और वेब एन्क्रिप्शन (HTTPS) दोनों सही पाए गए।',
      safeReasonsAuto: [
        'वेब एन्क्रिप्शन लॉक (HTTPS) सही काम कर रहा है।',
        'किसी नकली लॉगिन पेज या ट्रैफ़िक मोड़ का कोई संकेत नहीं मिला।',
      ],
      safeMobileSteps: [
        'आप आराम से वीडियो देख सकते हैं, संदेश भेज सकते हैं और UPI या बैंक ऐप का उपयोग कर सकते हैं।',
        'फिर भी किसी अनजान लिंक पर क्लिक न करें और न किसी को OTP बताएं।',
      ],
      needsTapHeadline: 'बस एक आखिरी टैप बाकी है!',
      needsTapSummary:
        'सिग्नल व एन्क्रिप्शन जांच सही निकली। आपका ब्राउज़र Wi-Fi का लॉक आइकन खुद नहीं देख सकता — नीचे वह तस्वीर चुनें जो आपके Wi-Fi पर दिखती है:',
      needsTapReasons: [
        'सुरक्षित वेब एन्क्रिप्शन (HTTPS) चालू है।',
        'कोई पोर्टल रीडायरेक्ट नहीं मिला।',
      ],
      needsTapSteps: [
        'ऊपर दिए 3 आसान कार्ड में से एक चुनें (कुछ भी टाइप करने की ज़रूरत नहीं)।',
      ],
      openHeadline: 'असुरक्षित (UNSAFE) — मुफ़्त / बिना पासवर्ड Wi-Fi!',
      openSummary:
        'बिना पासवर्ड वाले या अनजान लॉगिन स्क्रीन वाले Wi-Fi पर पास बैठा व्यक्ति आपकी जानकारी देख सकता है।',
      openReasons: [
        'Wi-Fi पर कोई पासवर्ड सुरक्षा लॉक नहीं है या यह लॉगिन पेज दिखा रहा है।',
        'सार्वजनिक मुफ़्त Wi-Fi पर हैकर नकली नाम से जाल बिछाते हैं।',
      ],
      openSteps: [
        'बैंक ऐप, UPI पेमेंट, ईमेल या पासवर्ड के लिए तुरंत Wi-Fi बंद कर मोबाइल डेटा (4G/5G) चालू करें।',
        'कभी भी Wi-Fi पोर्टल पर OTP, आधार या कार्ड नंबर न डालें और न कोई ऐप इंस्टॉल करें।',
      ],
      trustedHeadline: 'सामान्य इस्तेमाल के लिए सुरक्षित (SAFE)',
      trustedSummary:
        'पासवर्ड वाले Wi-Fi और साफ सिग्नल के साथ यह सामान्य ब्राउज़िंग व पढ़ाई के लिए सुरक्षित है।',
      trustedReasons: [
        'नेटवर्क में पासवर्ड सुरक्षा (लॉक) मौजूद है।',
        'सिग्नल व HTTPS जांच पूरी तरह साफ रही।',
      ],
      trustedSteps: [
        'बच्चों की पढ़ाई, वीडियो या समाचार पढ़ने के लिए इसका इस्तेमाल कर सकते हैं।',
        'अगर यह घर का Wi-Fi नहीं है (जैसे होटल या दुकान), तो बैंक या UPI पेमेंट के लिए मोबाइल डेटा (4G/5G) इस्तेमाल करें।',
      ],
      hotspotHeadline: 'सुरक्षित (SAFE) — आपका अपना हॉटस्पॉट',
      hotspotSummary:
        'आपका खुद का मोबाइल हॉटस्पॉट सुरक्षित और निजी है — यह पढ़ाई, ब्राउज़िंग और UPI/बैंकिंग के लिए बढ़िया है।',
      hotspotReasons: [
        'यह आपके अपने भरोसेमंद फोन से जुड़ा निजी नेटवर्क है।',
        'सिग्नल व HTTPS सुरक्षा जांच सही निकली।',
      ],
      hotspotSteps: [
        'आप सामान्य काम और पेमेंट आराम से कर सकते हैं।',
        'काम पूरा होने पर फोन की बैटरी बचाने के लिए हॉटस्पॉट बंद कर दें।',
      ],
      tipStrong: 'सिग्नल मज़बूत है — कनेक्शन स्थिर और तेज़ चल रहा है।',
      tipModerate: 'सिग्नल मध्यम है — सामान्य वेबसाइट और संदेश सही चलेंगे।',
      tipWeak:
        'सिग्नल कमज़ोर है — अगर पेज बार-बार अटके या लॉगिन पॉपअप आए, तो मोबाइल डेटा पर स्विच करें।',
      tipOffline: 'इंटरनेट सिग्नल बंद है।',
    };
  }

  if (lang === 'kn') {
    return {
      offlineHeadline: 'ಇಂಟರ್ನೆಟ್ ಆಫ್ ಆಗಿದೆ',
      offlineSummary: 'ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್ ಈಗ ಯಾವುದೇ ನೆಟ್‌ವರ್ಕ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.',
      offlineReasons: ['ಯಾವುದೇ ಸಕ್ರಿಯ ಇಂಟರ್ನೆಟ್ ಸಿಗ್ನಲ್ ಕಂಡುಬಂದಿಲ್ಲ.'],
      offlineSteps: [
        'ನಿಮ್ಮ ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಆನ್ ಮಾಡಿ ಅಥವಾ ಸುರಕ್ಷಿತ ಮನೆ/ಆಫೀಸ್ Wi-Fi ಗೆ ಸಂಪರ್ಕಿಸಿ.',
        'ಸಂಪರ್ಕವಾದ ಮೇಲೆ ಮತ್ತೆ "ನನ್ನ ಸಂಪರ್ಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ" ಒತ್ತಿ.',
      ],
      unsafeSignalHeadline: 'ಅಸುರಕ್ಷಿತ (UNSAFE) — ಈಗಲೇ ನಿಲ್ಲಿಸಿ!',
      unsafePortalSummary:
        'ಈ ನೆಟ್‌ವರ್ಕ್ ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಮಧ್ಯದಲ್ಲೇ ಬೇರೆಡೆ ತಿರುಗಿಸಿದೆ ಅಥವಾ ಅಸುರಕ್ಷಿತವಾಗಿದೆ.',
      unsafeHttpsSummary:
        'ಈ ಸಂಪರ್ಕದಲ್ಲಿ ಸುರಕ್ಷಿತ ಲಾಕ್ (HTTPS) ಇಲ್ಲ. ಹತ್ತಿರವಿರುವವರು ನಿಮ್ಮ ಮಾಹಿತಿ ಗಮನಿಸಬಹುದು.',
      unsafeReasonRedirect:
        'ನೆಟ್‌ವರ್ಕ್ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಅಪರಿಚಿತ ಲಾಗಿನ್ ಅಥವಾ ಪೋರ್ಟಲ್ ಪುಟಕ್ಕೆ ತಿರುಗಿಸಿದೆ.',
      unsafeReasonHttp:
        'ಬ್ರೌಸರ್‌ನ ಸುರಕ್ಷಿತ ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಲಾಕ್ ಆಫ್ ಆಗಿದೆ.',
      unsafeReasonProbe:
        'ಸಂಪರ್ಕ ಪರಿಶೀಲನೆ ಪೂರ್ಣವಾಗಲಿಲ್ಲ — ಮಧ್ಯದಲ್ಲಿ ನಕಲಿ ಪೋರ್ಟಲ್ ಅಥವಾ ತಡೆ ಇರಬಹುದು.',
      unsafeSteps: [
        'ತಕ್ಷಣ Wi-Fi ಆಫ್ ಮಾಡಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಆನ್ ಮಾಡಿ.',
        'ಯಾವುದೇ ಪಾಪ್‌ಅಪ್‌ನಲ್ಲಿ OTP, ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್, ಆಧಾರ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಬೇಡಿ ಮತ್ತು .APK ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.',
      ],
      safeMobileHeadline: 'ಸುರಕ್ಷಿತ (SAFE) — ಮೊಬೈಲ್ ಡೇಟಾ ಸಕ್ರಿಯವಾಗಿದೆ',
      safeMobileSummary:
        'ನೀವು ನಿಮ್ಮ ಸ್ವಂತ ಮೊಬೈಲ್ ನೆಟ್‌ವರ್ಕ್ (4G/5G) ಬಳಸುತ್ತಿದ್ದೀರಿ. ಇದು ಸಾಮಾನ್ಯ ಬಳಕೆ, UPI ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
      safeWiredHeadline: 'ಸುರಕ್ಷಿತ (SAFE) — ಸುರಕ್ಷಿತ ನೆಟ್‌ವರ್ಕ್',
      safeWiredSummary:
        'ಸಿಗ್ನಲ್ ಪರಿಶೀಲನೆ ಮತ್ತು ವೆಬ್ ಎನ್‌ಕ್ರಿಪ್ಶನ್ (HTTPS) ಎರಡೂ ಸರಿಯಾಗಿವೆ.',
      safeReasonsAuto: [
        'ಸುರಕ್ಷಿತ ವೆಬ್ ಎನ್‌ಕ್ರಿಪ್ಶನ್ (HTTPS) ಸಕ್ರಿಯವಾಗಿದೆ.',
        'ನಕಲಿ ಲಾಗಿನ್ ಪುಟ ಅಥವಾ ಮೋಸದ ತಿರುವಿನ ಸೂಚನೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      ],
      safeMobileSteps: [
        'ನೀವು ಆರಾಮವಾಗಿ ವೀಡಿಯೊ ನೋಡಬಹುದು, ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು ಮತ್ತು UPI ಅಥವಾ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸಬಹುದು.',
        'ಆದರೂ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ ಮತ್ತು ಯಾರಿಗೂ OTP ಹೇಳಬೇಡಿ.',
      ],
      needsTapHeadline: 'ಇನ್ನು ಒಂದು ಚಿಕ್ಕ ಟ್ಯಾಪ್ ಮಾತ್ರ ಬಾಕಿ ಇದೆ!',
      needsTapSummary:
        'ಸಿಗ್ನಲ್ ಮತ್ತು ಭದ್ರತಾ ಪರೀಕ್ಷೆ ಪಾಸ್ ಆಗಿದೆ. ನಿಮ್ಮ ಬ್ರೌಸರ್ Wi-Fi ಲಾಕ್ ಚಿಹ್ನೆಯನ್ನು ತಾನಾಗಿಯೇ ನೋಡಲು ಸಾಧ್ಯವಿಲ್ಲ — ಕೆಳಗೆ ನಿಮ್ಮ Wi-Fi ಗೆ ಸರಿಹೊಂದುವ ಚಿತ್ರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ:',
      needsTapReasons: [
        'ಸುರಕ್ಷಿತ ವೆಬ್ ಎನ್‌ಕ್ರಿಪ್ಶನ್ (HTTPS) ಸಕ್ರಿಯವಾಗಿದೆ.',
        'ಯಾವುದೇ ಪೋರ್ಟಲ್ ತಿರುವು ಕಂಡುಬಂದಿಲ್ಲ.',
      ],
      needsTapSteps: [
        'ಮೇಲಿನ 3 ಸುಲಭ ಚಿತ್ರಗಳಲ್ಲಿ ಒಂದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ (ಏನನ್ನೂ ಟೈಪ್ ಮಾಡಬೇಕಿಲ್ಲ).',
      ],
      openHeadline: 'ಅಸುರಕ್ಷಿತ (UNSAFE) — ಉಚಿತ / ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದ Wi-Fi!',
      openSummary:
        'ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದ ಅಥವಾ ಲಾಗಿನ್ ಪರದೆ ಕೇಳುವ Wi-Fi ನಲ್ಲಿ ಅಕ್ಕಪಕ್ಕದವರು ನಿಮ್ಮ ಚಟುವಟಿಕೆಯನ್ನು ಗಮನಿಸಬಹುದು.',
      openReasons: [
        'Wi-Fi ನಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್ ಲಾಕ್ ಇಲ್ಲ ಅಥವಾ ಅದು ಲಾಗಿನ್ ಪುಟ ತೋರಿಸುತ್ತಿದೆ.',
        'ಸಾರ್ವಜನಿಕ ಉಚಿತ Wi-Fi ಹೆಸರಿನಲ್ಲಿ ವಂಚಕರು ನಕಲಿ ನೆಟ್‌ವರ್ಕ್ ಇಡುತ್ತಾರೆ.',
      ],
      openSteps: [
        'ಬ್ಯಾಂಕ್ ಆ್ಯಪ್, UPI ಪಾವತಿ, ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳಿಗಾಗಿ ತಕ್ಷಣ Wi-Fi ಆಫ್ ಮಾಡಿ ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಆನ್ ಮಾಡಿ.',
        'Wi-Fi ಪರದೆಯಲ್ಲಿ ಎಂದಿಗೂ OTP, ಆಧಾರ್ ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ನೀಡಬೇಡಿ ಮತ್ತು ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
      ],
      trustedHeadline: 'ಸಾಮಾನ್ಯ ಬಳಕೆಗೆ ಸುರಕ್ಷಿತ (SAFE)',
      trustedSummary:
        'ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಣೆ ಮತ್ತು ಸ್ವಚ್ಛ ಸಿಗ್ನಲ್ ಇರುವುದರಿಂದ ಓದು, ವೀಡಿಯೊ ಮತ್ತು ಸಾಮಾನ್ಯ ಬ್ರೌಸಿಂಗ್‌ಗೆ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
      trustedReasons: [
        'ನೆಟ್‌ವರ್ಕ್ ಪಾಸ್‌ವರ್ಡ್ ಲಾಕ್‌ನಿಂದ ರಕ್ಷಿಸಲ್ಪಟ್ಟಿದೆ.',
        'ಸಿಗ್ನಲ್ ಮತ್ತು HTTPS ಪರಿಶೀಲನೆಗಳು ಪಾಸ್ ಆಗಿವೆ.',
      ],
      trustedSteps: [
        'ಮಕ್ಕಳ ಓದು, ವೀಡಿಯೊ ಅಥವಾ ಸುದ್ದಿ ನೋಡಲು ಆರಾಮವಾಗಿ ಬಳಸಬಹುದು.',
        'ಇದು ಮನೆಯ Wi-Fi ಅಲ್ಲದಿದ್ದರೆ (ಹೋಟೆಲ್ ಅಥವಾ ಕೆಫೆ ಆಗಿದ್ದರೆ), ಬ್ಯಾಂಕ್ ಮತ್ತು UPI ಪಾವತಿಗೆ ಮೊಬೈಲ್ ಡೇಟಾ (4G/5G) ಬಳಸಿ.',
      ],
      hotspotHeadline: 'ಸುರಕ್ಷಿತ (SAFE) — ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಹಾಟ್‌ಸ್ಪಾಟ್',
      hotspotSummary:
        'ನಿಮ್ಮ ಸ್ವಂತ ಮೊಬೈಲ್ ಹಾಟ್‌ಸ್ಪಾಟ್ ಖಾಸಗಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿದೆ — ಓದು, ಬ್ರೌಸಿಂಗ್ ಮತ್ತು UPI/ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ ಉತ್ತಮ.',
      hotspotReasons: [
        'ಇದು ನಿಮ್ಮ ಸ್ವಂತ ವಿಶ್ವಾಸಾರ್ಹ ಫೋನ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ.',
        'ಸಿಗ್ನಲ್ ಮತ್ತು HTTPS ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ ಪಾಸ್ ಆಗಿದೆ.',
      ],
      hotspotSteps: [
        'ನೀವು ಸಾಮಾನ್ಯ ಕೆಲಸ ಮತ್ತು ಪಾವತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮಾಡಬಹುದು.',
        'ಬಳಕೆ ಮುಗಿದ ನಂತರ ಬ್ಯಾಟರಿ ಉಳಿಸಲು ಹಾಟ್‌ಸ್ಪಾಟ್ ಆಫ್ ಮಾಡಿ.',
      ],
      tipStrong: 'ಸಿಗ್ನಲ್ ಬಲಿಷ್ಠವಾಗಿದೆ — ಸಂಪರ್ಕ ಸ್ಥಿರ ಮತ್ತು ವೇಗವಾಗಿದೆ.',
      tipModerate: 'ಸಿಗ್ನಲ್ ಸಾಧಾರಣವಾಗಿದೆ — ಸಾಮಾನ್ಯ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಸಂದೇಶಗಳು ಸರಿಯಾಗಿ ನಡೆಯುತ್ತವೆ.',
      tipWeak:
        'ಸಿಗ್ನಲ್ ದುರ್ಬಲವಾಗಿದೆ — ಪುಟಗಳು ನಿಧಾನವಾದರೆ ಅಥವಾ ಲಾಗಿನ್ ಪಾಪ್‌ಅಪ್ ಬಂದರೆ ಮೊಬೈಲ್ ಡೇಟಾಗೆ ಬದಲಾಯಿಸಿ.',
      tipOffline: 'ಇಂಟರ್ನೆಟ್ ಸಿಗ್ನಲ್ ಆಫ್ ಆಗಿದೆ.',
    };
  }

  return {
    offlineHeadline: 'No Internet Connection',
    offlineSummary: 'Your phone or computer is currently offline.',
    offlineReasons: ['No active Wi-Fi or Mobile Data signal was found.'],
    offlineSteps: [
      'Turn on Mobile Data (4G/5G) or connect to a trusted Wi-Fi first.',
      'Then tap "Scan My Connection" again.',
    ],
    unsafeSignalHeadline: 'UNSAFE — Stop and Switch Now',
    unsafePortalSummary:
      'Your connection is being redirected by a login/captive screen or is missing encryption.',
    unsafeHttpsSummary:
      'This page is not running over an encrypted HTTPS connection, so nearby listeners could spy on data.',
    unsafeReasonRedirect:
      'Live connection probe detected a redirect (common on fake or unverified captive portals).',
    unsafeReasonHttp:
      'Secure browser encryption lock (HTTPS) is missing on this connection.',
    unsafeReasonProbe:
      'Live verification probe was blocked or altered by the network.',
    unsafeSteps: [
      'Turn off Wi-Fi right now and switch to Mobile Data (4G/5G).',
      'Never type OTPs, bank/card numbers, or install any .APK app from a Wi-Fi popup.',
    ],
    safeMobileHeadline: 'SAFE — Mobile Data Active',
    safeMobileSummary:
      'You are using your carrier Mobile Data (4G/5G), not public Wi-Fi. Safe for browsing, UPI, and banking.',
    safeWiredHeadline: 'SAFE — Clean Encrypted Connection',
    safeWiredSummary:
      'Live signal and encryption checks passed with no signs of tampering.',
    safeReasonsAuto: [
      'HTTPS web encryption lock is active.',
      'Live connection check passed with no captive-portal hijack or redirect.',
    ],
    safeMobileSteps: [
      'You can safely browse, watch videos, and use UPI or banking apps.',
      'Still never share OTPs or click unknown links sent in messages.',
    ],
    needsTapHeadline: 'One Quick Tap to Finish!',
    needsTapSummary:
      'Your live signal & encryption check passed. Websites are not allowed to see your Wi-Fi lock symbol—just tap the picture below that matches your Wi-Fi:',
    needsTapReasons: [
      'HTTPS web encryption lock is active.',
      'No portal hijack or redirect detected by live probe.',
    ],
    needsTapSteps: [
      'Tap one of the 3 large picture cards above (no typing needed).',
    ],
    openHeadline: 'UNSAFE — Free / No-Password Wi-Fi!',
    openSummary:
      'Anyone sitting nearby on an open or pop-up login Wi-Fi can watch unencrypted traffic or show fake screens.',
    openReasons: [
      'No password lock protects this Wi-Fi, or it opened a login popup.',
      'Scammers place lookalike "Free Wi-Fi" traps in airports, stations, and cafes.',
    ],
    openSteps: [
      'Turn off Wi-Fi and switch to Mobile Data (4G/5G) before opening bank apps, UPI, or email.',
      'Never enter OTPs, Aadhaar, or card numbers on a Wi-Fi screen, and never download any app it suggests.',
    ],
    trustedHeadline: 'SAFE for Everyday Browsing',
    trustedSummary:
      'A password-locked Wi-Fi with a clean live signal check is safe for reading, study, and videos.',
    trustedReasons: [
      'Protected with a Wi-Fi password lock.',
      'Live HTTPS encryption and hijack probe passed cleanly.',
    ],
    trustedSteps: [
      'Safe for school work, news, maps, and videos.',
      'If this is a hotel, shop, or cafe (not home), switch to Mobile Data (4G/5G) for UPI or banking.',
    ],
    hotspotHeadline: 'SAFE — Your Personal Hotspot',
    hotspotSummary:
      'Your own phone hotspot is private and encrypted—safe for browsing, school work, and UPI/banking.',
    hotspotReasons: [
      'Connected to your own trusted phone hotspot.',
      'Live HTTPS encryption and hijack probe passed cleanly.',
    ],
    hotspotSteps: [
      'Safe for all everyday browsing and payments.',
      'Turn off the hotspot when finished to save phone battery.',
    ],
    tipStrong: 'Signal is strong — your connection is steady and fast.',
    tipModerate: 'Signal is moderate — fine for everyday browsing and messages.',
    tipWeak:
      'Signal is weak — if pages stall or ask you to sign in again, switch to Mobile Data.',
    tipOffline: 'Signal is offline.',
  };
}

export function evaluateQuickWifiScan(
  snapshot: BrowserSignalSnapshot,
  lockChoice: WifiQuickLockChoice | null,
  language: Language
): WifiQuickScanResult {
  const c = quickCopy(language);
  const signalTip =
    snapshot.signalQuality === 'offline'
      ? c.tipOffline
      : snapshot.signalQuality === 'strong'
      ? c.tipStrong
      : snapshot.signalQuality === 'moderate'
      ? c.tipModerate
      : c.tipWeak;

  if (!snapshot.online) {
    return {
      status: 'offline',
      headline: c.offlineHeadline,
      summary: c.offlineSummary,
      signalTip,
      reasons: c.offlineReasons,
      nextSteps: c.offlineSteps,
    };
  }

  // Immediate automatic UNSAFE detection from live browser & network probe
  if (!snapshot.secureContext || snapshot.probeRedirected || !snapshot.probeOk) {
    const reasons: string[] = [];
    if (snapshot.probeRedirected) reasons.push(c.unsafeReasonRedirect);
    if (!snapshot.secureContext) reasons.push(c.unsafeReasonHttp);
    if (!snapshot.probeOk && !snapshot.probeRedirected) reasons.push(c.unsafeReasonProbe);

    return {
      status: 'unsafe',
      headline: c.unsafeSignalHeadline,
      summary: snapshot.probeRedirected ? c.unsafePortalSummary : c.unsafeHttpsSummary,
      signalTip,
      reasons,
      nextSteps: c.unsafeSteps,
    };
  }

  // Automatic SAFE if browser explicitly confirms Cellular Mobile Data or Wired Ethernet
  if (snapshot.connectionType === 'cellular') {
    return {
      status: 'safe',
      headline: c.safeMobileHeadline,
      summary: c.safeMobileSummary,
      signalTip,
      reasons: c.safeReasonsAuto,
      nextSteps: c.safeMobileSteps,
    };
  }

  if (snapshot.connectionType === 'ethernet') {
    return {
      status: 'safe',
      headline: c.safeWiredHeadline,
      summary: c.safeWiredSummary,
      signalTip,
      reasons: c.safeReasonsAuto,
      nextSteps: c.safeMobileSteps,
    };
  }

  // For Wi-Fi or unknown connection type (browser sandbox hides router lock status)
  if (!lockChoice) {
    return {
      status: 'needs-lock-tap',
      headline: c.needsTapHeadline,
      summary: c.needsTapSummary,
      signalTip,
      reasons: c.needsTapReasons,
      nextSteps: c.needsTapSteps,
    };
  }

  if (lockChoice === 'open-or-portal') {
    return {
      status: 'unsafe',
      headline: c.openHeadline,
      summary: c.openSummary,
      signalTip,
      reasons: c.openReasons,
      nextSteps: c.openSteps,
    };
  }

  if (lockChoice === 'personal-hotspot') {
    return {
      status: 'safe',
      headline: c.hotspotHeadline,
      summary: c.hotspotSummary,
      signalTip,
      reasons: c.hotspotReasons,
      nextSteps: c.hotspotSteps,
    };
  }

  return {
    status: 'safe',
    headline: c.trustedHeadline,
    summary: c.trustedSummary,
    signalTip,
    reasons: c.trustedReasons,
    nextSteps: c.trustedSteps,
  };
}

