/* ==========================================================================
   SCAMSIM — Scenarios 2 through 12 (Distinct Settings, Narratives & Mechanics)
   ========================================================================== */

(function () {
  // Helper to build a rich multi-scene scenario cleanly without duplicating boilerplate
  function buildScenario(cfg) {
    const devBase = { ...cfg.device, clues: undefined };
    const startId = 'intro_scene';
    const alertId = 'scam_arrives';
    const inspectId = 'inspect_clues';
    const decisionId = 'player_decision';
    const riskyId = 'risky_consequence';
    const inspectNextId = 'deep_inspect_choice';
    const safeId = 'safe_consequence';
    const investId = 'mentor_investigation';
    const protectId = 'mentor_protection';
    const endId = 'story_ending';

    return {
      id: cfg.id,
      number: cfg.number,
      category: cfg.category,
      title: cfg.title,
      setting: cfg.setting,
      bg: cfg.bg,
      badgeId: cfg.badgeId,
      badgeName: cfg.badgeName,
      description: cfg.description,
      startNode: startId,
      clues: cfg.clues,
      nodes: {
        [startId]: {
          sceneLabel: 'Scene 1 • Everyday Moment',
          bg: cfg.bg,
          chars: cfg.introChars || { center: { id: 'alex', state: 'idle' } },
          speaker: cfg.introSpeaker || 'alex',
          text: cfg.introLine,
          next: alertId
        },
        [alertId]: {
          sceneLabel: 'Scene 2 • Suspicious Contact',
          bg: cfg.bg,
          cameraFocus: cfg.cameraFocus || 'phone',
          sfx: cfg.alertSfx || ['vibrate', 'notification'],
          chars: cfg.alertChars || { left: { id: 'alex', state: 'looking_phone' } },
          device: { ...devBase, vibrate: true, inspectMode: false },
          speaker: 'alex',
          text: cfg.alertLine,
          next: inspectId
        },
        [inspectId]: {
          sceneLabel: 'Scene 3 • Inspect the Clues',
          bg: cfg.bg,
          cameraFocus: cfg.cameraFocus || 'phone',
          chars: cfg.inspectChars || {
            left: { id: 'alex', state: 'confused' },
            right: { id: 'maya', state: 'thinking' }
          },
          device: { ...devBase, inspectMode: true },
          showClueTracker: true,
          speaker: cfg.inspectSpeaker || 'maya',
          text: cfg.inspectLine,
          next: decisionId
        },
        [decisionId]: {
          sceneLabel: 'Scene 4 • Your Decision',
          bg: cfg.bg,
          cameraFocus: cfg.cameraFocus || 'phone',
          chars: cfg.inspectChars || {
            left: { id: 'alex', state: 'confused' },
            right: { id: 'maya', state: 'idle' }
          },
          device: { ...devBase, inspectMode: true },
          showClueTracker: true,
          speaker: 'alex',
          text: cfg.decisionPrompt,
          choices: [
            {
              label: cfg.choices.risky.label,
              points: 0,
              path: 'risky',
              next: riskyId
            },
            {
              label: cfg.choices.inspect.label,
              points: 30,
              path: 'inspect',
              next: inspectNextId
            },
            {
              label: cfg.choices.safe.label,
              points: 50,
              path: 'safe',
              next: safeId
            }
          ]
        },
        [inspectNextId]: {
          sceneLabel: 'Scene 4 • Closer Verification',
          bg: cfg.bg,
          cameraFocus: cfg.cameraFocus || 'phone',
          chars: {
            left: { id: 'alex', state: 'surprised' },
            right: { id: 'maya', state: 'talking' }
          },
          device: { ...devBase, inspectMode: true },
          showClueTracker: true,
          speaker: 'maya',
          text: cfg.deepInspectLine,
          choices: [
            {
              label: cfg.choices.safeAfterInspect,
              points: 30,
              path: 'safe',
              next: safeId
            },
            {
              label: cfg.choices.riskyAfterInspect,
              points: 5,
              path: 'risky',
              next: riskyId
            }
          ]
        },
        [riskyId]: {
          sceneLabel: 'Scene 5 • Story Consequence',
          bg: cfg.bg,
          sfx: ['alert'],
          chars: {
            left: { id: 'alex', state: 'shocked' },
            right: { id: 'maya', state: 'surprised' }
          },
          device: {
            type: 'consequence_alert',
            safe: false,
            badge: 'Simulated Trap Triggered',
            title: cfg.riskyOutcome.title,
            message: cfg.riskyOutcome.message,
            detail: cfg.riskyOutcome.detail
          },
          speaker: 'alex',
          text: cfg.riskyOutcome.alexReaction,
          next: investId
        },
        [safeId]: {
          sceneLabel: 'Scene 5 • Safe Outcome',
          bg: cfg.bg,
          sfx: ['success'],
          chars: {
            left: { id: 'alex', state: 'happy' },
            right: { id: 'maya', state: 'happy' }
          },
          device: {
            type: 'consequence_alert',
            safe: true,
            badge: 'Verified & Protected',
            title: cfg.safeOutcome.title,
            message: cfg.safeOutcome.message,
            detail: cfg.safeOutcome.detail
          },
          speaker: 'alex',
          text: cfg.safeOutcome.alexReaction,
          next: investId
        },
        [investId]: {
          sceneLabel: 'Scene 6 • Cyber Investigation',
          bg: 'cyber_room',
          chars: {
            left: { id: 'alex', state: 'idle' },
            center: { id: 'mentor', state: 'pointing' },
            right: { id: 'maya', state: 'idle' }
          },
          device: { ...devBase, spotlightClues: true },
          speaker: 'mentor',
          text: cfg.mentorExplain,
          next: protectId
        },
        [protectId]: {
          sceneLabel: 'Scene 7 • How to Stay Safe',
          bg: 'cyber_room',
          chars: {
            left: { id: 'alex', state: 'happy' },
            center: { id: 'mentor', state: 'explaining' },
            right: { id: 'maya', state: 'happy' }
          },
          device: {
            type: 'protection_card',
            heading: `Protect Yourself: ${cfg.category}`
          },
          protectionTips: cfg.protectionTips,
          speaker: 'mentor',
          text: cfg.mentorProtectSummary,
          next: endId
        },
        [endId]: {
          sceneLabel: 'Scene 8 • Story Complete',
          bg: 'cyber_room',
          sfx: ['success'],
          chars: {
            left: { id: 'alex', state: 'celebrating' },
            center: { id: 'mentor', state: 'happy' },
            right: { id: 'maya', state: 'happy' }
          },
          isEnding: true,
          endingTitle: cfg.endingTitle,
          endingLesson: cfg.endingLesson,
          speaker: 'mentor',
          text: cfg.endingDialogue
        }
      }
    };
  }

  window.ScamScenarios.build = buildScenario;

  const MORE_SCENARIOS = [
    // 2. SMS Phishing — The Suspicious Delivery Message
    buildScenario({
      id: 'ep2_smishing',
      number: 2,
      category: 'SMS Phishing',
      title: 'The Suspicious Delivery Message',
      setting: 'College Campus',
      bg: 'campus',
      badgeId: 'sms_sleuth',
      badgeName: 'Smishing Sleuth',
      description: 'Between lectures on campus, Alex gets an urgent text about a held parcel and a tiny "re-delivery fee" link.',
      introLine: "Heading across campus after morning class! I ordered a textbook last week—wonder when it'll arrive.",
      alertLine: "Ping! A text message just landed claiming my parcel is held at the hub due to an incomplete address.",
      inspectLine: "Hold on, Alex! Look closely at the sender ID and that shortened URL before tapping anything.",
      decisionPrompt: "This SMS wants me to click a link and update my address. What should I do?",
      deepInspectLine: "The sender is a random mobile number and the URL doesn't belong to any courier! Let's decide safely.",
      device: {
        type: 'phone_sms',
        senderLabel: '+91-90000-11223 (Fictional)'
      },
      clues: [
        {
          id: 'sms_sender',
          label: 'Sender Number',
          value: '+91-90000-11223 (Personal Mobile)',
          mono: true,
          flagLabel: 'Unofficial Sender',
          shortWhy: 'Real couriers send alerts from verified business headers, not random mobile numbers.',
          reaction: "Why is a national courier texting from a random 10-digit number?",
          alexState: 'confused'
        },
        {
          id: 'sms_text',
          label: 'SMS Body',
          value: 'Parcel #FX-882 held! Update address & pay ₹15 redelivery fee within 3 hrs or package returns.',
          flagLabel: 'Urgency + Small Fee Bait',
          shortWhy: 'Tiny fee baits trick people into entering full card/UPI details on fake forms.',
          reaction: "A ₹15 fee sounds tiny, which is how scammers lure people into typing payment details!",
          alexState: 'worried'
        },
        {
          id: 'sms_link',
          label: 'Shortened Link',
          value: 'http://parcel-fix.fictional-example.test/pay',
          mono: true,
          flagLabel: 'Lookalike Domain',
          shortWhy: 'Fake domain mimicking a parcel service.',
          reaction: "That URL definitely isn't the official bookstore or courier website!",
          alexState: 'surprised'
        }
      ],
      choices: {
        risky: { label: 'A. Tap the SMS link to quickly pay the ₹15 fee' },
        inspect: { label: 'B. Inspect the sender number and link domain first' },
        safe: { label: 'C. Open the official shopping app directly to check order status' },
        safeAfterInspect: 'Close the SMS and check the order inside the official shopping app',
        riskyAfterInspect: 'Tap the link anyway to see what it asks'
      },
      riskyOutcome: {
        title: 'Simulated Card Harvesting Page Opened',
        message: 'In the simulation, the tiny ₹15 form asked for full card details and an OTP—revealing it was a smishing trap.',
        detail: 'SIMULATED EVENT: No real money moved, but real smishing pages steal card numbers.',
        alexReaction: "Whoa! A ₹15 redelivery form asking for full card details and OTP? That's clearly a trap!"
      },
      safeOutcome: {
        title: 'Official App Shows: Out for Delivery Normally',
        message: 'Alex checked his order inside the official store app—no address issue and zero extra fees existed.',
        detail: 'Status: Safe! Reported the fictional SMS as spam.',
        alexReaction: "My official app says the textbook is already out for delivery with no fee needed!"
      },
      mentorExplain: "SMS phishing—or 'smishing'—uses short urgent texts and tiny fees to rush you into tapping fake links on your phone, where URLs are harder to inspect.",
      mentorProtectSummary: "Always check deliveries inside the official retailer or courier app instead of tapping SMS links.",
      protectionTips: [
        { title: 'Check the official app', desc: 'Track packages inside the store or courier app you ordered from.' },
        { title: 'Distrust random mobile numbers', desc: 'Legitimate couriers rarely ask for fees via personal phone numbers.' },
        { title: 'Beware "tiny fee" hooks', desc: 'Small ₹10–₹25 fees are classic bait to steal card/UPI credentials.' },
        { title: 'Never rush deadlines', desc: 'Artificial 3-hour countdowns are designed to stop you from verifying.' }
      ],
      endingTitle: 'Smishing Spotted! Your Delivery Info Stays Safe.',
      endingLesson: 'Check parcel status inside official apps or websites—never through unexpected SMS links asking for tiny fees.',
      endingDialogue: "Awesome job spotting that smishing attempt on campus!"
    }),

    // 3. UPI / QR Scam — The Payment Confusion
    buildScenario({
      id: 'ep3_upi_qr',
      number: 3,
      category: 'UPI / QR Scam',
      title: 'The Payment Confusion',
      setting: 'Street / Campus Café',
      bg: 'street',
      badgeId: 'upi_guardian',
      badgeName: 'UPI Guardian',
      description: 'Alex tries to sell an old graphing calculator online and meets a buyer who sends a QR code "to receive money".',
      introLine: "Selling my old calculator for ₹2,500 near the street café! An online buyer messaged saying he wants to pay right now.",
      alertLine: "The buyer sent a QR code and a UPI collect request saying: 'Scan and enter your PIN to RECEIVE ₹2,500!'",
      inspectLine: "Wait a second, Alex! Think about how UPI works. Do you ever enter a PIN or scan a QR code to RECEIVE money?",
      decisionPrompt: "The buyer is rushing me on the phone to scan this QR code so I can 'receive' ₹2,500. What should I do?",
      deepInspectLine: "Look at the prompt inside the app: it says 'PAY ₹2,500'—not receive! Let's make the right move.",
      cameraFocus: 'phone',
      device: {
        type: 'phone_upi',
        amount: '₹2,500'
      },
      clues: [
        {
          id: 'upi_action',
          label: 'App Action Label',
          value: 'COLLECT REQUEST: PAY ₹2,500 TO quickcash@fictional-upi.test',
          flagLabel: 'DEBIT Request Disguised as Credit',
          shortWhy: 'The screen says PAY, meaning money leaves YOUR account if you approve it.',
          reaction: "Hold up! It literally says PAY ₹2,500 TO quickcash—not receive!",
          alexState: 'shocked'
        },
        {
          id: 'upi_pin',
          label: 'Caller Instruction',
          value: '"Just scan the QR and enter your 6-digit UPI PIN to claim your ₹2,500 refund/payment."',
          flagLabel: 'PIN Lie',
          shortWhy: 'A UPI PIN is ONLY ever required to send money out, never to receive funds.',
          reaction: "Right! You NEVER need a UPI PIN to receive money into your account!",
          alexState: 'surprised'
        }
      ],
      choices: {
        risky: { label: 'A. Trust the buyer and proceed toward entering the demo UPI PIN' },
        inspect: { label: 'B. Inspect the request wording and UPI handle closely' },
        safe: { label: 'C. Decline the QR/collect request and insist on direct verified transfer' },
        safeAfterInspect: 'Decline the deceptive collect request immediately',
        riskyAfterInspect: 'Proceed anyway because the buyer sounds confident'
      },
      riskyOutcome: {
        title: 'Simulated ₹2,500 Debited Instead of Credited!',
        message: 'Within the story simulation, approving the QR/collect request sent ₹2,500 FROM Alex TO the scammer.',
        detail: 'SIMULATED EVENT: Fictional balance decreased by ₹2,500. Zero real money involved.',
        alexReaction: "Wait—money went OUT instead of coming in?! I see the trick now: UPI PIN always authorizes sending!"
      },
      safeOutcome: {
        title: 'Collect Request Declined — Balance Untouched!',
        message: 'Alex declined the collect request. The fake buyer abruptly ended the chat, proving it was a scam.',
        detail: 'Status: ₹2,500 saved! Scammer handle reported.',
        alexReaction: "He vanished the moment I refused to scan the QR! What a classic trick."
      },
      mentorExplain: "This is one of the most common payment scams: scammers send a 'Pay/Collect' request or QR code and convince victims they must enter a PIN to receive money.",
      mentorProtectSummary: "Remember the golden rule of UPI and digital wallets: receiving money NEVER requires scanning a QR code or entering your PIN.",
      protectionTips: [
        { title: 'PIN = Sending Only', desc: 'You NEVER enter a UPI PIN or password to receive money.' },
        { title: 'Read the screen verb', desc: 'Always check whether the app says "Paying" or "Receiving".' },
        { title: 'Ignore pressured callers', desc: 'Scammers stay on the phone to rush you past reading the warning.' },
        { title: 'Report suspicious VPAs', desc: 'Decline and block unknown collect requests inside your payment app.' }
      ],
      endingTitle: 'UPI Guardian! You Cracked the QR Payment Trap.',
      endingLesson: 'Never scan a QR code, click a collect link, or enter your PIN to receive money. PINs only authorize outgoing payments.',
      endingDialogue: "That golden rule will protect your wallet for life!"
    }),

    // 4. Social Media Impersonation — Someone Pretending to Be a Friend
    buildScenario({
      id: 'ep4_social_impersonation',
      number: 4,
      category: 'Social Media Impersonation',
      title: 'Someone Pretending to Be a Friend',
      setting: "Alex's Bedroom",
      bg: 'bedroom',
      badgeId: 'impostor_buster',
      badgeName: 'Impostor Buster',
      description: 'A familiar profile photo messages Alex on ChatSphere asking for an urgent ₹3,000 transfer—from a slightly altered handle.',
      introLine: "Relaxing in my room after dinner. Let me check my ChatSphere messages.",
      alertLine: "Oh! A message from 'Rohan' saying he's stranded without cash and needs ₹3,000 urgently via an unknown wallet!",
      inspectLine: "Wait, Alex—check the username handle and why he can't accept a call. Could someone have cloned his profile?",
      decisionPrompt: "This account has Rohan's profile photo and wants emergency money. What should I do?",
      deepInspectLine: "The handle has an extra underscore and was created yesterday! Let's decide how to handle this.",
      cameraFocus: 'phone',
      device: {
        type: 'phone_social',
        handle: '@rohan_k_99_help'
      },
      clues: [
        {
          id: 'soc_handle',
          label: 'Account Handle',
          value: '@rohan_k_99_help (Joined: Yesterday • 12 followers)',
          mono: true,
          flagLabel: 'Cloned Account',
          shortWhy: 'Real friend uses @rohan.k99; scammers copy photos onto fresh lookalike accounts.',
          reaction: "Wait... Rohan's real handle doesn't have '_help', and this account only has 12 followers!",
          alexState: 'surprised'
        },
        {
          id: 'soc_excuse',
          label: 'Chat Message',
          value: '"Hey bro urgent!! Phone mic broken so cant call, send ₹3000 to my cousin ID right now pls, pay back tmrw!"',
          flagLabel: 'No-Call Excuse + Third-Party Account',
          shortWhy: 'Scammers invent excuses to avoid voice/video verification and route money elsewhere.',
          reaction: "Conveniently 'broken mic' AND asking to pay a random third-party ID? Super suspicious!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Send the money quickly to help a friend in trouble' },
        inspect: { label: 'B. Inspect the profile handle, join date, and message clues' },
        safe: { label: 'C. Call Rohan on his real saved phone number to verify directly' },
        safeAfterInspect: 'Call Rohan directly on his real saved number and report the clone',
        riskyAfterInspect: 'Send a smaller amount just in case it is real'
      },
      riskyOutcome: {
        title: 'Simulated Money Sent to an Impostor!',
        message: 'In the simulation, the real Rohan was actually studying at home—an impersonator pocketed the transfer.',
        detail: 'SIMULATED EVENT: Real friend confirmed his photos were stolen to create a clone account.',
        alexReaction: "Wait—Rohan wasn't even stranded?! Someone just copied his profile picture!"
      },
      safeOutcome: {
        title: 'Real Rohan Confirmed: "Not Me — Account Cloned!"',
        message: 'Alex called Rohan on his saved number. Rohan was safe at home and thanked Alex for alerting him to report the fake account.',
        detail: 'Status: Money safe, and friend warned!',
        alexReaction: "Just spoke to the real Rohan—he's totally fine and had no idea someone cloned his profile!"
      },
      mentorExplain: "Impersonation scams borrow a friend's public name and photo—or hijack an account—and rely on urgency plus excuses like 'broken mic' to stop you from calling.",
      mentorProtectSummary: "Always verify emergency money requests through a second channel, like calling your friend's real saved phone number.",
      protectionTips: [
        { title: 'Check the exact handle', desc: 'Look for subtle underscores, extra letters, or brand-new accounts.' },
        { title: 'Verify out-of-band', desc: 'Call the friend on their saved phone number before sending a rupee.' },
        { title: 'Question "no-call" excuses', desc: 'Broken mics and stranger payment IDs are major red flags.' },
        { title: 'Lock down privacy', desc: 'Set friend lists and profile photos to friends-only where possible.' }
      ],
      endingTitle: 'Impostor Busted! You Verified Before Helping.',
      endingLesson: 'Photos and names are easy to copy. Verify urgent money requests from friends by calling their real saved number.',
      endingDialogue: "Protecting your friends starts with one quick verification call!"
    }),

    // 5. Voice Call Scam — The Fake Bank Representative
    buildScenario({
      id: 'ep5_vishing',
      number: 5,
      category: 'Voice Call Scam',
      title: 'The Fake Bank Representative',
      setting: 'Living Room',
      bg: 'living_room',
      badgeId: 'vishing_defender',
      badgeName: 'Vishing Defender',
      description: 'While relaxing in the living room, Alex receives a panicked call from someone claiming his bank card is blocked unless he shares an OTP.',
      introLine: "Quiet afternoon in the living room. Nothing beats finishing assignments early.",
      alertSfx: ['vibrate', 'alert'],
      alertLine: "Whoa, an incoming call! The caller sounds super formal and says my bank account will be frozen in 10 minutes!",
      inspectLine: "Pause, Alex! Listen to what the caller is asking for—a bank never asks for your OTP or PIN over the phone.",
      decisionPrompt: "The caller says: 'Read me the 6-digit OTP we just triggered so I can unblock your card.' What do I do?",
      deepInspectLine: "Look at those red flags: a personal mobile number, panic tactics, and demanding an OTP! Ready to respond?",
      cameraFocus: 'phone',
      device: {
        type: 'phone_call',
        callerIcon: '🏦',
        callerName: 'Bank Fraud Dept (Claimed)',
        callerNumber: '+91-88000-00404 (Fictional)'
      },
      clues: [
        {
          id: 'call_id',
          label: 'Caller Number',
          value: '+91-88000-00404 (Unverified Mobile)',
          mono: true,
          flagLabel: 'Not Official Bank Helpline',
          shortWhy: 'Real banks do not call from random mobile numbers demanding secret codes.',
          reaction: "Why is the 'Bank Fraud Department' calling from a random mobile number?",
          alexState: 'confused'
        },
        {
          id: 'call_otp',
          label: 'Caller Demand',
          value: '"Your card will be permanently blocked in 10 minutes. Share the 6-digit OTP now to cancel the block."',
          flagLabel: 'OTP Theft + Panic Pressure',
          shortWhy: 'The OTP is actually authorizing a transaction by the scammer—never share OTPs!',
          reaction: "Wait—an OTP is the final lock on my account! Why would a real bank employee ever ask for it?!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Read out a simulated OTP to avoid getting the card blocked' },
        inspect: { label: 'B. Inspect the caller ID and OTP demand carefully' },
        safe: { label: 'C. Hang up immediately and call the official number printed on the back of the bank card' },
        safeAfterInspect: 'Hang up and call the official helpline on the back of the card',
        riskyAfterInspect: 'Stay on the line and read the code just in case'
      },
      riskyOutcome: {
        title: 'Simulated Unauthorized Debit Triggered!',
        message: 'Within the story simulation, the OTP was actually for a withdrawal the caller initiated—not for unblocking a card.',
        detail: 'SIMULATED EVENT: Fictional account alerted for unauthorized transfer.',
        alexReaction: "Yikes! That OTP wasn't to unblock anything—it was to approve their transaction!"
      },
      safeOutcome: {
        title: 'Official Bank Helpline: "Your Account Is Safe"',
        message: 'Alex hung up and dialed the number printed on the back of his card. The real bank confirmed no block existed.',
        detail: 'Status: Account secure! Reported the fictional scam number.',
        alexReaction: "Thank goodness I hung up and called the real helpline on my card!"
      },
      mentorExplain: "Voice phishing ('vishing') uses authority and fear—like fake bank freezes or police threats—to pressure you into reading OTPs, PINs, or CVVs aloud.",
      mentorProtectSummary: "No real bank, government agency, or support agent will ever ask you for an OTP, PIN, or password.",
      protectionTips: [
        { title: 'Never share OTPs or PINs', desc: 'Even if the caller knows your name or last 4 digits, keep OTPs secret.' },
        { title: 'Hang up and call back', desc: 'Use ONLY the official number on your physical card or bank app.' },
        { title: 'Spot fear tactics', desc: '"Account frozen in 10 minutes" is engineered to stop critical thinking.' },
        { title: 'Check caller ID skeptically', desc: 'Caller IDs can be spoofed; independent callback is the safest test.' }
      ],
      endingTitle: 'Vishing Defeated! You Kept Your OTP Secret.',
      endingLesson: 'Banks never ask for OTPs, PINs, or passwords over the phone. Hang up and call the official number on your card.',
      endingDialogue: "Keeping calm under pressure is your best superpower!"
    }),

    // 6. Fake Job Scam — The Registration Fee
    buildScenario({
      id: 'ep6_fake_job',
      number: 6,
      category: 'Fake Job Scam',
      title: 'The Registration Fee',
      setting: "Alex's Bedroom",
      bg: 'bedroom',
      badgeId: 'career_shield',
      badgeName: 'Career Shield',
      description: 'Alex sees an online portal offering a high-paying remote student job with zero interview—just a "refundable laptop security deposit".',
      introLine: "Browsing part-time remote roles on my laptop to earn extra pocket money this semester.",
      alertLine: "Whoa! This portal says I'm 'Pre-Selected for ₹45,000/month part-time data entry'—no interview needed!",
      inspectLine: "Hold on, Alex! Zero interview AND they want an upfront 'registration/security fee'? Let's inspect the page.",
      decisionPrompt: "The portal asks for a ₹999 'refundable registration fee' before sending an offer letter. What should I do?",
      deepInspectLine: "Look closely: unrealistic pay, no interview, and a non-corporate payment link. Ready to choose?",
      cameraFocus: 'none',
      device: {
        type: 'laptop_portal',
        windowTitle: 'Fictional Job Portal — Simulation',
        url: 'https://fast-hiring-portal.fictional-example.test',
        pageTitle: 'Remote Student Role — Instant Selection!'
      },
      clues: [
        {
          id: 'job_pay',
          label: 'Offer Claims',
          value: '₹45,000/month for 1 hour/day • Zero interview required • Instant joining!',
          flagLabel: 'Unrealistic Pay + No Interview',
          shortWhy: 'Legitimate employers evaluate candidates and do not offer huge pay for minimal work with zero screening.',
          reaction: "₹45k a month for one hour a day with NO interview? Sounds way too good to be true.",
          alexState: 'confused'
        },
        {
          id: 'job_fee',
          label: 'Payment Requirement',
          value: 'Pay ₹999 "Refundable ID & Laptop Deposit" to unlock your official offer letter.',
          flagLabel: 'Upfront Job Fee',
          shortWhy: 'Real employers pay YOU—they never charge registration fees or deposits before hiring.',
          reaction: "Asking job seekers to pay money upfront is a classic fake job scam!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Pay the ₹999 "refundable deposit" so I don\'t miss the job' },
        inspect: { label: 'B. Inspect the job offer terms and fee demand closely' },
        safe: { label: 'C. Walk away and verify employers only via trusted career portals' },
        safeAfterInspect: 'Close the portal—real jobs never charge registration fees',
        riskyAfterInspect: 'Submit the deposit anyway hoping it gets refunded'
      },
      riskyOutcome: {
        title: 'Simulated Deposit Lost & Fake Portal Disappeared!',
        message: 'In the simulation, once the registration fee was paid, the portal demanded another ₹2,500 "training fee" and stopped replying.',
        detail: 'SIMULATED EVENT: Fake recruiters invent endless fees and never provide a job.',
        alexReaction: "Ugh, right after paying one fee they asked for another! Real companies never charge to hire you."
      },
      safeOutcome: {
        title: 'Fake Job Dodged!',
        message: 'Alex closed the shady portal and stuck to verified campus placement and reputable job boards.',
        detail: 'Status: Wallet intact and personal documents protected.',
        alexReaction: "Glad I didn't fall for that—jobs are supposed to pay me, not the other way around!"
      },
      mentorExplain: "Fake job scams target students and job seekers with sky-high pay, zero interviews, and 'refundable' registration, training, or equipment fees.",
      mentorProtectSummary: "If a job asks you to pay money upfront—or share bank logins—walk away immediately.",
      protectionTips: [
        { title: 'Never pay to get hired', desc: 'Legitimate employers never ask for registration, ID, or kit fees.' },
        { title: 'Expect real interviews', desc: 'Instant selection with no interview is a major warning sign.' },
        { title: 'Research the company', desc: 'Check official company career pages and trusted university portals.' },
        { title: 'Protect identity docs', desc: 'Don’t upload Aadhaar/PAN/passport scans to unverified job links.' }
      ],
      endingTitle: 'Career Shield Earned! You Avoided the Fake Job Trap.',
      endingLesson: 'Real employers never charge registration fees or deposits to offer you a job. Always verify openings on official company websites.',
      endingDialogue: "Smart job hunting keeps both your money and identity safe!"
    }),

    // 7. Delivery Scam — The Unexpected Package
    buildScenario({
      id: 'ep7_delivery_scam',
      number: 7,
      category: 'Delivery Scam',
      title: 'The Unexpected Package',
      setting: 'Living Room',
      bg: 'living_room',
      badgeId: 'parcel_pro',
      badgeName: 'Parcel Pro',
      description: 'At home, Alex gets a message claiming a surprise Cash-on-Delivery / customs package is waiting—for something nobody in the house ordered.',
      introLine: "Helping tidy up the living room this weekend. Nobody mentioned expecting any deliveries today.",
      alertLine: "Buzz! A message claims a 'Surprise Prize / COD Parcel' needs a ₹499 customs clearance link clicked right now!",
      inspectLine: "Wait a second, Alex! Nobody ordered a package, and they're asking for a customs/COD payment via an odd link.",
      decisionPrompt: "This delivery alert claims a package is waiting if I pay ₹499 online. What should I do?",
      deepInspectLine: "Unordered parcel + generic tracking ID + external payment link. Let's make the smart call!",
      cameraFocus: 'phone',
      device: {
        type: 'phone_sms',
        senderLabel: 'Global-Drop Alert (Fictional)'
      },
      clues: [
        {
          id: 'del_order',
          label: 'Order Context',
          value: 'Tracking #UNKNWN-77: Surprise Electronics Parcel — Pay ₹499 clearance now!',
          flagLabel: 'Unordered Package Bait',
          shortWhy: 'Scammers exploit curiosity about "mystery" or "prize" parcels you never ordered.',
          reaction: "Nobody in my family ordered electronics, and there's no store name anywhere!",
          alexState: 'confused'
        },
        {
          id: 'del_url',
          label: 'Clearance Link',
          value: 'http://customs-pay.fictional-example.test/cod',
          mono: true,
          flagLabel: 'Fake Payment Portal',
          shortWhy: 'Real customs or couriers don’t collect random fees through suspicious third-party links.',
          reaction: "That URL looks totally fake—not an official postal or courier site.",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Pay ₹499 out of curiosity to claim the mystery parcel' },
        inspect: { label: 'B. Inspect the tracking details and clearance URL first' },
        safe: { label: 'C. Verify with family members and ignore/report the unordered parcel alert' },
        safeAfterInspect: 'Confirm nobody ordered anything and delete/report the alert',
        riskyAfterInspect: 'Open the link just to see what is inside the parcel'
      },
      riskyOutcome: {
        title: 'Simulated Payment Lost on Empty / Fake Delivery!',
        message: 'In the simulation, paying for an unordered COD/customs link led to lost money—either fake charges or an empty box scam.',
        detail: 'SIMULATED EVENT: Fictional ₹499 lost to non-existent shipment.',
        alexReaction: "Lesson learned: curiosity about a mystery parcel is exactly what scammers count on!"
      },
      safeOutcome: {
        title: 'Family Confirmed: Nothing Ordered — Scam Blocked!',
        message: 'Alex checked with everyone at home and ignored the fake clearance link.',
        detail: 'Status: Safe! Reported the deceptive delivery alert.',
        alexReaction: "Nobody ordered anything—good thing I didn't pay for a fake mystery box!"
      },
      mentorExplain: "Delivery scams play on curiosity and excitement—claiming an unclaimed gift, surprise parcel, or urgent customs fee for something you never bought.",
      mentorProtectSummary: "If you didn't order it and no one in your household expects it, never pay or share details to 'claim' a package.",
      protectionTips: [
        { title: 'Confirm with household', desc: 'Ask family or roommates before paying for any surprise delivery.' },
        { title: 'Never pay mystery COD links', desc: 'Legitimate customs fees are handled through official postal/courier channels.' },
        { title: 'Verify tracking officially', desc: 'Type the courier’s real website yourself rather than clicking message links.' }
      ],
      endingTitle: 'Parcel Pro! You Didn’t Fall for the Mystery Box.',
      endingLesson: 'Never pay clearance fees or click links for unexpected packages you never ordered.',
      endingDialogue: "Curiosity won't catch you off guard again!"
    }),

    // 8. AI Voice Impersonation — Is That Really Your Friend?
    buildScenario({
      id: 'ep8_ai_voice',
      number: 8,
      category: 'AI Voice Impersonation',
      title: 'Is That Really Your Friend?',
      setting: 'College Campus',
      bg: 'campus',
      badgeId: 'voice_skeptic',
      badgeName: 'Voice Skeptic',
      description: 'Alex gets a frantic voice call that sounds remarkably like Maya—claiming her phone died and she needs urgent UPI cash from a stranger’s number.',
      introLine: "Walking near the campus library. Wait—didn't I just see Maya head toward the science block five minutes ago?",
      alertSfx: ['vibrate', 'alert'],
      alertLine: "Whoa! A call from an unknown number—and the voice sounds JUST like Maya saying she's stuck at the bus stand and needs ₹4,000!",
      inspectLine: "Wait... if Maya is right here on campus, why does a cloned voice on an unknown number want money sent to a stranger?",
      decisionPrompt: "The voice sounds eerily like Maya, begging me to send ₹4,000 immediately. What should I do?",
      deepInspectLine: "AI voice cloning only needs a few seconds of social media audio! Look at the robotic pauses and refusal to video call.",
      cameraFocus: 'phone',
      device: {
        type: 'phone_call',
        callerIcon: '🎙️',
        callerName: 'Unknown Number (Sounds like Maya!)',
        callerNumber: '+91-70000-99111 (Fictional)'
      },
      clues: [
        {
          id: 'ai_voice_quality',
          label: 'Audio Clues',
          value: '"Alex... please send ₹4,000 now... [flat robotic cadence] ...cannot turn on camera."',
          flagLabel: 'Possible AI Voice Clone',
          shortWhy: 'Short, urgent clips with unnatural pauses and refusal to video-verify can indicate AI voice cloning.',
          reaction: "Wait—her tone sounded oddly flat when she repeated the amount, and she refused a quick video check!",
          alexState: 'surprised'
        },
        {
          id: 'ai_dest',
          label: 'Payment Destination',
          value: 'Send to unknown UPI ID: helper99@fictional-upi.test (not Maya’s account)',
          mono: true,
          flagLabel: 'Unknown Recipient',
          shortWhy: 'Scammers route funds to mule accounts unrelated to your real friend.',
          reaction: "Why would Maya ask me to pay 'helper99' instead of her own verified number?",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Trust the familiar-sounding voice and send the money right away' },
        inspect: { label: 'B. Inspect the call behavior and ask a verification question' },
        safe: { label: 'C. Hang up, call Maya’s real saved number, or ask a personal code question' },
        safeAfterInspect: 'Hang up and call Maya’s real number (or check campus in person)',
        riskyAfterInspect: 'Send half the money because the voice sounded so real'
      },
      riskyOutcome: {
        title: 'Simulated AI Voice Clone Scam Succeeded!',
        message: 'In the simulation, Maya walked up right behind Alex—completely fine! A scammer had cloned 5 seconds of her public video reel.',
        detail: 'SIMULATED EVENT: AI voice synthesis fooled the caller check.',
        alexReaction: "WAIT—Maya, you're right here?! That voice on the phone sounded identical to you!"
      },
      safeOutcome: {
        title: 'Real Maya Answered Her Saved Number: "I\'m Right at the Library!"',
        message: 'Alex hung up and called Maya’s real saved contact. Maya confirmed she never called and was safe on campus.',
        detail: 'Status: AI voice clone neutralized by second-channel verification!',
        alexReaction: "That was creepy—it sounded just like you, Maya, until I called your real number!"
      },
      mentorExplain: "With modern AI tools, scammers can clone someone's voice from short public videos or voicemails and stage fake emergencies from unknown numbers.",
      mentorProtectSummary: "Never rely on voice familiarity alone during an urgent money request—verify by calling their real number or using a family/friend safe word.",
      protectionTips: [
        { title: 'Create a family safe word', desc: 'Agree on a private verification question only real loved ones know.' },
        { title: 'Call the saved contact', desc: 'Hang up on unknown numbers and dial the person’s real saved number.' },
        { title: 'Watch for video refusal', desc: 'Voice clones break down when asked to switch to live video or answer unexpected questions.' },
        { title: 'Limit public audio clips', desc: 'Keep personal social videos private where possible.' }
      ],
      endingTitle: 'Voice Skeptic! You Outsmarted an AI Voice Clone.',
      endingLesson: 'A familiar voice is no longer proof on its own. Always hang up and verify urgent requests via a saved contact or personal safe word.',
      endingDialogue: "Critical thinking beats even high-tech impersonation!"
    }),

    // 9. Online Shopping Scam — The Too-Good-To-Be-True Deal
    buildScenario({
      id: 'ep9_shopping_scam',
      number: 9,
      category: 'Online Shopping Scam',
      title: 'The Too-Good-To-Be-True Deal',
      setting: 'Shopping Street',
      bg: 'street',
      badgeId: 'smart_shopper',
      badgeName: 'Smart Shopper',
      description: 'While window-shopping near Tech Mart, Alex sees a social ad offering flagship noise-canceling headphones at 88% off—prepaid only.',
      introLine: "Checking out headphones near Tech Mart! They're usually ₹18,000, which is way out of my student budget.",
      alertLine: "Whoa, an ad just popped up on my browser: 'FLASH SALE! Same headphones for ₹1,999 — Only 2 left!'",
      inspectLine: "88% off a brand-new flagship product, prepaid-only, and zero real reviews? Let's inspect this storefront carefully!",
      decisionPrompt: "The countdown timer is ticking down from 3 minutes. What should I do?",
      deepInspectLine: "Look at the contact page and payment options: no Cash on Delivery, fake countdown, and a newly registered domain.",
      cameraFocus: 'none',
      device: {
        type: 'laptop_portal',
        windowTitle: 'MegaDealz Flash Store (Fictional)',
        url: 'https://megadealz-88off.fictional-example.test',
        pageTitle: '🔥 88% OFF Pro Headphones — ₹1,999 ONLY! (02:41 left)'
      },
      clues: [
        {
          id: 'shop_price',
          label: 'Unrealistic Discount',
          value: '₹18,000 Headphones for ₹1,999 — Countdown: 02:41 remaining!',
          flagLabel: 'Too-Good-To-Be-True + Fake Timer',
          shortWhy: 'Massive unrealistic discounts paired with urgent timers pressure impulse buys.',
          reaction: "88% off a flagship model with a frantic countdown timer? Classic pressure tactic!",
          alexState: 'confused'
        },
        {
          id: 'shop_policy',
          label: 'Checkout & Seller Info',
          value: 'Prepaid UPI Only (No COD, No Returns) • Contact: support@free-mail.fictional.test',
          flagLabel: 'No Buyer Protection',
          shortWhy: 'Scam stores block COD, hide physical addresses, and use free/throwaway emails.',
          reaction: "No physical address, no returns, and prepaid-only? Zero buyer protection!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Buy immediately before the 2-minute timer hits zero' },
        inspect: { label: 'B. Inspect the URL, seller info, and return policy first' },
        safe: { label: 'C. Close the ad and check prices on authorized retailers' },
        safeAfterInspect: 'Close the shady site and shop only at verified retailers',
        riskyAfterInspect: 'Take the gamble since it is only ₹1,999'
      },
      riskyOutcome: {
        title: 'Simulated Order Vanished — Storefront Offline!',
        message: 'In the simulation, after prepaid checkout, the website disappeared and shipped nothing (or cheap plastic knockoffs).',
        detail: 'SIMULATED EVENT: No customer support or refund path existed.',
        alexReaction: "Poof—the entire store page vanished right after checkout! 'Too good to be true' really is a warning."
      },
      safeOutcome: {
        title: 'Verified Retailer Saved You From a Counterfeit Trap!',
        message: 'Alex skipped the fake flash sale and waited for a legitimate student discount at a verified store.',
        detail: 'Status: ₹1,999 saved from a scam storefront!',
        alexReaction: "Whew! Real deals don't hide their address and panic you with fake 2-minute timers."
      },
      mentorExplain: "Fake e-commerce sites use stolen product photos, 80–90% discounts, and ticking timers to harvest prepaid payments or card numbers.",
      mentorProtectSummary: "Check domain age, independent reviews, real contact addresses, and secure payment protection before buying online.",
      protectionTips: [
        { title: 'Compare realistic prices', desc: 'If a brand-new gadget is 80%+ below market price, treat it as a red flag.' },
        { title: 'Verify seller reputation', desc: 'Look for independent reviews outside the store’s own website.' },
        { title: 'Use protected payment methods', desc: 'Avoid irreversible transfers to unknown prepaid-only sites.' }
      ],
      endingTitle: 'Smart Shopper! You Spotted the Fake Flash Sale.',
      endingLesson: 'Fake countdowns and 85%+ discounts on prepaid-only websites are hallmark signs of online shopping scams.',
      endingDialogue: "Your bargain-hunting radar is officially upgraded!"
    }),

    // 10. Fake Course Scam — The Guaranteed Certificate
    buildScenario({
      id: 'ep10_fake_course',
      number: 10,
      category: 'Fake Course Scam',
      title: 'The Guaranteed Certificate',
      setting: 'College Campus',
      bg: 'campus',
      badgeId: 'skill_checker',
      badgeName: 'Credential Checker',
      description: 'Alex spots a flashy campus flyer/ad promising a "100% Guaranteed Tech Job Certificate in 3 Days" if students pay right away.',
      introLine: "Studying on campus—everyone is talking about building skills and certificates for placements.",
      alertLine: "Look at this browser promo: 'Get an Industry-Verified AI Certificate + 100% Job Guarantee in just 3 days for ₹1,500!'",
      inspectLine: "Hold on, Alex! Nobody can honestly promise a 100% job guarantee in 3 days. Let's inspect the fine print!",
      decisionPrompt: "They say seats close in 15 minutes and demand instant payment. What should I do?",
      deepInspectLine: "Look at the fake logos and missing curriculum/accreditation details. What's the smart move?",
      cameraFocus: 'none',
      device: {
        type: 'laptop_portal',
        windowTitle: 'InstantCert Academy (Fictional)',
        url: 'https://instant-job-cert.fictional-example.test',
        pageTitle: '🎓 3-Day Certificate = 100% Guaranteed Tech Job!'
      },
      clues: [
        {
          id: 'course_promise',
          label: 'Guarantee Claim',
          value: '"100% Job Placement Guarantee in 3 Days — Zero Studying Needed!"',
          flagLabel: 'Impossible Guarantee',
          shortWhy: 'No legitimate course can guarantee a job in 3 days with zero skill assessment.',
          reaction: "A 100% job guarantee in 3 days with no studying? Real employers hire for real skills, not magic certificates.",
          alexState: 'confused'
        },
        {
          id: 'course_accred',
          label: 'Accreditation & Refund',
          value: 'Fake partner badges • No syllabus shown • "No refunds after instant UPI transfer"',
          flagLabel: 'Unverified Credentials',
          shortWhy: 'Scam courses slap unauthorized logos on pages with no verifiable instructors or syllabus.',
          reaction: "There isn't even a syllabus or real instructor name listed!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Pay ₹1,500 now so I can put the certificate on my resume' },
        inspect: { label: 'B. Inspect the syllabus, accreditation, and guarantee claims' },
        safe: { label: 'C. Skip it and stick to recognized university or verified learning platforms' },
        safeAfterInspect: 'Close the promo and invest time in real verified courses',
        riskyAfterInspect: 'Buy it anyway just to have an extra PDF certificate'
      },
      riskyOutcome: {
        title: 'Simulated Worthless PDF & Zero Job Support!',
        message: 'In the simulation, the course sent a broken 10-minute video and an unrecognized PDF certificate that recruiters ignore.',
        detail: 'SIMULATED EVENT: ₹1,500 wasted on a non-accredited certificate mill.',
        alexReaction: "Recruiters see right through fake 3-day certificates—that was a total waste!"
      },
      safeOutcome: {
        title: 'Focused on Real Skills & Trusted Platforms!',
        message: 'Alex checked with his campus department and enrolled in a legitimate, well-reviewed course instead.',
        detail: 'Status: Saved ₹1,500 and built genuine portfolio skills!',
        alexReaction: "Real learning takes real projects—glad I checked before paying!"
      },
      mentorExplain: "Fake course scams exploit placement anxiety by selling worthless 'guaranteed job' certificates with borrowed logos and countdown pressure.",
      mentorProtectSummary: "Verify instructors, syllabi, and real employer recognition before paying for any online course or bootcamp.",
      protectionTips: [
        { title: 'Distrust "100% job guarantees"', desc: 'Skill growth takes practice; instant guarantees are a classic red flag.' },
        { title: 'Verify accreditation', desc: 'Check if partner universities or companies actually list the program.' },
        { title: 'Review the syllabus', desc: 'Legitimate courses publish clear modules, instructors, and refund terms.' }
      ],
      endingTitle: 'Credential Checker! You Chose Real Skills Over Fake Promises.',
      endingLesson: 'Beware courses promising instant jobs or degrees in days without real coursework. Verify accreditation and instructors first.',
      endingDialogue: "Your future resume will thank you!"
    }),

    // 11. Investment Scam — The Unrealistic Returns
    buildScenario({
      id: 'ep11_investment_scam',
      number: 11,
      category: 'Investment Scam',
      title: 'The Unrealistic Returns',
      setting: "Alex's Bedroom",
      bg: 'bedroom',
      badgeId: 'risk_analyst',
      badgeName: 'Risk Analyst',
      description: 'Alex gets invited to a "VIP Trading Group" promising 40% guaranteed weekly profits with zero risk.',
      introLine: "Checking my messages at my desk. Trying to learn how student savings and basic investing actually work.",
      alertLine: "Whoa! Someone added me to a chat group posting screenshots of luxury cars and '40% GUARANTEED weekly returns!'",
      inspectLine: "40% guaranteed every week with zero risk?! Even top global investors don't get guaranteed returns like that. Let's inspect!",
      decisionPrompt: "The group admin DMs me: 'Start with ₹5,000 today and withdraw ₹7,000 next Friday!' What should I do?",
      deepInspectLine: "Look at the classic Ponzi/pig-butchering clues: guaranteed high returns, private chat recruitment, and fake profit screenshots.",
      cameraFocus: 'phone',
      device: {
        type: 'phone_social',
        handle: '@vip_wealth_mentor_sim'
      },
      clues: [
        {
          id: 'inv_returns',
          label: 'Profit Promise',
          value: '"40% GUARANTEED return every 7 days • Zero risk • Secret AI bot!"',
          flagLabel: 'Impossible Guaranteed Returns',
          shortWhy: 'All real investments carry risk; guaranteed huge weekly returns are mathematically unsustainable.',
          reaction: "40% guaranteed every week?! That would double money every two weeks—completely impossible!",
          alexState: 'surprised'
        },
        {
          id: 'inv_platform',
          label: 'Deposit Method',
          value: 'Transfer to private wallet / unverified app instead of a regulated broker.',
          flagLabel: 'Unregulated Platform',
          shortWhy: 'Fake investment dashboards show fake "profits" to lure bigger deposits, then block withdrawals.',
          reaction: "They aren't even registered with financial regulators—just a private transfer!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Deposit ₹5,000 to test the "40% weekly return" promise' },
        inspect: { label: 'B. Inspect the return claims and regulatory status first' },
        safe: { label: 'C. Leave and report the group, and learn only through regulated institutions' },
        safeAfterInspect: 'Exit and report the VIP group immediately',
        riskyAfterInspect: 'Invest a little anyway to see if the dashboard grows'
      },
      riskyOutcome: {
        title: 'Simulated Withdrawal Blocked — "Tax Fee" Demanded!',
        message: 'In the simulation, the fake dashboard showed "₹9,000 profit", but demanded ₹3,000 extra in "withdrawal taxes" and locked the funds.',
        detail: 'SIMULATED EVENT: Classic fake-profit dashboard trap.',
        alexReaction: "The profit numbers on their screen were totally fake—they just kept demanding more deposits to 'unlock' withdrawals!"
      },
      safeOutcome: {
        title: 'Left the Fake VIP Group — Savings Protected!',
        message: 'Alex exited and reported the group, avoiding both financial loss and fake investment apps.',
        detail: 'Status: Savings safe! Learned to verify financial regulators.',
        alexReaction: "If someone really had a 40%-per-week money machine, they wouldn't be spamming strangers in group chats!"
      },
      mentorExplain: "Investment scams hook people with 'guaranteed' high returns, flashy lifestyle photos, and rigged apps that display imaginary profits until you try to withdraw.",
      mentorProtectSummary: "Real investing involves risk and regulated platforms—never trust guaranteed-profit groups on messaging apps.",
      protectionTips: [
        { title: 'No return is guaranteed', desc: 'High guaranteed returns with "zero risk" always signal a scam.' },
        { title: 'Check official regulators', desc: 'Verify brokers with national financial regulators before investing.' },
        { title: 'Beware withdrawal fees', desc: 'Legitimate platforms don’t hold your money hostage for extra "tax deposits".' }
      ],
      endingTitle: 'Risk Analyst! You Saw Through the Fake Profit Trap.',
      endingLesson: 'Guaranteed huge weekly returns in chat groups are always fake. Use only regulated financial platforms.',
      endingDialogue: "Healthy skepticism is the smartest investment you can make!"
    }),

    // 12. Technical Support Scam — The Fake Support Alert
    buildScenario({
      id: 'ep12_tech_support',
      number: 12,
      category: 'Technical Support Scam',
      title: 'The Fake Support Alert',
      setting: "Alex's Bedroom",
      bg: 'bedroom',
      badgeId: 'tech_guardian',
      badgeName: 'Tech Guardian',
      description: 'While researching on his laptop, a loud full-screen browser popup claims Alex’s computer has 14 viruses and urges him to call "Tech Support" and install remote access.',
      introLine: "Looking up reference notes on my laptop for tomorrow's lab.",
      alertSfx: ['alert'],
      alertLine: "WHOA! A red popup just filled my browser saying 'CRITICAL VIRUS ALERT — CALL SUPPORT +91-1800-000-999 IMMEDIATELY!'",
      inspectLine: "Don't panic, Alex! Notice that this alert is inside a browser tab—not your operating system's real security settings!",
      decisionPrompt: "The popup says my files will be wiped in 5 minutes unless I call their toll-free number and install a remote-control tool. What should I do?",
      deepInspectLine: "Look at the browser address bar and the demand to install remote-access software. Let's choose safely!",
      cameraFocus: 'none',
      device: {
        type: 'laptop_portal',
        windowTitle: 'BROWSER TAB: Critical Warning (Simulated)',
        url: 'https://win-alert-scan.fictional-example.test/lock',
        pageTitle: '🚨 SYSTEM INFECTED (14 VIRUSES) — CALL SUPPORT NOW!'
      },
      clues: [
        {
          id: 'tech_browser',
          label: 'Where the Alert Lives',
          value: 'Inside a web browser tab at win-alert-scan.fictional-example.test',
          mono: true,
          flagLabel: 'Browser Scareware',
          shortWhy: 'Real OS antivirus warnings appear in your system security app, never on random websites.',
          reaction: "Aha! It's just a webpage trying to look like an operating system alert!",
          alexState: 'surprised'
        },
        {
          id: 'tech_remote',
          label: 'Support Instruction',
          value: '"Call +91-1800-000-999 and install RemoteDesk so a technician can take control & charge ₹3,999 cleanup fee."',
          flagLabel: 'Remote Access + Fake Cleanup Fee',
          shortWhy: 'Letting strangers remotely control your PC gives them access to files, banking, and passwords.',
          reaction: "Giving a stranger remote control of my laptop?! No way!",
          alexState: 'worried'
        }
      ],
      choices: {
        risky: { label: 'A. Call the popup number and allow remote desktop access' },
        inspect: { label: 'B. Inspect the browser URL and support request first' },
        safe: { label: 'C. Close the browser tab (or force-close the browser) and run the built-in OS security scan' },
        safeAfterInspect: 'Close the malicious browser tab and run your real built-in OS scanner',
        riskyAfterInspect: 'Call the number just to ask if the virus is real'
      },
      riskyOutcome: {
        title: 'Simulated Remote Takeover & Fake Repair Bill!',
        message: 'In the simulation, the fake technician ran harmless system logs to "prove" infections existed and demanded ₹3,999.',
        detail: 'SIMULATED EVENT: Remote access exposed fictional demo files on the laptop.',
        alexReaction: "They didn't fix anything—they just showed normal Windows/OS logs to scare me into paying!"
      },
      safeOutcome: {
        title: 'Browser Tab Closed — Built-in Scanner Shows: 0 Threats!',
        message: 'Alex closed the scareware browser tab and ran his computer’s real built-in security scanner: completely clean.',
        detail: 'Status: Laptop 100% secure! Scareware tab dismissed.',
        alexReaction: "Closing the tab made the whole 'virus alert' vanish instantly, and my real scanner says everything is clean!"
      },
      mentorExplain: "Tech support scams use loud browser popups ('scareware') to trick you into calling fake helplines and granting remote control of your device.",
      mentorProtectSummary: "Real tech companies never display popups telling you to call a phone number. Close the tab and use your device's built-in security tools.",
      protectionTips: [
        { title: 'Close the browser tab', desc: 'Use Ctrl+W / Cmd+W or Task Manager to close stuck scareware tabs.' },
        { title: 'Never grant remote access', desc: 'Never install remote desktop tools for unsolicited support popups or callers.' },
        { title: 'Use built-in security', desc: 'Run scans only from your operating system’s official security settings.' },
        { title: 'Block sketchy ads/popups', desc: 'Keep your browser updated to reduce malicious ad redirects.' }
      ],
      endingTitle: 'Tech Guardian! You Shut Down the Scareware Popup.',
      endingLesson: 'Websites cannot scan your computer for viruses. Close scareware browser tabs and never give strangers remote access.',
      endingDialogue: "You've learned how to recognize and respond to this scam!"
    })
  ];

  window.ScamScenarios.EPISODES = window.ScamScenarios.EPISODES.concat(MORE_SCENARIOS);
})();
