/* Master paused, seekable GSAP timeline synced cleanly to vo_3min_cues.json */
const tl = gsap.timeline({ paused: true });

// Ambient bokeh float across full 180s
tl.to("#orb1", { x: 180, y: 120, duration: 180, ease: "sine.inOut" }, 0);
tl.to("#orb2", { x: -160, y: -110, duration: 180, ease: "sine.inOut" }, 0);
tl.to("#orb3", { x: -90, y: 90, duration: 180, ease: "sine.inOut" }, 0);

// ================= SCENE 01 (0:00 - 0:17): THE BRIEF =================
tl.from("#sc01-owner", { x: -60, opacity: 0, duration: 0.7, ease: "power3.out" }, 0);
tl.from("#sc01-pouch-wrap", { scale: 0.88, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.2);
// Owner turns plain coffee pouch toward light
tl.to("#sc01-pouch-wrap", { rotateY: 16, rotateZ: -3, y: -18, duration: 3.4, ease: "sine.inOut" }, 2.2);
tl.to("#sc01-light-glint", { opacity: 0.9, x: 180, duration: 2.2, ease: "power2.inOut" }, 3.2);
tl.to("#sc01-light-glint", { opacity: 0, duration: 0.8 }, 5.6);

// Pencil cap click @ 3.5s + first stroke @ 4.2s
tl.to("#sc01-des-arm", { rotation: -8, duration: 0.45, ease: "power2.out" }, 3.1);
tl.to("#sc01-cap", { x: -48, y: -22, rotation: -45, opacity: 0, duration: 0.25, ease: "back.out(2)" }, 3.5);
tl.to("#sc01-pencil", { x: -18, y: 24, rotation: -14, duration: 0.45, ease: "power2.inOut" }, 3.85);
tl.to("#sc01-sketch-arc", { attr: { "stroke-dashoffset": 0 }, duration: 2.1, ease: "power2.out" }, 4.2);

// Curious question bubbles & thoughtful expression @ 10.62s
tl.to("#sc01-eye-normal", { opacity: 0, duration: 0.2 }, 10.4);
tl.to("#sc01-eye-thought", { opacity: 1, duration: 0.25 }, 10.4);
tl.to("#sc01-owner-head", { rotation: -5, y: -6, duration: 0.6, ease: "sine.out" }, 10.6);
tl.to("#sc01-q1", { opacity: 1, y: -12, duration: 0.55, ease: "back.out(1.5)" }, 10.62);
tl.to("#sc01-q2", { opacity: 1, y: -12, duration: 0.55, ease: "back.out(1.5)" }, 12.82);

// Out-transition Sc01
tl.to("#sc01", { opacity: 0, scale: 1.04, duration: 0.4, ease: "power2.inOut" }, 16.9);

// ================= SCENE 02 (0:17 - 0:36): THE STUDIO =================
tl.to("#sc02-logo-card", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 17.35);
tl.from("#sc02-owner", { x: -80, opacity: 0, duration: 0.75, ease: "power3.out" }, 17.6);
tl.to("#sc02-team-photo", { opacity: 1, rotateY: -4, rotateX: 1, duration: 0.9, ease: "power3.out" }, 20.8);
tl.from(["#sc02-designer", "#sc02-dev"], { x: 80, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, 23.4);
tl.to("#sc02-board", { opacity: 1, y: -8, duration: 0.7, ease: "power3.out" }, 24.5);
tl.to("#sc02-owner-point", { rotation: -4, duration: 0.5, ease: "back.out(1.7)" }, 26.2);
tl.to("#sc02-fav-card", { scale: 1.07, duration: 0.55, ease: "back.out(2)" }, 26.4);
tl.to("#sc02-question", { opacity: 1, y: -10, duration: 0.65, ease: "power3.out" }, 32.8);
tl.to("#sc02", { opacity: 0, duration: 0.4 }, 35.9);

// ================= SCENE 03 (0:36 - 0:56): BRAND IDENTITY =================
tl.fromTo("#sc03-sketch-card",
  { transformPerspective: 1400, x: -90, opacity: 0, rotateY: 22, rotateX: 6 },
  { transformPerspective: 1400, x: 0, opacity: 1, rotateY: 10, rotateX: 4, duration: 0.75, ease: "power3.out" }, 36.2);
tl.to("#sc03-sketch-card", { rotateY: 3, rotateX: 1, duration: 3.5, ease: "sine.inOut" }, 37.5);
tl.fromTo("#sc03-pouch-card",
  { transformPerspective: 1400, opacity: 0, rotateY: -18, scale: 0.88 },
  { transformPerspective: 1400, opacity: 1, rotateY: -6, scale: 1.0, duration: 0.9, ease: "back.out(1.4)" }, 40.5);

// Tiny phone icon & storefront check (43.8s & 47.4s)
tl.to(["#sc03-sketch-card", "#sc03-pouch-card"], { opacity: 0, scale: 0.92, duration: 0.4 }, 43.4);
tl.to("#sc03-phone-pill", { opacity: 1, y: -8, duration: 0.6, ease: "back.out(1.6)" }, 43.82);
tl.to("#sc03-storefront", { opacity: 1, y: -8, duration: 0.7, ease: "power3.out" }, 47.39);
tl.to("#sc03-poster-stack", { opacity: 1, x: -12, duration: 0.75, ease: "power3.out" }, 50.02);
tl.to("#sc03", { opacity: 0, duration: 0.4 }, 55.9);

// ================= SCENE 04 (0:56 - 1:15): AMAZON A+ =================
tl.fromTo("#sc04-aplus-main",
  { transformPerspective: 1400, rotateY: 20, rotateX: 6, scale: 0.92, opacity: 0 },
  { transformPerspective: 1400, rotateY: 9, rotateX: 4, scale: 1, opacity: 1, duration: 0.85, ease: "power3.out" }, 56.2);
tl.fromTo("#sc04-real-col",
  { transformPerspective: 1400, x: 80, rotateY: -12, opacity: 0 },
  { transformPerspective: 1400, x: 0, rotateY: -7, opacity: 1, duration: 0.75, ease: "power3.out" }, 58.2);
// Camera settles & highlights modules synced to voice
tl.to("#sc04-aplus-main", { rotateY: 2, rotateX: 1, duration: 1.4, ease: "power2.inOut" }, 61.43);
tl.to("#sc04-real-scroll", { y: -920, duration: 11.5, ease: "sine.inOut" }, 61.5);
// Macro texture pop @ 65.53s -> feature highlight @ 68.03s -> everyday ritual @ 72.88s
tl.to("#sc04-hl-texture", { opacity: 1, duration: 0.35 }, 65.2);
tl.to("#sc04-macro-pop", { opacity: 1, scale: 1.03, duration: 0.5, ease: "back.out(1.4)" }, 65.53);
tl.to("#sc04-macro-pop", { opacity: 0, scale: 0.94, duration: 0.35 }, 68.0);
tl.to("#sc04-hl-texture", { opacity: 0, duration: 0.3 }, 68.0);
tl.to("#sc04-hl-life", { opacity: 1, duration: 0.4 }, 70.5);
tl.to("#sc04", { opacity: 0, duration: 0.4 }, 74.9);

// ================= SCENE 05 (1:15 - 1:36): WEBSITE LAUNCH & DEPLOYMENT =================
tl.fromTo("#sc05-desk",
  { transformPerspective: 1400, rotateY: 18, rotateX: 6, scale: 0.92, opacity: 0 },
  { transformPerspective: 1400, rotateY: 9, rotateX: 4, scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" }, 75.2);
tl.to("#sc05-desk", { rotateY: 3, rotateX: 1, duration: 3.8, ease: "sine.inOut" }, 77.5);
tl.fromTo("#sc05-mob",
  { transformPerspective: 1400, y: 30, rotateY: -16, opacity: 0 },
  { transformPerspective: 1400, y: -14, rotateY: -6, opacity: 1, duration: 0.8, ease: "back.out(1.4)" }, 82.8);
// "And yes — we handle the deployment, too!" @ 86.56s
tl.to("#sc05-deploy-card", { opacity: 1, y: -12, duration: 0.6, ease: "back.out(1.5)" }, 86.96);
tl.to("#sc05-mob", { opacity: 0, duration: 0.4 }, 90.2);
tl.to("#sc05-real-web", { opacity: 1, y: -10, duration: 0.65, ease: "power3.out" }, 90.5);
tl.to("#sc05", { opacity: 0, duration: 0.4 }, 95.9);

// ================= SCENE 06 (1:36 - 1:59): SEO, CAMPAIGNS & EMAILERS =================
tl.fromTo("#sc06-seo-card",
  { transformPerspective: 1400, rotateY: 18, rotateX: 4, x: -70, opacity: 0 },
  { transformPerspective: 1400, rotateY: 8, rotateX: 3, x: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, 96.2);
tl.from("#sc06-serp-hit", { y: 24, opacity: 0, duration: 0.55, ease: "back.out(1.5)" }, 100.04);
tl.fromTo("#sc06-ad-card",
  { transformPerspective: 1400, opacity: 0, rotateY: -14 },
  { transformPerspective: 1400, opacity: 1, rotateY: -5, duration: 0.75, ease: "power3.out" }, 103.62);
// Switch to emailer showcase @ 113.0s
tl.to(["#sc06-seo-card", "#sc06-ad-card"], { opacity: 0, scale: 0.94, duration: 0.4 }, 112.8);
tl.to("#sc06-emailer-wrap", { opacity: 1, scale: 1.0, duration: 0.7, ease: "power3.out" }, 113.32);
tl.to("#sc06", { opacity: 0, duration: 0.4 }, 118.9);

// ================= SCENE 07 (1:59 - 2:19): GROWTH WALL & CLIENT LOGOS =================
tl.from("#sc07-milestones > div", { y: 40, opacity: 0, stagger: 0.25, duration: 0.6, ease: "back.out(1.4)" }, 119.3);
tl.from(["#sc07-owner", "#sc07-designer"], { y: 60, opacity: 0, stagger: 0.15, duration: 0.65, ease: "power3.out" }, 119.5);
// Crossfade cleanly to Enterprise Client Vault @ 124.5s right before names
tl.to("#sc07-growth-wrap", { opacity: 0, duration: 0.45 }, 124.4);
tl.to("#sc07-clients-wrap", { opacity: 1, duration: 0.45 }, 124.6);
tl.to("#cl-adani", { opacity: 1, y: -6, duration: 0.4, ease: "back.out(1.5)" }, 125.7);
tl.to("#cl-bondada", { opacity: 1, y: -6, duration: 0.4, ease: "back.out(1.5)" }, 126.7);
tl.to("#cl-jrr", { opacity: 1, y: -6, duration: 0.4, ease: "back.out(1.5)" }, 127.8);
tl.to("#cl-bigbasket", { opacity: 1, y: -6, duration: 0.4, ease: "back.out(1.5)" }, 129.1);
tl.to("#cl-muthoot", { opacity: 1, y: -6, duration: 0.4, ease: "back.out(1.5)" }, 130.1);
tl.to("#sc07", { opacity: 0, duration: 0.4 }, 138.9);

// ================= SCENE 08 (2:19 - 2:36): GLOBAL ICON AWARD 2025 =================
tl.fromTo("#sc08-award-card",
  { transformPerspective: 1400, opacity: 0, rotateY: -12 },
  { transformPerspective: 1400, opacity: 1, rotateY: -4, duration: 0.85, ease: "power3.out" }, 139.4);
tl.fromTo("#sc08-photo-card",
  { transformPerspective: 1400, opacity: 0, rotateY: 12 },
  { transformPerspective: 1400, opacity: 1, rotateY: 4, duration: 0.85, ease: "power3.out" }, 144.0);
tl.to("#sc08", { opacity: 0, duration: 0.4 }, 155.9);

// ================= SCENE 09 (2:36 - 2:49): WORK BOARD WALKTHROUGH =================
tl.from("#sc09-browser", { scale: 0.94, rotateX: 8, opacity: 0, duration: 0.65, ease: "power3.out" }, 156.2);
tl.to("#sc09-browser", { rotateX: 0, duration: 0.5 }, 157.0);
// Cursor moves onto Portfolio nav button & clicks
tl.set("#global-cursor", { x: 540, y: 540, opacity: 1 }, 159.2);
tl.to("#global-cursor", { x: 960, y: 205, duration: 1.4, ease: "power2.inOut" }, 159.2);
tl.to("#sc09-nav-hl", { opacity: 1, duration: 0.25 }, 160.6);
tl.to("#global-cursor", { scale: 0.84, duration: 0.1 }, 161.5);
tl.to("#global-cursor", { scale: 1.0, duration: 0.14 }, 161.6);
tl.set("#cursor-ripple", { x: 960, y: 205, scale: 0.3, opacity: 0.95 }, 161.55);
tl.to("#cursor-ripple", { scale: 1.8, opacity: 0, duration: 0.48, ease: "power2.out" }, 161.55);

// Cut/transition to Work Board & scroll + focus preview
tl.to("#sc09-wb-wrap", { opacity: 1, duration: 0.35 }, 162.1);
tl.set("#sc09-url-home", { opacity: 0 }, 162.1);
tl.set("#sc09-url-port", { opacity: 1 }, 162.1);
tl.to("#sc09-wb-img", { y: -380, duration: 3.4, ease: "sine.inOut" }, 162.8);
tl.to("#global-cursor", { x: 540, y: 470, duration: 1.5, ease: "power2.inOut" }, 165.0);
tl.to("#global-cursor", { opacity: 0, duration: 0.2 }, 168.7);
tl.to("#sc09", { opacity: 0, duration: 0.3 }, 168.9);

// ================= SCENE 10 (2:49 - 3:00): CONTACT US -> POPUP -> END CARD =================
tl.set("#global-cursor", { x: 1120, y: 480, opacity: 1 }, 169.3);
// Highlight Enquiry Form on "Open Contact Us"
tl.to("#sc10-hl-form", { opacity: 1, duration: 0.35 }, 171.35);
// Move cursor & highlight Start WhatsApp Chat on "WhatsApp" (-865px scroll: y=1244 -> +122 browser = 122 + 379 + 39 = ~540)
tl.to("#global-cursor", { x: 1355, y: 540, duration: 0.85, ease: "power2.inOut" }, 172.6);
tl.to("#sc10-hl-wa", { opacity: 1, duration: 0.3 }, 173.3);
// Move cursor to Book Free Strategy Call, click -> show booking popup (y=1540 -> 122 + 675 + 39 = ~836)
tl.to("#global-cursor", { x: 1355, y: 836, duration: 0.75, ease: "power2.inOut" }, 174.1);
tl.to("#sc10-hl-call", { opacity: 1, duration: 0.25 }, 174.75);
tl.to("#global-cursor", { scale: 0.84, duration: 0.1 }, 174.95);
tl.to("#global-cursor", { scale: 1.0, duration: 0.12 }, 175.05);
tl.set("#cursor-ripple", { x: 1355, y: 836, scale: 0.3, opacity: 0.95 }, 175.0);
tl.to("#cursor-ripple", { scale: 1.8, opacity: 0, duration: 0.45 }, 175.0);
tl.to("#sc10-modal-backdrop", { opacity: 1, duration: 0.3, ease: "power2.out" }, 175.15);
tl.from("#sc10-modal-img", { scale: 0.9, duration: 0.35, ease: "back.out(1.4)" }, 175.15);
tl.to("#global-cursor", { opacity: 0, duration: 0.2 }, 176.0);

// Clean stationary End Card (176.2s - 180.0s — zero overlap, full contact details)
tl.to("#sc10-endcard", { opacity: 1, duration: 0.3, ease: "power2.out" }, 176.2);

// ================= SYNCED CAPTION TRACK (exact timestamps from vo_3min_cues.json) =================
const CAPTIONS = [
  [0.35, 3.335, "Picture this. Your product is ready."],
  [3.44, 10.501, "You pick it up, turn it in your hands,\nand imagine someone seeing it for the very first time."],
  [10.624, 12.661, "What catches their eye?"],
  [12.819, 16.841, "What makes them curious enough to take a closer look?"],
  [17.35, 23.305, "We're Creative Vasishtha, a marketing\nand advertising agency based in Bengaluru."],
  [23.469, 28.906, "Our designers, developers, and marketers\nwork together from the first sketch through launch."],
  [29.096, 32.754, "And before we draw a single line, we ask one question."],
  [32.906, 35.80, "What should people remember about your brand?"],
  [36.35, 38.92, "Sometimes it starts with a logo."],
  [39.063, 43.664, "We sketch it, refine the lettering,\nand try it where it has to work."],
  [43.82, 47.244, "Can you recognise it on a tiny phone screen?"],
  [47.387, 49.838, "Does it hold up on a storefront?"],
  [50.02, 55.80, "Then we build the promotional graphics around it,\nfrom posters to social posts."],
  [56.35, 61.183, "On an Amazon product page,\nthe customer can't pick the product up."],
  [61.433, 64.206, "That's where our A+ content comes in."],
  [64.526, 68.931, "We design mockups that show the texture, explain a feature,"],
  [69.091, 74.083, "and give the customer a feel for how\nthe product fits into everyday life."],
  [75.35, 80.139, "When that customer visits your website,\nthe next step should feel obvious."],
  [80.379, 86.279, "We map the journey, design the screens,\nand build the experience for desktop and mobile."],
  [86.559, 89.31, "And yes, we handle the deployment, too."],
  [89.59, 95.295, "We take the site from a working preview\nto a live experience your customers can visit."],
  [96.35, 99.359, "Once you're live, how do the right people find you?"],
  [99.543, 103.436, "We use SEO to help customers discover you in search."],
  [103.621, 108.794, "We create digital campaigns and promotional graphics\nthat introduce your offer."],
  [108.979, 113.123, "With performance marketing,\nwe test which message earns a response."],
  [113.323, 118.80, "And with a well-designed emailer,\nwe give interested customers a reason to come back."],
  [119.35, 124.66, "Over the years, our work has grown,\nand so has the range of businesses we work with."],
  [124.888, 131.087, "We've worked with Adani, Bondada,\nJRR Industries, bigbasket, Muthoot Finance,"],
  [131.217, 132.476, "and many others."],
  [132.704, 138.80, "Every brief brings a different audience,\na different challenge, and something new for our team to solve."],
  [139.40, 143.622, "One moment we're especially proud of came in 2025."],
  [143.972, 150.20, "Corporate Connect Media honoured Creative Vasishtha\nand our founder and CEO, Anshul Choubey,"],
  [150.40, 155.259, "with the Global Icon Award for Excellence\nin Digital and Tech Innovation."],
  [156.35, 158.377, "Want to see the work for yourself?"],
  [158.617, 164.569, "Visit Creative Vasishtha dot com,\nselect Portfolio, and explore the Work Board."],
  [164.849, 168.207, "Take a closer look at the projects that interest you."],
  [169.30, 171.199, "Have a project in mind?"],
  [171.399, 176.771, "Open Contact Us, message us on WhatsApp,\nor book a free strategy call."],
  [177.051, 179.496, "We'd love to hear what you're building."]
];

const capStage = document.getElementById("caption-stage");

for (const [st, en, txt] of CAPTIONS) {
  const pill = document.createElement("div");
  pill.className = (st >= 169 && en <= 176.8) ? "caption-pill top-pos" : "caption-pill";
  pill.textContent = txt;
  capStage.appendChild(pill);
  tl.set(pill, { autoAlpha: 1 }, st);
  tl.set(pill, { autoAlpha: 0 }, en);
}

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
