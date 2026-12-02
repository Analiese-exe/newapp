# PineLeap launch film v5: open change list (from client review)

Source: `film5/index.html` (pure function of time, `window.seek(t)`), `film5/render.mjs`, `film5/audio/mix.py`, narration in `film5/audio/vo_lines.json` (Kokoro `af_heart`, rebuild with `make_vo.py`). References: Flike product video (light, flowing nodes, rows lifting out of tables) and the Zelios/Lovio AI SaaS video (bouncy kinetic type, laptop-to-full-screen, fast transitions). Brand: near-white backgrounds with a faint gold tint, charcoal + gold PineLeap palette.

## Global rules
- No fade-outs anywhere. Every exit is a morph (feature becomes the next feature) or a cinematic camera move (zoom-through, whip pan, push, mask wipe), in the style of the Zelios video.
- Nothing on screen may sit still for more than 1.5 s. Add motion borrowed from the references: kinetic type, floating parallax cards, cursor interactions, counters, glints, orbiting chips.
- Every product screen builds in element by element (header, sidebar, cards, rows, buttons). Apply this to the add-action modal and the booking screen too.

## Section changes
1. Opening: do NOT use v3's first 10 s (its logo animation is rejected). Rebuild the chaos scene in v3's style (founder in the centre, follow-up cards bouncing in, using the client avatars in `assets/av2`), then a new cinematic logo reveal: the cards collapse into the leaf mark, the gold tick lands, and the wordmark is revealed by a mask sweep, with no ghosting or crossfade.
2. Goals / Connections / Events cards: keep the floating cards. Make the inner content bigger and fill each card: the goal's actions and the connection rows should be large and readable. The Events card must not overflow. Exit by morphing the Goals card into the laptop screen, not by fading.
3. Set your goal: zoom in once only (currently the laptop-to-full-screen and the row push-in read as two zooms). Make it one continuous camera move.
4. Add the steps, part 1: place the "Add the steps." text and the add-action modal side by side (text left, modal right), not stacked.
5. Add the steps, part 2: revert to the earlier layout, with the five action chips stacked on the left flowing into the "One PineLeap experience" circle on the right. Do not use the horizontal row.
6. What guests can do: show more than booking. Add the guest-side screens from Figma page "02 · Guest experience (conference mode)": watch a video, read a document (Guest — PDF: 4 · document open, 2027:52304), unlock an NDA-protected deck (Guest — NDA deck: 4 · deck unlocked, 2003:1444), and book a meeting. Present them as a fast, fun sequence (phones flipping or sliding as in Zelios).
7. "One link. One QR code." and "They see what you choose.": they are too static. Add a playful QR animation: modules assembling, a scan beam, the QR card tilting in 3D, a phone sweeping in to scan it. Then morph the QR code into the phone's QR screen ("M · Show my QR code", 8842:43162, already at `assets/mobile/qrsheet.png`) and keep the phones moving.
8. Connections: keep the lifted rows over the dark blurred table, with no outline and with a cursor.
9. Transitions: replace each scene change with a reference-style transition: zoom through an element, card-to-screen morph, whip pan with motion blur, or a mask wipe from kinetic text.

## Narration
- Line n6 must say "QR code", not "code". New text: "Share any step instantly, with a single link or QR code. At the event, just show one QR code. They scan, and see exactly what you want them to see."
- Line n5 should mention the guest actions shown: "You can share all your documents, links, files, and videos, and even book meetings, through one PineLeap experience." (keep it), and visuals must show videos, documents, NDA decks and booking.
- After regenerating, update `vo` start times in `CUES` (index.html) and the scene timings, rebuild `audio/mix.py`, and render with `node render.mjs video ../out/PineLeap-launch-film-v5.mp4 30 audio/mix.wav` (no v3 splice).
