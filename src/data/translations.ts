import type { Language } from '../types/cybersafe';

export interface TranslationCopy {
  nav: {
    home: string;
    urlChecker: string;
    scamAnalyzer: string;
    passwordChecker: string;
    wifiSafety: string;
    appSafety: string;
    emergencyCta: string;
    accountBtn: string;
    accountPrefix: string;
    adminPrefix: string;
  };
  toolbar: {
    languageLabel: string;
    themeLight: string;
    themeDark: string;
    localModeNote: string;
  };
  hero: {
    kicker: string;
    statusActive: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    audienceLabel: string;
    audienceList: string;
    telemetryTag: string;
    telemetryTitle: string;
    telemetryModules: string;
  };
  dashboard: {
    tacticalTag: string;
    quickAccessHeading: string;
    quickAccessSub: string;
    openTool: string;
    dossierTag: string;
    awarenessHeading: string;
    awarenessSub: string;
    explorePrefix: string;
  };
  modules: {
    urlTitle: string;
    urlDesc: string;
    urlMeta: string;
    scamTitle: string;
    scamDesc: string;
    scamMeta: string;
    passwordTitle: string;
    passwordDesc: string;
    passwordMeta: string;
    wifiTitle: string;
    wifiDesc: string;
    wifiMeta: string;
    appTitle: string;
    appDesc: string;
    appMeta: string;
    quizBestLabel: string;
    emergencyTitle: string;
    emergencyDesc: string;
    emergencyMeta: string;
  };
  risk: {
    low: string;
    medium: string;
    high: string;
  };
  urlChecker: {
    kicker: string;
    heading: string;
    intro: string;
    guaranteeTitle: string;
    guaranteeBody: string;
    inputLabel: string;
    placeholder: string;
    checkBtn: string;
    clearBtn: string;
    presetsLabel: string;
    riskAssessment: string;
    riskIndexSuffix: string;
    scaleLow: string;
    scaleMed: string;
    scaleHigh: string;
    scoringTitle: string;
    scoringBody: string;
    breakdownTitle: string;
    hostnameLabel: string;
    protocolLabel: string;
    subdomainLabel: string;
    lengthLabel: string;
    charsUnit: string;
    invalidMsg: string;
    passedChecksTitle: string;
    warningsHeading: string;
    noWarningsMsg: string;
    matchPrefix: string;
    precautionsTitle: string;
    emptyTitle: string;
    emptySub: string;
    historyTitle: string;
    clearHistory: string;
  };
  messageAnalyzer: {
    kicker: string;
    heading: string;
    intro: string;
    privacyTitle: string;
    privacyBody: string;
    inputLabel: string;
    placeholder: string;
    charsLabel: string;
    clearBtn: string;
    analyzeBtn: string;
    samplesLabel: string;
    riskScoreTitle: string;
    matchedSummary: string;
    categoriesWord: string;
    flaggedSuffix: string;
    highlightedTitle: string;
    noHighlightsMsg: string;
    indicatorsHeading: string;
    noIndicatorsMsg: string;
    matchedPhrasesPrefix: string;
    actionsTitle: string;
    emptyTitle: string;
    emptySub: string;
  };
  passwordChecker: {
    kicker: string;
    heading: string;
    intro: string;
    dailyUseBadge: string;
    dailyUseTip: string;
    privacyTitle: string;
    privacyBody: string;
    inputLabel: string;
    placeholder: string;
    showBtn: string;
    hideBtn: string;
    clearBtn: string;
    samplesLabel: string;
    strengthTitle: string;
    tierWeak: string;
    tierFair: string;
    tierGood: string;
    tierStrong: string;
    scoreSuffix: string;
    scaleWeak: string;
    scaleFair: string;
    scaleGood: string;
    scaleStrong: string;
    lengthLabel: string;
    charsUnit: string;
    uniqueLabel: string;
    crackTimeLabel: string;
    entropyLabel: string;
    bitsUnit: string;
    checklistTitle: string;
    checkLength12: string;
    checkUpper: string;
    checkLower: string;
    checkNumber: string;
    checkSymbol: string;
    passedHeading: string;
    suggestionsHeading: string;
    weaknessesHeading: string;
    noWeaknessesMsg: string;
    emptyTitle: string;
    emptySub: string;
    generatorTitle: string;
    generatorSub: string;
    modePassphraseBtn: string;
    modeComplexBtn: string;
    generateBtn: string;
    copyBtn: string;
    copiedBtn: string;
    testGeneratedBtn: string;
  };
  wifiGuide: {
    kicker: string;
    heading: string;
    intro: string;
    quickScanHeading: string;
    quickScanSub: string;
    scanPromptTitle: string;
    scanPromptSub: string;
    scanBtn: string;
    scanningBtn: string;
    scanAgainBtn: string;
    scannedAtLabel: string;
    metricConnection: string;
    connCellular: string;
    connWifi: string;
    connEthernet: string;
    connUnknown: string;
    metricSignal: string;
    sigOffline: string;
    sigStrong: string;
    sigModerate: string;
    sigWeak: string;
    metricEncryption: string;
    encProtected: string;
    encNotSecure: string;
    metricPortal: string;
    portalClean: string;
    portalWarning: string;
    lockPromptHeading: string;
    lockPromptSub: string;
    lockOpenTitle: string;
    lockOpenDesc: string;
    lockPasswordTitle: string;
    lockPasswordDesc: string;
    lockHotspotTitle: string;
    lockHotspotDesc: string;
    verdictSafe: string;
    verdictUnsafe: string;
    whySafeUnsafeHeading: string;
    nextStepsHeading: string;
    advancedToggleShow: string;
    advancedToggleHide: string;
    detectorBrowserNote: string;
    presetsLabel: string;
    ssidLabel: string;
    ssidPlaceholder: string;
    envLabel: string;
    envAirport: string;
    envCafe: string;
    envVerified: string;
    envHotspot: string;
    securityLabel: string;
    secOpen: string;
    secCaptive: string;
    secWep: string;
    secWpa2: string;
    signalsLabel: string;
    sigDuplicate: string;
    sigSensitive: string;
    sigHttps: string;
    sigAutoJoin: string;
    checkBtn: string;
    clearBtn: string;
    verdictSafeSub: string;
    verdictUnsafeSub: string;
    riskScoreLabel: string;
    detectedThreatsHeading: string;
    noThreatsMsg: string;
    actionsHeading: string;
    passedChecksHeading: string;
    goldenRuleTitle: string;
    goldenRuleBody: string;
    locationsHeading: string;
    locationsSub: string;
    fakeSsidLabel: string;
    trapLabel: string;
    safeMoveLabel: string;
    threatsHeading: string;
    threatsSub: string;
    warningSignsLabel: string;
    protectionLabel: string;
  };
  appGuide: {
    kicker: string;
    heading: string;
    intro: string;
    tabGuide: string;
    tabQuiz: string;
    tabPermissions: string;
    tabDevelopers: string;
    tabReviews: string;
    tabRemoval: string;
    permTitle: string;
    permSub: string;
    reasonablePerms: string;
    noneNeeded: string;
    redFlagPerms: string;
    selectPermHint: string;
    flaggedForPrefix: string;
    legitUse: string;
    warningSign: string;
    devTitle: string;
    devSub: string;
    revTitle: string;
    revSub: string;
    remTitle: string;
    remSub: string;
  };
  quiz: {
    kicker: string;
    heading: string;
    intro: string;
    resetBtn: string;
    scenarioWord: string;
    ofWord: string;
    scoreWord: string;
    bestWord: string;
    completeBadge: string;
    savedNote: string;
    reviewTitle: string;
    correctLabel: string;
    reviewLabel: string;
    takeawayLabel: string;
    retakeBtn: string;
    scenarioPrefix: string;
    explanationPrefix: string;
    prevBtn: string;
    nextBtn: string;
    finishBtn: string;
    tierStrong: string;
    tierModerate: string;
    tierPractice: string;
  };
  emergency: {
    badge: string;
    heading: string;
    subheading: string;
    goldenTitle: string;
    goldenHeadline: string;
    goldenSub: string;
    quickDialHeading: string;
    quickDialSub: string;
    callNowBtn: string;
    copyNumberBtn: string;
    copiedNumberBtn: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    helplineLabel: string;
    openPortalBtn: string;
  };
  account: {
    kicker: string;
    heading: string;
    intro: string;
    bannerToken: string;
    bannerHash: string;
    bannerDb: string;
    tabSignIn: string;
    tabRegister: string;
    tabAdmin: string;
    googleTitle: string;
    googleDesc: string;
    googleSignInBtn: string;
    googleSigningIn: string;
    cloudSyncNote: string;
    firstRunTitle: string;
    firstRunDesc: string;
    authModeLabel: string;
    adminSetPassLabel: string;
    adminPassLabel: string;
    adminConfirmLabel: string;
    verifying: string;
    claimAdminBtn: string;
    unlockAdminBtn: string;
    displayNameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    authenticating: string;
    registerBtn: string;
    signInBtn: string;
    sessionActive: string;
    scopedNote: string;
    signOutBtn: string;
    savedScansTitle: string;
    savedScansSub: string;
    refreshBtn: string;
    noScansMsg: string;
    indicatorsWord: string;
    adminOverviewTitle: string;
    regUsersLabel: string;
    savedScansLabel: string;
    highRiskLabel: string;
    adminModeLabel: string;
    auditTitle: string;
    noAuditMsg: string;
  };
  footer: {
    tagline: string;
    modulesHeading: string;
    noticeHeading: string;
    noticeBody: string;
    bottomLeft: string;
    bottomRight: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationCopy> = {
  en: {
    nav: {
      home: 'Home',
      urlChecker: 'URL Checker',
      scamAnalyzer: 'Scam Analyzer',
      passwordChecker: 'Passwords',
      wifiSafety: 'Wi-Fi Safety',
      appSafety: 'App Safety',
      emergencyCta: '1930 Emergency',
      accountBtn: 'Sign In',
      accountPrefix: 'Account',
      adminPrefix: 'Admin',
    },
    toolbar: {
      languageLabel: 'Select language',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      localModeNote: 'Local-first inspection: links and messages are analyzed inside your browser.',
    },
    hero: {
      kicker: 'Public Cyber Hygiene & Scam Defense · India',
      statusActive: 'LOCAL SHIELD ACTIVE',
      title: 'Verify Suspicious Links, Messages & Wi-Fi Before You Tap',
      subtitle:
        'Check phishing URLs, analyze scam SMS or WhatsApp messages, test password strength, audit public Wi-Fi, and access India’s official 1930 cybercrime helpline in seconds.',
      primaryCta: 'Check a Suspicious Link',
      secondaryCta: 'Analyze a Scam Message',
      audienceLabel: 'Built for everyday protection across India',
      audienceList: 'UPI users · Students · Families · Senior citizens · Small businesses',
      telemetryTag: 'CYBERSAFE DEFENSE SUITE',
      telemetryTitle: '6 Practical Self-Check Modules',
      telemetryModules: '6 TOOLS',
    },
    dashboard: {
      tacticalTag: 'Interactive Defense Tools',
      quickAccessHeading: 'Choose a Safety Check',
      quickAccessSub:
        'All inspections run directly on your device—no unknown links are ever opened or fetched.',
      openTool: 'Open Tool',
      dossierTag: 'Essential Awareness',
      awarenessHeading: 'Learn the Most Common Digital Traps',
      awarenessSub:
        'Recognize lookalike links, OTP/UPI fraud scripts, and risky mobile app permissions before harm occurs.',
      explorePrefix: 'Explore',
    },
    modules: {
      urlTitle: 'Phishing Link Checker',
      urlDesc:
        'Inspect website links for typosquatting, hidden domains, raw IPs, shorteners, and brand spoofing without opening them.',
      urlMeta: 'Text-only URL check',
      scamTitle: 'Scam Message Analyzer',
      scamDesc:
        'Paste suspicious SMS, WhatsApp, or email texts to highlight OTP requests, fake KYC urgency, and QR traps.',
      scamMeta: 'SMS · WhatsApp · Email',
      passwordTitle: 'Password Strength Checker',
      passwordDesc:
        'Measure real password entropy, spot weak keyboard/date patterns, and generate strong passphrases offline.',
      passwordMeta: 'Zero-storage check',
      wifiTitle: 'Public Wi-Fi Safety Check',
      wifiDesc:
        'Run a 1-tap browser signal scan to check whether your current Wi-Fi or mobile connection is safe for use.',
      wifiMeta: '1-Tap Wi-Fi Scan',
      appTitle: 'Mobile App Safety & Quiz',
      appDesc:
        'Inspect risky Android/iOS permissions, spot fake loan/support apps, and test your instincts with 10 scenarios.',
      appMeta: 'Guide + 10-Q Quiz',
      quizBestLabel: 'Best',
      emergencyTitle: '1930 Fraud & Cyber Emergency',
      emergencyDesc:
        'Immediate Golden Hour checklist, direct 1930 dialer, cybercrime.gov.in links, and Sanchar Saathi reporting.',
      emergencyMeta: 'India Official Helplines',
    },
    risk: {
      low: 'Low Risk',
      medium: 'Medium Risk',
      high: 'High Risk',
    },
    urlChecker: {
      kicker: 'Module 01 · Phishing URL Inspector',
      heading: 'Phishing & Fake Link Checker',
      intro:
        'Paste any link received over SMS, WhatsApp, or email to inspect its domain structure, lookalike spelling, and phishing indicators safely.',
      guaranteeTitle: 'Safe Text-Only Inspection:',
      guaranteeBody:
        'CyberSafe never visits, loads, or pings the URL you paste. Your browser parses it strictly as plain text.',
      inputLabel: 'Paste Suspicious Website Link',
      placeholder: 'e.g. https://sbi-kyc-update-verify.xyz/login',
      checkBtn: 'Check Link',
      clearBtn: 'Clear',
      presetsLabel: 'Try sample links:',
      riskAssessment: 'Link Risk Verdict',
      riskIndexSuffix: '/ 100 risk score',
      scaleLow: '0–24 Low',
      scaleMed: '25–54 Medium',
      scaleHigh: '55–100 High',
      scoringTitle: 'How scoring works',
      scoringBody:
        'Points add up for raw IP hosts, Punycode spoofing, brand impersonation, shorteners, high-risk domains, and urgency words.',
      breakdownTitle: 'Link Anatomy Breakdown',
      hostnameLabel: 'Root & Hostname',
      protocolLabel: 'Protocol',
      subdomainLabel: 'Subdomain Depth',
      lengthLabel: 'Total Length',
      charsUnit: 'chars',
      invalidMsg: 'The input could not be parsed as a valid domain structure.',
      passedChecksTitle: 'Passed Structural Checks',
      warningsHeading: 'Detected Warning Signs',
      noWarningsMsg: 'No structural phishing red flags were detected by our rule engine.',
      matchPrefix: 'Matched:',
      precautionsTitle: 'Recommended Precautions',
      emptyTitle: 'Paste a link above to begin inspection',
      emptySub:
        'Use one of the sample links above or paste any suspicious URL from a message to examine its domain safely.',
      historyTitle: 'Recent Session Checks',
      clearHistory: 'Clear History',
    },
    messageAnalyzer: {
      kicker: 'Module 02 · Scam Text Detector',
      heading: 'SMS, WhatsApp & Email Scam Analyzer',
      intro:
        'Paste any suspicious message to highlight fraud triggers such as OTP harvesting, fake KYC deadlines, QR payment traps, or digital arrest threats.',
      privacyTitle: 'Private Browser Inspection:',
      privacyBody:
        'Messages are scanned locally using pattern rules. Nothing is uploaded unless you sign in and choose to save scans.',
      inputLabel: 'Paste Received Message Text',
      placeholder:
        'Paste an SMS, WhatsApp forward, job offer, courier alert, or email here...',
      charsLabel: 'characters',
      clearBtn: 'Clear',
      analyzeBtn: 'Analyze Message',
      samplesLabel: 'Try sample scams:',
      riskScoreTitle: 'Scam Risk Score',
      matchedSummary: 'Triggered',
      categoriesWord: 'scam pattern categories',
      flaggedSuffix: 'highlighted phrases',
      highlightedTitle: 'Flagged Phrases Inside Message',
      noHighlightsMsg: 'No specific scam keywords were highlighted in this message.',
      indicatorsHeading: 'Detected Scam Tactics',
      noIndicatorsMsg:
        'No standard scam trigger phrases were detected. Still verify unexpected money or login requests independently.',
      matchedPhrasesPrefix: 'Matched phrases:',
      actionsTitle: 'Recommended Next Steps',
      emptyTitle: 'Paste a message above to scan for scam tactics',
      emptySub:
        'Select SMS, WhatsApp, or Email, or click a sample scam preset to see how fraud indicators are highlighted.',
    },
    passwordChecker: {
      kicker: 'Module 03 · Password Hygiene',
      heading: 'Password Strength & Passphrase Lab',
      intro:
        'Evaluate how resistant a password is against dictionary leaks, keyboard walks, and brute-force attacks—and generate strong alternatives locally.',
      dailyUseBadge: 'Daily Habit Tip',
      dailyUseTip: 'Use a unique 12+ character passphrase for banking, email, and UPI-linked accounts.',
      privacyTitle: 'Zero-Storage Guarantee:',
      privacyBody:
        'Passwords typed or generated on this page never leave your browser memory and are never saved or sent to any server.',
      inputLabel: 'Test a Password or Passphrase',
      placeholder: 'Type a password to evaluate locally...',
      showBtn: 'Show',
      hideBtn: 'Hide',
      clearBtn: 'Clear',
      samplesLabel: 'Test sample patterns:',
      strengthTitle: 'Strength Rating',
      tierWeak: 'Weak',
      tierFair: 'Fair',
      tierGood: 'Good',
      tierStrong: 'Strong',
      scoreSuffix: '/ 100 strength score',
      scaleWeak: 'Weak',
      scaleFair: 'Fair',
      scaleGood: 'Good',
      scaleStrong: 'Strong',
      lengthLabel: 'Length',
      charsUnit: 'chars',
      uniqueLabel: 'Unique Characters',
      crackTimeLabel: 'Estimated Offline Crack Time',
      entropyLabel: 'Effective Entropy',
      bitsUnit: 'bits',
      checklistTitle: 'Character Checklist',
      checkLength12: 'At least 12 characters',
      checkUpper: 'Uppercase letter (A–Z)',
      checkLower: 'Lowercase letter (a–z)',
      checkNumber: 'Number (0–9)',
      checkSymbol: 'Special symbol (!@#...)',
      passedHeading: 'Passed Security Checks',
      suggestionsHeading: 'How to Strengthen It',
      weaknessesHeading: 'Detected Weaknesses',
      noWeaknessesMsg: 'No common dictionary, sequence, or repetition weaknesses detected.',
      emptyTitle: 'Start typing above to test password strength',
      emptySub:
        'Or try one of the sample patterns to see why predictable passwords fail rapidly.',
      generatorTitle: 'Local Strong Password Generator',
      generatorSub:
        'Generated inside your browser using cryptographic randomness (`crypto.getRandomValues`).',
      modePassphraseBtn: '4-Word Passphrase',
      modeComplexBtn: '16-Char Complex',
      generateBtn: 'Regenerate',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      testGeneratedBtn: 'Test This Password',
    },
    wifiGuide: {
      kicker: 'Module 04 · Public Wi-Fi Safety',
      heading: 'Public Wi-Fi Safety Scanner & Guide',
      intro:
        'Check your current Wi-Fi or mobile connection in one tap—without typing technical network details—and learn how to avoid Evil Twin hotspots.',
      quickScanHeading: '1-Tap Wi-Fi & Connection Safety Check',
      quickScanSub:
        'Measures live browser connection signals (HTTPS security, portal redirect detection, network latency, and connection type) in one tap.',
      scanPromptTitle: 'Check Your Current Connection',
      scanPromptSub:
        'Tap once to run a live browser connection check. For Wi-Fi networks, you can also tap whether the network icon shows a lock or is open.',
      scanBtn: 'Check Wi-Fi Now',
      scanningBtn: 'Checking...',
      scanAgainBtn: 'Check Again',
      scannedAtLabel: 'Last checked',
      metricConnection: 'Connection Type',
      connCellular: 'Mobile Data',
      connWifi: 'Wi-Fi',
      connEthernet: 'Wired / LAN',
      connUnknown: 'Wi-Fi / Standard',
      metricSignal: 'Signal & Latency',
      sigOffline: 'Offline',
      sigStrong: 'Strong',
      sigModerate: 'Moderate',
      sigWeak: 'Weak',
      metricEncryption: 'Browser Encryption',
      encProtected: 'HTTPS Protected',
      encNotSecure: 'Not Secure (HTTP)',
      metricPortal: 'Login / Redirect Check',
      portalClean: 'No Intercept',
      portalWarning: 'Intercept / Portal',
      lockPromptHeading: 'One quick tap: What icon appears next to your Wi-Fi name?',
      lockPromptSub:
        'Browsers cannot read your router’s WPA2/WPA3 setting directly for privacy. Tap the picture that matches your phone or laptop Wi-Fi settings:',
      lockOpenTitle: 'Open / No Password',
      lockOpenDesc: 'Unlocked icon, free sign-in page, or connected automatically without a password.',
      lockPasswordTitle: 'Locked With Official Password',
      lockPasswordDesc: 'Padlock icon and password given directly by trusted staff or your home router.',
      lockHotspotTitle: 'My Phone Hotspot',
      lockHotspotDesc: 'Personal 4G/5G hotspot shared from your own mobile device.',
      verdictSafe: 'SAFE',
      verdictUnsafe: 'UNSAFE',
      whySafeUnsafeHeading: 'Why This Result Was Shown',
      nextStepsHeading: 'What You Should Do Next',
      advancedToggleShow: 'Advanced: Manual Wi-Fi Name & Signal Audit',
      advancedToggleHide: 'Hide Advanced Manual Wi-Fi Audit',
      detectorBrowserNote:
        'Web browsers block sites from reading your Wi-Fi SSID or router encryption automatically for privacy. Use this optional panel to manually audit a hotspot name and warning signs.',
      presetsLabel: 'Sample scenarios:',
      ssidLabel: 'Wi-Fi Network Name (SSID)',
      ssidPlaceholder: 'e.g. Free_Airport_5G_WiFi',
      envLabel: 'Where are you connecting?',
      envAirport: 'Airport / Station',
      envCafe: 'Café / Hotel',
      envVerified: 'Staff-Verified Wi-Fi',
      envHotspot: 'Own Phone Hotspot',
      securityLabel: 'Wi-Fi Security Type',
      secOpen: 'Open (No Password)',
      secCaptive: 'Login / Captive Portal',
      secWep: 'Old WEP Security',
      secWpa2: 'WPA2 / WPA3 Password',
      signalsLabel: 'Suspicious Warning Signs',
      sigDuplicate: 'Duplicate network names visible',
      sigSensitive: 'Portal asks for Aadhaar, PAN, or card',
      sigHttps: 'Browser shows certificate warning',
      sigAutoJoin: 'Phone auto-joined without asking',
      checkBtn: 'Audit Wi-Fi Details',
      clearBtn: 'Reset',
      verdictSafeSub: 'Low local risk based on the details provided—still prefer HTTPS banking apps.',
      verdictUnsafeSub: 'High interception or spoofing risk—disconnect and switch to mobile data.',
      riskScoreLabel: 'Risk Score',
      detectedThreatsHeading: 'Detected Wi-Fi Risks',
      noThreatsMsg: 'No major public Wi-Fi risks flagged for this configuration.',
      actionsHeading: 'Recommended Actions',
      passedChecksHeading: 'Positive Safety Signals',
      goldenRuleTitle: 'Golden Rule for UPI & NetBanking:',
      goldenRuleBody:
        'Never perform UPI transfers, NetBanking logins, or card payments on open public Wi-Fi. Switch briefly to your own 4G/5G mobile data.',
      locationsHeading: 'Common Public Wi-Fi Traps in India',
      locationsSub:
        'Select a location to see how attackers disguise fake hotspots and what safe step to take.',
      fakeSsidLabel: 'Typical Fake Hotspot Name',
      trapLabel: 'How the Trap Works',
      safeMoveLabel: 'Safe Move',
      threatsHeading: '4 Major Public Wi-Fi Threats Explained',
      threatsSub: 'Understand how open hotspots expose everyday users and how to stay protected.',
      warningSignsLabel: 'Warning Signs',
      protectionLabel: 'How to Protect Yourself',
    },
    appGuide: {
      kicker: 'Module 05 · Mobile Permissions & Readiness',
      heading: 'Mobile App Safety Guide & Quiz',
      intro:
        'Understand dangerous phone permissions, verify real publishers before installing apps, spot fake loan/support apps, and test your knowledge.',
      tabGuide: 'Complete Safety Guide',
      tabQuiz: '10-Question Safety Quiz',
      tabPermissions: 'Permissions',
      tabDevelopers: 'Publishers',
      tabReviews: 'Reviews',
      tabRemoval: 'Safe Removal',
      permTitle: 'App Permission X-Ray',
      permSub:
        'Choose an app category to see which permissions make sense—and which ones are major red flags.',
      reasonablePerms: 'Reasonable permissions',
      noneNeeded: 'Usually needs none of these sensitive permissions',
      redFlagPerms: 'Red flags if requested',
      selectPermHint: 'Tap any permission below to inspect why scammers abuse it',
      flaggedForPrefix: 'Red flag for this category',
      legitUse: 'Legitimate use',
      warningSign: 'Warning sign',
      devTitle: 'Verify the App Publisher',
      devSub: '4 quick checks before tapping Install on Play Store or App Store.',
      revTitle: 'Audit Reviews & Downloads',
      revSub: 'Spot fake 5-star review farms and hidden complaint patterns.',
      remTitle: '4-Step Safe Removal of a Suspicious App',
      remSub:
        'Follow this order if you suspect an unknown APK, screen-sharing app, or predatory loan app.',
    },
    quiz: {
      kicker: 'Interactive Cyber Readiness Quiz',
      heading: '10-Scenario Scam & Safety Quiz',
      intro:
        'Practice real-world Indian cyber safety situations—UPI QR traps, fake KYC SMS, screen-sharing calls, and public Wi-Fi.',
      resetBtn: 'Reset Quiz',
      scenarioWord: 'Scenario',
      ofWord: 'of',
      scoreWord: 'Score',
      bestWord: 'Best',
      completeBadge: 'QUIZ COMPLETE',
      savedNote: 'Progress saved locally',
      reviewTitle: 'Review All 10 Scenarios',
      correctLabel: 'Correct',
      reviewLabel: 'Needs Review',
      takeawayLabel: 'Takeaway:',
      retakeBtn: 'Retake Quiz',
      scenarioPrefix: 'SCENARIO:',
      explanationPrefix: 'WHY:',
      prevBtn: 'Previous',
      nextBtn: 'Next Scenario',
      finishBtn: 'See Final Score',
      tierStrong: 'Cyber-Ready Defender',
      tierModerate: 'Alert Citizen (Keep Practicing)',
      tierPractice: 'Needs Practice — Review Scenarios Below',
    },
    emergency: {
      badge: 'GOLDEN HOUR RESPONSE · INDIA',
      heading: 'Been Scammed or Clicked a Suspicious Link? Act Within Minutes',
      subheading:
        'Fast reporting during the Golden Hour lets cyber police freeze fraudulent UPI or bank transfers before money leaves the banking network.',
      goldenTitle: 'GOLDEN HOUR WINDOW',
      goldenHeadline: 'Call 1930 Immediately',
      goldenSub: 'Have transaction ID, UTR number, bank name, and scammer phone/URL ready.',
      quickDialHeading: 'Direct Official Helpline Numbers (Tap to Call or Copy)',
      quickDialSub: 'Verified toll-free Indian government cyber, telecom, and banking numbers.',
      callNowBtn: 'Call',
      copyNumberBtn: 'Copy',
      copiedNumberBtn: 'Copied',
      step1Title: '1. Freeze & Disconnect',
      step1Desc:
        'Call 1930 and your bank fraud desk immediately. Disconnect from suspicious Wi-Fi or uninstall any remote-access app.',
      step2Title: '2. File Official Report',
      step2Desc:
        'Submit your complaint at cybercrime.gov.in with screenshots, UTR numbers, and sender details to obtain an acknowledgement ID.',
      step3Title: '3. Secure Accounts & SIM',
      step3Desc:
        'Change netbanking, UPI, and email passwords from a clean device, enable 2FA, and check unknown SIMs via sancharsaathi.gov.in.',
      helplineLabel: 'Official Helplines & Reporting Portals',
      openPortalBtn: 'Open Portal',
    },
    account: {
      kicker: 'CyberSafe Cloud Account',
      heading: 'Google Sign-In & Saved Scan History',
      intro:
        'Sign in with Google to save your URL checks, scam message scans, and cyber safety quiz progress securely across sessions.',
      bannerToken: 'Firebase Google Authentication',
      bannerHash: 'Isolated private PII storage',
      bannerDb: 'Owner-scoped Cloud Firestore',
      tabSignIn: 'Google Sign-In',
      tabRegister: 'Create Account',
      tabAdmin: 'Admin Security',
      googleTitle: 'Continue with your Google Account',
      googleDesc:
        'Your scan history and quiz scores are stored privately under your account and synced in real time with Cloud Firestore.',
      googleSignInBtn: 'Continue with Google',
      googleSigningIn: 'Opening Google Sign-In...',
      cloudSyncNote: 'Real-time Cloud Firestore sync active',
      firstRunTitle: 'First-Time Admin Initialization',
      firstRunDesc:
        'No admin passcode is configured yet. Set a strong passcode (10+ characters) to claim local security telemetry.',
      authModeLabel: 'Verification mode:',
      adminSetPassLabel: 'Set Admin Passcode (10+ chars)',
      adminPassLabel: 'Admin Passcode',
      adminConfirmLabel: 'Confirm Admin Passcode',
      verifying: 'Verifying...',
      claimAdminBtn: 'Claim Admin Access',
      unlockAdminBtn: 'Unlock Admin Console',
      displayNameLabel: 'Display Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password (8+ characters)',
      authenticating: 'Authenticating...',
      registerBtn: 'Create Account',
      signInBtn: 'Sign In',
      sessionActive: 'Authenticated Session Active',
      scopedNote: 'Role scope',
      signOutBtn: 'Sign Out',
      savedScansTitle: 'Your Saved Checks',
      savedScansSub: 'URL and message checks run while signed in appear here automatically.',
      refreshBtn: 'Refresh',
      noScansMsg: 'No saved checks yet. Analyze a URL or message while signed in to save it here.',
      indicatorsWord: 'indicators',
      adminOverviewTitle: 'Security Posture Overview',
      regUsersLabel: 'Registered Users',
      savedScansLabel: 'Saved Scans',
      highRiskLabel: 'High-Risk Flagged',
      adminModeLabel: 'Passcode Mode',
      auditTitle: 'Recent Security Audit Log',
      noAuditMsg: 'No recent security events recorded.',
    },
    footer: {
      tagline:
        'Free, privacy-first digital safety tools helping citizens spot phishing links, scam texts, weak passwords, and risky public Wi-Fi.',
      modulesHeading: 'Safety Modules',
      noticeHeading: 'Educational & Privacy Notice',
      noticeBody:
        'CyberSafe runs heuristic and structural checks locally in your browser. It is an awareness aid and does not replace official cyber police reporting at 1930 or cybercrime.gov.in.',
      bottomLeft: 'CyberSafe India · Public Cyber Hygiene Toolkit',
      bottomRight: 'Emergency Helpline: 1930 · cybercrime.gov.in',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      urlChecker: 'URL जांच',
      scamAnalyzer: 'स्कैम जांच',
      passwordChecker: 'पासवर्ड',
      wifiSafety: 'Wi-Fi सुरक्षा',
      appSafety: 'ऐप सुरक्षा',
      emergencyCta: '1930 आपातकाल',
      accountBtn: 'साइन इन',
      accountPrefix: 'खाता',
      adminPrefix: 'एडमिन',
    },
    toolbar: {
      languageLabel: 'भाषा चुनें',
      themeLight: 'लाइट थीम पर जाएं',
      themeDark: 'डार्क थीम पर जाएं',
      localModeNote: 'लोकल जांच: लिंक और संदेश आपके ब्राउज़र में ही जांचे जाते हैं।',
    },
    hero: {
      kicker: 'सार्वजनिक साइबर सुरक्षा एवं धोखाधड़ी बचाव · भारत',
      statusActive: 'लोकल शील्ड सक्रिय',
      title: 'क्लिक करने से पहले संदिग्ध लिंक, संदेश और Wi-Fi की जांच करें',
      subtitle:
        'फ़िशिंग लिंक जांचें, नकली SMS/WhatsApp संदेश पहचानें, पासवर्ड की मजबूती परखें, पब्लिक Wi-Fi जांचें और भारत की आधिकारिक 1930 साइबर हेल्पलाइन तुरंत पाएं।',
      primaryCta: 'संदिग्ध लिंक जांचें',
      secondaryCta: 'संदिग्ध संदेश जांचें',
      audienceLabel: 'भारत में हर नागरिक की दैनिक सुरक्षा के लिए',
      audienceList: 'UPI उपयोगकर्ता · छात्र · परिवार · वरिष्ठ नागरिक · छोटे व्यवसाय',
      telemetryTag: 'CYBERSAFE सुरक्षा सूट',
      telemetryTitle: '6 व्यावहारिक स्व-जांच मॉड्यूल',
      telemetryModules: '6 टूल',
    },
    dashboard: {
      tacticalTag: 'इंटरैक्टिव सुरक्षा टूल',
      quickAccessHeading: 'सुरक्षा जांच चुनें',
      quickAccessSub:
        'सभी जांच सीधे आपके डिवाइस पर चलती हैं—कोई भी संदिग्ध लिंक कभी खोला या लोड नहीं किया जाता।',
      openTool: 'टूल खोलें',
      dossierTag: 'जरूरी जागरूकता',
      awarenessHeading: 'आम डिजिटल जाल पहचानना सीखें',
      awarenessSub:
        'नुकसान होने से पहले नकली लिंक, OTP/UPI ठगी और खतरनाक ऐप अनुमतियों को पहचानें।',
      explorePrefix: 'देखें',
    },
    modules: {
      urlTitle: 'फ़िशिंग लिंक चेकर',
      urlDesc:
        'वेबसाइट लिंक को खोले बिना उनकी नकली स्पेलिंग, छिपे डोमेन, IP एड्रेस और शॉर्टनर की जांच करें।',
      urlMeta: 'टेक्स्ट-आधारित URL जांच',
      scamTitle: 'स्कैम संदेश विश्लेषक',
      scamDesc:
        'OTP मांग, नकली KYC धमकी और QR भुगतान जाल पकड़ने के लिए SMS, WhatsApp या ईमेल पेस्ट करें।',
      scamMeta: 'SMS · WhatsApp · ईमेल',
      passwordTitle: 'पासवर्ड मजबूती जांच',
      passwordDesc:
        'पासवर्ड की वास्तविक ताकत मापें, कमजोर पैटर्न पहचानें और ऑफ़लाइन मजबूत पासफ़्रेज़ बनाएं।',
      passwordMeta: 'शून्य-स्टोरेज जांच',
      wifiTitle: 'पब्लिक Wi-Fi सुरक्षा जांच',
      wifiDesc:
        'एक टैप में ब्राउज़र सिग्नल स्कैन चलाएं और जानें कि आपका वर्तमान Wi-Fi या मोबाइल कनेक्शन सुरक्षित है या नहीं।',
      wifiMeta: '1-टैप Wi-Fi स्कैन',
      appTitle: 'मोबाइल ऐप सुरक्षा व क्विज़',
      appDesc:
        'खतरनाक ऐप अनुमतियां समझें, नकली लोन/सपोर्ट ऐप पहचानें और 10 परिदृश्यों वाला क्विज़ खेलें।',
      appMeta: 'गाइड + 10-प्रश्न क्विज़',
      quizBestLabel: 'सर्वश्रेष्ठ',
      emergencyTitle: '1930 धोखाधड़ी व साइबर आपातकाल',
      emergencyDesc:
        'गोल्डन ऑवर चेकलिस्ट, सीधा 1930 कॉल बटन, cybercrime.gov.in और संचार साथी रिपोर्टिंग लिंक।',
      emergencyMeta: 'आधिकारिक हेल्पलाइन',
    },
    risk: {
      low: 'कम जोखिम',
      medium: 'मध्यम जोखिम',
      high: 'उच्च जोखिम',
    },
    urlChecker: {
      kicker: 'मॉड्यूल 01 · फ़िशिंग URL जांचकर्ता',
      heading: 'फ़िशिंग और नकली लिंक चेकर',
      intro:
        'SMS, WhatsApp या ईमेल में मिले किसी भी लिंक को सुरक्षित रूप से जांचने के लिए नीचे पेस्ट करें।',
      guaranteeTitle: 'सुरक्षित टेक्स्ट-आधारित जांच:',
      guaranteeBody:
        'CyberSafe आपके द्वारा पेस्ट किए गए लिंक को कभी खोलता या लोड नहीं करता। यह केवल टेक्स्ट संरचना की जांच करता है।',
      inputLabel: 'संदिग्ध वेबसाइट लिंक पेस्ट करें',
      placeholder: 'उदा. https://sbi-kyc-update-verify.xyz/login',
      checkBtn: 'लिंक जांचें',
      clearBtn: 'साफ़ करें',
      presetsLabel: 'नमूना लिंक आज़माएं:',
      riskAssessment: 'लिंक जोखिम परिणाम',
      riskIndexSuffix: '/ 100 जोखिम स्कोर',
      scaleLow: '0–24 कम',
      scaleMed: '25–54 मध्यम',
      scaleHigh: '55–100 उच्च',
      scoringTitle: 'स्कोरिंग कैसे होती है',
      scoringBody:
        'IP होस्ट, Punycode नकल, ब्रांड नाम की नकल, शॉर्टनर, संदिग्ध डोमेन और जल्दबाज़ी वाले शब्दों के आधार पर अंक जुड़ते हैं।',
      breakdownTitle: 'लिंक संरचना विवरण',
      hostnameLabel: 'मुख्य डोमेन (Host)',
      protocolLabel: 'प्रोटोकॉल',
      subdomainLabel: 'सबडोमेन स्तर',
      lengthLabel: 'कुल लंबाई',
      charsUnit: 'अक्षर',
      invalidMsg: 'दिया गया टेक्स्ट मान्य वेब लिंक के रूप में पढ़ा नहीं जा सका।',
      passedChecksTitle: 'सफल सुरक्षा जांच',
      warningsHeading: 'पहचाने गए चेतावनी संकेत',
      noWarningsMsg: 'नियम-आधारित जांच में कोई प्रमुख फ़िशिंग संकेत नहीं मिला।',
      matchPrefix: 'मिलान:',
      precautionsTitle: 'सुझाई गई सावधानियां',
      emptyTitle: 'जांच शुरू करने के लिए ऊपर लिंक पेस्ट करें',
      emptySub:
        'ऊपर दिए गए नमूना लिंक चुनें या किसी संदेश से मिला संदिग्ध URL सुरक्षित जांच के लिए पेस्ट करें।',
      historyTitle: 'हाल की जांच',
      clearHistory: 'इतिहास साफ़ करें',
    },
    messageAnalyzer: {
      kicker: 'मॉड्यूल 02 · स्कैम संदेश जांचकर्ता',
      heading: 'SMS, WhatsApp और ईमेल स्कैम विश्लेषक',
      intro:
        'OTP मांग, नकली KYC चेतावनी, QR स्कैन जाल या डिजिटल अरेस्ट जैसी धमकियों को पहचानने के लिए संदेश पेस्ट करें।',
      privacyTitle: 'निजी ब्राउज़र जांच:',
      privacyBody:
        'संदेश आपके डिवाइस में ही जांचे जाते हैं। साइन इन करके सेव न करने तक कुछ भी अपलोड नहीं होता।',
      inputLabel: 'प्राप्त संदेश यहाँ पेस्ट करें',
      placeholder: 'SMS, WhatsApp संदेश, नौकरी ऑफर, कूरियर अलर्ट या ईमेल पेस्ट करें...',
      charsLabel: 'अक्षर',
      clearBtn: 'साफ़ करें',
      analyzeBtn: 'संदेश जांचें',
      samplesLabel: 'नमूना स्कैम आज़माएं:',
      riskScoreTitle: 'स्कैम जोखिम स्कोर',
      matchedSummary: 'मिले संकेत:',
      categoriesWord: 'स्कैम श्रेणियां',
      flaggedSuffix: 'चिह्नित वाक्यांश',
      highlightedTitle: 'संदेश में चिह्नित संदिग्ध हिस्से',
      noHighlightsMsg: 'इस संदेश में कोई विशिष्ट स्कैम कीवर्ड हाइलाइट नहीं हुआ।',
      indicatorsHeading: 'पहचाने गए धोखाधड़ी के तरीके',
      noIndicatorsMsg:
        'कोई सामान्य स्कैम वाक्यांश नहीं मिला। फिर भी पैसे या लॉगिन से जुड़े अनजान अनुरोधों की अलग से पुष्टि करें।',
      matchedPhrasesPrefix: 'मिले शब्द:',
      actionsTitle: 'आगे क्या करें',
      emptyTitle: 'स्कैम जांच के लिए ऊपर संदेश पेस्ट करें',
      emptySub:
        'SMS, WhatsApp या ईमेल चुनें या उदाहरण संदेश पर क्लिक करके देखें कि ठगी के संकेत कैसे पकड़े जाते हैं।',
    },
    passwordChecker: {
      kicker: 'मॉड्यूल 03 · पासवर्ड सुरक्षा',
      heading: 'पासवर्ड मजबूती और पासफ़्रेज़ लैब',
      intro:
        'देखें कि आपका पासवर्ड सामान्य पासवर्ड सूचियों और क्रैकिंग हमलों से कितना सुरक्षित है—और तुरंत मजबूत पासफ़्रेज़ बनाएं।',
      dailyUseBadge: 'दैनिक सुरक्षा आदत',
      dailyUseTip: 'बैंकिंग, ईमेल और UPI खातों के लिए 12+ अक्षरों का अलग पासफ़्रेज़ रखें।',
      privacyTitle: 'शून्य-स्टोरेज गारंटी:',
      privacyBody:
        'यहाँ टाइप या जनरेट किए गए पासवर्ड कभी आपके ब्राउज़र से बाहर नहीं जाते और कहीं सेव नहीं होते।',
      inputLabel: 'पासवर्ड या पासफ़्रेज़ जांचें',
      placeholder: 'स्थानीय जांच के लिए पासवर्ड टाइप करें...',
      showBtn: 'दिखाएं',
      hideBtn: 'छिपाएं',
      clearBtn: 'साफ़ करें',
      samplesLabel: 'नमूना पैटर्न जांचें:',
      strengthTitle: 'मजबूती स्तर',
      tierWeak: 'कमजोर',
      tierFair: 'ठीक-ठाक',
      tierGood: 'अच्छा',
      tierStrong: 'मजबूत',
      scoreSuffix: '/ 100 मजबूती स्कोर',
      scaleWeak: 'कमजोर',
      scaleFair: 'ठीक',
      scaleGood: 'अच्छा',
      scaleStrong: 'मजबूत',
      lengthLabel: 'लंबाई',
      charsUnit: 'अक्षर',
      uniqueLabel: 'अलग अक्षर',
      crackTimeLabel: 'अनुमानित ऑफ़लाइन क्रैक समय',
      entropyLabel: 'प्रभावी एन्ट्रॉपी',
      bitsUnit: 'बिट्स',
      checklistTitle: 'अक्षर जांच सूची',
      checkLength12: 'कम से कम 12 अक्षर',
      checkUpper: 'बड़ा अक्षर (A–Z)',
      checkLower: 'छोटा अक्षर (a–z)',
      checkNumber: 'अंक (0–9)',
      checkSymbol: 'विशेष चिह्न (!@#...)',
      passedHeading: 'सफल सुरक्षा जांच',
      suggestionsHeading: 'इसे और मजबूत कैसे बनाएं',
      weaknessesHeading: 'पाई गई कमजोरियां',
      noWeaknessesMsg: 'कोई आम शब्द, कीबोर्ड क्रम या दोहराव कमजोरी नहीं मिली।',
      emptyTitle: 'पासवर्ड मजबूती देखने के लिए ऊपर टाइप करें',
      emptySub:
        'या नीचे दिए गए नमूना विकल्प चुनकर देखें कि कमजोर पासवर्ड कितनी जल्दी टूटते हैं।',
      generatorTitle: 'लोकल मजबूत पासवर्ड जनरेटर',
      generatorSub: 'ब्राउज़र के क्रिप्टोग्राफिक रैंडम नंबर द्वारा सुरक्षित रूप से बनाया गया।',
      modePassphraseBtn: '4-शब्द पासफ़्रेज़',
      modeComplexBtn: '16-अक्षर जटिल',
      generateBtn: 'नया बनाएं',
      copyBtn: 'कॉपी करें',
      copiedBtn: 'कॉपी हुआ',
      testGeneratedBtn: 'इसे जांचें',
    },
    wifiGuide: {
      kicker: 'मॉड्यूल 04 · पब्लिक Wi-Fi सुरक्षा',
      heading: 'पब्लिक Wi-Fi सुरक्षा स्कैनर और गाइड',
      intro:
        'बिना किसी तकनीकी विवरण को टाइप किए एक टैप में जांचें कि आपका वर्तमान Wi-Fi या मोबाइल कनेक्शन सुरक्षित है या नहीं।',
      quickScanHeading: '1-टैप Wi-Fi और कनेक्शन सुरक्षा जांच',
      quickScanSub:
        'एक टैप में लाइव ब्राउज़र सिग्नल (HTTPS एन्क्रिप्शन, पोर्टल रीडायरेक्ट जांच, लेटेंसी और कनेक्शन प्रकार) की जांच करता है।',
      scanPromptTitle: 'अपना वर्तमान कनेक्शन जांचें',
      scanPromptSub:
        'लाइव कनेक्शन जांच चलाने के लिए एक बार टैप करें। Wi-Fi होने पर आप यह भी चुन सकते हैं कि Wi-Fi आइकन पर ताला (Lock) है या नहीं।',
      scanBtn: 'अभी Wi-Fi जांचें',
      scanningBtn: 'जांच हो रही है...',
      scanAgainBtn: 'फिर से जांचें',
      scannedAtLabel: 'अंतिम जांच',
      metricConnection: 'कनेक्शन प्रकार',
      connCellular: 'मोबाइल डेटा',
      connWifi: 'Wi-Fi',
      connEthernet: 'वायर्ड / LAN',
      connUnknown: 'Wi-Fi / सामान्य',
      metricSignal: 'सिग्नल व गति',
      sigOffline: 'ऑफ़लाइन',
      sigStrong: 'मजबूत',
      sigModerate: 'मध्यम',
      sigWeak: 'कमजोर',
      metricEncryption: 'ब्राउज़र एन्क्रिप्शन',
      encProtected: 'HTTPS सुरक्षित',
      encNotSecure: 'असुरक्षित (HTTP)',
      metricPortal: 'पोर्टल / रीडायरेक्ट जांच',
      portalClean: 'कोई रोक नहीं',
      portalWarning: 'पोर्टल / हस्तक्षेप',
      lockPromptHeading: 'एक छोटा टैप: आपके Wi-Fi नाम के पास कौन सा आइकन दिख रहा है?',
      lockPromptSub:
        'गोपनीयता के कारण ब्राउज़र राउटर की WPA2/WPA3 सेटिंग सीधे नहीं पढ़ सकते। अपने फ़ोन की Wi-Fi सेटिंग से मिलता विकल्प चुनें:',
      lockOpenTitle: 'खुला / बिना पासवर्ड',
      lockOpenDesc: 'बिना ताले का आइकन, मुफ़्त साइन-इन पेज या बिना पासवर्ड अपने आप जुड़ा।',
      lockPasswordTitle: 'ताले व आधिकारिक पासवर्ड वाला',
      lockPasswordDesc: 'ताले का आइकन और भरोसेमंद स्टाफ़ या घर के राउटर का पासवर्ड।',
      lockHotspotTitle: 'मेरा फ़ोन हॉटस्पॉट',
      lockHotspotDesc: 'आपके अपने मोबाइल का निजी 4G/5G हॉटस्पॉट।',
      verdictSafe: 'सुरक्षित (SAFE)',
      verdictUnsafe: 'असुरक्षित (UNSAFE)',
      whySafeUnsafeHeading: 'यह परिणाम क्यों दिखाया गया',
      nextStepsHeading: 'आपको आगे क्या करना चाहिए',
      advancedToggleShow: 'उन्नत: Wi-Fi नाम व सिग्नल की मैन्युअल जांच',
      advancedToggleHide: 'उन्नत मैन्युअल जांच छिपाएं',
      detectorBrowserNote:
        'गोपनीयता के लिए ब्राउज़र स्वचालित रूप से Wi-Fi का नाम (SSID) नहीं पढ़ सकते। किसी संदिग्ध हॉटस्पॉट के नाम की जांच के लिए इसका उपयोग करें।',
      presetsLabel: 'नमूना स्थितियां:',
      ssidLabel: 'Wi-Fi नेटवर्क नाम (SSID)',
      ssidPlaceholder: 'उदा. Free_Airport_5G_WiFi',
      envLabel: 'आप कहाँ से जुड़ रहे हैं?',
      envAirport: 'एयरपोर्ट / स्टेशन',
      envCafe: 'कैफ़े / होटल',
      envVerified: 'स्टाफ़-सत्यापित Wi-Fi',
      envHotspot: 'अपना फ़ोन हॉटस्पॉट',
      securityLabel: 'Wi-Fi सुरक्षा प्रकार',
      secOpen: 'ओपन (बिना पासवर्ड)',
      secCaptive: 'लॉगिन / कैप्टिव पोर्टल',
      secWep: 'पुराना WEP सुरक्षा',
      secWpa2: 'WPA2 / WPA3 पासवर्ड',
      signalsLabel: 'संदिग्ध चेतावनी संकेत',
      sigDuplicate: 'एक जैसे दो Wi-Fi नाम दिखना',
      sigSensitive: 'लॉगिन में आधार, PAN या कार्ड मांगना',
      sigHttps: 'ब्राउज़र में सर्टिफिकेट चेतावनी दिखना',
      sigAutoJoin: 'बिना पूछे फ़ोन अपने आप जुड़ गया',
      checkBtn: 'Wi-Fi विवरण जांचें',
      clearBtn: 'रीसेट',
      verdictSafeSub: 'दिए गए विवरण के अनुसार कम जोखिम—फिर भी बैंकिंग के लिए HTTPS ही उपयोग करें।',
      verdictUnsafeSub: 'डेटा चोरी या नकली हॉटस्पॉट का उच्च जोखिम—तुरंत मोबाइल डेटा पर स्विच करें।',
      riskScoreLabel: 'जोखिम स्कोर',
      detectedThreatsHeading: 'पहचाने गए Wi-Fi जोखिम',
      noThreatsMsg: 'इस सेटअप में कोई बड़ा पब्लिक Wi-Fi जोखिम नहीं मिला।',
      actionsHeading: 'सुझाए गए कदम',
      passedChecksHeading: 'सुरक्षा सकारात्मक संकेत',
      goldenRuleTitle: 'UPI व नेटबैंकिंग का सुनहरा नियम:',
      goldenRuleBody:
        'खुले पब्लिक Wi-Fi पर कभी UPI, नेटबैंकिंग या कार्ड भुगतान न करें। ऐसे कामों के लिए अपने 4G/5G मोबाइल डेटा का उपयोग करें।',
      locationsHeading: 'भारत में आम पब्लिक Wi-Fi जाल',
      locationsSub: 'नकली हॉटस्पॉट कैसे काम करते हैं, जानने के लिए स्थान चुनें।',
      fakeSsidLabel: 'नकली हॉटस्पॉट नाम का उदाहरण',
      trapLabel: 'ठगी कैसे होती है',
      safeMoveLabel: 'सुरक्षित कदम',
      threatsHeading: 'पब्लिक Wi-Fi के 4 बड़े खतरे',
      threatsSub: 'समझें कि असुरक्षित Wi-Fi डेटा को कैसे खतरे में डालता है।',
      warningSignsLabel: 'चेतावनी संकेत',
      protectionLabel: 'बचाव कैसे करें',
    },
    appGuide: {
      kicker: 'मॉड्यूल 05 · मोबाइल ऐप व अनुमतियां',
      heading: 'मोबाइल ऐप सुरक्षा गाइड और क्विज़',
      intro:
        'खतरनाक फ़ोन अनुमतियों को समझें, असली ऐप डेवलपर पहचानें, नकली लोन/रिमोट ऐप्स से बचें और अपनी तैयारी परखें।',
      tabGuide: 'संपूर्ण सुरक्षा गाइड',
      tabQuiz: '10-प्रश्न सुरक्षा क्विज़',
      tabPermissions: 'अनुमतियां',
      tabDevelopers: 'डेवलपर जांच',
      tabReviews: 'समीक्षा जांच',
      tabRemoval: 'सुरक्षित हटाना',
      permTitle: 'ऐप अनुमति एक्स-रे',
      permSub: 'यह देखने के लिए ऐप श्रेणी चुनें कि कौन सी अनुमतियां सही हैं और कौन सी खतरनाक।',
      reasonablePerms: 'सामान्य आवश्यक अनुमतियां',
      noneNeeded: 'आमतौर पर इनमें से किसी संवेदनशील अनुमति की जरूरत नहीं',
      redFlagPerms: 'मांगे जाने पर खतरे के संकेत',
      selectPermHint: 'नीचे किसी अनुमति पर टैप करके जानें कि ठग इसका दुरुपयोग कैसे करते हैं',
      flaggedForPrefix: 'इस श्रेणी के लिए खतरे का संकेत',
      legitUse: 'सही उपयोग',
      warningSign: 'चेतावनी संकेत',
      devTitle: 'ऐप प्रकाशक की जांच करें',
      devSub: 'Play Store या App Store से इंस्टॉल करने से पहले 4 जरूरी जांच।',
      revTitle: 'समीक्षा व डाउनलोड जांचें',
      revSub: 'नकली 5-स्टार रिव्यू और छिपी शिकायतों को पहचानें।',
      remTitle: 'संदिग्ध ऐप हटाने के 4 सुरक्षित चरण',
      remSub: 'अनजान APK, स्क्रीन-शेयरिंग ऐप या संदिग्ध लोन ऐप हटाने के लिए इस क्रम का पालन करें।',
    },
    quiz: {
      kicker: 'इंटरैक्टिव साइबर तैयारी क्विज़',
      heading: '10-परिदृश्य स्कैम और सुरक्षा क्विज़',
      intro:
        'UPI QR जाल, नकली KYC SMS, स्क्रीन-शेयरिंग कॉल और पब्लिक Wi-Fi जैसे वास्तविक भारतीय मामलों का अभ्यास करें।',
      resetBtn: 'क्विज़ रीसेट करें',
      scenarioWord: 'परिदृश्य',
      ofWord: 'में से',
      scoreWord: 'स्कोर',
      bestWord: 'सर्वश्रेष्ठ',
      completeBadge: 'क्विज़ पूर्ण',
      savedNote: 'प्रगति ब्राउज़र में सहेजी गई',
      reviewTitle: 'सभी 10 परिदृश्यों की समीक्षा',
      correctLabel: 'सही',
      reviewLabel: 'समीक्षा करें',
      takeawayLabel: 'मुख्य सीख:',
      retakeBtn: 'फिर से खेलें',
      scenarioPrefix: 'स्थिति:',
      explanationPrefix: 'क्यों:',
      prevBtn: 'पिछला',
      nextBtn: 'अगला प्रश्न',
      finishBtn: 'अंतिम स्कोर देखें',
      tierStrong: 'साइबर-सुरक्षित रक्षक',
      tierModerate: 'सजग नागरिक (अभ्यास जारी रखें)',
      tierPractice: 'अधिक अभ्यास आवश्यक — नीचे समीक्षा देखें',
    },
    emergency: {
      badge: 'गोल्डन ऑवर सहायता · भारत',
      heading: 'धोखाधड़ी हो गई या संदिग्ध लिंक पर क्लिक हो गया? मिनटों में कदम उठाएं',
      subheading:
        'गोल्डन ऑवर के भीतर शिकायत करने से साइबर पुलिस बैंक खाते से पैसे निकलने से पहले रकम फ्रीज़ कर सकती है।',
      goldenTitle: 'गोल्डन ऑवर समय',
      goldenHeadline: 'तुरंत 1930 पर कॉल करें',
      goldenSub: 'ट्रांजैक्शन ID, UTR नंबर, बैंक का नाम और ठग का नंबर/लिंक तैयार रखें।',
      quickDialHeading: 'आधिकारिक हेल्पलाइन नंबर (कॉल या कॉपी करें)',
      quickDialSub: 'भारत सरकार के सत्यापित साइबर, दूरसंचार और बैंकिंग हेल्पलाइन नंबर।',
      callNowBtn: 'कॉल',
      copyNumberBtn: 'कॉपी',
      copiedNumberBtn: 'कॉपी हुआ',
      step1Title: '1. खाता फ्रीज़ व डिस्कनेक्ट करें',
      step1Desc:
        'तुरंत 1930 और अपने बैंक फ्रॉड हेल्पलाइन पर कॉल करें। संदिग्ध Wi-Fi से हटें और रिमोट ऐप हटाएं।',
      step2Title: '2. आधिकारिक रिपोर्ट दर्ज करें',
      step2Desc:
        'स्क्रीनशॉट और UTR नंबर के साथ cybercrime.gov.in पर शिकायत दर्ज कर पावती संख्या प्राप्त करें।',
      step3Title: '3. पासवर्ड और सिम सुरक्षित करें',
      step3Desc:
        'सुरक्षित डिवाइस से नेटबैंकिंग, UPI व ईमेल पासवर्ड बदलें, 2FA चालू करें और sancharsaathi.gov.in जांचें।',
      helplineLabel: 'आधिकारिक हेल्पलाइन एवं रिपोर्टिंग पोर्टल',
      openPortalBtn: 'पोर्टल खोलें',
    },
    account: {
      kicker: 'CyberSafe क्लाउड खाता',
      heading: 'Google साइन इन और सहेजा गया जांच इतिहास',
      intro:
        'सभी सत्रों में अपनी URL जांच, स्कैम संदेश जांच और सुरक्षा क्विज़ प्रगति सुरक्षित रूप से सहेजने के लिए Google से साइन इन करें।',
      bannerToken: 'Firebase Google प्रमाणीकरण',
      bannerHash: 'पृथक निजी PII संग्रहण',
      bannerDb: 'Cloud Firestore सुरक्षा नियम',
      tabSignIn: 'Google साइन इन',
      tabRegister: 'खाता बनाएं',
      tabAdmin: 'एडमिन सुरक्षा',
      googleTitle: 'अपने Google खाते से जारी रखें',
      googleDesc:
        'आपकी जांच इतिहास और क्विज़ स्कोर आपके खाते के अंतर्गत निजी रूप से Cloud Firestore में सुरक्षित रहते हैं।',
      googleSignInBtn: 'Google से जारी रखें',
      googleSigningIn: 'Google साइन इन खुल रहा है...',
      cloudSyncNote: 'Cloud Firestore रीयल-टाइम सिंक सक्रिय',
      firstRunTitle: 'प्रथम-बार एडमिन सेटअप',
      firstRunDesc:
        'अभी तक कोई एडमिन पासकोड सेट नहीं है। सुरक्षा टेलीमेट्री खोलने के लिए 10+ अक्षरों का पासकोड सेट करें।',
      authModeLabel: 'सत्यापन मोड:',
      adminSetPassLabel: 'एडमिन पासकोड सेट करें (10+ अक्षर)',
      adminPassLabel: 'एडमिन पासकोड',
      adminConfirmLabel: 'एडमिन पासकोड की पुष्टि करें',
      verifying: 'जांच हो रही है...',
      claimAdminBtn: 'एडमिन एक्सेस सेट करें',
      unlockAdminBtn: 'एडमिन कंसोल खोलें',
      displayNameLabel: 'प्रदर्शित नाम',
      emailLabel: 'ईमेल पता',
      passwordLabel: 'पासवर्ड (8+ अक्षर)',
      authenticating: 'सत्यापन हो रहा है...',
      registerBtn: 'खाता बनाएं',
      signInBtn: 'साइन इन करें',
      sessionActive: 'सत्र सक्रिय है',
      scopedNote: 'भूमिका',
      signOutBtn: 'साइन आउट',
      savedScansTitle: 'आपकी सहेजी गई जांचें',
      savedScansSub: 'साइन इन रहने पर की गई URL और संदेश जांचें यहाँ अपने आप दिखती हैं।',
      refreshBtn: 'ताज़ा करें',
      noScansMsg: 'अभी कोई सहेजी गई जांच नहीं है।',
      indicatorsWord: 'संकेत',
      adminOverviewTitle: 'सुरक्षा स्थिति अवलोकन',
      regUsersLabel: 'पंजीकृत उपयोगकर्ता',
      savedScansLabel: 'सहेजी गई जांचें',
      highRiskLabel: 'उच्च जोखिम चिह्नित',
      adminModeLabel: 'पासकोड मोड',
      auditTitle: 'हाल के सुरक्षा ऑडिट लॉग',
      noAuditMsg: 'हाल की कोई सुरक्षा घटना दर्ज नहीं है।',
    },
    footer: {
      tagline:
        'नागरिकों को फ़िशिंग लिंक, स्कैम संदेश, कमजोर पासवर्ड और असुरक्षित पब्लिक Wi-Fi से बचाने के लिए निःशुल्क, गोपनीयता-केंद्रित डिजिटल सुरक्षा टूल।',
      modulesHeading: 'सुरक्षा मॉड्यूल',
      noticeHeading: 'शैक्षिक एवं गोपनीयता सूचना',
      noticeBody:
        'CyberSafe आपके ब्राउज़र में ही नियम-आधारित जांच करता है। यह केवल जागरूकता सहायक है और 1930 या cybercrime.gov.in पर आधिकारिक रिपोर्टिंग का विकल्प नहीं है।',
      bottomLeft: 'CyberSafe India · सार्वजनिक साइबर सुरक्षा टूलकिट',
      bottomRight: 'आपातकालीन हेल्पलाइन: 1930 · cybercrime.gov.in',
    },
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      urlChecker: 'URL ಪರಿಶೀಲನೆ',
      scamAnalyzer: 'ಸ್ಕ್ಯಾಮ್ ವಿಶ್ಲೇಷಕ',
      passwordChecker: 'ಪಾಸ್‌ವರ್ಡ್',
      wifiSafety: 'Wi-Fi ಸುರಕ್ಷತೆ',
      appSafety: 'ಆ್ಯಪ್ ಸುರಕ್ಷತೆ',
      emergencyCta: '1930 ತುರ್ತು',
      accountBtn: 'ಸೈನ್ ಇನ್',
      accountPrefix: 'ಖಾತೆ',
      adminPrefix: 'ಅಡ್ಮಿನ್',
    },
    toolbar: {
      languageLabel: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
      themeLight: 'ಲೈಟ್ ಥೀಮ್‌ಗೆ ಬದಲಾಯಿಸಿ',
      themeDark: 'ಡಾರ್ಕ್ ಥೀಮ್‌ಗೆ ಬದಲಾಯಿಸಿ',
      localModeNote: 'ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆ: ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
    },
    hero: {
      kicker: 'ಸಾರ್ವಜನಿಕ ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ವಂಚನೆ ತಡೆ · ಭಾರತ',
      statusActive: 'ಸ್ಥಳೀಯ ರಕ್ಷಣೆ ಸಕ್ರಿಯ',
      title: 'ಟ್ಯಾಪ್ ಮಾಡುವ ಮೊದಲು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್, ಸಂದೇಶ ಮತ್ತು Wi-Fi ಪರಿಶೀಲಿಸಿ',
      subtitle:
        'ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ, ನಕಲಿ SMS/WhatsApp ಸಂದೇಶಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ, ಪಾಸ್‌ವರ್ಡ್ ಬಲ ಪರೀಕ್ಷಿಸಿ, ಸಾರ್ವಜನಿಕ Wi-Fi ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಭಾರತದ ಅಧಿಕೃತ 1930 ಸೈಬರ್ ಸಹಾಯವಾಣಿಯನ್ನು ತಕ್ಷಣ ಸಂಪರ್ಕಿಸಿ.',
      primaryCta: 'ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ',
      secondaryCta: 'ಸಂದೇಶವನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
      audienceLabel: 'ಭಾರತದ ಪ್ರತಿಯೊಬ್ಬರ ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆಗಾಗಿ',
      audienceList: 'UPI ಬಳಕೆದಾರರು · ವಿದ್ಯಾರ್ಥಿಗಳು · ಕುಟುಂಬಗಳು · ಹಿರಿಯ ನಾಗರಿಕರು · ಸಣ್ಣ ವ್ಯಾಪಾರಗಳು',
      telemetryTag: 'CYBERSAFE ರಕ್ಷಣಾ ಪ್ಯಾಕೇಜ್',
      telemetryTitle: '6 ಪ್ರಾಯೋಗಿಕ ಸ್ವಯಂ-ಪರಿಶೀಲನಾ ಸಾಧನಗಳು',
      telemetryModules: '6 ಸಾಧನಗಳು',
    },
    dashboard: {
      tacticalTag: 'ಸಂವಾದಾತ್ಮಕ ರಕ್ಷಣಾ ಸಾಧನಗಳು',
      quickAccessHeading: 'ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      quickAccessSub:
        'ಎಲ್ಲಾ ಪರಿಶೀಲನೆಗಳು ನೇರವಾಗಿ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ನಡೆಯುತ್ತವೆ—ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ತೆರೆಯುವುದಿಲ್ಲ.',
      openTool: 'ಸಾಧನ ತೆರೆಯಿರಿ',
      dossierTag: 'ಅಗತ್ಯ ಜಾಗೃತಿ',
      awarenessHeading: 'ಸಾಮಾನ್ಯ ಡಿಜಿಟಲ್ ಬಲೆಗಳನ್ನು ಗುರುತಿಸಿ',
      awarenessSub:
        'ಹಾನಿಯಾಗುವ ಮುನ್ನ ನಕಲಿ ಲಿಂಕ್‌ಗಳು, OTP/UPI ವಂಚನೆ ಮತ್ತು ಅಪಾಯಕಾರಿ ಆ್ಯಪ್ ಅನುಮತಿಗಳನ್ನು ಅರಿಯಿರಿ.',
      explorePrefix: 'ನೋಡಿ',
    },
    modules: {
      urlTitle: 'ಫಿಶಿಂಗ್ ಲಿಂಕ್ ಪರಿಶೀಲಕ',
      urlDesc:
        'ಲಿಂಕ್ ತೆರೆಯದೆಯೇ ನಕಲಿ ಸ್ಪೆಲ್ಲಿಂಗ್, ಮರೆಮಾಚಿದ ಡೊಮೇನ್, IP ವಿಳಾಸ ಮತ್ತು ಶಾರ್ಟ್‌ನರ್ ಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      urlMeta: 'ಪಠ್ಯ-ಆಧಾರಿತ URL ಪರಿಶೀಲನೆ',
      scamTitle: 'ಸ್ಕ್ಯಾಮ್ ಸಂದೇಶ ವಿಶ್ಲೇಷಕ',
      scamDesc:
        'OTP ಬೇಡಿಕೆ, ನಕಲಿ KYC ಒತ್ತಡ ಮತ್ತು QR ಪಾವತಿ ಬಲೆಗಳನ್ನು ಗುರುತಿಸಲು SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      scamMeta: 'SMS · WhatsApp · ಇಮೇಲ್',
      passwordTitle: 'ಪಾಸ್‌ವರ್ಡ್ ಬಲ ಪರಿಶೀಲನೆ',
      passwordDesc:
        'ಪಾಸ್‌ವರ್ಡ್ ಶಕ್ತಿಯನ್ನು ಅಳೆಯಿರಿ, ದುರ್ಬಲ ವಿನ್ಯಾಸಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಿ ಮತ್ತು ಬಲಿಷ್ಠ ಪಾಸ್‌ಫ್ರೇಸ್ ರಚಿಸಿ.',
      passwordMeta: 'ಶೂನ್ಯ-ಸಂಗ್ರಹಣೆ ಪರೀಕ್ಷೆ',
      wifiTitle: 'ಸಾರ್ವಜನಿಕ Wi-Fi ಸುರಕ್ಷತೆ',
      wifiDesc:
        'ನಿಮ್ಮ ಪ್ರಸ್ತುತ Wi-Fi ಅಥವಾ ಮೊಬೈಲ್ ಸಂಪರ್ಕ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ಎಂದು ತಿಳಿಯಲು 1-ಟ್ಯಾಪ್ ಬ್ರೌಸರ್ ಸ್ಕ್ಯಾನ್ ನಡೆಸಿ.',
      wifiMeta: '1-ಟ್ಯಾಪ್ Wi-Fi ಸ್ಕ್ಯಾನ್',
      appTitle: 'ಮೊಬೈಲ್ ಆ್ಯಪ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಕ್ವಿಜ್',
      appDesc:
        'ಅಪಾಯಕಾರಿ ಆ್ಯಪ್ ಅನುಮತಿಗಳನ್ನು ಅರಿಯಿರಿ, ನಕಲಿ ಲೋನ್/ಸಪೋರ್ಟ್ ಆ್ಯಪ್ ಗುರುತಿಸಿ ಮತ್ತು 10 ಸನ್ನಿವೇಶಗಳ ಕ್ವಿಜ್ ಆಡಿ.',
      appMeta: 'ಮಾರ್ಗದರ್ಶಿ + 10 ಪ್ರಶ್ನೆ ಕ್ವಿಜ್',
      quizBestLabel: 'ಅತ್ಯುತ್ತಮ',
      emergencyTitle: '1930 ವಂಚನೆ ಮತ್ತು ಸೈಬರ್ ತುರ್ತು',
      emergencyDesc:
        'ಗೋಲ್ಡನ್ ಅವರ್ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ, ನೇರ 1930 ಕರೆ, cybercrime.gov.in ಮತ್ತು ಸಂಚಾರ್ ಸಾಥಿ ವರದಿ ಲಿಂಕ್‌ಗಳು.',
      emergencyMeta: 'ಭಾರತ ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ',
    },
    risk: {
      low: 'ಕಡಿಮೆ ಅಪಾಯ',
      medium: 'ಮಧ್ಯಮ ಅಪಾಯ',
      high: 'ಹೆಚ್ಚಿನ ಅಪಾಯ',
    },
    urlChecker: {
      kicker: 'ಮಾಡ್ಯೂಲ್ 01 · ಫಿಶಿಂಗ್ URL ಪರಿಶೀಲನೆ',
      heading: 'ಫಿಶಿಂಗ್ ಮತ್ತು ನಕಲಿ ಲಿಂಕ್ ಪರಿಶೀಲಕ',
      intro:
        'SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಬಂದ ಯಾವುದೇ ಲಿಂಕ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪರೀಕ್ಷಿಸಲು ಕೆಳಗೆ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      guaranteeTitle: 'ಸುರಕ್ಷಿತ ಪಠ್ಯ-ಮಾತ್ರ ಪರಿಶೀಲನೆ:',
      guaranteeBody:
        'CyberSafe ನೀವು ಪೇಸ್ಟ್ ಮಾಡಿದ ಲಿಂಕ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯುವುದಿಲ್ಲ ಅಥವಾ ಲೋಡ್ ಮಾಡುವುದಿಲ್ಲ. ಕೇವಲ ಪಠ್ಯ ರಚನೆಯನ್ನು ಪರೀಕ್ಷಿಸುತ್ತದೆ.',
      inputLabel: 'ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಪೇಸ್ಟ್ ಮಾಡಿ',
      placeholder: 'ಉದಾ. https://sbi-kyc-update-verify.xyz/login',
      checkBtn: 'ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ',
      clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
      presetsLabel: 'ಮಾದರಿ ಲಿಂಕ್‌ಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ:',
      riskAssessment: 'ಲಿಂಕ್ ಅಪಾಯದ ತೀರ್ಪು',
      riskIndexSuffix: '/ 100 ಅಪಾಯದ ಅಂಕ',
      scaleLow: '0–24 ಕಡಿಮೆ',
      scaleMed: '25–54 ಮಧ್ಯಮ',
      scaleHigh: '55–100 ಹೆಚ್ಚು',
      scoringTitle: 'ಅಂಕಗಣನೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ',
      scoringBody:
        'IP ಹೋಸ್ಟ್, Punycode ನಕಲು, ಬ್ರ್ಯಾಂಡ್ ಅನುಕರಣೆ, ಶಾರ್ಟ್‌ನರ್ ಮತ್ತು ತುರ್ತು ಪದಗಳ ಆಧಾರದ ಮೇಲೆ ಅಂಕಗಳನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ.',
      breakdownTitle: 'ಲಿಂಕ್ ವಿವರಣೆ',
      hostnameLabel: 'ಮುಖ್ಯ ಡೊಮೇನ್ (Host)',
      protocolLabel: 'ಪ್ರೋಟೋಕಾಲ್',
      subdomainLabel: 'ಸಬ್‌ಡೊಮೇನ್ ಮಟ್ಟ',
      lengthLabel: 'ಒಟ್ಟು ಉದ್ದ',
      charsUnit: 'ಅಕ್ಷರಗಳು',
      invalidMsg: 'ನೀಡಿದ ಪಠ್ಯವನ್ನು ಮಾನ್ಯ ವೆಬ್ ಲಿಂಕ್ ಆಗಿ ಓದಲಾಗಲಿಲ್ಲ.',
      passedChecksTitle: 'ಉತ್ತೀರ್ಣವಾದ ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆಗಳು',
      warningsHeading: 'ಪತ್ತೆಯಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
      noWarningsMsg: 'ನಿಯಮ-ಆಧಾರಿತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಪ್ರಮುಖ ಫಿಶಿಂಗ್ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      matchPrefix: 'ಹೊಂದಾಣಿಕೆ:',
      precautionsTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು',
      emptyTitle: 'ಪರಿಶೀಲನೆ ಆರಂಭಿಸಲು ಮೇಲೆ ಲಿಂಕ್ ಪೇಸ್ಟ್ ಮಾಡಿ',
      emptySub:
        'ಮೇಲಿನ ಮಾದರಿ ಲಿಂಕ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ URL ಪೇಸ್ಟ್ ಮಾಡಿ.',
      historyTitle: 'ಇತ್ತೀಚಿನ ಪರಿಶೀಲನೆಗಳು',
      clearHistory: 'ಇತಿಹಾಸ ಅಳಿಸಿ',
    },
    messageAnalyzer: {
      kicker: 'ಮಾಡ್ಯೂಲ್ 02 · ಸ್ಕ್ಯಾಮ್ ಸಂದೇಶ ಪತ್ತೆದಾರ',
      heading: 'SMS, WhatsApp ಮತ್ತು ಇಮೇಲ್ ಸ್ಕ್ಯಾಮ್ ವಿಶ್ಲೇಷಕ',
      intro:
        'OTP ಕೇಳುವಿಕೆ, ನಕಲಿ KYC ಒತ್ತಡ, QR ಪಾವತಿ ಬಲೆ ಅಥವಾ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಂದೇಶ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      privacyTitle: 'ಖಾಸಗಿ ಬ್ರೌಸರ್ ಪರಿಶೀಲನೆ:',
      privacyBody:
        'ಸಂದೇಶಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಸೈನ್ ಇನ್ ಆಗಿ ಸೇವ್ ಮಾಡದ ಹೊರತು ಏನನ್ನೂ ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.',
      inputLabel: 'ಬಂದ ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ',
      placeholder: 'SMS, WhatsApp ಸಂದೇಶ, ಉದ್ಯೋಗ ಆಫರ್ ಅಥವಾ ಇಮೇಲ್ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...',
      charsLabel: 'ಅಕ್ಷರಗಳು',
      clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
      analyzeBtn: 'ಸಂದೇಶ ವಿಶ್ಲೇಷಿಸಿ',
      samplesLabel: 'ಮಾದರಿ ಸ್ಕ್ಯಾಮ್ ಪ್ರಯತ್ನಿಸಿ:',
      riskScoreTitle: 'ಸ್ಕ್ಯಾಮ್ ಅಪಾಯದ ಅಂಕ',
      matchedSummary: 'ಪತ್ತೆಯಾದವು:',
      categoriesWord: 'ವಂಚನೆ ವರ್ಗಗಳು',
      flaggedSuffix: 'ಗುರುತಿಸಿದ ಪದಗಳು',
      highlightedTitle: 'ಸಂದೇಶದಲ್ಲಿ ಗುರುತಿಸಿದ ಅನುಮಾನಾಸ್ಪದ ಪದಗಳು',
      noHighlightsMsg: 'ಈ ಸಂದೇಶದಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ಸ್ಕ್ಯಾಮ್ ಪದಗಳು ಗುರುತಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
      indicatorsHeading: 'ಪತ್ತೆಯಾದ ವಂಚನೆಯ ತಂತ್ರಗಳು',
      noIndicatorsMsg:
        'ಸಾಮಾನ್ಯ ವಂಚನೆ ಪದಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ ಹಣ ಅಥವಾ ಲಾಗಿನ್ ಕೇಳುವ ಸಂದೇಶಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ದೃಢೀಕರಿಸಿ.',
      matchedPhrasesPrefix: 'ಪತ್ತೆಯಾದ ಪದಗಳು:',
      actionsTitle: 'ಮುಂದಿನ ಸುರಕ್ಷಿತ ಕ್ರಮಗಳು',
      emptyTitle: 'ವಿಶ್ಲೇಷಿಸಲು ಮೇಲೆ ಸಂದೇಶವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ',
      emptySub:
        'SMS, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಮಾದರಿ ಸಂದೇಶವನ್ನು ಒತ್ತಿ ನೋಡಿ.',
    },
    passwordChecker: {
      kicker: 'ಮಾಡ್ಯೂಲ್ 03 · ಪಾಸ್‌ವರ್ಡ್ ಸುರಕ್ಷತೆ',
      heading: 'ಪಾಸ್‌ವರ್ಡ್ ಬಲ ಮತ್ತು ಪಾಸ್‌ಫ್ರೇಸ್ ಲ್ಯಾಬ್',
      intro:
        'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಸಾಮಾನ್ಯ ಲೀಕ್‌ಗಳು ಮತ್ತು ದಾಳಿಗಳಿಂದ ಎಷ್ಟು ಸುರಕ್ಷಿತವಾಗಿದೆ ಎಂಬುದನ್ನು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಬಲಿಷ್ಠ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ.',
      dailyUseBadge: 'ದೈನಂದಿನ ಅಭ್ಯಾಸ ಸಲಹೆ',
      dailyUseTip: 'ಬ್ಯಾಂಕಿಂಗ್, ಇಮೇಲ್ ಮತ್ತು UPI ಖಾತೆಗಳಿಗೆ 12+ ಅಕ್ಷರಗಳ ಪ್ರತ್ಯೇಕ ಪಾಸ್‌ಫ್ರೇಸ್ ಬಳಸಿ.',
      privacyTitle: 'ಶೂನ್ಯ-ಸಂಗ್ರಹಣೆ ಭರವಸೆ:',
      privacyBody:
        'ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿದ ಅಥವಾ ರಚಿಸಿದ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಿಂದ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ ಮತ್ತು ಎಲ್ಲಿಯೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
      inputLabel: 'ಪಾಸ್‌ವರ್ಡ್ ಪರೀಕ್ಷಿಸಿ',
      placeholder: 'ಸ್ಥಳೀಯವಾಗಿ ಪರೀಕ್ಷಿಸಲು ಪಾಸ್‌ವರ್ಡ್ ಟೈಪ್ ಮಾಡಿ...',
      showBtn: 'ತೋರಿಸಿ',
      hideBtn: 'ಮರೆಮಾಡಿ',
      clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
      samplesLabel: 'ಮಾದರಿ ವಿನ್ಯಾಸ ಪರೀಕ್ಷಿಸಿ:',
      strengthTitle: 'ಬಲದ ಮಟ್ಟ',
      tierWeak: 'ದುರ್ಬಲ',
      tierFair: 'ಸಾಧಾರಣ',
      tierGood: 'ಉತ್ತಮ',
      tierStrong: 'ಬಲಿಷ್ಠ',
      scoreSuffix: '/ 100 ಬಲ ಅಂಕ',
      scaleWeak: 'ದುರ್ಬಲ',
      scaleFair: 'ಸಾಧಾರಣ',
      scaleGood: 'ಉತ್ತಮ',
      scaleStrong: 'ಬಲಿಷ್ಠ',
      lengthLabel: 'ಉದ್ದ',
      charsUnit: 'ಅಕ್ಷರಗಳು',
      uniqueLabel: 'ವಿಭಿನ್ನ ಅಕ್ಷರಗಳು',
      crackTimeLabel: 'ಅಂದಾಜು ಆಫ್‌ಲೈನ್ ಕ್ರ್ಯಾಕ್ ಸಮಯ',
      entropyLabel: 'ಪರಿಣಾಮಕಾರಿ ಎಂಟ್ರೋಪಿ',
      bitsUnit: 'ಬಿಟ್‌ಗಳು',
      checklistTitle: 'ಅಕ್ಷರ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ',
      checkLength12: 'ಕನಿಷ್ಠ 12 ಅಕ್ಷರಗಳು',
      checkUpper: 'ದೊಡ್ಡ ಅಕ್ಷರ (A–Z)',
      checkLower: 'ಸಣ್ಣ ಅಕ್ಷರ (a–z)',
      checkNumber: 'ಸಂಖ್ಯೆ (0–9)',
      checkSymbol: 'ವಿಶೇಷ ಚಿಹ್ನೆ (!@#...)',
      passedHeading: 'ಉತ್ತೀರ್ಣ ಸುರಕ್ಷತಾ ಪರೀಕ್ಷೆಗಳು',
      suggestionsHeading: 'ಬಲಪಡಿಸುವ ವಿಧಾನ',
      weaknessesHeading: 'ಪತ್ತೆಯಾದ ದೌರ್ಬಲ್ಯಗಳು',
      noWeaknessesMsg: 'ಸಾಮಾನ್ಯ ಪದ ಅಥವಾ ಕೀಬೋರ್ಡ್ ಕ್ರಮದ ದೌರ್ಬಲ್ಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      emptyTitle: 'ಪಾಸ್‌ವರ್ಡ್ ಬಲ ಪರೀಕ್ಷಿಸಲು ಮೇಲೆ ಟೈಪ್ ಮಾಡಿ',
      emptySub: 'ಅಥವಾ ದುರ್ಬಲ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಏಕೆ ವಿಫಲವಾಗುತ್ತವೆ ಎಂಬುದನ್ನು ನೋಡಲು ಮಾದರಿ ಬಟನ್ ಒತ್ತಿ.',
      generatorTitle: 'ಸ್ಥಳೀಯ ಬಲಿಷ್ಠ ಪಾಸ್‌ವರ್ಡ್ ಜನರೇಟರ್',
      generatorSub: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನೊಳಗೆ ಸುರಕ್ಷಿತ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಯಾದೃಚ್ಛಿಕತೆಯಿಂದ ರಚಿಸಲಾಗಿದೆ.',
      modePassphraseBtn: '4-ಪದ ಪಾಸ್‌ಫ್ರೇಸ್',
      modeComplexBtn: '16-ಅಕ್ಷರ ಸಂಕೀರ್ಣ',
      generateBtn: 'ಹೊಸದು ರಚಿಸಿ',
      copyBtn: 'ಕಾಪಿ ಮಾಡಿ',
      copiedBtn: 'ಕಾಪಿ ಆಗಿದೆ',
      testGeneratedBtn: 'ಇದನ್ನು ಪರೀಕ್ಷಿಸಿ',
    },
    wifiGuide: {
      kicker: 'ಮಾಡ್ಯೂಲ್ 04 · ಸಾರ್ವಜನಿಕ Wi-Fi ಸುರಕ್ಷತೆ',
      heading: 'ಸಾರ್ವಜನಿಕ Wi-Fi ಸುರಕ್ಷತಾ ಸ್ಕ್ಯಾನರ್ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ',
      intro:
        'ಯಾವುದೇ ತಾಂತ್ರಿಕ ವಿವರಗಳನ್ನು ಟೈಪ್ ಮಾಡದೆಯೇ ನಿಮ್ಮ ಪ್ರಸ್ತುತ Wi-Fi ಅಥವಾ ಮೊಬೈಲ್ ಸಂಪರ್ಕ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ಎಂದು ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      quickScanHeading: '1-ಟ್ಯಾಪ್ Wi-Fi ಮತ್ತು ಸಂಪರ್ಕ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ',
      quickScanSub:
        'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಲೈವ್ ಬ್ರೌಸರ್ ಸಿಗ್ನಲ್‌ಗಳನ್ನು (HTTPS ಸುರಕ್ಷತೆ, ಪೋರ್ಟಲ್ ಮರುನಿರ್ದೇಶನ, ವೇಗ ಮತ್ತು ಸಂಪರ್ಕ ಪ್ರಕಾರ) ಅಳೆಯುತ್ತದೆ.',
      scanPromptTitle: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ',
      scanPromptSub:
        'ಲೈವ್ ಸಂಪರ್ಕ ಪರೀಕ್ಷೆ ನಡೆಸಲು ಒಮ್ಮೆ ಟ್ಯಾಪ್ ಮಾಡಿ. Wi-Fi ಆಗಿದ್ದರೆ Wi-Fi ಐಕಾನ್ ಪಕ್ಕ ಲಾಕ್ ಚಿಹ್ನೆ ಇದೆಯೇ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಬಹುದು.',
      scanBtn: 'ಈಗ Wi-Fi ಪರಿಶೀಲಿಸಿ',
      scanningBtn: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      scanAgainBtn: 'ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ',
      scannedAtLabel: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
      metricConnection: 'ಸಂಪರ್ಕ ಪ್ರಕಾರ',
      connCellular: 'ಮೊಬೈಲ್ ಡೇಟಾ',
      connWifi: 'Wi-Fi',
      connEthernet: 'ವೈರ್ಡ್ / LAN',
      connUnknown: 'Wi-Fi / ಸಾಮಾನ್ಯ',
      metricSignal: 'ಸಿಗ್ನಲ್ ಮತ್ತು ವೇಗ',
      sigOffline: 'ಆಫ್‌ಲೈನ್',
      sigStrong: 'ಬಲಿಷ್ಠ',
      sigModerate: 'ಮಧ್ಯಮ',
      sigWeak: 'ದುರ್ಬಲ',
      metricEncryption: 'ಬ್ರೌಸರ್ ಎನ್‌ಕ್ರಿಪ್ಷನ್',
      encProtected: 'HTTPS ಸುರಕ್ಷಿತ',
      encNotSecure: 'ಅಸುರಕ್ಷಿತ (HTTP)',
      metricPortal: 'ಲಾಗಿನ್ / ಮರುನಿರ್ದೇಶನ',
      portalClean: 'ತಡೆ ಇಲ್ಲ',
      portalWarning: 'ಪೋರ್ಟಲ್ / ಅಡ್ಡಿ',
      lockPromptHeading: 'ಒಂದು ಚಿಕ್ಕ ಟ್ಯಾಪ್: ನಿಮ್ಮ Wi-Fi ಹೆಸರಿನ ಪಕ್ಕ ಯಾವ ಐಕಾನ್ ಇದೆ?',
      lockPromptSub:
        'ಗೌಪ್ಯತೆಗಾಗಿ ಬ್ರೌಸರ್‌ಗಳು ರೂಟರ್‌ನ WPA2/WPA3 ಸೆಟ್ಟಿಂಗ್ ಅನ್ನು ನೇರವಾಗಿ ಓದಲಾರವು. ನಿಮ್ಮ ಫೋನ್ ಸೆಟ್ಟಿಂಗ್‌ಗೆ ಹೊಂದುವ ಚಿತ್ರ ಟ್ಯಾಪ್ ಮಾಡಿ:',
      lockOpenTitle: 'ತೆರೆದ / ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ',
      lockOpenDesc: 'ಲಾಕ್ ಐಕಾನ್ ಇಲ್ಲ, ಉಚಿತ ಲಾಗಿನ್ ಪುಟ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲದೆ ತಾನಾಗೇ ಸಂಪರ್ಕಗೊಂಡಿದೆ.',
      lockPasswordTitle: 'ಅಧಿಕೃತ ಪಾಸ್‌ವರ್ಡ್ ಲಾಕ್ ಇದೆ',
      lockPasswordDesc: 'ಲಾಕ್ ಐಕಾನ್ ಇದ್ದು ವಿಶ್ವಾಸಾರ್ಹ ಸಿಬ್ಬಂದಿ ಅಥವಾ ಮನೆಯ ರೂಟರ್ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಲಾಗಿದೆ.',
      lockHotspotTitle: 'ನನ್ನ ಫೋನ್ ಹಾಟ್‌ಸ್ಪಾಟ್',
      lockHotspotDesc: 'ನಿಮ್ಮ ಸ್ವಂತ ಮೊಬೈಲ್‌ನಿಂದ ಹಂಚಿದ 4G/5G ಹಾಟ್‌ಸ್ಪಾಟ್.',
      verdictSafe: 'ಸುರಕ್ಷಿತ (SAFE)',
      verdictUnsafe: 'ಅಸುರಕ್ಷಿತ (UNSAFE)',
      whySafeUnsafeHeading: 'ಈ ಫಲಿತಾಂಶ ಏಕೆ ಕಾಣಿಸಿತು',
      nextStepsHeading: 'ಮುಂದೆ ನೀವು ಏನು ಮಾಡಬೇಕು',
      advancedToggleShow: 'ಸುಧಾರಿತ: Wi-Fi ಹೆಸರು ಮತ್ತು ಸಿಗ್ನಲ್ ಹಸ್ತಚಾಲಿತ ಪರೀಕ್ಷೆ',
      advancedToggleHide: 'ಸುಧಾರಿತ ಹಸ್ತಚಾಲಿತ ಪರೀಕ್ಷೆ ಮರೆಮಾಡಿ',
      detectorBrowserNote:
        'ಗೌಪ್ಯತೆಗಾಗಿ ವೆಬ್ ಬ್ರೌಸರ್‌ಗಳು Wi-Fi SSID ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಓದಲಾರವು. ಹಾಟ್‌ಸ್ಪಾಟ್ ಹೆಸರನ್ನು ಹಸ್ತಚಾಲಿತವಾಗಿ ಪರಿಶೀಲಿಸಲು ಇದನ್ನು ಬಳಸಿ.',
      presetsLabel: 'ಮಾದರಿ ಸನ್ನಿವೇಶಗಳು:',
      ssidLabel: 'Wi-Fi ನೆಟ್‌ವರ್ಕ್ ಹೆಸರು (SSID)',
      ssidPlaceholder: 'ಉದಾ. Free_Airport_5G_WiFi',
      envLabel: 'ನೀವು ಎಲ್ಲಿ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೀರಿ?',
      envAirport: 'ವಿಮಾನ ನಿಲ್ದಾಣ / ರೈಲು',
      envCafe: 'ಕೆಫೆ / ಹೋಟೆಲ್',
      envVerified: 'ಸಿಬ್ಬಂದಿ-ದೃಢೀಕೃತ Wi-Fi',
      envHotspot: 'ಸ್ವಂತ ಫೋನ್ ಹಾಟ್‌ಸ್ಪಾಟ್',
      securityLabel: 'Wi-Fi ಭದ್ರತಾ ಪ್ರಕಾರ',
      secOpen: 'ತೆರೆದ (ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ)',
      secCaptive: 'ಲಾಗಿನ್ / ಕ್ಯಾಪ್ಟಿವ್ ಪೋರ್ಟಲ್',
      secWep: 'ಹಳೆಯ WEP ಭದ್ರತೆ',
      secWpa2: 'WPA2 / WPA3 ಪಾಸ್‌ವರ್ಡ್',
      signalsLabel: 'ಅನುಮಾನಾಸ್ಪದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
      sigDuplicate: 'ಒಂದೇ ರೀತಿಯ ಎರಡು ಹೆಸರುಗಳು ಕಾಣುತ್ತಿವೆ',
      sigSensitive: 'ಆಧಾರ್, PAN ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ಕೇಳುತ್ತಿದೆ',
      sigHttps: 'ಬ್ರೌಸರ್ ಪ್ರಮಾಣಪತ್ರ ಎಚ್ಚರಿಕೆ ತೋರಿಸುತ್ತಿದೆ',
      sigAutoJoin: 'ಕೇಳದೆ ಫೋನ್ ತಾನಾಗೇ ಸಂಪರ್ಕಗೊಂಡಿತು',
      checkBtn: 'Wi-Fi ವಿವರ ಪರಿಶೀಲಿಸಿ',
      clearBtn: 'ಮರುಹೊಂದಿಸಿ',
      verdictSafeSub: 'ನೀಡಿದ ವಿವರಗಳ ಪ್ರಕಾರ ಕಡಿಮೆ ಅಪಾಯ—ಆದರೂ ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ HTTPS ಬಳಸಿ.',
      verdictUnsafeSub: 'ಡೇಟಾ ಕಳ್ಳತನದ ಹೆಚ್ಚಿನ ಅಪಾಯ—ತಕ್ಷಣ ಮೊಬೈಲ್ ಡೇಟಾಗೆ ಬದಲಾಯಿಸಿ.',
      riskScoreLabel: 'ಅಪಾಯದ ಅಂಕ',
      detectedThreatsHeading: 'ಪತ್ತೆಯಾದ Wi-Fi ಅಪಾಯಗಳು',
      noThreatsMsg: 'ಈ ಸಂರಚನೆಯಲ್ಲಿ ದೊಡ್ಡ ಸಾರ್ವಜನಿಕ Wi-Fi ಅಪಾಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      actionsHeading: 'ಶಿಫಾರಸು ಮಾಡಿದ ಕ್ರಮಗಳು',
      passedChecksHeading: 'ಧನಾತ್ಮಕ ಸುರಕ್ಷತಾ ಸಂಕೇತಗಳು',
      goldenRuleTitle: 'UPI ಮತ್ತು ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಸುವರ್ಣ ನಿಯಮ:',
      goldenRuleBody:
        'ತೆರೆದ ಸಾರ್ವಜನಿಕ Wi-Fi ನಲ್ಲಿ ಎಂದಿಗೂ UPI, ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಕಾರ್ಡ್ ಪಾವತಿ ಮಾಡಬೇಡಿ. ನಿಮ್ಮ 4G/5G ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸಿ.',
      locationsHeading: 'ಭಾರತದಲ್ಲಿ ಸಾಮಾನ್ಯ ಸಾರ್ವಜನಿಕ Wi-Fi ಬಲೆಗಳು',
      locationsSub: 'ನಕಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು ಹೇಗೆ ಮೋಸ ಮಾಡುತ್ತವೆ ಎಂಬುದನ್ನು ನೋಡಲು ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.',
      fakeSsidLabel: 'ನಕಲಿ ಹಾಟ್‌ಸ್ಪಾಟ್ ಹೆಸರಿನ ಉದಾಹರಣೆ',
      trapLabel: 'ಬಲೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      safeMoveLabel: 'ಸುರಕ್ಷಿತ ಹೆಜ್ಜೆ',
      threatsHeading: 'ಸಾರ್ವಜನಿಕ Wi-Fi ನ 4 ಪ್ರಮುಖ ಅಪಾಯಗಳು',
      threatsSub: 'ತೆರೆದ ನೆಟ್‌ವರ್ಕ್‌ಗಳು ಹೇಗೆ ಅಪಾಯ ತರುತ್ತವೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.',
      warningSignsLabel: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
      protectionLabel: 'ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು ಹೇಗೆ',
    },
    appGuide: {
      kicker: 'ಮಾಡ್ಯೂಲ್ 05 · ಮೊಬೈಲ್ ಆ್ಯಪ್ ಅನುಮತಿಗಳು',
      heading: 'ಮೊಬೈಲ್ ಆ್ಯಪ್ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಕ್ವಿಜ್',
      intro:
        'ಅಪಾಯಕಾರಿ ಫೋನ್ ಅನುಮತಿಗಳನ್ನು ಅರಿಯಿರಿ, ಅಸಲಿ ಆ್ಯಪ್ ಪ್ರಕಾಶಕರನ್ನು ಪರಿಶೀಲಿಸಿ, ನಕಲಿ ಆ್ಯಪ್‌ಗಳಿಂದ ದೂರವಿರಿ ಮತ್ತು ಕ್ವಿಜ್ ಆಡಿ.',
      tabGuide: 'ಸಂಪೂರ್ಣ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ',
      tabQuiz: '10-ಪ್ರಶ್ನೆ ಸುರಕ್ಷತಾ ಕ್ವಿಜ್',
      tabPermissions: 'ಅನುಮತಿಗಳು',
      tabDevelopers: 'ಪ್ರಕಾಶಕರು',
      tabReviews: 'ವಿಮರ್ಶೆಗಳು',
      tabRemoval: 'ಸುರಕ್ಷಿತ ತೆಗೆದುಹಾಕುವಿಕೆ',
      permTitle: 'ಆ್ಯಪ್ ಅನುಮತಿ ಎಕ್ಸ್-ರೇ',
      permSub: 'ಯಾವ ಅನುಮತಿಗಳು ಅಗತ್ಯ ಮತ್ತು ಯಾವುವು ಅಪಾಯಕಾರಿ ಎಂಬುದನ್ನು ನೋಡಲು ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ.',
      reasonablePerms: 'ಸೂಕ್ತ ಅನುಮತಿಗಳು',
      noneNeeded: 'ಸಾಮಾನ್ಯವಾಗಿ ಈ ಸೂಕ್ಷ್ಮ ಅನುಮತಿಗಳ ಅಗತ್ಯವಿಲ್ಲ',
      redFlagPerms: 'ಕೇಳಿದರೆ ಎಚ್ಚರಿಕೆಯ ಸಂಕೇತಗಳು',
      selectPermHint: 'ವಂಚಕರು ಹೇಗೆ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳುತ್ತಾರೆ ಎಂಬುದನ್ನು ನೋಡಲು ಅನುಮತಿಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ',
      flaggedForPrefix: 'ಈ ವರ್ಗಕ್ಕೆ ಎಚ್ಚರಿಕೆ ಸಂಕೇತ',
      legitUse: 'ನ್ಯಾಯಯುತ ಬಳಕೆ',
      warningSign: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ',
      devTitle: 'ಆ್ಯಪ್ ಪ್ರಕಾಶಕರನ್ನು ದೃಢೀಕರಿಸಿ',
      devSub: 'ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವ ಮುನ್ನ 4 ತ್ವರಿತ ಪರಿಶೀಲನೆಗಳು.',
      revTitle: 'ವಿಮರ್ಶೆ ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಪರಿಶೀಲಿಸಿ',
      revSub: 'ನಕಲಿ 5-ಸ್ಟಾರ್ ವಿಮರ್ಶೆಗಳನ್ನು ಗುರುತಿಸಿ.',
      remTitle: 'ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ ತೆಗೆದುಹಾಕುವ 4 ಹಂತಗಳು',
      remSub: 'ಅಪರಿಚಿತ APK, ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್ ಅಥವಾ ನಕಲಿ ಲೋನ್ ಆ್ಯಪ್ ತೆಗೆಯಲು ಈ ಕ್ರಮ ಅನುಸರಿಸಿ.',
    },
    quiz: {
      kicker: 'ಸಂವಾದಾತ್ಮಕ ಸೈಬರ್ ಸಿದ್ಧತಾ ಕ್ವಿಜ್',
      heading: '10-ಸನ್ನಿವೇಶ ಸ್ಕ್ಯಾಮ್ ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ವಿಜ್',
      intro:
        'UPI QR ಬಲೆ, ನಕಲಿ KYC SMS, ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಕರೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ Wi-Fi ನೈಜ ಭಾರತೀಯ ಸನ್ನಿವೇಶಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
      resetBtn: 'ಕ್ವಿಜ್ ಮರುಹೊಂದಿಸಿ',
      scenarioWord: 'ಸನ್ನಿವೇಶ',
      ofWord: '/',
      scoreWord: 'ಅಂಕ',
      bestWord: 'ಅತ್ಯುತ್ತಮ',
      completeBadge: 'ಕ್ವಿಜ್ ಪೂರ್ಣಗೊಂಡಿದೆ',
      savedNote: 'ಪ್ರಗತಿ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ',
      reviewTitle: 'ಎಲ್ಲಾ 10 ಸನ್ನಿವೇಶಗಳ ಪರಿಶೀಲನೆ',
      correctLabel: 'ಸರಿ',
      reviewLabel: 'ಪರಿಶೀಲಿಸಿ',
      takeawayLabel: 'ಮುಖ್ಯ ಪಾಠ:',
      retakeBtn: 'ಮತ್ತೆ ಆಡಿ',
      scenarioPrefix: 'ಸನ್ನಿವೇಶ:',
      explanationPrefix: 'ಏಕೆಂದರೆ:',
      prevBtn: 'ಹಿಂದಿನದು',
      nextBtn: 'ಮುಂದಿನ ಸನ್ನಿವೇಶ',
      finishBtn: 'ಅಂತಿಮ ಅಂಕ ನೋಡಿ',
      tierStrong: 'ಸೈಬರ್-ಸಿದ್ಧ ರಕ್ಷಕ',
      tierModerate: 'ಜಾಗೃತ ನಾಗರಿಕ (ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ)',
      tierPractice: 'ಹೆಚ್ಚಿನ ಅಭ್ಯಾಸ ಬೇಕು — ಕೆಳಗೆ ವಿವರ ನೋಡಿ',
    },
    emergency: {
      badge: 'ಗೋಲ್ಡನ್ ಅವರ್ ಪ್ರತಿಕ್ರಿಯೆ · ಭಾರತ',
      heading: 'ವಂಚನೆಗೆ ಒಳಗಾದಿರಾ ಅಥವಾ ತಪ್ಪು ಲಿಂಕ್ ಒತ್ತಿದಿರಾ? ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ',
      subheading:
        'ಗೋಲ್ಡನ್ ಅವರ್ ಒಳಗೆ ವರದಿ ಮಾಡುವುದರಿಂದ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ಹಣ ಹೊರಹೋಗುವ ಮುನ್ನ ಸೈಬರ್ ಪೊಲೀಸರು ಹಣವನ್ನು ತಡೆಹಿಡಿಯಬಹುದು.',
      goldenTitle: 'ಗೋಲ್ಡನ್ ಅವರ್ ಸಮಯ',
      goldenHeadline: 'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ',
      goldenSub: 'ವಹಿವಾಟು ID, UTR ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಹೆಸರು ಮತ್ತು ವಂಚಕರ ಸಂಖ್ಯೆ/ಲಿಂಕ್ ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ.',
      quickDialHeading: 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು (ಕರೆ ಅಥವಾ ಕಾಪಿ ಮಾಡಿ)',
      quickDialSub: 'ಭಾರತ ಸರ್ಕಾರದ ದೃಢೀಕೃತ ಸೈಬರ್, ಟೆಲಿಕಾಂ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಸಂಖ್ಯೆಗಳು.',
      callNowBtn: 'ಕರೆ',
      copyNumberBtn: 'ಕಾಪಿ',
      copiedNumberBtn: 'ಕಾಪಿ ಆಗಿದೆ',
      step1Title: '1. ತಕ್ಷಣ ತಡೆಯಿರಿ ಮತ್ತು ಕಡಿತಗೊಳಿಸಿ',
      step1Desc:
        '1930 ಮತ್ತು ಬ್ಯಾಂಕ್ ವಂಚನೆ ವಿಭಾಗಕ್ಕೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ. ಅನುಮಾನಾಸ್ಪದ Wi-Fi ಮತ್ತು ರಿಮೋಟ್ ಆ್ಯಪ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
      step2Title: '2. ಅಧಿಕೃತ ದೂರು ದಾಖಲಿಸಿ',
      step2Desc:
        'ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಮತ್ತು UTR ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.',
      step3Title: '3. ಖಾತೆ ಮತ್ತು ಸಿಮ್ ಸುರಕ್ಷಿತಗೊಳಿಸಿ',
      step3Desc:
        'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್, UPI, ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ, 2FA ಆನ್ ಮಾಡಿ ಮತ್ತು sancharsaathi.gov.in ಪರಿಶೀಲಿಸಿ.',
      helplineLabel: 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಮತ್ತು ವರದಿ ಪೋರ್ಟಲ್‌ಗಳು',
      openPortalBtn: 'ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ',
    },
    account: {
      kicker: 'CyberSafe ಕ್ಲೌಡ್ ಖಾತೆ',
      heading: 'Google ಸೈನ್ ಇನ್ ಮತ್ತು ಉಳಿಸಿದ ಪರಿಶೀಲನಾ ಇತಿಹಾಸ',
      intro:
        'ನಿಮ್ಮ URL ಮತ್ತು ಸಂದೇಶ ಪರಿಶೀಲನೆಗಳು ಹಾಗೂ ಕ್ವಿಜ್ ಪ್ರಗತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲು Google ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      bannerToken: 'Firebase Google ದೃಢೀಕರಣ',
      bannerHash: 'ಪ್ರತ್ಯೇಕ ಖಾಸಗಿ PII ಸಂಗ್ರಹಣೆ',
      bannerDb: 'Cloud Firestore ಭದ್ರತಾ ನಿಯಮಗಳು',
      tabSignIn: 'Google ಸೈನ್ ಇನ್',
      tabRegister: 'ಖಾತೆ ರಚಿಸಿ',
      tabAdmin: 'ಅಡ್ಮಿನ್ ಭದ್ರತೆ',
      googleTitle: 'ನಿಮ್ಮ Google ಖಾತೆಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ',
      googleDesc:
        'ನಿಮ್ಮ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಮತ್ತು ಕ್ವಿಜ್ ಅಂಕಗಳು Cloud Firestore ನಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆಯಡಿ ಖಾಸಗಿಯಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತವೆ.',
      googleSignInBtn: 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ',
      googleSigningIn: 'Google ಸೈನ್ ಇನ್ ತೆರೆಯುತ್ತಿದೆ...',
      cloudSyncNote: 'Cloud Firestore ಲೈವ್ ಸಿಂಕ್ ಸಕ್ರಿಯವಾಗಿದೆ',
      firstRunTitle: 'ಮೊದಲ ಬಾರಿಯ ಅಡ್ಮಿನ್ ಸೆಟಪ್',
      firstRunDesc:
        'ಇನ್ನೂ ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್ ಹೊಂದಿಸಲಾಗಿಲ್ಲ. 10+ ಅಕ್ಷರಗಳ ಬಲಿಷ್ಠ ಪಾಸ್‌ಕೋಡ್ ಹೊಂದಿಸಿ.',
      authModeLabel: 'ಪರಿಶೀಲನಾ ವಿಧಾನ:',
      adminSetPassLabel: 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್ ಹೊಂದಿಸಿ (10+ ಅಕ್ಷರ)',
      adminPassLabel: 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್',
      adminConfirmLabel: 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ಕೋಡ್ ದೃಢೀಕರಿಸಿ',
      verifying: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      claimAdminBtn: 'ಅಡ್ಮಿನ್ ಪ್ರವೇಶ ಪಡೆಯಿರಿ',
      unlockAdminBtn: 'ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
      displayNameLabel: 'ಪ್ರದರ್ಶನ ಹೆಸರು',
      emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
      passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್ (8+ ಅಕ್ಷರಗಳು)',
      authenticating: 'ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
      registerBtn: 'ಖಾತೆ ರಚಿಸಿ',
      signInBtn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
      sessionActive: 'ಸುರಕ್ಷಿತ ಸೆಷನ್ ಸಕ್ರಿಯವಾಗಿದೆ',
      scopedNote: 'ಪಾತ್ರ',
      signOutBtn: 'ಸೈನ್ ಔಟ್',
      savedScansTitle: 'ನಿಮ್ಮ ಉಳಿಸಿದ ಪರಿಶೀಲನೆಗಳು',
      savedScansSub: 'ಸೈನ್ ಇನ್ ಆಗಿರುವಾಗ ಮಾಡಿದ URL ಮತ್ತು ಸಂದೇಶ ಪರೀಕ್ಷೆಗಳು ಇಲ್ಲಿ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತವೆ.',
      refreshBtn: 'ರಿಫ್ರೆಶ್',
      noScansMsg: 'ಇನ್ನೂ ಯಾವುದೇ ಉಳಿಸಿದ ಪರೀಕ್ಷೆಗಳಿಲ್ಲ.',
      indicatorsWord: 'ಸೂಚಕಗಳು',
      adminOverviewTitle: 'ಭದ್ರತಾ ಸ್ಥಿತಿ ಅವಲೋಕನ',
      regUsersLabel: 'ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು',
      savedScansLabel: 'ಉಳಿಸಿದ ಸ್ಕ್ಯಾನ್‌ಗಳು',
      highRiskLabel: 'ಹೆಚ್ಚಿನ ಅಪಾಯ ಗುರುತಿಸಿದವು',
      adminModeLabel: 'ಪಾಸ್‌ಕೋಡ್ ವಿಧಾನ',
      auditTitle: 'ಇತ್ತೀಚಿನ ಭದ್ರತಾ ಆಡಿಟ್ ಲಾಗ್',
      noAuditMsg: 'ಇತ್ತೀಚಿನ ಯಾವುದೇ ಭದ್ರತಾ ಘಟನೆಗಳಿಲ್ಲ.',
    },
    footer: {
      tagline:
        'ಫಿಶಿಂಗ್ ಲಿಂಕ್, ಸ್ಕ್ಯಾಮ್ ಸಂದೇಶ, ದುರ್ಬಲ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಅಸುರಕ್ಷಿತ Wi-Fi ನಿಂದ ನಾಗರಿಕರನ್ನು ರಕ್ಷಿಸಲು ಉಚಿತ, ಗೌಪ್ಯತೆ-ಮೊದಲ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಾಧನಗಳು.',
      modulesHeading: 'ಸುರಕ್ಷತಾ ಸಾಧನಗಳು',
      noticeHeading: 'ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಗೌಪ್ಯತಾ ಸೂಚನೆ',
      noticeBody:
        'CyberSafe ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಿಯಮ-ಆಧಾರಿತ ಪರಿಶೀಲನೆಗಳನ್ನು ನಡೆಸುತ್ತದೆ. ಇದು ಜಾಗೃತಿ ಸಹಾಯಕವಾಗಿದ್ದು 1930 ಅಥವಾ cybercrime.gov.in ಅಧಿಕೃತ ದೂರಿಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
      bottomLeft: 'CyberSafe India · ಸಾರ್ವಜನಿಕ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಟೂಲ್‌ಕಿಟ್',
      bottomRight: 'ತುರ್ತು ಸಹಾಯವಾಣಿ: 1930 · cybercrime.gov.in',
    },
  },
};
