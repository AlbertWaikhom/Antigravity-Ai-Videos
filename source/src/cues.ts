// Exact cue timestamps (in seconds) derived from final/creative-vasishtha-voiceover.wav
export const CUES = {
  s1_launch: { start: 0.2, end: 2.382 },
  s1_blend: { start: 2.542, end: 4.132 },
  s1_hands: { start: 4.352, end: 6.756 },

  s2_intro: { start: 8.22, end: 13.09 },
  s2_bring: { start: 13.31, end: 17.21 },

  s3_pouch: { start: 18.25, end: 21.123 },
  s3_store: { start: 21.243, end: 22.648 },
  s3_ad: { start: 22.768, end: 26.55 },

  s4_visit: { start: 29.25, end: 33.048 },
  s4_board: { start: 33.298, end: 38.12 },

  s5_mind: { start: 40.25, end: 41.786 },
  s5_contact: { start: 41.926, end: 44.49 },
  s5_wa: { start: 44.63, end: 45.942 },
  s5_call: { start: 46.082, end: 48.62 },

  s6_visit: { start: 52.25, end: 54.67 },
  s6_explore: { start: 54.92, end: 58.36 },
} as const;

export const MARKERS = {
  curiosityEnd: 6.756,
  studioIntro: 8.22,
  agencyDisciplines: 13.31,
  coffeePouch: 18.25,
  onlineStore: 21.243,
  mobileAd: 22.768,
  portfolioWord: 32.398,
  workBoardWord: 33.648,
  contactUsWord: 42.276,
  sendEnquiryWord: 43.54,
  whatsappChatWord: 45.13,
  strategyCallWord: 47.182,
  endcardStart: 52.0,
  endcardStationary: 53.8,
} as const;

export const PALETTE = {
  bgDark: '#07110E',
  bgStudio: '#0B1A15',
  emerald: '#0E9373',
  emeraldDark: '#085C48',
  teal: '#2EE5A2',
  charcoal: '#131F1B',
  warmWhite: '#F7FAF8',
  slate: '#94A3B8',
  cream: '#EDE8DF',
} as const;
