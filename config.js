// Edit this file to run the game. See README.md for what to change each phase.
window.GAME = {
  phase: "ended",             // "pre" | "live" | "ended"
  startISO: "2026-11-01T00:00:00-04:00",   // confirmed: Nov 1 at 12:00 am
  endISO:   "2026-12-02T23:59:00-05:00",   // game ends Dec 2 at 11:59 pm; this is also the kill-report cutoff
  signupDeadlineISO: "2026-10-27T23:59:00-04:00",
  pickupStartISO: "2026-10-27",            // weapon pickup Oct 27 to Oct 30
  pickupEndISO: "2026-10-30",
  crowningDates: "Next semester",          // winner crowned at the welcome back dinner
  signupFormUrl: "https://forms.cloud.microsoft/r/iY3Apj4f2n",         // Microsoft Form link (GT sign-in required, has headshot upload). Blank = "coming soon"
  reportFormUrl: "https://www.tinyurl.com/orgtkill",         // Microsoft Form link (GT sign-in required, has proof upload). Blank = "coming soon"
  formMode: "link",          // "link" (default, button opens new tab) or "embed" (iframe, only if it is tested to work)
  groupmeUrl: "https://groupme.com/join_group/118349541/2qW5KJn7",          // GroupMe invite link for announcements. Blank = "coming soon"
  champions: [               // shown on the home page when phase is "ended"
    { name: "Annabelle Nyberg", photo: "assets/graveyard/annabelle-nyberg.jpg", note: "6 kills", crown: { x: 49.5, y: 51.5, w: 29, tilt: 0 } },
    { name: "Ajla Rizvic", photo: "assets/graveyard/ajla-rizvic.jpg", note: "6 kills", crown: { x: 21, y: 32, w: 30, tilt: -19 } }
  ],
  finaleUnlocked: true,
  contactName: "Antara Vadhera",          // Optional. Shown before the email and phone in the footer
  contactEmail: "avadhera7@gatech.edu",          // Blank = "coming soon"
  contactPhone: "470-907-6921"           // Optional, e.g. "(404) 555-0123". Shown in the footer next to the email
};
