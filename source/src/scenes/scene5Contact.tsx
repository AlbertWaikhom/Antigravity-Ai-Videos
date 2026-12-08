import { makeScene2D, Rect, Img } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutCubic,
  easeInOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import {
  createBrowserFrame,
  createCursorAndRipple,
  createCaptionPill,
} from '../components/Elements';
import { PALETTE } from '../cues';

import contactPagePng from '../../assets/screenshots/contact_page.png';
import bookingPopupPng from '../../assets/screenshots/booking_popup.png';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgDark);

  // Stationary browser frame
  const browser = createBrowserFrame(view, 1680, 761, -45);

  const contactImg = createRef<Img>();
  const contactNavHl = createRef<Rect>();
  const formHl = createRef<Rect>();
  const whatsappHl = createRef<Rect>();
  const strategyHl = createRef<Rect>();
  const popupImg = createRef<Img>();

  // contact_page.png (2880x3420 -> 1680x1995)
  // Top aligned: y = 1995/2 - 380.5 = 617
  browser.viewport().add(
    <Img ref={contactImg} src={contactPagePng} width={1680} height={1995} x={0} y={617}>
      {/* Contact Us nav highlight (1844, 225 in 2880x3420 -> local +235.7, -866.2) */}
      <Rect
        ref={contactNavHl}
        x={235.7}
        y={-866.2}
        width={126}
        height={46}
        radius={10}
        fill={'rgba(14, 147, 115, 0.14)'}
        stroke={PALETTE.teal}
        lineWidth={3}
        opacity={0}
      />
      {/* Enquiry Form highlight (142..1848, 1955..3330 -> local -259.5, +544, 995x802) */}
      <Rect
        ref={formHl}
        x={-259.5}
        y={544}
        width={995}
        height={790}
        radius={18}
        fill={'rgba(46, 229, 162, 0.04)'}
        stroke={PALETTE.teal}
        lineWidth={5}
        opacity={0}
      />
      {/* Start WhatsApp Chat highlight (1965..2385, 2315..2425 -> local +428.5, +385, 252x72) */}
      <Rect
        ref={whatsappHl}
        x={428.5}
        y={385}
        width={254}
        height={72}
        radius={14}
        fill={'rgba(46, 229, 162, 0.14)'}
        stroke={PALETTE.teal}
        lineWidth={4}
        opacity={0}
      />
      {/* Book Free Strategy Call highlight (1965..2410, 2865..2975 -> local +436, +706, 268x72) */}
      <Rect
        ref={strategyHl}
        x={436}
        y={706}
        width={268}
        height={72}
        radius={14}
        fill={'rgba(46, 229, 162, 0.16)'}
        stroke={PALETTE.teal}
        lineWidth={4}
        opacity={0}
      />
    </Img>
  );

  // Actual booking popup from image(3).webp (1740x741 scaled cleanly inside 1680x761)
  browser.viewport().add(
    <Img ref={popupImg} src={bookingPopupPng} width={1680} height={715} x={0} y={0} scale={0.95} opacity={0} />
  );

  const pointer = createCursorAndRipple(view, 180, -140);
  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 2.35s (40.00 - 42.35s): "Have a project in mind? Open Contact Us..." ─
  yield* all(
    cap.show('Have a project in mind?', 0.16),
    pointer.cursor().opacity(1, 0.25),
    pointer.cursor().position([235.7, -276.2], 1.95, easeInOutCubic),
    contactNavHl().opacity(1, 0.65, easeOutCubic),
  );

  yield* cap.hide(0.08);
  // Click Contact Us right around cue_contact_us (42.28s -> local 2.28s)
  pointer.ripple().position([235.7, -276.2]);
  pointer.ripple().size(14);
  pointer.ripple().opacity(0.95);
  yield* all(
    cap.show('Open Contact Us to send an enquiry,\nstart a WhatsApp chat, or book a free strategy call.', 0.15),
    pointer.cursor().scale(0.84, 0.08).to(1.0, 0.12),
    pointer.ripple().size(90, 0.35, easeOutCubic),
    pointer.ripple().opacity(0, 0.35, easeOutCubic),
  );

  // ── 2.50s - 3.35s (42.50 - 43.35s): Scroll cleanly down to Start a conversation ─
  yield* all(
    contactNavHl().opacity(0, 0.2),
    contactImg().y(-545, 0.85, easeInOutQuint),
    pointer.cursor().position([-180, -40], 0.85, easeInOutCubic),
  );

  // ── 3.35s - 4.85s (43.35 - 44.85s): Highlight enquiry form on "send an enquiry" ─
  yield* formHl().opacity(1, 0.30, easeOutCubic);
  yield* waitFor(1.15);

  // ── 4.85s - 6.65s (44.85 - 46.65s): Highlight Start WhatsApp Chat on "WhatsApp chat" ─
  // World coord of WhatsApp button: (+428.5, -27 - 545 + 385 = -187)
  yield* all(
    formHl().opacity(0, 0.25),
    whatsappHl().opacity(1, 0.30, easeOutCubic),
    pointer.cursor().position([428.5, -187], 0.55, easeInOutCubic),
  );
  yield* waitFor(1.20);

  // ── 6.65s - 7.75s (46.65 - 47.75s): Click Book Free Strategy Call on "strategy call" ─
  // World coord of Book Free Strategy Call: (+436, -27 - 545 + 706 = +134)
  yield* all(
    whatsappHl().opacity(0, 0.22),
    strategyHl().opacity(1, 0.25, easeOutCubic),
    pointer.cursor().position([436, 134], 0.45, easeInOutCubic),
  );
  pointer.ripple().position([436, 134]);
  pointer.ripple().size(14);
  pointer.ripple().opacity(0.95);
  yield* all(
    pointer.cursor().scale(0.84, 0.08).to(1.0, 0.12),
    pointer.ripple().size(100, 0.40, easeOutCubic),
    pointer.ripple().opacity(0, 0.40, easeOutCubic),
  );

  // ── 7.75s - 12.00s (47.75 - 52.00s): Cut to actual booking popup image(3).webp ─
  yield* all(
    pointer.cursor().opacity(0, 0.15),
    contactImg().opacity(0, 0.18),
    popupImg().opacity(1, 0.22, easeOutCubic),
    popupImg().scale(1.0, 0.35, easeOutCubic),
  );
  yield* waitFor(4.10);
  yield* cap.hide(0.14);
  yield* waitFor(0.15);
});
