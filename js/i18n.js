/* ==========================================================================
   SCAMSIM — English & Telugu (తెలుగు) Localization + Daily Challenge Pool
   ========================================================================== */

window.ScamI18n = (function () {
  const UI = {
    en: {
      navPlay: 'Play',
      navLeaderboard: 'Leaderboard',
      navReport: 'My report',
      navSwitch: 'Switch',
      heroSteps: '① Watch and choose  ② Find the red flags  ③ Learn how to stay safe',
      pts: 'pts',
      report: 'Report',
      ranks: 'Top 10',
      titleBadge: 'INTERACTIVE 2D STORY GAME • SAFE SIMULATOR',
      titleTagline: 'Play animated everyday stories, hunt red flags, and outsmart online scammers—safely.',
      nicknameLabel: 'Nickname (no real name/email/phone):',
      outfitLabel: "Alex's Hoodie Colour:",
      startStory: '▶ Start Story',
      allStoriesBtn: '📚 All 39 Stories',
      seasonTag: 'SEASON 1 • 39 INTERACTIVE STORIES',
      chooseStory: 'Choose Your Story',
      storiesSub: 'Start with Phishing Email, hunt red flags after every story, and boost your Scam Report Card!',
      dailyBtn: 'Daily Challenge: Scam or Genuine?',
      watchIntro: '↺ Watch Intro',
      caseFilesBtn: '🗂 Case Files',
      caseFilesTitle: '🗂 Cybersecurity Case Files',
      caseFilesNote: 'Explore the case studies and choose a story to play.',
      playCase: 'Play',
      searchStories: 'Find a story',
      searchPlaceholder: 'Search by title, scam type, setting, or keyword...',
      noStoriesFound: 'No stories match your search. Try another word.',
      themePromptTitle: 'Choose your look',
      themePromptNote: 'Pick a theme for ScamSim. You can switch it later.',
      lightMode: '☀️ Light mode',
      darkMode: '🌙 Dark mode',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      currentRank: 'Rank:',
      cleared: 'Cleared',
      completed: 'Completed',
      streak: 'Streak',
      backAllStories: '← All stories',
      continueBtn: 'Continue',
      profileTitle: '🎨 Player Profile',
      profilePrivacy: 'Pick a fun nickname and customize Alex\'s hoodie colour. Never enter your real name, email, or phone number.',
      nicknameShort: 'Nickname',
      saveProfile: 'Save Profile',
      reportTitle: '📊 Scam Report Card & Badges',
      totalPoints: 'Total Points',
      currentRankLbl: 'Current Rank',
      bestStreak: 'Best Streak',
      categoryBreakdown: 'Skill Breakdown by Scam Type',
      badgesTitle: 'Badges & Ranks',
      resetProgress: 'Reset Progress',
      closeBtn: 'Done',
      leaderboardTitle: '🏆 Top 10 Leaderboard',
      leaderboardNote: 'Compete locally with classmates & fictional campus contenders! Spot scams on the first step and complete Red Flag Hunts to climb to #1.',
      dailyTitle: '⚡ Daily Challenge: Scam or Genuine?',
      nextChallenge: 'Next Message ▸',
      rank_rookie: 'Rookie',
      rank_spotter: 'Scam Spotter',
      rank_champion: 'Cyber Champion',
      teluguBadge: 'EN + తెలుగు'
    },
    te: {
      navPlay: 'ఆడు',
      navLeaderboard: 'లీడర్‌బోర్డ్',
      navReport: 'నా రిపోర్ట్',
      navSwitch: 'మార్చు',
      heroSteps: '① చూడండి మరియు ఎంచుకోండి  ② రెడ్ ఫ్లాగ్స్ గుర్తించండి  ③ సురక్షితంగా ఉండడం నేర్చుకోండి',
      pts: 'పాయింట్లు',
      report: 'రిపోర్ట్',
      ranks: 'టాప్ 10',
      titleBadge: 'ఇంటరాక్టివ్ 2D కథా గేమ్ • సురక్షిత సిమ్యులేటర్',
      titleTagline: 'రోజువారీ యానిమేటెడ్ కథలు ఆడుతూ, మోసపూరిత సంకేతాలను గుర్తించి సైబర్ మోసగాళ్లను సురక్షితంగా ఓడించండి!',
      nicknameLabel: 'నిక్‌నేమ్ (అసలు పేరు/ఇమెయిల్/ఫోన్ వద్దు):',
      outfitLabel: 'అలెక్స్ హుడీ రంగు:',
      startStory: '▶ కథ ప్రారంభించండి',
      allStoriesBtn: '📚 మొత్తం 39 కథలు',
      seasonTag: 'సీజన్ 1 • 39 ఇంటరాక్టివ్ కథలు',
      chooseStory: 'మీ కథను ఎంచుకోండి',
      storiesSub: 'ఫిషింగ్ ఇమెయిల్‌తో ప్రారంభించి, ప్రతి కథ తర్వాత రెడ్ ఫ్లాగ్స్ గుర్తించి మీ రిపోర్ట్ కార్డ్‌ను పెంచుకోండి!',
      dailyBtn: 'డైలీ ఛాలెంజ్: మోసమా లేదా నిజమా?',
      watchIntro: '↺ ఇంట్రో చూడండి',
      caseFilesBtn: '🗂 కేస్ ఫైల్స్',
      caseFilesTitle: '🗂 సైబర్ సెక్యూరిటీ కేస్ ఫైల్స్',
      caseFilesNote: 'కేస్ స్టడీలను చూసి ఆడటానికి ఒక కథను ఎంచుకోండి.',
      playCase: 'ఆడండి',
      searchStories: 'కథను వెతకండి',
      searchPlaceholder: 'పేరు, స్కామ్ రకం లేదా కీవర్డ్‌తో వెతకండి...',
      noStoriesFound: 'మీ వెతుకులాటకు కథలు లేవు. మరో పదంతో ప్రయత్నించండి.',
      themePromptTitle: 'మీకు నచ్చిన రూపాన్ని ఎంచుకోండి',
      themePromptNote: 'ScamSim కోసం ఒక థీమ్ ఎంచుకోండి. తర్వాత కూడా మార్చవచ్చు.',
      lightMode: '☀️ లైట్ మోడ్',
      darkMode: '🌙 డార్క్ మోడ్',
      switchToLight: 'లైట్ మోడ్‌కు మార్చండి',
      switchToDark: 'డార్క్ మోడ్‌కు మార్చండి',
      currentRank: 'ర్యాంక్:',
      cleared: 'పూర్తయ్యాయి',
      completed: 'పూర్తయింది',
      streak: 'స్ట్రీక్',
      backAllStories: '← అన్ని కథలు',
      continueBtn: 'కొనసాగండి',
      profileTitle: '🎨 ప్లేయర్ ప్రొఫైల్',
      profilePrivacy: 'ఒక నిక్‌నేమ్ మరియు అలెక్స్ హుడీ రంగును ఎంచుకోండి. అసలు పేరు, ఇమెయిల్ లేదా ఫోన్ నంబర్ ఇవ్వకండి.',
      nicknameShort: 'నిక్‌నేమ్',
      saveProfile: 'ప్రొఫైల్ సేవ్ చేయండి',
      reportTitle: '📊 స్కామ్ రిపోర్ట్ కార్డ్ & బ్యాడ్జ్‌లు',
      totalPoints: 'మొత్తం పాయింట్లు',
      currentRankLbl: 'ప్రస్తుత ర్యాంక్',
      bestStreak: 'బెస్ట్ స్ట్రీక్',
      categoryBreakdown: 'స్కామ్ విభాగాల వారీగా నైపుణ్యం',
      badgesTitle: 'బ్యాడ్జ్‌లు & ర్యాంక్‌లు',
      resetProgress: 'ప్రోగ్రెస్ రీసెట్ చేయండి',
      closeBtn: 'పూర్తయింది',
      leaderboardTitle: '🏆 టాప్ 10 లీడర్‌బోర్డ్',
      leaderboardNote: 'క్లాస్‌మేట్స్ & కాంపస్ ఆటగాళ్లతో పోటీపడండి! మొదటి దశలోనే మోసాన్ని గుర్తించి #1కి చేరుకోండి.',
      dailyTitle: '⚡ డైలీ ఛాలెంజ్: మోసమా లేదా నిజమా?',
      nextChallenge: 'తర్వాతి మెసేజ్ ▸',
      rank_rookie: 'రూకీ (Rookie)',
      rank_spotter: 'స్కామ్ స్పాటర్',
      rank_champion: 'సైబర్ ఛాంపియన్',
      teluguBadge: 'తెలుగు సిద్ధం'
    }
  };

  // Telugu translations for the first 4 stories (Episodes 1-4)
  const EPISODE_TE = {
    ep1_phishing: {
      category: 'ఇమెయిల్ ఫిషింగ్',
      title: 'ఇంటర్న్‌షిప్ ఇమెయిల్',
      setting: 'అలెక్స్ గది',
      description: 'అలెక్స్‌కు ఇంటర్న్‌షిప్ షార్ట్‌లిస్ట్ ఇమెయిల్ వచ్చింది—కానీ తను దరఖాస్తు చేశాడా? ఆధారాలు పరిశీలించి నిర్ణయం తీసుకోండి.',
      nodeText: {
        s1_normal_life: 'నేను ఇంటర్న్‌షిప్ అవకాశం కోసం ఎదురుచూస్తున్నాను. త్వరలోనే అప్‌డేట్ వస్తుందని ఆశిస్తున్నాను.',
        s2_notification: 'అరె! నా ఫోన్ మోగింది—ఇంటర్న్‌షిప్ అప్‌డేట్ ఇమెయిల్ వచ్చింది! ఇప్పుడే ఓపెన్ చేస్తాను.',
        s2_open_email: '"అభినందనలు! మీ ప్రొఫైల్ ఇంటర్న్‌షిప్ కోసం షార్ట్‌లిస్ట్ అయింది." ఇది చాలా బాగుంది కదా! వెంటనే View Selection నొక్కాలా?',
        s3_maya_enters: 'ఆగు అలెక్స్! అసలు నువ్వు ఈ ఇంటర్న్‌షిప్‌కు దరఖాస్తు చేశావా? ముందుగా పంపినవారి అడ్రస్‌ను చెక్ చేద్దాం.',
        s4_decision: 'సరే, మెయిల్ నా స్క్రీన్‌పై ఉంది. ఇప్పుడు నేను ఏం చేయాలి?',
        s4_branch_inspect: 'మంచి ఆలోచన! పంపినవారి అడ్రస్, అర్జెన్సీ, లింక్ URL అన్నీ పరిశీలించాక మీ తుది నిర్ణయం చెప్పండి.',
        s5_sim_website: 'లింక్ ఒక లాగిన్ పేజీని ఓపెన్ చేసింది. ఇది కేవలం శిక్షణ సిమ్యులేషన్ మాత్రమే—అసలు పాస్‌వర్డ్ ఎప్పుడూ ఇవ్వకండి!',
        s6_risky_consequence: 'అయ్యో! డమ్మీ వివరాలు ఇవ్వగానే ఫేక్ పోర్టల్ ఖాతా హ్యాక్ అయిందని అలర్ట్ వచ్చింది! ఫిషింగ్ ఎంత వేగంగా జరుగుతుందో అర్థమైంది.',
        s6_aborted_consequence: 'హమ్మయ్య! లాగిన్ చేయకముందే ఆ ట్యాబ్‌ను క్లోజ్ చేయడం చాలా తెలివైన పని!',
        s6_safe_consequence: 'అధికారిక క్యాంపస్ పోర్టల్‌లో ఇలాంటి మెయిల్ ఏదీ రాలేదని తేలింది! ఇది కచ్చితంగా ఫిషింగ్ ఉచ్చు!',
        s7_investigation: 'సైబర్ ల్యాబ్‌లోకి స్వాగతం! మోసగాళ్లు నిజమైన సంస్థల పేరుతో ఫేక్ మెసేజ్‌లు పంపి లాగిన్ వివరాలను దొంగిలించడాన్ని ఫిషింగ్ అంటారు.',
        s7_investigation_2: 'ఇమెయిల్‌లోని ఎర్ర జెండాలు చూడండి: తెలియని డొమైన్, 2 గంటల అర్జెన్సీ ఒత్తిడి, మరియు నకిలీ లాగిన్ లింక్!',
        s8_protection: 'ఈ 6 సురక్షిత అలవాట్లు గుర్తుంచుకోండి—ఎప్పుడూ లింక్ ద్వారా కాకుండా అధికారిక వెబ్‌సైట్‌ను స్వయంగా ఓపెన్ చేసి తనిఖీ చేయండి.',
        s9_ending: 'శభాష్! ఫిషింగ్ ప్రయత్నాన్ని ఎలా గుర్తించాలో మీరు నేర్చుకున్నారు!'
      },
      choiceLabels: {
        s4_decision: [
          'A. వెంటనే "View Selection" లింక్ ఓపెన్ చేయండి',
          'B. ముందుగా పంపినవారి అడ్రస్, మెసేజ్, లింక్‌ను పరిశీలించండి',
          'C. లింక్ వదిలేసి అధికారిక క్యాంపస్/కంపెనీ వెబ్‌సైట్‌లో స్వయంగా తనిఖీ చేయండి'
        ],
        s4_branch_inspect: [
          'ఇమెయిల్ క్లోజ్ చేసి అధికారిక క్యాంపస్ పోర్టల్‌లో తనిఖీ చేయండి',
          'కుతూహలంతో ఆ లింక్‌ను ఒకసారి చూద్దాం'
        ]
      }
    },
    ep2_smishing: {
      category: 'SMS ఫిషింగ్',
      title: 'అనుమానాస్పద డెలివరీ మెసేజ్',
      setting: 'కళాశాల క్యాంపస్',
      description: 'క్లాస్ తర్వాత క్యాంపస్‌లో ఉన్న అలెక్స్‌కు పార్శిల్ ఆగిపోయిందని ₹15 ఫీజు కట్టమంటూ SMS వస్తుంది.',
      nodeText: {
        intro_scene: 'మార్నింగ్ క్లాస్ తర్వాత క్యాంపస్‌లో నడుస్తున్నాను. గత వారం ఆర్డర్ చేసిన టెక్స్ట్‌బుక్ ఎప్పుడు వస్తుందో!',
        scam_arrives: 'పింగ్! అడ్రస్ పూర్తిగా లేదని నా పార్శిల్ ఆగిపోయిందని ఒక SMS వచ్చింది!',
        inspect_clues: 'ఆగు అలెక్స్! లింక్ నొక్కే ముందు పంపిన నంబర్ మరియు షార్ట్ URL ను జాగ్రత్తగా చూడు.',
        player_decision: 'ఈ SMS లో లింక్ నొక్కి ₹15 ఫీజు కట్టమంటున్నారు. నేనేం చేయాలి?',
        deep_inspect_choice: 'ఇది సాధారణ మొబైల్ నంబర్ నుంచి వచ్చింది, వెబ్‌సైట్ కూడా నకిలీది! సరైన నిర్ణయం తీసుకోండి.',
        risky_consequence: 'బాబోయ్! ₹15 ఫీజు పేరుతో పూర్తి కార్డ్ వివరాలు మరియు OTP అడిగింది—ఇది కచ్చితంగా స్మిషింగ్ ఉచ్చు!',
        safe_consequence: 'అధికారిక షాపింగ్ యాప్‌లో చూస్తే నా పుస్తకం ఎలాంటి ఫీజు లేకుండానే డెలివరీకి వస్తోంది!',
        mentor_investigation: 'SMS ద్వారా మోసపూరిత లింకులు పంపడాన్ని స్మిషింగ్ అంటారు. చిన్న ₹15 ఫీజు ఆశతో కార్డ్ వివరాలు దొంగిలిస్తారు.',
        mentor_protection: 'ఎప్పుడూ SMS లింక్‌లపై కాకుండా అధికారిక షాపింగ్/కొరియర్ యాప్‌లోనే పార్శిల్ స్టేటస్ చూడండి.',
        story_ending: 'స్మిషింగ్‌ను గుర్తించారు! మీ డెలివరీ మరియు కార్డ్ వివరాలు సురక్షితం.'
      }
    },
    ep3_upi_qr: {
      category: 'UPI / QR మోసం',
      title: 'చెల్లింపు గందరగోళం',
      setting: 'స్ట్రీట్ కేఫ్',
      description: 'పాత కాలిక్యులేటర్ అమ్ముతున్న అలెక్స్‌కు కొనుగోలుదారు "డబ్బు పొందడానికి QR స్కాన్ చేసి PIN కొట్టండి" అని అంటాడు.',
      nodeText: {
        intro_scene: 'నా పాత కాలిక్యులేటర్‌ను ₹2,500కి అమ్ముతున్నాను. ఒక కొనుగోలుదారు ఇప్పుడే UPI చేస్తానని మెసేజ్ చేశాడు.',
        scam_arrives: 'కొనుగోలుదారు QR కోడ్ పంపి: "₹2,500 పొందడానికి స్కాన్ చేసి మీ UPI PIN ఎంటర్ చేయండి!" అంటున్నాడు.',
        inspect_clues: 'ఆగు అలెక్స్! డబ్బు స్వీకరించడానికి ఎవరైనా UPI PIN ఎంటర్ చేస్తారా? స్క్రీన్ మీద ఏముందో చూడు!',
        player_decision: '₹2,500 పొందడానికి QR స్కాన్ చేయమని అతను తొందరపెడుతున్నాడు. నేనేం చేయాలి?',
        deep_inspect_choice: 'యాప్‌లో "PAY ₹2,500" అని రాసి ఉంది—Receive అని కాదు! తెలివిగా స్పందించండి.',
        risky_consequence: 'అరెరే! డబ్బు రావడానికి బదులు నా ఖాతా నుంచే ₹2,500 కట్ అయింది! PIN ఎప్పుడూ పంపడానికేనని అర్థమైంది.',
        safe_consequence: 'నేను రిక్వెస్ట్ డిక్లైన్ చేయగానే ఆ ఫేక్ బయర్ చాట్ ఆపేశాడు! నా ₹2,500 సురక్షితం!',
        mentor_investigation: 'డబ్బు పంపడానికి మాత్రమే UPI PIN అవసరం—డబ్బు పొందడానికి ఎప్పుడూ QR స్కాన్ చేయకండి లేదా PIN కొట్టకండి!',
        mentor_protection: 'స్క్రీన్ పై "Pay" ఉందో "Receive" ఉందో ఎల్లప్పుడూ చదవండి. తొందరపెట్టే కాల్స్‌ను నమ్మకండి.',
        story_ending: 'UPI గార్డియన్! మీరు QR చెల్లింపు మోసాన్ని విజయవంతంగా ఆపారు.'
      }
    },
    ep4_social_impersonation: {
      category: 'సోషల్ మీడియా నకిలీ ఖాతా',
      title: 'స్నేహితుడిలా నటించిన మోసగాడు',
      setting: 'అలెక్స్ గది',
      description: 'రోహన్ ఫోటోతో ఉన్న నకిలీ ఖాతా అత్యవసరంగా ₹3,000 పంపమని అలెక్స్‌కు మెసేజ్ చేస్తుంది.',
      nodeText: {
        intro_scene: 'డిన్నర్ తర్వాత గదిలో విశ్రాంతి తీసుకుంటున్నాను. చాట్‌స్పియర్ మెసేజ్‌లు చెక్ చేస్తున్నాను.',
        scam_arrives: 'రోహన్ ఫోటోతో ఉన్న ఖాతా: "బ్రో అర్జెంట్! ఫోన్ మైక్ పనిచేయట్లేదు, వెంటనే ₹3,000 పంపు!" అంటోంది.',
        inspect_clues: 'అలెక్స్—ఆ యూజర్‌నేమ్ హ్యాండిల్‌ను మరియు ఎందుకు కాల్ మాట్లాడలేకపోతున్నాడో గమనించు!',
        player_decision: 'రోహన్ ఫోటో ఉంది కానీ కొత్త హ్యాండిల్ నుంచి డబ్బు అడుగుతున్నాడు. ఏం చేయాలి?',
        deep_inspect_choice: 'ఖాతా నిన్నే క్రియేట్ అయింది మరియు వేరే వ్యక్తి UPI ఇస్తున్నారు! ఇప్పుడు ఏం చేద్దాం?',
        risky_consequence: 'అయ్యో! అసలు రోహన్ ఇంట్లోనే చదువుకుంటున్నాడు—ఎవరో అతని ఫోటోతో ఫేక్ ఖాతా సృష్టించారు!',
        safe_consequence: 'రోహన్ అసలు నంబర్‌కు ఫోన్ చేసి అడిగాను—తను క్షేమంగా ఉన్నాడు, ఆ ఫేక్ ఖాతాను రిపోర్ట్ చేశాడు!',
        mentor_investigation: 'సోషల్ మీడియా ఫోటోలను కాపీ చేసి నకిలీ ఖాతాలతో అత్యవసర డబ్బు అడగడం సాధారణ మోసం.',
        mentor_protection: 'ఎవరైనా స్నేహితులు డబ్బు అడిగితే ముందుగా వారి అసలు ఫోన్ నంబర్‌కు కాల్ చేసి నిర్ధారించుకోండి.',
        story_ending: 'నకిలీ ఖాతాను పట్టుకున్నారు! సహాయం చేసే ముందు ఎప్పుడూ నిర్ధారించుకోండి.'
      }
    }
  };

  // Daily Challenge Pool: Mix of SCAMS and GENUINE messages so players learn balanced judgment!
  const DAILY_CHALLENGES = [
    {
      id: 'dc_1',
      sender: 'library-desk@campus-univ.edu.example',
      enMsg: 'Reminder: Your borrowed textbook "Intro to Networks" is due this Friday. Return at the Main Library desk or renew inside your official Student Portal (no link attached).',
      teMsg: 'గుర్తుచేయుట: మీరు తీసుకున్న "Intro to Networks" పుస్తకం ఈ శుక్రవారం తిరిగి ఇవ్వాలి. మెయిన్ లైబ్రరీలో ఇవ్వండి లేదా అధికారిక స్టూడెంట్ పోర్టల్‌లో రెన్యూ చేయండి (లింక్ లేదు).',
      isScam: false,
      enWhy: 'GENUINE! It comes from the official university domain, gives a calm reminder, asks for NO password/OTP/money, and doesn’t push a suspicious login link.',
      teWhy: 'నిజమైన మెసేజ్! అధికారిక యూనివర్సిటీ డొమైన్ నుంచి వచ్చింది, డబ్బు/OTP/లాగిన్ లింక్ ఏవీ అడగలేదు.'
    },
    {
      id: 'dc_2',
      sender: '+91-90001-77221 (SMS)',
      enMsg: 'URGENT! Your electricity will be cut tonight at 9:30 PM because last bill failed. Call +91-90001-77221 immediately and install QuickPaySupport.',
      teMsg: 'అత్యవసరం! బిల్లు కట్టలేదని ఈ రాత్రి 9:30కి మీ కరెంట్ కట్ అవుతుంది. వెంటనే +91-90001-77221కి కాల్ చేసి QuickPaySupport యాప్ ఇన్‌స్టాల్ చేయండి.',
      isScam: true,
      enWhy: 'SCAM! Threatening same-night disconnection from a random personal number and asking you to install remote support apps is a classic utility scam.',
      teWhy: 'మోసం! రాత్రికే కరెంట్ కట్ అవుతుందని భయపెట్టి, వ్యక్తిగత నంబర్‌కు కాల్ చేసి యాప్ ఇన్‌స్టాల్ చేయమనడం పెద్ద మోసం.'
    },
    {
      id: 'dc_3',
      sender: 'Alert: MyBank-Official (SMS)',
      enMsg: 'Info: ₹350.00 spent on your Debit Card ending 4821 at Campus Bookshop. If not done by you, call the helpline printed on the back of your card.',
      teMsg: 'సమాచారం: మీ 4821 డెబిట్ కార్డ్ పై క్యాంపస్ బుక్‌షాప్‌లో ₹350.00 ఖర్చయింది. మీరు చేయకపోతే కార్డ్ వెనుక ఉన్న హెల్ప్‌లైన్‌కు కాల్ చేయండి.',
      isScam: false,
      enWhy: 'GENUINE! Real bank transaction alerts inform you calmly, contain NO clickable phishing links, never ask for an OTP, and tell you to call the official number on your card.',
      teWhy: 'నిజమైన మెసేజ్! అసలు బ్యాంక్ అలర్ట్‌లో ఫేక్ లింకులు లేదా OTP అడగరు—కార్డ్ వెనుక ఉన్న హెల్ప్‌లైన్‌కు కాల్ చేయమని మాత్రమే చెబుతారు.'
    },
    {
      id: 'dc_4',
      sender: 'prizes@mega-lucky-spin.example.test',
      enMsg: 'CONGRATULATIONS! You won a brand new smartphone in a Lucky Draw you never entered! Pay ₹199 shipping fee via UPI within 20 minutes to claim.',
      teMsg: 'అభినందనలు! మీరు పాల్గొనని లక్కీ డ్రాలో కొత్త స్మార్ట్‌ఫోన్ గెలుచుకున్నారు! 20 నిమిషాల్లో ₹199 షిప్పింగ్ ఫీజు కట్టి పొందండి.',
      isScam: true,
      enWhy: 'SCAM! You cannot win a contest you never entered, and real prizes never ask you to pay upfront shipping fees within a 20-minute countdown.',
      teWhy: 'మోసం! మీరు పాల్గొనని పోటీలో బహుమతి రాదు, పైగా 20 నిమిషాల్లో ₹199 కట్టమనడం స్పష్టమైన మోసం.'
    }
  ];

  let currentLang = 'en';

  return {
    getLang: () => currentLang,
    setLang(lang) {
      currentLang = lang === 'te' ? 'te' : 'en';
      return currentLang;
    },
    toggleLang() {
      currentLang = currentLang === 'en' ? 'te' : 'en';
      return currentLang;
    },
    t(key) {
      return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key;
    },
    hasTeluguEpisode(epId) {
      return !!EPISODE_TE[epId];
    },
    getEpisodeText(epId, field, fallback) {
      if (currentLang === 'te' && EPISODE_TE[epId] && EPISODE_TE[epId][field]) {
        return EPISODE_TE[epId][field];
      }
      return fallback;
    },
    getNodeText(epId, nodeId, fallback) {
      if (currentLang === 'te' && EPISODE_TE[epId] && EPISODE_TE[epId].nodeText && EPISODE_TE[epId].nodeText[nodeId]) {
        return EPISODE_TE[epId].nodeText[nodeId];
      }
      return fallback;
    },
    getChoiceLabel(epId, nodeId, idx, fallback) {
      if (
        currentLang === 'te' &&
        EPISODE_TE[epId] &&
        EPISODE_TE[epId].choiceLabels &&
        EPISODE_TE[epId].choiceLabels[nodeId] &&
        EPISODE_TE[epId].choiceLabels[nodeId][idx]
      ) {
        return EPISODE_TE[epId].choiceLabels[nodeId][idx];
      }
      return fallback;
    },
    getDailyChallenges() {
      return DAILY_CHALLENGES;
    }
  };
})();
