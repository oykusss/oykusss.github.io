# 7–10 minute presentation plan

**0:00–1:00 — Let us meet the site**
Open the home page. Choose “The person”, then “The process”. Select Energy or Humour in the personality section. Do not explain first; let the interaction demonstrate the promise.

**1:00–2:30 — Promise and identity**
“My site promises that getting to know me is active and gradual. Visitors choose the route, and staying longer adds context. This reflects that I am direct and energetic, but also that I like exploring ideas from different angles.”

**2:30–4:30 — Agency × Temporality**
Agency: hero path buttons and personality cards are labelled choices; each changes the response. Temporality: `TIME_STAGE_TWO` and `TIME_STAGE_THREE` in `script.js` update the visit message after 12 and 30 seconds. The content is never hidden. Explain the limits: choices are curated and elapsed time cannot prove attention.

**4:30–5:45 — Readings and library**
Wardrip-Fruin et al. (2009): agency is not just activity; the system must support the visitor’s intended action and show a consequence. Hallnäs & Redström (2001): time can be designed as part of an experience and create room for reflection. GSAP is used for small entrance and response tweens through `from()` and `fromTo()`; the core site works without it and respects reduced motion.

**5:45–6:45 — Process and projects**
Show `process/wireframe.svg` and `process/interaction-sketch.svg`. Open Running Out and The Mirror from the portfolio.

**6:45–8:00 — Live code change**
Open `script.js`. Change `const TIME_STAGE_TWO = 12000;` to `const TIME_STAGE_TWO = 24000;`. Refresh and wait: the second message now appears after 24 seconds rather than 12. Explain that the visitor's choice still works immediately, but the added context arrives more slowly.

**8:00–9:00 — Reflection**
Explain the code-based cognitive walkthrough honestly: the hero choices update response text rather than navigate to sections. Describe this as a limitation noticed during inspection, not as a participant-test result. If a first-time visitor test becomes possible, add the real observation and any change made.

## Optional participant test (if a first-time visitor becomes available)
1. Say only: “Have a look around and tell me what you think you can do.”
2. Observe whether they notice the three hero paths and understand that the choice changes the response.
3. Ask them to find a project and contact information without explaining the page.
4. Note one hesitation or surprise, make one improvement, and add the real observation to the Project Note.
