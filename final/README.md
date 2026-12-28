# BETWEEN THE LINES
## The Anatomy of an Unsent Message

**Course:** NMED 3203 — Interactive Media Applications Lab  
**Form:** Interactive Experience  
**Author:** Öykü Güzelırmak  
**Student number:** 24040004014  
**Publish target:** https://oykusss.github.io/final/

### Concept
Between the Lines is an interactive experience about the distance between what a person feels, what they hope communication will achieve, and what they choose to reveal. The participant makes three decisions: an underlying feeling, a communicative intention, and an expression strategy. The work composes a message and a reading of its consequences from that combination.

### Interaction model
The authored model has 4 feelings × 4 intentions × 3 expression strategies = **48 possible paths**. Each input has a distinct role:
- Feeling sets the emotional subject.
- Intention sets the communicative purpose.
- Expression determines whether the message is direct, indirect, or withheld.

The result includes the composed message, an explanation of the selected communicative stance, and a visible “anatomy” of the three decisions. Changing any input changes the content or interpretation. This is a bounded authored system, not an AI chatbot or a claim to understand a real relationship.

### Premises
- **Agency:** Participants determine the emotional subject, purpose, and degree of disclosure. Their actions shape the content and stance of the work.
- **Reciprocity:** The system returns a legible consequence for the selected combination: message, interpretation, and decision trace.

### Challenge tests
- **Zero participation:** On first load, only an unfinished sentence is present; no composed message exists.
- **Two different participations:** Different combinations produce distinct messages and communicative interpretations. Demonstrate two contrasting paths in the presentation.

### Technical and accessibility notes
Static HTML, CSS and JavaScript; no server, database, account, or personal-data collection. All choices are native buttons usable by keyboard and pointer. Meaning is expressed in text, not colour alone. Layout adapts to mobile screens and respects `prefers-reduced-motion`. The app uses an optional Google Fonts stylesheet; system fallbacks remain available offline.

### AI use note
ChatGPT assisted with concept development, interface copy, code drafting, and documentation. The author must review, test, and be able to explain the implementation. The interaction model is in `script.js`: inspect `state`, `select()`, `compose()`, and the authored `feelingText`, `purposeText`, and `titles` objects.

### Three design decisions
1. Separate feeling, intention, and expression because these are different dimensions of communication; a feeling alone does not explain what a person wants a message to do.
2. Make the system show an explanation and a decision trace so participants can see how their inputs shaped the outcome.
3. Treat “withheld” as a meaningful communicative choice, while explicitly stating that private silence does not guarantee the other person understands.

### AI suggestion changed/rejected
A free-text chatbot was considered but rejected. This static work cannot reliably interpret arbitrary language or provide genuine relationship advice. A bounded 48-path authored model makes the rule system transparent, testable, and honest about its limits.

### Readings
1. Wardrip-Fruin, N., Mateas, M., Dow, S., & Sali, S. (2009). “Agency Reconsidered.” Proceedings of DiGRA 2009. https://doi.org/10.26503/dl.v2009i1.369
2. Dubberly, H., Pangaro, P., & Haque, U. (2009). “What is interaction? Are there different types?” Interactions, XVI(1). https://www.dubberly.com/articles/what-is-interaction.html

### Credits
Original interface and authored text prepared for this project. DM Sans, DM Mono, and Playfair Display are requested from Google Fonts. No external JavaScript libraries or image assets are used.
