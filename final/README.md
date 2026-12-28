# BETWEEN THE LINES
## The Anatomy of an Unsent Message

**Course:** NMED 3203 — Interactive Media Applications Lab  
**Form:** Interactive Experience  
**Author:** Öykü Güzelırmak  
**Student number:** 24040004014  
**Published at:** https://oykusss.github.io/final/

### What is it?
An interactive experience exploring three dimensions of communication: what someone feels, what they want communication to achieve, and how much they choose to reveal. Participants compose a message through three decisions. The system returns an authored message, an interpretation, and a trace of the choices.

### Interaction model
4 feelings × 4 intentions × 3 expression strategies = **48 possible paths**.
- Feeling: longing, regret, hurt, gratitude.
- Intention: recognition, repair, boundary, release.
- Expression: direct, guarded, withheld.

Every completed path produces a different combination. The output is deterministic and authored in `script.js`; it is not an AI chatbot. The visual treatment also responds to expression: direct is emphatic, guarded is displaced, withheld is quieter and dashed.

### Premises
- **Agency:** the participant's choices determine the message's subject, purpose and degree of disclosure.
- **Reciprocity:** the system returns a composed response and a visible decision trace.

### Zero participation and contrasting paths
- **Zero participation:** the first screen remains an unfinished message. No composition is produced.
- **Path A:** longing + recognition + direct.
- **Path B:** hurt + boundary + withheld.
The paths produce different text, interpretation and visual treatment. Demonstrate these live; do not claim a user test has happened until it has.

### Accessibility and technical notes
Static HTML, CSS and JavaScript. No account, database, analytics, server-side processing, or personal-data collection. Choices are native buttons, keyboard accessible, and labelled for assistive technology. The layout adapts to mobile screens and respects reduced-motion preferences. Google Fonts are optional; system fallbacks remain.

### Three design decisions
1. Separate feeling, intention and expression because they represent different communication dimensions.
2. Show a decision trace so the participant can understand how their inputs shaped the result.
3. Make expression change both language and visual treatment; treat withholding as a choice without claiming that silence is understood.

### AI suggestion changed/rejected
An unrestricted free-text chatbot was considered and rejected. A static page cannot reliably interpret arbitrary language or offer genuine relationship advice. A bounded 48-path authored model is transparent and testable.

### AI use
ChatGPT assisted with concept development, interface copy, code drafting and documentation. The author is responsible for testing, reviewing, and explaining the submitted work.

### References
Wardrip-Fruin, N., Mateas, M., Dow, S., & Sali, S. (2009). “Agency Reconsidered.” *Proceedings of DiGRA 2009*. https://doi.org/10.26503/dl.v2009i1.369

Dubberly, H., Pangaro, P., & Haque, U. (2009). “What is interaction? Are there different types?” *Interactions*, XVI(1). https://www.dubberly.com/articles/what-is-interaction.html
