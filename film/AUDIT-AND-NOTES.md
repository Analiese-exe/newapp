# PineLeap launch film v4: audit of v3, and what changed

Source of truth: Figma file "Pineleap MVP" (brand kit page, founder desktop app, guest experience, marketing site).
Output: `out/PineLeap-launch-film-v4.mp4` (60.0 s, 1920×1080, 30 fps, H.264 CRF 16, −14 LUFS).

## 1. Audit of v3 (scene by scene)

| Time | Scene | Problems |
|---|---|---|
| 0–9 s | Founder avatar with floating "chaos" cards | Cards pop in one by one and then sit still. This is floating, looping motion, which the brand motion rules ban. Pale blue/yellow gradient blobs (also banned). It sets up the problem, but none of these elements come back later in the film. |
| 9–11 s | Cards implode → logo | A hard switch from a light scene to a logo on a gradient. The logo appears whole and is then wiped by a shimmer, a generic "glint" effect. |
| 11–17 s | Gold wavy lines → "Goals & Sharing", "Connections", "Events" bubbles | The logo does not transform: it disappears and unrelated gold lines are drawn. There is too much gold. Connections are introduced before goals, actions or code exist. The concept bubbles use labels that are not product terms ("Goals & Sharing"), and the frame stays nearly static. |
| 17–21 s | Event cards (horizontal, angled) | The cards are generic gradients, not PineLeap's event artwork. They are horizontal and freeze in place with a bracket outline. The cut to the dashboard is a tilted screenshot flying in. |
| 21–23 s | Goal page | Shown before the viewer knows what a goal is. The connections tab is empty, with no connection rows. The dashboard is too small to read. |
| 23–30 s | "Add an action" modal | One static modal in which three options get gold check marks. The real product picks one action type at a time ("What should people get?"), so multi-select misrepresents it. Nothing visibly gets added to the goal. |
| 30–33 s | "View financial snapshot" share popover + "Link copied" toast | Sharing a single step appears before the shared code is introduced. The popover is small and set over a dimmed page. |
| 33–39 s | Calendar beside stock footage | The calendar is about a third of the frame. Stock footage of two women fights it for attention. The date and time selection cannot be read. |
| 39–45 s | Connections page | Gold outlines on whole rows (a decorative border, not a focus treatment). The camera never moves into a row. |
| 45–50 s | QR code assembles | The code appears after connections, so the story runs backwards. The noisy particle assembly reads as generic. |
| 50–55 s | Two phones | Phone mock-ups appear without context. "They see what you choose" comes at the end instead of driving the middle of the film. |
| 55–60 s | Logo + tagline on gradient | A centred title on a gradient, with a shimmer sweep. |

Narration (transcribed from v3): the order was problem → "relationship acceleration platform" → connections → events → goals → actions → sharing → booking → connections → code. Code came last, connections came twice, and a superlative claim was used ("the world's first…"). It also used "stakeholders", which the voice rules avoid.

Global: the logo never truly morphs; there are many hard cuts between unrelated layouts; easing is inconsistent; there is too much gold and too many outlines; key screens are too small at phone size; the stock footage is unnecessary; and every scene runs at the same loudness and intensity.

About "Koi cards": no element with that name appears in v3. I treated the brief as asking to remove any card that is not in the real goal page. v4 contains no non-product cards; every screen is the Figma design.

The three reference images mentioned in the brief were not attached; only the v3 video arrived. The logo morph follows the written direction (logo → strokes extend → paths → nodes → concepts), using the exact Figma vectors.

## 2. v4 structure: Goals → Actions → Code → Connections → Outcomes

| Time | Beat | Narration |
|---|---|---|
| 0.0–7.4 | Real logo lockup. The wordmark slides into the mark, the two leaf blades separate and stretch into two threads, and the threads cross to form five nodes (Goal, Actions, Code, Connections, Outcome). The gold tick travels along and becomes the Goal node. | "You meet people every week who could change your company." |
| 7.4–14.6 | The camera pans down into a continuous vertical carousel of PineLeap event posters, with depth, scale and focus. It never stops. | "At every event, someone could be your next investor, customer, or hire." |
| 14.2–19.0 | The Disrupt poster morphs into the real "Create new goal" modal. "Get Investment" is typed, Create goal is pressed, and the title flies into the goal page header. | "PineLeap starts with a goal. What do you want from the people you meet?" |
| 19–30.6 | The Draft goal shows the product's own setup steps (Goal created, then Actions set up, then Add a connection). Three times, the real "What should people get?" modal opens from its button, one type is selected, the action is named, and the selected card flies down to become an action row. The Action flow count updates, and the goal goes from Draft to Active. | "Then add the steps you want them to take." "Share your deck." "Offer a time to meet." "Your goal is live." |
| 30.6–34.3 | "Add a connection" opens the real QR presentation. The code resolves in a diagonal wave, the camera pushes in until the code fills the frame, and then dives through it. | "Now share one code, or one link." |
| 34–40.4 | The guest Scheduling page opens out of the code at full size. The camera follows: 22 May is selected, the slots arrive, 11:00 AM is selected, Next is pressed, and Booking confirmed appears. | "Whoever scans it sees exactly the steps you chose." "They book a time in seconds." |
| 40.4–47 | The confirmation folds back into the founder's goal, Connections tab. Wei Chen's row arrives at the top, the other rows shift down, and a toast reads "1 new connection". The camera pushes into Wei's row while the rest of the table falls back through blur and tone, with no outline. | "And they appear in your goal, as a connection." "You see who they are, where you met, and where things stand." |
| 46.5–53.4 | The row expands into Wei Chen's connection page. "Book a meeting" turns Completed, the 1 px gold outline travels to the next step (the website spec's A4 trace), "Share financial snapshot" becomes In progress, and the count reads 2 of 3 actions done. | "Every step they take moves the relationship forward." |
| 53–60 | The threads return and the nodes complete left to right. Everything folds back into the leaf, then the lockup, tagline and URL appear. | "PineLeap. Move every relationship forward." |

## 3. Motion system (from the brand kit's Motion page)
- Easing tokens: entering `cubic-bezier(.2,.8,.2,1)`, morphs `(.65,0,.35,1)`, leaving `(.4,0,1,1)`, camera `(.5,0,.18,1)`.
- UI durations: 150, 250, 400 and 600 ms. Entrances rise 8–12 px, with a 60 ms stagger.
- Only transform and opacity animate in the UI. Blur and tone are used for camera focus only.
- Gold appears only on the logo tick, the Goal node, selected states, the QR border, the In progress step and the final node.
- No floating or ambient motion and no glow. The camera is always travelling, so there are no dead holds.

## 4. Product accuracy
- Every app screen is a 3× export of the Figma frame. Elements that need to change state (choice cards, action rows, counts, calendar cell, time slot) are rebuilt in HTML from the sampled tokens: surface #222222, border #303030, page #1C1C1C, Inter 14/16, radius 10.
- Goal pages are shown without the KPI stats card (Actions / Open connections / Conversion rate), per review: action rows and the connections table sit directly under the tabs.
- The logo is the exact Figma vector data (leaf, tick and wordmark paths).
- Event posters are rebuilt as vectors in the marketing site's poster style (city, name, rule, gold dates, and arc/line/dot patterns), because the Figma images are only 330–494 px wide.
- Copy follows the voice rules: British English, no exclamation marks, no banned phrases, and "connection" rather than "stakeholder".

## 5. Sound
- The score is synthesised in code: a 96 BPM pad in D with a sub pulse, plucked arpeggios and a shaker, all following an intensity curve. Beat grid: `audio/beats.json`.
- SFX are synthesised for every interaction (clicks, keystrokes, modal opens, docks, the QR assembly, the dive, chimes and the final hit). Melodic hits snap to the half-beat grid.
- Narration uses Kokoro TTS, British voice `bf_emma`, with music ducked under it. Two-pass loudnorm brings the mix to −14 LUFS with −1.5 dBTP.

## 6. Rebuild
```
cd film/audio && python3 make_vo.py <kokoro-model-dir> bf_emma   # narration clips
python3 build_audio.py                                            # score + sfx + mix (-14 LUFS)
cd .. && node render.mjs sheet sheet.png                          # per-beat contact sheet
node render.mjs video ../out/PineLeap-launch-film-v4.mp4 30 audio/mix.wav
```
The film is a pure function of time: `window.seek(t)`. Shared cue times are in `cues.js`.

## 7. Known limits
- The narration is synthetic. For a public launch, a human voice-over recorded to the same cue sheet (`cues.js` → `vo`) would be stronger.
- Action rows and the choice cards' selected state are faithful rebuilds, not exports. Detail screens are Figma exports.
