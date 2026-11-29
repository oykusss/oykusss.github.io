# Project note — A little more with time

## Promise
This site invites visitors to choose how they want to meet me: through personality, process or projects. Their choice changes the response, and staying longer adds context. The promise continues through the personality interaction and portfolio. The biography and projects remain readable without interaction.

## Premises and theory
I combine **Agency** and **Temporality**. Agency appears when visitors select an entry path and choose a personality card; the page responds to their intention rather than giving everyone the same sequence. Wardrip-Fruin et al. (2009) describe agency as a relationship between desired actions and the actions a system makes possible. This shaped the labelled choices and visible state changes. A limit is that choices are curated.

Temporality appears through two named thresholds: after 12 seconds and 30 seconds, the page changes its visit message. Hallnäs and Redström (2001) argue that interaction can make time present and create room for reflection. This shaped the gradual reveal. A limit is that elapsed time is only a rough signal of attention; a visitor may leave the tab open.

The premises work together: visitors choose the route, and time adds a layer to the route they chose. The site never locks information behind waiting.

## Libraries and decisions
I started from the Animation cluster in the Interaction Atlas and chose GSAP for sequenced DOM transitions. I considered Motion but preferred GSAP’s timeline model for a plain JavaScript page and a live edit. The site works if the CDN fails, and `prefers-reduced-motion` disables animation.

## What testing taught me
A code-based cognitive walkthrough of the first-visit flow showed that the three entry choices change the response text but do not navigate to another section. That distinction could be clearer to visitors. I kept the content visible without interaction and retained native buttons for keyboard access. This is an inspection, not a participant usability test; testing with a first-time visitor remains a limitation.

## References (not included in word count)
- Hallnäs, L., & Redström, J. (2001). Slow Technology — Designing for Reflection. *Personal and Ubiquitous Computing, 5*, 201–212. https://doi.org/10.1007/PL00000019 (open author-hosted PDF: https://redstrom.se/johan/papers/slowtech.pdf)
- Wardrip-Fruin, N., Mateas, M., Dow, S., & Sali, S. (2009). Agency Reconsidered. *Proceedings of DiGRA 2009*. https://doi.org/10.26503/dl.v2009i1.369 (open PDF: https://www.cs.uky.edu/~sgware/reading/papers/wardripfruin2009agency.pdf)
