/* ==========================================================================
   SCAMSIM — Intro Sequence & Story 1: The Internship Email (Full 9-Scene Spec)
   ========================================================================== */

window.ScamScenarios = window.ScamScenarios || {};

window.ScamScenarios.INTRO = {
  id: 'intro',
  title: 'Welcome to ScamSim',
  startNode: 'intro_1',
  nodes: {
    intro_1: {
      sceneLabel: 'Intro',
      bg: 'campus',
      chars: { center: { id: 'alex', state: 'happy' } },
      speaker: 'alex',
      text: "Hey there! I'm Alex. I'm a college student who loves tech, coding, and staying connected online.",
      next: 'intro_2'
    },
    intro_2: {
      sceneLabel: 'Meet Alex',
      bg: 'campus',
      chars: { center: { id: 'alex', state: 'looking_phone' } },
      speaker: 'alex',
      text: "Between internship emails, deliveries, and campus group chats, my phone barely stops buzzing. Sometimes I trust messages a little too fast...",
      next: 'intro_3'
    },
    intro_3: {
      sceneLabel: 'Meet Maya',
      bg: 'campus',
      chars: {
        left: { id: 'alex', state: 'idle' },
        right: { id: 'maya', state: 'talking' }
      },
      speaker: 'maya',
      text: "And I'm Maya! Whenever something feels slightly off—like a weird link or sudden payment request—I like to pause and inspect the clues first.",
      next: 'intro_4'
    },
    intro_4: {
      sceneLabel: 'Meet Cyber Mentor',
      bg: 'cyber_room',
      chars: {
        left: { id: 'alex', state: 'idle' },
        center: { id: 'mentor', state: 'explaining' },
        right: { id: 'maya', state: 'happy' }
      },
      speaker: 'mentor',
      text: "Welcome! I'm your Cyber Mentor. In ScamSim, you'll step into animated everyday moments, inspect suspicious messages, and make real choices—safely.",
      next: 'intro_done'
    },
    intro_done: {
      sceneLabel: 'Ready',
      bg: 'cyber_room',
      chars: {
        left: { id: 'alex', state: 'celebrating' },
        center: { id: 'mentor', state: 'happy' },
        right: { id: 'maya', state: 'happy' }
      },
      speaker: 'mentor',
      text: "Ready to begin? Let's jump into Story 1: The Internship Email—or pick any of the 12 stories anytime!",
      choices: [
        { label: '▶ Play Episode 1: The Internship Email', action: 'start_story_1', style: 'primary' },
        { label: '📚 View All 12 Stories', action: 'open_stories' }
      ]
    }
  }
};

window.ScamScenarios.EPISODES = [
  {
    id: 'ep1_phishing',
    number: 1,
    featured: true,
    category: 'Email Phishing',
    title: 'The Internship Email',
    setting: "Alex's Bedroom",
    bg: 'bedroom',
    badgeId: 'phish_spotter',
    badgeName: 'Phish Spotter',
    description: 'Alex receives a thrilling internship shortlist email—but did he even apply? Inspect the clues and choose how to respond.',
    startNode: 's1_normal_life',
    clues: [
      {
        id: 'sender',
        label: 'From (Sender Address)',
        value: 'careers@fictional-example.test',
        mono: true,
        flagLabel: 'Suspicious Sender',
        shortWhy: 'Unfamiliar generic domain instead of an official university or company domain.',
        reaction: "Hmm... 'careers@fictional-example.test'? I don't recognize this company domain at all!",
        alexState: 'confused'
      },
      {
        id: 'subject',
        label: 'Subject',
        value: 'Congratulations! Internship Selection Update',
        flagLabel: 'Emotional Hook',
        shortWhy: 'Exciting good-news headline designed to make you react fast without thinking.',
        reaction: "The subject sounds super exciting, which makes it tempting to click without checking.",
        alexState: 'surprised'
      },
      {
        id: 'message',
        label: 'Message Content',
        value: 'Congratulations! Your profile has been shortlisted for an internship opportunity. Please review the selection details using the button below.',
        flagLabel: 'Vague Greeting',
        shortWhy: 'No specific role title, company name, or personal details from an application.',
        reaction: "Wait—it doesn't even mention my name, which internship role, or which company!",
        alexState: 'confused'
      },
      {
        id: 'urgency',
        label: 'Urgency & Request',
        value: 'Action required within 2 hours: Sign in with your campus account credentials to confirm your seat.',
        flagLabel: 'False Urgency + Login Trap',
        shortWhy: 'Artificial deadline + asking for login credentials via an unexpected email.',
        reaction: "2 hours?! Why would a real internship demand my login credentials right away?",
        alexState: 'worried'
      },
      {
        id: 'link',
        label: 'Button Link Destination',
        value: 'https://portal-login.fictional-example.test/auth',
        urlPreview: 'https://portal-login.fictional-example.test/auth',
        isLink: true,
        mono: true,
        flagLabel: 'Mismatched Login URL',
        shortWhy: 'Leads to an unverified fictional login portal designed to capture credentials.',
        reaction: "Whoa—that 'View Selection' button actually points to 'portal-login.fictional-example.test/auth'!",
        alexState: 'worried'
      }
    ],
    nodes: {
      // SCENE 1 — Normal Life
      s1_normal_life: {
        sceneLabel: 'Scene 1 • Normal Life',
        bg: 'bedroom',
        chars: { center: { id: 'alex', state: 'idle' } },
        speaker: 'alex',
        text: "I've been waiting for an internship opportunity. I hope I receive an update soon.",
        next: 's2_notification'
      },

      // SCENE 2 — Email Notification
      s2_notification: {
        sceneLabel: 'Scene 2 • Email Notification',
        bg: 'bedroom',
        cameraFocus: 'phone',
        sfx: ['vibrate', 'notification'],
        chars: { left: { id: 'alex', state: 'looking_phone' } },
        device: {
          type: 'phone_notification',
          vibrate: true,
          appIcon: '📧',
          appName: 'MailBox',
          title: 'Congratulations! Internship Selection Update',
          preview: 'From: careers@fictional-example.test — Your profile has been shortlisted...',
          tapAction: 'advance',
          tapLabel: 'Pick Up Phone & Open Email'
        },
        speaker: 'alex',
        text: "Whoa! My phone just buzzed—an internship update email! Let me open it right now.",
        next: 's2_open_email'
      },

      s2_open_email: {
        sceneLabel: 'Scene 2 • The Email',
        bg: 'bedroom',
        cameraFocus: 'phone',
        chars: { left: { id: 'alex', state: 'happy' } },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          inspectMode: false
        },
        speaker: 'alex',
        text: "\"Congratulations! Your profile has been shortlisted for an internship opportunity.\" That sounds awesome! Should I tap View Selection right away?",
        next: 's3_maya_enters'
      },

      // SCENE 3 — Email Inspection
      s3_maya_enters: {
        sceneLabel: 'Scene 3 • Email Inspection',
        bg: 'bedroom',
        cameraFocus: 'phone',
        chars: {
          left: { id: 'alex', state: 'looking_phone' },
          right: { id: 'maya', state: 'thinking' }
        },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          inspectMode: true
        },
        showClueTracker: true,
        speaker: 'maya',
        text: "Wait, Alex. Did you actually apply for this internship? Let's check the sender first. (Tap the highlighted parts of the email to inspect clues, or click Continue when ready!)",
        next: 's4_decision'
      },

      // SCENE 4 — Player Decision
      s4_decision: {
        sceneLabel: 'Scene 4 • Your Decision',
        bg: 'bedroom',
        cameraFocus: 'phone',
        chars: {
          left: { id: 'alex', state: 'confused' },
          right: { id: 'maya', state: 'idle' }
        },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          inspectMode: true
        },
        showClueTracker: true,
        speaker: 'alex',
        text: "Okay, I see the email on my screen. What should I do next?",
        choices: [
          {
            label: 'A. Open the link immediately ("View Selection")',
            points: 0,
            path: 'risky',
            next: 's5_sim_website'
          },
          {
            label: 'B. Inspect the sender, message, and link URL carefully first',
            points: 30,
            path: 'inspect',
            next: 's4_branch_inspect'
          },
          {
            label: 'C. Ignore the link and verify through the official campus/company website',
            points: 50,
            path: 'safe',
            next: 's6_safe_consequence'
          }
        ]
      },

      // Branch B: Deep Inspection before final choice
      s4_branch_inspect: {
        sceneLabel: 'Scene 4 • Inspecting Clues',
        bg: 'bedroom',
        cameraFocus: 'phone',
        chars: {
          left: { id: 'alex', state: 'surprised' },
          right: { id: 'maya', state: 'talking' }
        },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          inspectMode: true
        },
        showClueTracker: true,
        speaker: 'maya',
        text: "Smart move! Tap any remaining sections on the phone to inspect the sender, generic message, urgency, and link destination. Now that you've looked closely—what's your final call?",
        choices: [
          {
            label: 'Close the email and verify directly on the official campus placement portal',
            points: 30,
            path: 'safe',
            next: 's6_safe_consequence'
          },
          {
            label: 'Still peek at the link just out of curiosity',
            points: 5,
            path: 'risky',
            next: 's5_sim_website'
          }
        ]
      },

      // SCENE 5 — Simulated Website (Risky Path)
      s5_sim_website: {
        sceneLabel: 'Scene 5 • Simulated Website',
        bg: 'bedroom',
        chars: { left: { id: 'alex', state: 'worried' } },
        device: {
          type: 'sim_website',
          url: 'https://portal-login.fictional-example.test/auth',
          onSubmitNext: 's6_risky_consequence',
          onAbortNext: 's6_aborted_consequence'
        },
        speaker: 'alex',
        text: "The link opened a login screen asking for my credentials. Notice the SIMULATION banner—never enter real info! Try submitting the dummy credentials (alex.demo / demo123) or back out now."
      },

      // SCENE 6 — Story Consequence (Risky)
      s6_risky_consequence: {
        sceneLabel: 'Scene 6 • Story Consequence',
        bg: 'bedroom',
        sfx: ['alert'],
        chars: {
          left: { id: 'alex', state: 'shocked' },
          right: { id: 'maya', state: 'surprised' }
        },
        device: {
          type: 'consequence_alert',
          safe: false,
          badge: 'Simulated Breach',
          title: 'Demo Account Compromised (alex.demo)',
          message: 'Within this story simulation, submitting credentials on the fake portal allowed attackers to access the fictional demo account and send spam from it.',
          detail: 'ALERT [SIMULATED]: New unrecognized sign-in on alex.demo from Fictional-Node-99. (No real data was sent or stored.)'
        },
        speaker: 'alex',
        text: "Oh no! The moment I submitted those demo details, an alert popped up saying my fictional account was accessed! Good thing this is a simulation—I see how fast phishing works now.",
        next: 's7_investigation'
      },

      // SCENE 6 — Story Consequence (Aborted at login)
      s6_aborted_consequence: {
        sceneLabel: 'Scene 6 • Smart Catch',
        bg: 'bedroom',
        sfx: ['clueFound'],
        chars: {
          left: { id: 'alex', state: 'surprised' },
          right: { id: 'maya', state: 'happy' }
        },
        device: {
          type: 'consequence_alert',
          safe: true,
          badge: 'Last-Second Save',
          title: 'You Closed the Fake Login Page!',
          message: 'Even after opening the link, pausing before typing any password prevented credential theft.',
          detail: 'Status: alex.demo remained completely safe. No credentials entered.'
        },
        speaker: 'maya',
        text: "Phew! Good catch closing that tab right away. Even if you click a link by mistake, never enter a password on an unverified page!",
        next: 's7_investigation'
      },

      // SCENE 6 — Story Consequence (Safe Path)
      s6_safe_consequence: {
        sceneLabel: 'Scene 6 • Verification Result',
        bg: 'bedroom',
        sfx: ['success'],
        chars: {
          left: { id: 'alex', state: 'happy' },
          right: { id: 'maya', state: 'happy' }
        },
        device: {
          type: 'consequence_alert',
          safe: true,
          badge: 'Verified Independently',
          title: 'Official Portal Confirms: No Such Email Sent',
          message: 'Alex checked the official college placement portal directly by typing its known address. There was no shortlist from "careers@fictional-example.test".',
          detail: 'Status: Phishing attempt dodged! Account alex.demo stays 100% secure.'
        },
        speaker: 'alex',
        text: "Whoa—the official portal shows zero messages from that sender! That email really was a phishing trap!",
        next: 's7_investigation'
      },

      // SCENE 7 — Investigation
      s7_investigation: {
        sceneLabel: 'Scene 7 • Cyber Investigation',
        bg: 'cyber_room',
        chars: {
          left: { id: 'alex', state: 'idle' },
          center: { id: 'mentor', state: 'pointing' },
          right: { id: 'maya', state: 'idle' }
        },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          spotlightClues: true
        },
        speaker: 'mentor',
        text: "Let's break down what happened in the Cyber Lab! Phishing is when attackers send convincing fake messages to trick you into handing over logins, OTPs, or money.",
        next: 's7_investigation_2'
      },

      s7_investigation_2: {
        sceneLabel: 'Scene 7 • Clue Breakdown',
        bg: 'cyber_room',
        chars: {
          left: { id: 'alex', state: 'confused' },
          center: { id: 'mentor', state: 'explaining' },
          right: { id: 'maya', state: 'thinking' }
        },
        device: {
          type: 'phone_email',
          ctaText: 'View Selection',
          spotlightClues: true
        },
        speaker: 'mentor',
        text: "Look at the red flags pinned on the email: (1) A misleading sender domain, (2) An exciting 'Congratulations' hook with vague details, (3) Artificial 2-hour urgency, and (4) A login link pointing to an unverified domain. Always verify opportunities independently!",
        next: 's8_protection'
      },

      // SCENE 8 — Protection
      s8_protection: {
        sceneLabel: 'Scene 8 • Protection Habits',
        bg: 'cyber_room',
        chars: {
          left: { id: 'alex', state: 'happy' },
          center: { id: 'mentor', state: 'explaining' },
          right: { id: 'maya', state: 'happy' }
        },
        device: {
          type: 'protection_card',
          heading: '6 Habits That Stop Email Phishing'
        },
        protectionTips: [
          { title: 'Verify the sender', desc: 'Check the full email address domain, not just the display name.' },
          { title: 'Avoid unexpected login links', desc: 'Never sign in through links inside surprise emails.' },
          { title: 'Visit official sites independently', desc: 'Open a new tab and type or bookmark the real organization site.' },
          { title: 'Never share passwords or OTPs', desc: 'Legitimate recruiters never ask for your account password or OTP.' },
          { title: 'Enable multifactor authentication', desc: 'MFA protects your account even if a password leaks.' },
          { title: 'Report suspicious messages', desc: 'Use your email app’s Phishing/Spam report button to warn others.' }
        ],
        speaker: 'mentor',
        text: "Keep these six habits in your toolkit—whether you dodged the trap or learned by testing the simulation, recognizing these patterns makes you much safer online.",
        next: 's9_ending'
      },

      // SCENE 9 — Ending
      s9_ending: {
        sceneLabel: 'Scene 9 • Story Complete',
        bg: 'cyber_room',
        sfx: ['success'],
        chars: {
          left: { id: 'alex', state: 'celebrating' },
          center: { id: 'mentor', state: 'happy' },
          right: { id: 'maya', state: 'happy' }
        },
        isEnding: true,
        endingTitle: 'Great work! You learned how to recognize a phishing attempt.',
        endingLesson: 'Never rush to click unexpected "Congratulations" or urgent login links. Check the sender address, inspect the destination URL, and verify opportunities directly on official websites.',
        speaker: 'mentor',
        text: "Great work! You learned how to recognize a phishing attempt. Ready to investigate another scam or replay to test other choices?"
      }
    }
  }
];
