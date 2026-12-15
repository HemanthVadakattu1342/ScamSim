/* Extra episodes built from the 31-day case study */
(() => {
const S = window.ScamScenarios;
const CASES = [
[4,"SIM Swap Fraud","Your phone suddenly loses network. Someone posing as you asked for a new SIM.","Wait for the signal to return","Call your operator and bank at once","Use a SIM PIN|Prefer app-based MFA or passkeys"],
[6,"Payment Page Phishing","A payment site looks real, but the address is slightly different.","Enter your card details","Leave and use a trusted gateway","Check the URL|Turn on transaction alerts"],
[7,"UPI Collect Request Scam","A buyer says they paid you, but your app shows a payment request.","Enter your UPI PIN","Decline and check your history","A PIN is never needed to receive|Read the request type"],
[8,"Smishing: Malicious App Update","An SMS says an app needs an urgent update and links to an APK.","Install the APK","Delete it and update from the app store","No APKs from SMS links|Review app permissions"],
[9,"USB Drop Attack","You find a USB drive labelled Important Documents.","Plug it in to find the owner","Hand it to the IT team","Never connect unknown drives|Turn off auto-run"],
[10,"Business Email Compromise","A CEO lookalike address asks for an urgent, secret transfer.","Transfer the money","Confirm through another channel","Require two approvals|Check the sender address"],
[11,"Trojan in Pirated Software","A free installer asks you to disable antivirus.","Disable antivirus and install","Delete it and use the official source","Avoid pirated software|Keep protection on"],
[12,"Fake Internship Test File","A recruiter sends an interview test file to run.","Run the file","Verify on the company careers page","Don't run unexpected files|Verify recruiters"],
[13,"Evil Twin Wi-Fi Attack","Two airport Wi-Fi networks have almost the same name.","Join the stronger one and log in","Ask staff for the official name","Turn off auto-connect|Avoid banking on public Wi-Fi"],
[14,"Remote Access Support Scam","A support caller asks you to install a remote control app.","Install it","Hang up and contact support yourself","No remote access for unknown callers|Never share OTPs"],
[15,"Password Spraying & Credential Stuffing","You get login alerts from many places.","Ignore them","Change the password and turn on MFA","Use unique passwords|Use a password manager"],
[16,"Microsoft 365 Phishing","An email links to a Microsoft sign-in page on an odd domain.","Sign in","Open Microsoft 365 from your bookmark","Check the domain|Report the email"],
[17,"Fake Browser Update","A website says your browser is outdated.","Download the installer","Update from browser settings","Ignore update pop-ups|Keep software updated"],
[18,"Parking QR Code Scam","A QR sticker is pasted over the parking payment code.","Scan and pay","Use the official parking app","Inspect stickers|Check the domain"],
[19,"Juice Jacking","Your battery is low and there is an unknown public USB port.","Plug your cable into the port","Use your own charger or power bank","Use a data blocker|Keep the device updated"],
[20,"Fake CAPTCHA / ClickFix","A CAPTCHA tells you to paste a command into your computer.","Run the command","Close the page","Real CAPTCHAs never need commands|Keep endpoint protection on"],
[21,"Deepfake Interview Scam","A video interviewer asks you to share your screen and log in.","Share and log in","Stop and verify with the company","Never type passwords while sharing|Use official channels"],
[22,"Cloud Account Phishing","An email says your cloud storage needs a fresh login.","Use the email link","Open the cloud app directly","Use MFA or passkeys|Review sessions"],
[23,"Malicious Browser Extension","A summarizer extension wants to read all your sites.","Allow everything","Reject it and check the developer","Review permissions|Remove unused extensions"],
[24,"Session Hijacking","An unknown active session appears on your account.","Only close the tab","Revoke sessions and secure the account","Log out on shared devices|Avoid untrusted extensions"],
[25,"AI Voice Impersonation Scam","A voice note from your CEO asks for an urgent payment.","Pay because it sounds right","Call back on a known number","Multiple approvals|A voice is not proof"],
[26,"Fake Software Update","An email from 'IT' attaches a software update.","Run the installer","Check with IT and use official updates","Least privilege|Use EDR"],
[27,"Ransomware","A ZIP attachment arrives from an unknown sender.","Open the ZIP","Report it without opening","Offline or immutable backups|Segment the network"],
[28,"Privilege Escalation","As SOC analyst, you see a normal account gain admin rights.","Assume it was approved","Investigate and contain the account","Least privilege|Patch and monitor admins"],
[29,"MFA Reset Social Engineering","A caller asks the help desk to reset MFA urgently.","Reset it to help","Verify identity and get approval","Strong identity checks|Alert users on changes"],
[30,"Software Supply Chain Attack","A trusted vendor's update starts contacting an unknown server.","Trust it because of the vendor","Isolate the host and escalate","Assess vendors|Segment and monitor"],
[31,"Cloud Storage Misconfiguration","A storage bucket with company data is open to the public.","Leave it for later","Block public access and check logs","Least privilege|Regular cloud audits"]
];

// Device per case: s = SMS, c = call, p = social, u = UPI, w = website or laptop
const DEV = { s:['phone_sms','Unknown number'], c:['phone_call','Unverified caller'], p:['phone_social','Unverified account'], u:['phone_upi','Payment request'], w:['laptop_portal','Unverified source'] };
const KIND = { 0:'c', 2:'u', 3:'s', 7:'p', 9:'c', 16:'c', 20:'c', 24:'c' };
const PLACES = [['bedroom',"Alex's Bedroom"],['campus','College Campus'],['street','City Street'],['living_room','Home'],['cyber_room','Security Desk']];
CASES.forEach(([, name, story, unsafe, safe, tipText], i) => {
  const [type, from] = DEV[KIND[i] || 'w'];
  const [bg, setting] = PLACES[i % PLACES.length];
  const tips = tipText.split('|');
  const clue = (id, label, value, flag, why) => ({ id: `case${i}_${id}`, label, value, flagLabel: flag, shortWhy: why, reaction: why, alexState: 'confused' });
  S.EPISODES.push(S.build({
    id: `case_${i}`, number: S.EPISODES.length + 1, category: 'Case Study', title: name, setting, bg,
    badgeId: 'first_story', badgeName: 'Case Solver', description: story,
    introLine: `Just a normal day. Then something about ${name.toLowerCase()} came my way.`,
    alertLine: story,
    inspectLine: 'Pause, Alex. Check where this comes from and what it wants you to do.',
    decisionPrompt: 'What should I do now?',
    deepInspectLine: 'Look at the source, the pressure and the action it asks for.',
    device: { type, senderLabel: from },
    clues: [
      clue('source', 'Source', from, 'Unverified Source', 'I have not confirmed who or what this really is.'),
      clue('story', 'What happened', story, 'Warning Sign', 'This is unusual, so I should verify it first.'),
      clue('ask', 'Tempting action', unsafe, 'Risky Action', 'Doing this could give an attacker what they want.')
    ],
    choices: { risky: { label: `A. ${unsafe}` }, inspect: { label: 'B. Inspect the clues first' }, safe: { label: `C. ${safe}` }, safeAfterInspect: safe, riskyAfterInspect: unsafe },
    riskyOutcome: { title: 'Simulated Attack Succeeded', message: `In this simulation, choosing "${unsafe}" let the ${name.toLowerCase()} attack continue.`, detail: 'SIMULATED EVENT: nothing real happened.', alexReaction: 'Oh no. I should have checked before acting!' },
    safeOutcome: { title: 'Attack Stopped', message: `Alex chose to ${safe.charAt(0).toLowerCase() + safe.slice(1)}.`, detail: 'Status: Safe.', alexReaction: 'Checking first made all the difference.' },
    mentorExplain: `${name}: ${story} The safe response is to ${safe.charAt(0).toLowerCase() + safe.slice(1)}.`,
    mentorProtectSummary: tips.join('. ') + '.',
    protectionTips: [...tips.map((t) => ({ title: t, desc: `Helps protect you against ${name.toLowerCase()}.` })), { title: 'Verify first', desc: safe }],
    endingTitle: `${name}: lesson learned!`, endingLesson: tips.join('. ') + '.', endingDialogue: 'Well done for finishing this case!'
  }));
});
})();
