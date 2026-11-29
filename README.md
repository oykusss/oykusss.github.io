# Öykü Güzelırmak — Personal website

A personal portfolio for NMED 3203. The promise is: **choose a way to meet me; stay a little and the page reveals more context.** The interaction is designed to be a small introduction, not a gate. All biography, project and contact content remains available without using the controls.

## Premises
- **Agency:** the visitor chooses one of three entry paths in the hero and selects which personality note to read. The selected choice visibly changes the response and active state. See `choosePath()` and `chooseTrait()` in `script.js`.
- **Temporality:** the page changes its message after `TIME_STAGE_TWO` (12 seconds) and `TIME_STAGE_THREE` (30 seconds). The content is not hidden; time adds another layer to the introduction. See `tick()` in `script.js`.

The premises depend on each other: the visitor chooses what to explore, while the site uses the duration of that chosen visit to add context. The promise is that getting to know someone is active and gradual, not a static bio.

## Library choice / Interaction Atlas
Started from the **Animation** cluster in the Interaction Atlas. I chose **GSAP** for its clear timeline/tween model and the ability to sequence small entrance and response animations in plain JavaScript. I considered **Motion** but did not choose it because this page needs only a few short DOM transitions; GSAP's timeline model is easier for me to point to and adjust during the live code change. The page still works without GSAP; reduced-motion users receive no entrance animation. GSAP is loaded from jsDelivr CDN.

## Files
- `index.html`, `style.css`, `script.js`: home page
- `PROJECT-NOTE.md`: 300-word design note (references excluded from count)
- `process/`: wireframe and interaction sketch, each captioned
- `NMED3203/Assignment/`: Running Out (Assignment 1)
- `NMED3203/reciprocity/`: The Mirror

## Credits
- HTML, CSS, JavaScript, page copy and SVG process drawings: created for this project with AI assistance and edited for this brief.
- GSAP: https://gsap.com/ (loaded from jsDelivr: https://www.jsdelivr.com/package/npm/gsap)
- Fonts: Manrope and DM Mono, Google Fonts.
- Research: Wardrip-Fruin et al. (2009); Hallnäs & Redström (2001). See references in `PROJECT-NOTE.md`.
- Existing student projects are linked from their original published source folders; the new entry folders route to those sources.

## AI use note
I used ChatGPT to organise the brief, draft and revise HTML/CSS/JavaScript, and create the first wireframe and interaction sketch. I checked the brief and opened both readings before writing the theory section. One AI suggestion I rejected was hiding the About and Portfolio content until the visitor clicked through the personality interaction. I kept all core content visible instead, because the brief requires the site to remain understandable without interaction.

## Test before submission
The assignment requires at least one person who has not seen the site to try it without explanation. Ask them to use the hero, select a personality card, and find a project link. Record one thing that surprised you and the change you made. **Do not claim this test happened until you have actually run it.** Also check the home page and all three project links in a private window, on laptop and phone.

## Live-change practice
Change `TIME_STAGE_TWO` from `12000` to `24000` in `script.js`. The second time-based message will appear twice as late. This is the simplest instructor-requested live change and demonstrates the Temporality premise.
