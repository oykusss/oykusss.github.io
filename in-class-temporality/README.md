# Afterimage — Temporality

**Premise:** Temporality  
**Design decision:** The system stores the participant's previous positions and uses a delayed position from that history to control a visible ghost.

## How to use
- Move with the arrow buttons or keyboard arrow keys.
- Avoid the dark wall cells.
- Change Memory from Short to Medium or Long.
- Restart to create a new path.

## Present action → stored history → response
1. **Present action:** the participant moves to a new grid cell.
2. **Stored history:** the system records the position the participant just left.
3. **Response:** the ghost appears at a position from the stored history. Changing memory length changes the delay.

## Timing variation
A short memory makes the ghost echo a recent position. A longer memory makes it replay an older position. The diagram is represented directly in the page, and the trail makes the stored history visible.

## Testing note
Ask one participant to move in a simple zigzag, then switch between Short and Long memory. Record whether they can explain why the ghost changes position.

## AI use
AI assistance was used to draft and debug the HTML, CSS, JavaScript, and explanatory text. Test the interaction yourself and record one concrete change you made after testing.

## Important
This is an original Temporality-focused prototype. The assignment guide names Ghost Chase as the starting experiment. If the instructor requires a direct remix of the Ghost Chase ZIP, this prototype should be compared with and adapted into that source before it is described as a direct remix.
