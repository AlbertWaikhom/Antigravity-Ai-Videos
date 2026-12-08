export interface CaptionPhrase {
  text: string;
  startSec: number;
  endSec: number;
}

export interface SceneMeta {
  id: string;
  audioFile: string;
  title: string;
  audioDurationSec: number;
  durationInFrames: number;
  phrases: CaptionPhrase[];
}

export const TRANSITION_DURATION_FRAMES = 15;

export const SCENES_META: Record<string, SceneMeta> = {
  "01-Hook": {
    "id": "01-Hook",
    "audioFile": "audio/scene01.mp3",
    "title": "The Launch Disconnect",
    "audioDurationSec": 28.728,
    "durationInFrames": 886,
    "phrases": [
      {
        "text": "Ever launched a product you truly believe",
        "startSec": 0.101,
        "endSec": 2.358
      },
      {
        "text": "in only to watch customers scroll right",
        "startSec": 2.231,
        "endSec": 4.68
      },
      {
        "text": "past it online",
        "startSec": 4.553,
        "endSec": 5.636
      },
      {
        "text": "Maybe your packaging feels unfinished",
        "startSec": 6.378,
        "endSec": 8.673
      },
      {
        "text": "your website loads slowly on phones",
        "startSec": 8.775,
        "endSec": 11.109
      },
      {
        "text": "or your ads just don't click with",
        "startSec": 11.25,
        "endSec": 13.074
      },
      {
        "text": "the right buyers",
        "startSec": 12.946,
        "endSec": 14.094
      },
      {
        "text": "That disconnect costs great brands real momentum",
        "startSec": 14.847,
        "endSec": 17.78
      },
      {
        "text": "every single day",
        "startSec": 17.653,
        "endSec": 18.801
      },
      {
        "text": "Meet Creative Vasishtha",
        "startSec": 19.554,
        "endSec": 21.199
      },
      {
        "text": "a Bengaluru-based digital growth and brand studio",
        "startSec": 21.403,
        "endSec": 24.375
      },
      {
        "text": "built to turn scattered ideas into launch-ready",
        "startSec": 24.247,
        "endSec": 26.938
      },
      {
        "text": "experiences",
        "startSec": 26.811,
        "endSec": 27.972
      }
    ]
  },
  "02-Overview": {
    "id": "02-Overview",
    "audioFile": "audio/scene02.mp3",
    "title": "Desktop & Mobile Ecosystem",
    "audioDurationSec": 31.512,
    "durationInFrames": 970,
    "phrases": [
      {
        "text": "Whether you are launching a specialty coffee",
        "startSec": 0.101,
        "endSec": 2.346
      },
      {
        "text": "label like Kaveri Roast or scaling an",
        "startSec": 2.218,
        "endSec": 4.718
      },
      {
        "text": "established direct-to-consumer store",
        "startSec": 4.591,
        "endSec": 6.682
      },
      {
        "text": "everything comes together in one unified workspace",
        "startSec": 6.874,
        "endSec": 9.935
      },
      {
        "text": "From desktop brand systems and interactive storefronts",
        "startSec": 10.689,
        "endSec": 14.056
      },
      {
        "text": "to thumb-friendly mobile campaigns",
        "startSec": 13.929,
        "endSec": 15.931
      },
      {
        "text": "Creative Vasishtha connects identity",
        "startSec": 16.122,
        "endSec": 18.316
      },
      {
        "text": "web engineering and performance marketing seamlessly",
        "startSec": 18.495,
        "endSec": 21.747
      },
      {
        "text": "Every touchpoint looks cohesive",
        "startSec": 22.5,
        "endSec": 24.528
      },
      {
        "text": "reads clearly on every screen",
        "startSec": 24.681,
        "endSec": 26.53
      },
      {
        "text": "and guides curious visitors toward becoming loyal",
        "startSec": 26.786,
        "endSec": 29.592
      },
      {
        "text": "repeat customers",
        "startSec": 29.464,
        "endSec": 30.739
      }
    ]
  },
  "03-FeatureOne": {
    "id": "03-FeatureOne",
    "audioFile": "audio/scene03.mp3",
    "title": "Feature 1: Brand & Work Board",
    "audioDurationSec": 29.904,
    "durationInFrames": 922,
    "phrases": [
      {
        "text": "Let's see how it works in practice",
        "startSec": 0.101,
        "endSec": 2.205
      },
      {
        "text": "Open Creative Vasishtha's Work Board on desktop",
        "startSec": 2.946,
        "endSec": 6.046
      },
      {
        "text": "and click directly into Brand and Visuals",
        "startSec": 5.918,
        "endSec": 8.303
      },
      {
        "text": "In seconds you can inspect real packaging",
        "startSec": 9.043,
        "endSec": 11.671
      },
      {
        "text": "systems A-plus marketplace layouts",
        "startSec": 11.543,
        "endSec": 14.069
      },
      {
        "text": "and bespoke typography side by side",
        "startSec": 14.184,
        "endSec": 16.607
      },
      {
        "text": "Watch how Kaveri Roast transforms from a",
        "startSec": 17.347,
        "endSec": 19.796
      },
      {
        "text": "plain kraft pouch into a crisp",
        "startSec": 19.668,
        "endSec": 21.671
      },
      {
        "text": "shelf-ready identity with clean color hierarchy",
        "startSec": 21.811,
        "endSec": 24.668
      },
      {
        "text": "high-contrast labels and studio product photography built",
        "startSec": 24.885,
        "endSec": 28.469
      },
      {
        "text": "to convert",
        "startSec": 28.342,
        "endSec": 29.145
      }
    ]
  },
  "04-FeatureTwo": {
    "id": "04-FeatureTwo",
    "audioFile": "audio/scene04.mp3",
    "title": "Feature 2: Mobile-First Storefront",
    "audioDurationSec": 28.536,
    "durationInFrames": 881,
    "phrases": [
      {
        "text": "Next switch to the mobile experience",
        "startSec": 0.101,
        "endSec": 2.537
      },
      {
        "text": "where most modern buyers discover your brand",
        "startSec": 2.652,
        "endSec": 5.075
      },
      {
        "text": "first Tap the storefront preview on your",
        "startSec": 4.948,
        "endSec": 8.214
      },
      {
        "text": "phone and scroll straight through the product",
        "startSec": 8.087,
        "endSec": 10.293
      },
      {
        "text": "card Notice the fast",
        "startSec": 10.166,
        "endSec": 12.704
      },
      {
        "text": "uncluttered layout legible roast details and pricing",
        "startSec": 12.742,
        "endSec": 16.16
      },
      {
        "text": "and a one-tap checkout button right under",
        "startSec": 16.212,
        "endSec": 18.316
      },
      {
        "text": "your thumb No pinched zooming",
        "startSec": 18.189,
        "endSec": 20.918
      },
      {
        "text": "no confusing menus",
        "startSec": 21.02,
        "endSec": 22.423
      },
      {
        "text": "just a friction-free mobile store engineered for",
        "startSec": 22.474,
        "endSec": 24.949
      },
      {
        "text": "speed trust and higher conversion rates",
        "startSec": 24.821,
        "endSec": 27.793
      }
    ]
  },
  "05-FeatureThreeAndBenefits": {
    "id": "05-FeatureThreeAndBenefits",
    "audioFile": "audio/scene05.mp3",
    "title": "Feature 3: Performance & Unified Growth",
    "audioDurationSec": 32.184,
    "durationInFrames": 990,
    "phrases": [
      {
        "text": "Great design only wins when the right",
        "startSec": 0.101,
        "endSec": 2.18
      },
      {
        "text": "buyers actually see it",
        "startSec": 2.053,
        "endSec": 3.659
      },
      {
        "text": "In Performance Campaigns",
        "startSec": 4.413,
        "endSec": 6.046
      },
      {
        "text": "Creative Vasishtha pairs high-intent search ads",
        "startSec": 6.186,
        "endSec": 9.03
      },
      {
        "text": "social reels and clean S-E-O tracking into",
        "startSec": 9.222,
        "endSec": 12.219
      },
      {
        "text": "one measurable growth engine",
        "startSec": 12.092,
        "endSec": 13.762
      },
      {
        "text": "Together these three pillars",
        "startSec": 14.515,
        "endSec": 16.326
      },
      {
        "text": "distinctive branding responsive web builds",
        "startSec": 16.365,
        "endSec": 19.005
      },
      {
        "text": "and data-backed ads",
        "startSec": 19.031,
        "endSec": 20.331
      },
      {
        "text": "solve the fragmented agency problem for good",
        "startSec": 20.383,
        "endSec": 23.061
      },
      {
        "text": "You get one senior team accountable for",
        "startSec": 23.801,
        "endSec": 26.135
      },
      {
        "text": "every click from first impression to repeat",
        "startSec": 26.008,
        "endSec": 28.597
      },
      {
        "text": "purchase backed by award-winning execution",
        "startSec": 28.469,
        "endSec": 31.428
      }
    ]
  },
  "06-Outro": {
    "id": "06-Outro",
    "audioFile": "audio/scene06.mp3",
    "title": "Start Your Project",
    "audioDurationSec": 22.704,
    "durationInFrames": 706,
    "phrases": [
      {
        "text": "Ready to give your brand the launch",
        "startSec": 0.101,
        "endSec": 1.797
      },
      {
        "text": "it truly deserves",
        "startSec": 1.67,
        "endSec": 2.945
      },
      {
        "text": "Visit creativevasishtha.com to explore the full Work",
        "startSec": 3.686,
        "endSec": 7.168
      },
      {
        "text": "Board or tap Book Consultation to schedule",
        "startSec": 7.041,
        "endSec": 9.923
      },
      {
        "text": "a strategy call with our Bengaluru studio",
        "startSec": 9.796,
        "endSec": 12.372
      },
      {
        "text": "You can also reach our team directly",
        "startSec": 13.125,
        "endSec": 15.178
      },
      {
        "text": "on WhatsApp or by email anytime",
        "startSec": 15.051,
        "endSec": 17.474
      },
      {
        "text": "Creative Vasishtha let's build something unforgettable together",
        "startSec": 18.214,
        "endSec": 21.938
      }
    ]
  }
};

export const TOTAL_DURATION_FRAMES = 5280;
